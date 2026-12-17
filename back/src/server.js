const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { DEFAULT_UDID, getDefaultPayload } = require('./config');
const WakieTracker = require('./tracker');
const avatarManager = require('./avatars');
const dbManager = require('./dbManager');
const chatModule = require('./chat');

const app = express();
const PORT = process.env.PORT || 8765;

app.use(cors());
app.use(express.json());
avatarManager.ensureAvatarDir();
app.use('/avatar_files', express.static(avatarManager.AVATAR_DIR, { fallthrough: false, maxAge: '1h' }));

const tracker = new WakieTracker();

function sendJson(res, data, status = 200) {
  res.status(status).json(data);
}

function applyAvatarUrls(items, idKeys, map) {
  if (!Array.isArray(items) || !map) return items;
  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    for (const key of idKeys) {
      const id = item[key];
      if (id && map[id] && map[id].url) {
        item.avatar_url = map[id].url;
        break;
      }
    }
  }
  return items;
}

function applyAvatarUrl(item, idKeys, map) {
  if (!item || typeof item !== 'object' || !map) return item;
  for (const key of idKeys) {
    const id = item[key];
    if (id && map[id] && map[id].url) {
      item.avatar_url = map[id].url;
      break;
    }
  }
  return item;
}

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

async function ensureReady(req, res, next) {
  await tracker.ensureReady();
  next();
}

app.use(ensureReady);

app.get('/health', (req, res) => {
  res.send('OK');
});

app.get('/status', (req, res) => {
  const stats = tracker.getDbStats();
  const notificationStats = tracker.getNotificationStats();
  const sync = tracker.getSyncStatus();
  const watchStats = tracker.getWatchStats();
  sendJson(res, {
    connected: tracker.isConnected,
    mode: tracker.isConnected ? 'online' : 'offline',
    session: tracker.getSessionStatus(),
    sync_paused: tracker.isSyncPaused(),
    rate_limit_ms: tracker.getRateLimitMs(),
    stealth_mode: tracker.isStealthMode(),
    active_token: tracker.getActiveAccount(),
    self_user_id: tracker.selfUserId || tracker.getProfile()?.user_id || '',
    chats_count: tracker.getChatsCount(),
    visitor_count: tracker.profileVisitorCount,
    visitor_history_sync: sync.visitor_history,
    syncing: sync.syncing,
    sync,
    watch_users_count: watchStats.watched_users,
    watch_activities_count: watchStats.activities,
    watch_sync: tracker.getWatchSyncStatus(),
    my_topics_sync: tracker.getMyTopicsSyncStatus(),
    fave_events_stats: tracker.getFaveEventStats(),
    notification_unread: notificationStats.unread,
    notification_count: notificationStats.total,
    timestamp: new Date().toISOString(),
    ...stats,
    chat_unread_count: tracker.getChatUnreadCount(),
  });
});

app.get('/topics', (req, res) => {
  const { feed_type, limit, offset, user_id, search, before_id, sort, from_date, to_date, deleted_only } = req.query;

  const limitVal = parseInt(limit) || 50;
  const offsetVal = parseInt(offset) || 0;
  const filterOptions = {
    sort: sort || 'date_desc',
    fromDate: from_date || null,
    toDate: to_date || null,
    deletedOnly: deleted_only === '1' || deleted_only === 'true',
  };

  if (feed_type === 'saved') {
    const saved = tracker.getSavedTopics({
      ...filterOptions,
      search: search || null,
      limit: limitVal,
      offset: offsetVal,
    });
    const map = tracker.getCurrentAvatarMap();
    applyAvatarUrls(saved.topics, ['author_id'], map);
    tracker.enrichTopicsReactions(saved.topics, map);
    const watchMap = tracker.getWatchUsersMap();
    const activeKeywords = tracker.getActiveAlertKeywords();
    const mentionedUsers = tracker.getMentionedUsersMap(saved.topics.map((t) => t.title || ''));
    Object.values(mentionedUsers).forEach((mu) => {
      const av = mu.user_id ? map[mu.user_id] : null;
      if (av) mu.avatar_url = typeof av === 'string' ? av : (av.url || av.avatar_url || mu.avatar_url);
    });
    for (const t of saved.topics) {
      t.topic_url = t.topic_url || `https://wakie.com/topic/${t.topic_id}`;
      t.is_watching = Boolean(t.author_id && watchMap[t.author_id]);
      if (activeKeywords.length > 0 && t.title) {
        const lower = String(t.title).toLowerCase();
        t.matched_keywords = activeKeywords
          .filter((k) => lower.includes(String(k.keyword || '').toLowerCase()))
          .map((k) => ({ keyword: k.keyword, highlight_color: k.highlight_color || 'amber' }));
      } else {
        t.matched_keywords = [];
      }
      t.mentioned_users = mentionedUsers;
    }
    return sendJson(res, {
      topics: saved.topics,
      total: saved.total,
      offset: offsetVal,
      limit: limitVal,
      has_more: offsetVal + saved.topics.length < saved.total,
    });
  }

  let topics;
  const total = tracker.getTopicsCount(feed_type || null, user_id || null, search || null, filterOptions);
  let hasMore;

  if (before_id && (filterOptions.sort === 'date_desc' || filterOptions.sort === 'date_asc')) {
    topics = tracker.getTopicsBeforeApi(
      before_id,
      feed_type || null,
      limitVal,
      user_id || null,
      search || null,
      filterOptions
    );
    hasMore = topics.length >= limitVal;
  } else {
    topics = tracker.getTopicsForApi(
      feed_type || null,
      limitVal,
      offsetVal,
      user_id || null,
      search || null,
      filterOptions
    );
    hasMore = offsetVal + topics.length < total;
  }

  const map = tracker.getCurrentAvatarMap();
  applyAvatarUrls(topics, ['author_id'], map);
  tracker.enrichTopicsReactions(topics, map);
  const watchMap = tracker.getWatchUsersMap();
  const bookmarkMap = tracker.getTopicBookmarkMap();
  const activeKeywords = tracker.getActiveAlertKeywords();
  const mentionedUsers = tracker.getMentionedUsersMap(topics.map((t) => t.title || ''));
  Object.values(mentionedUsers).forEach((mu) => {
    const av = mu.user_id ? map[mu.user_id] : null;
    if (av) mu.avatar_url = typeof av === 'string' ? av : (av.url || av.avatar_url || mu.avatar_url);
  });
  for (const t of topics) {
    t.topic_url = t.topic_url || `https://wakie.com/topic/${t.topic_id}`;
    t.is_watching = Boolean(t.author_id && watchMap[t.author_id]);
    const bm = bookmarkMap[t.topic_id];
    t.is_bookmarked = Boolean(bm);
    if (bm) {
      t.bookmarked_at = bm.bookmarked_at;
      t.snapshot_comments_count = bm.snapshot_comments_count;
    }
    if (activeKeywords.length > 0 && t.title) {
      const lower = String(t.title).toLowerCase();
      t.matched_keywords = activeKeywords
        .filter((k) => lower.includes(String(k.keyword || '').toLowerCase()))
        .map((k) => ({ keyword: k.keyword, highlight_color: k.highlight_color || 'amber' }));
    } else {
      t.matched_keywords = [];
    }
    t.mentioned_users = mentionedUsers;
  }

  sendJson(res, {
    topics,
    total,
    offset: offsetVal,
    limit: limitVal,
    has_more: hasMore
  });
});

app.get('/topic', async (req, res) => {
  const { topic_id, fetch } = req.query;
  if (!topic_id) return sendJson(res, { error: 'topic_id required' }, 400);
  try {
    const detail = await tracker.getTopicDetail(topic_id, {
      fetchIfMissing: fetch === '1' || fetch === 'true',
    });
    const map = tracker.getCurrentAvatarMap();
    if (detail.topic) {
      applyAvatarUrl(detail.topic, ['author_id'], map);
      tracker.enrichTopicsReactions([detail.topic], map);
      const bmMap = tracker.getTopicBookmarkMap();
      const watchMap = tracker.getWatchUsersMap();
      const activeKeywords = tracker.getActiveAlertKeywords();
      detail.topic.is_watching = Boolean(detail.topic.author_id && watchMap[detail.topic.author_id]);
      detail.topic.is_bookmarked = Boolean(bmMap[topic_id]);
      if (activeKeywords.length > 0 && detail.topic.title) {
        const lower = String(detail.topic.title).toLowerCase();
        detail.topic.matched_keywords = activeKeywords
          .filter((k) => lower.includes(String(k.keyword || '').toLowerCase()))
          .map((k) => ({ keyword: k.keyword, highlight_color: k.highlight_color || 'amber' }));
      } else {
        detail.topic.matched_keywords = [];
      }
      detail.topic.mentioned_users = detail.mentioned_users || {};
    }
    if (Array.isArray(detail.comments)) {
      applyAvatarUrls(detail.comments, ['author_id'], map);
    }
    Object.values(detail.mentioned_users || {}).forEach((mu) => {
      const av = mu.user_id ? map[mu.user_id] : null;
      if (av) mu.avatar_url = typeof av === 'string' ? av : (av.url || av.avatar_url || mu.avatar_url);
    });
    sendJson(res, detail);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'topic_load_failed' }, 500);
  }
});

app.post('/topics/bookmark', (req, res) => {
  const { topic_id, bookmarked, note } = req.body || {};
  if (!topic_id) return sendJson(res, { error: 'topic_id required' }, 400);
  const result = tracker.setTopicBookmark(topic_id, bookmarked !== undefined ? bookmarked : true, { note });
  if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
  sendJson(res, result);
});

app.post('/topics/mark_seen', (req, res) => {
  const { feed_type } = req.body || {};
  const counts = tracker.markFeedSeen(feed_type || 'all');
  sendJson(res, { ok: true, new_topics_counts: counts, new_topics_count: counts.all || 0 });
});

app.get('/keyword_alerts', (req, res) => {
  const { unread_only, keyword, limit } = req.query;
  const alerts = tracker.getKeywordAlerts();
  const hits = tracker.getKeywordAlertHits({
    unreadOnly: unread_only === '1' || unread_only === 'true',
    keyword: keyword || null,
    limit: parseInt(limit, 10) || 100,
  });
  applyAvatarUrls(hits, ['author_id'], tracker.getCurrentAvatarMap());
  sendJson(res, {
    ok: true,
    alerts,
    hits,
    stats: tracker.getKeywordAlertStats(),
  });
});

app.post('/keyword_alerts', (req, res) => {
  const { keyword, notify, highlight_color } = req.body || {};
  const result = tracker.addKeywordAlert(keyword, {
    notify: notify !== undefined ? Boolean(notify) : true,
    highlight_color: highlight_color || 'amber',
  });
  if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
  applyAvatarUrls(result.hits || [], ['author_id'], tracker.getCurrentAvatarMap());
  sendJson(res, result);
});

app.post('/keyword_alerts/update', (req, res) => {
  const { id, is_active, notify, highlight_color } = req.body || {};
  if (!id) return sendJson(res, { error: 'id required' }, 400);
  const result = tracker.updateKeywordAlert(Number(id), { is_active, notify, highlight_color });
  if (!result.ok) return sendJson(res, result, 404);
  sendJson(res, result);
});

app.post('/keyword_alerts/delete', (req, res) => {
  const { id } = req.body || {};
  if (!id) return sendJson(res, { error: 'id required' }, 400);
  sendJson(res, tracker.deleteKeywordAlert(Number(id)));
});

app.post('/keyword_alerts/mark_read', (req, res) => {
  const { ids } = req.body || {};
  sendJson(res, tracker.markKeywordAlertsRead(Array.isArray(ids) ? ids : null));
});

app.post('/topics/create', async (req, res) => {
  const { title, language_code } = req.body || {};
  try {
    const result = await tracker.createTopic(title, { language_code });
    if (!result.ok) {
      const status = result.error === 'offline' ? 503 : 400;
      return sendJson(res, result, status);
    }
    sendJson(res, result);
  } catch (err) {
    sendJson(res, { ok: false, error: err.message || 'topic_create_failed' }, 500);
  }
});

app.post('/topics/delete', async (req, res) => {
  const { topic_id, topicId } = req.body || {};
  try {
    const result = await tracker.deleteTopic(topic_id || topicId);
    if (!result.ok) {
      const status = result.error === 'offline' ? 503 : (result.error === 'not_owner' ? 403 : 400);
      return sendJson(res, result, status);
    }
    sendJson(res, result);
  } catch (err) {
    sendJson(res, { ok: false, error: err.message || 'topic_remove_failed' }, 500);
  }
});

app.get('/topic_likes', async (req, res) => {
  const { topic_id, live } = req.query;

  if (!topic_id) {
    return sendJson(res, { error: 'topic_id required' }, 400);
  }

  if ((live === '1' || live === 'true') && tracker.isConnected && tracker.ws) {
    try {
      const r = await tracker.fetchLikesListSync(topic_id, 'topic', null, 50);
      if (r.ok) return sendJson(res, { likes: r.likes });
    } catch (e) {
      // Fall back to DB cache.
    }
  } else if (tracker.isConnected && tracker.ws) {
    tracker.fetchLikesList(topic_id, "topic", null, 50);
  }

  const likes = tracker.getTopicLikes(topic_id);
  sendJson(res, { likes });
});

app.get('/comment_likes', async (req, res) => {
  const { comment_id, live } = req.query;
  if (!comment_id) {
    return sendJson(res, { error: 'comment_id required' }, 400);
  }

  if ((live === '1' || live === 'true') && tracker.isConnected && tracker.ws) {
    try {
      const r = await tracker.fetchLikesListSync(comment_id, 'topic_comment', null, 50);
      if (r.ok) return sendJson(res, { likes: r.likes });
    } catch (e) {
      // Fall back to DB cache.
    }
  } else if (tracker.isConnected && tracker.ws) {
    tracker.fetchLikesList(comment_id, 'topic_comment', null, 50);
  }

  const likes = tracker.getCommentLikes(comment_id);
  sendJson(res, { likes });
});

app.get('/topic_participants', (req, res) => {
  const { topic_id } = req.query;

  if (!topic_id) {
    return sendJson(res, { error: 'topic_id required' }, 400);
  }

  const participants = tracker.getTopicParticipants(topic_id);

  sendJson(res, { participants });
});

app.get('/users', (req, res) => {
  const { search } = req.query;

  const usernameMap = tracker.getUsernameChangesMap();
  const bioMap = tracker.getBioChangesMap();
  const avatarSummary = new Map(
    (tracker.getAvatarUsersSummary() || []).map((a) => [a.user_id, a])
  );
  const watchMap = tracker.getWatchUsersMap();
  const notesMap = tracker.db.getUserNotesMap(tracker.getActiveAccount());
  const profilesMap = new Map(
    tracker.db._queryAll(
      'SELECT user_id, about, stats, fetched_at FROM user_profiles WHERE account_token = ?',
      [tracker.getActiveAccount() || '']
    ).map((p) => {
      let parsedStats = null;
      if (p.stats) { try { parsedStats = JSON.parse(p.stats); } catch (e) { parsedStats = null; } }
      return [p.user_id, { about: p.about || '', stats: parsedStats, fetched_at: p.fetched_at || null }];
    })
  );

  let users = tracker.getUsersForApi().map((u) => {
    const hist = usernameMap[u.user_id];
    const previousNames = hist ? hist.previous_names : [];
    const bHist = bioMap[u.user_id];
    const aInfo = avatarSummary.get(u.user_id);
    const pInfo = profilesMap.get(u.user_id);
    const nInfo = notesMap.get(u.user_id);
    return {
      ...u,
      bio: u.bio || pInfo?.about || '',
      previous_names: previousNames,
      username_changes: previousNames.length,
      bio_changes: bHist ? Math.max(0, (bHist.total || 0) - 1) : 0,
      avatar_versions: aInfo?.history_count || 0,
      profile_cached: Boolean(pInfo),
      profile_fetched_at: pInfo?.fetched_at || null,
      profile_stats: pInfo?.stats || null,
      is_watching: Boolean(watchMap[u.user_id]),
      private_note: nInfo?.note || '',
      private_tags: nInfo?.tags || [],
      note_updated_at: nInfo?.updated_at || null,
    };
  });

  if (search) {
    const s = search.toLowerCase();
    users = users.filter((u) =>
      (u.name || '').toLowerCase().includes(s) ||
      (u.user_id || '').toLowerCase().includes(s) ||
      (u.country || '').toLowerCase().includes(s) ||
      (u.bio || '').toLowerCase().includes(s) ||
      (u.private_note || '').toLowerCase().includes(s) ||
      (u.private_tags || []).some((t) => t.toLowerCase().includes(s)) ||
      u.previous_names.some((pn) => pn.toLowerCase().includes(s))
    );
  }

  const map = tracker.getCurrentAvatarMap();
  applyAvatarUrls(users, ['user_id'], map);

  sendJson(res, { users, total: users.length });
});

app.get('/users/history', (req, res) => {
  const { user_id } = req.query;
  const map = tracker.getCurrentAvatarMap();
  const users = tracker.getUsersHistory(user_id || null);
  applyAvatarUrls(users, ['user_id'], map);
  if (user_id) {
    const one = users[0] || null;
    if (!one) return sendJson(res, { error: 'User not found' }, 404);
    return sendJson(res, { user: one });
  }
  sendJson(res, { users, total: users.length });
});

app.post('/users/history/refresh', async (req, res) => {
  const { user_id } = req.body || {};
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  try {
    const result = await tracker.refreshUserHistoryCard(user_id);
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    if (result.user) {
      applyAvatarUrl(result.user, ['user_id'], tracker.getCurrentAvatarMap());
    }
    sendJson(res, result);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.get('/users/note', (req, res) => {
  const { user_id } = req.query;
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  sendJson(res, { ok: true, ...tracker.getUserNote(user_id) });
});

app.get('/search', (req, res) => {
  const { q, limit } = req.query;
  const data = tracker.globalSearch(q || '', { limit: parseInt(limit, 10) || 30 });
  const map = tracker.getCurrentAvatarMap();
  const r = data.results;
  applyAvatarUrls(r.users, ['user_id'], map);
  applyAvatarUrls(r.usernames, ['user_id'], map);
  applyAvatarUrls(r.bios, ['user_id'], map);
  applyAvatarUrls(r.topics, ['author_id'], map);
  applyAvatarUrls(r.comments, ['author_id'], map);
  applyAvatarUrls(r.messages, ['sender_id'], map);
  applyAvatarUrls(r.watch, ['user_id'], map);
  applyAvatarUrls(r.fave_events, ['user_id'], map);
  applyAvatarUrls(r.notifications, ['author_id'], map);
  sendJson(res, { ok: true, ...data });
});

app.post('/users/note', (req, res) => {
  const { user_id, note, tags } = req.body || {};
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  const result = tracker.setUserNote(user_id, { note, tags });
  if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
  sendJson(res, result);
});

app.get('/bio_history', (req, res) => {
  const { user_id } = req.query;
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  const data = tracker.getBioHistory(user_id);
  if (!data) return sendJson(res, { error: 'Unable to load bio history' }, 404);
  sendJson(res, data);
});

app.get('/user_detail', (req, res) => {
  const { user_id } = req.query;

  if (!user_id) {
    return sendJson(res, { error: 'user_id required' }, 400);
  }

  const user = tracker.db.getUserById(tracker.getActiveAccount(), user_id);
  if (user) {
    applyAvatarUrl(user, ['user_id'], tracker.getCurrentAvatarMap());
    user.is_watching = tracker.isWatchingUser(user_id);
  }

  sendJson(res, { user });
});

// ==================== Public profile of another user (on-demand live + cached) ====================
// Discovery notes:
//  - profile info:      user.get_profile  { id: userId }   (NOT user_id)
//  - topics/posts:      feed.get_user_cards { user_id, direction, limit, last_id? }
//  - fave lists:        faves.get_faves_list / faves.get_faved_list { user_id: target, ... }
//  - profile clubs:     club.get_user_profile_clubs_list { user_id: target }
// Visibility is gated by target's `show` allow-list + `is_private`.

function profileCapabilities(profileRow) {
  const p = profileRow?.profile || null;
  const show = Array.isArray(p?.show) ? p.show : (profileRow?.show_list || []);
  const isPrivate = Boolean(p?.is_private ?? profileRow?.is_private);
  const isSelf = Boolean(p?.id && p.id === tracker.selfUserId);
  return {
    is_self: isSelf,
    is_private: isPrivate,
    show,
    can_view_topics: isSelf || (!isPrivate && show.includes('topics_list')),
    can_view_clubs: isSelf || (!isPrivate && show.includes('clubs_list')),
    // Observed: the `faves_list` flag gates BOTH faves and faved-by lists for other users.
    can_view_faves: isSelf || (!isPrivate && show.includes('faves_list')),
    can_view_faved_by: isSelf || (!isPrivate && show.includes('faves_list')),
  };
}

function apiErrorStatus(r) {
  const code = r?.error || r?.code || '';
  if (code === 'offline') return 503;
  if (code === 'timeout') return 504;
  if (code === 'stealth_mode' || code === 'access_forbidden' || code === 'user_denied') return 403;
  return 400;
}

app.get('/user_profile', async (req, res) => {
  const { user_id, live, force } = req.query;
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  const fetchLive = live !== '0' && live !== 'false';
  const isForce = force === '1' || force === 'true';
  try {
    const result = await tracker.getUserProfileForApi(user_id, fetchLive, { force: isForce });
    const row = result.profile;
    if (row) applyAvatarUrl(row, ['user_id'], tracker.getCurrentAvatarMap());
    const profile = row?.profile || null;
    sendJson(res, {
      profile: row,
      raw: profile,
      capabilities: profileCapabilities(row),
      source: result.source,
      live_error: result.live_error || null,
      stealth_mode: tracker.isStealthMode(),
      stealth_blocked: Boolean(result.stealth_blocked),
    });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

app.get('/user_profile/clubs', async (req, res) => {
  const { user_id, force } = req.query;
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  const isForce = force === '1' || force === 'true';
  try {
    const r = await tracker.fetchPublicClubs(user_id, { force: isForce });
    if (!r.ok) return sendJson(res, r, apiErrorStatus(r));
    sendJson(res, r);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.get('/user_profile/faves', async (req, res) => {
  const { user_id, direction, last_id, limit, force } = req.query;
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  const isForce = force === '1' || force === 'true';
  try {
    const r = await tracker.fetchPublicFaves(user_id, direction || 'received', last_id || null, parseInt(limit) || 50, { force: isForce });
    if (!r.ok) return sendJson(res, r, apiErrorStatus(r));
    applyAvatarUrls(r.faves || [], ['user_id'], tracker.getCurrentAvatarMap());
    sendJson(res, r);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.get('/user_profile/topics', async (req, res) => {
  const { user_id, last_id, limit, force } = req.query;
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  const isForce = force === '1' || force === 'true';
  try {
    const r = await tracker.fetchPublicTopics(user_id, last_id || null, parseInt(limit) || 20, { force: isForce });
    if (!r.ok) return sendJson(res, r, apiErrorStatus(r));
    applyAvatarUrls(r.topics || [], ['author_id'], tracker.getCurrentAvatarMap());
    sendJson(res, r);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.post('/users/favorite', (req, res) => {
  const { user_id, is_favorite, name, avatar_url } = req.body;
  if (!user_id) {
    return sendJson(res, { error: 'user_id required' }, 400);
  }
  const ok = tracker.setUserFavorite(user_id, Boolean(is_favorite), { name, avatar_url });
  sendJson(res, { ok, user_id, is_favorite: Boolean(is_favorite) });
});

// ==================== Username history (ADDON 4.2) ====================

app.get('/username_history', (req, res) => {
  const { user_id, search } = req.query;
  if (user_id) {
    const data = tracker.getUsernameHistory(user_id);
    if (!data) return sendJson(res, { error: 'Unable to load username history' }, 404);
    return sendJson(res, data);
  }
  const users = tracker.getUsernameUsersSummary(search || null);
  sendJson(res, {
    users,
    total: users.length,
    stats: tracker.getUsernameDataStats(),
  });
});

// ==================== Avatar / picture history & image data settings ====================

app.get('/avatar_history', (req, res) => {
  const { user_id, search } = req.query;
  if (user_id) {
    const data = tracker.getAvatarHistory(user_id);
    if (!data) return sendJson(res, { error: 'Unable to load picture history' }, 404);
    return sendJson(res, data);
  }
  const users = tracker.getAvatarUsersSummary(search || null);
  sendJson(res, {
    users,
    total: users.length,
    stats: tracker.getAvatarDataStats(),
  });
});

app.get('/avatar_keep_list', (req, res) => {
  sendJson(res, {
    keep_users: tracker.getAvatarKeepList(),
    stats: tracker.getAvatarDataStats(),
  });
});

app.post('/avatar_keep_list', (req, res) => {
  const { user_id, keep = true, name, avatar_url, note } = req.body || {};
  if (!user_id) {
    return sendJson(res, { error: 'user_id required' }, 400);
  }
  const keepFlag = keep !== false && keep !== 0 && keep !== 'false';
  const ok = tracker.setAvatarKeep(String(user_id).trim(), keepFlag, { name, avatar_url, note });
  sendJson(res, {
    ok,
    user_id: String(user_id).trim(),
    keep: keepFlag,
    keep_users: tracker.getAvatarKeepList(),
    stats: tracker.getAvatarDataStats(),
  });
});

app.post('/avatar_keep_list/update', (req, res) => {
  const { user_id, name, note } = req.body || {};
  if (!user_id) {
    return sendJson(res, { error: 'user_id required' }, 400);
  }
  const ok = tracker.updateAvatarKeep(String(user_id).trim(), { name, note });
  if (!ok) return sendJson(res, { error: 'User is not in the keep list' }, 404);
  sendJson(res, {
    ok,
    user_id: String(user_id).trim(),
    keep_users: tracker.getAvatarKeepList(),
  });
});

app.post('/clear_image_data', (req, res) => {
  const result = tracker.clearAvatarImageData();
  sendJson(res, {
    result: 'cleared',
    ...result,
    stats: tracker.getAvatarDataStats(),
    keep_users: tracker.getAvatarKeepList(),
  });
});

// Edit own profile (#26): forwards supported fields to Wakie WS `user.update`,
// then re-fetches the own profile so the local DB stays in sync.
app.post('/profile/update', async (req, res) => {
  const { name, about } = req.body || {};
  const fields = {};
  if (typeof name === 'string' && name.trim()) fields.name = name.trim();
  if (typeof about === 'string') fields.about = about.trim();
  if (Object.keys(fields).length === 0) {
    return sendJson(res, { error: 'Nothing to update: provide name and/or about' }, 400);
  }
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'offline', message: 'Connect to Wakie first.' }, 503);
  }
  try {
    const updateRes = await tracker.apiRequest('user.update', fields, 15000);
    if (updateRes && updateRes.ok === false) {
      const c = updateRes.content || {};
      return sendJson(res, { error: c.error || 'update_failed', message: c.message || 'Wakie rejected the update.' }, 400);
    }
    // Refresh own profile from Wakie so name/about changes propagate everywhere.
    try {
      await tracker.apiRequest('user.get_own_profile', {}, 15000);
    } catch (e) { /* profile refresh is best-effort */ }
    const profile = tracker.getProfile();
    sendJson(res, {
      result: 'updated',
      updated_fields: Object.keys(fields),
      profile: profile ? {
        user_id: profile.user_id, name: profile.name, about: profile.about,
        age: profile.age, gender: profile.gender, country: profile.country,
        avatar_url: profile.avatar_url,
      } : null,
    });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

app.get('/profile', (req, res) => {
  const profile = tracker.getProfile();
  const basicInfo = profile ? {
    user_id: profile.user_id,
    name: profile.name,
    avatar_url: profile.avatar_url,
    about: profile.about,
    age: profile.age,
    gender: profile.gender,
    country: profile.country,
    last_updated: profile.last_updated
  } : null;
  if (basicInfo) applyAvatarUrl(basicInfo, ['user_id'], tracker.getCurrentAvatarMap());

  sendJson(res, {
    basic_info: basicInfo,
    important_stats: profile ? profile.stats : {},
    visitor_count: tracker.profileVisitorCount
  });
});

app.get('/visitors', (req, res) => {
  const { limit } = req.query;
  const parsedLimit = parseInt(limit, 10);
  // No limit: return the full archived visitor history, not only the latest page.
  const visitors = tracker.getVisitors(Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : null);
  applyAvatarUrls(visitors, ['matched_user_id', 'user_id'], tracker.getCurrentAvatarMap());
  sendJson(res, {
    visitors,
    total: visitors.length,
    stored_total: tracker.getVisitorsCount(),
    visitor_count: tracker.profileVisitorCount,
    new_visitors_count: tracker.db.getNewVisitorsCount(tracker.getActiveAccount()),
    history_sync: tracker.getVisitorSyncStatus()
  });
});

app.post('/visitors/mark_seen', (req, res) => {
  tracker.markVisitorsSeen();
  sendJson(res, { ok: true, new_visitors_count: 0 });
});

app.get('/faves', (req, res) => {
  const { direction, search, request_status } = req.query;
  const dir = direction === 'sent' || direction === 'received' ? direction : null;
  const requestStatus = request_status === 'pending' || request_status === 'confirmed' ? request_status : null;
  const faves = tracker.getFavesForApi(dir, search || null, { requestStatus });
  applyAvatarUrls(faves, ['user_id'], tracker.getCurrentAvatarMap());
  const accountToken = tracker.getActiveAccount();
  const counts = {
    my_faves: tracker.db.getFavesCount(accountToken, 'sent'),
    faved_me: tracker.db.getFavesCount(accountToken, 'received'),
    incoming_requests: tracker.db.getFaves(accountToken, 'received', null, { requestStatus: 'pending' }).length,
    outgoing_requests: tracker.db.getFaves(accountToken, 'sent', null, { requestStatus: 'pending' }).length,
  };
  sendJson(res, {
    faves,
    total: faves.length,
    counts,
    event_stats: tracker.getFaveEventStats(),
    direction: dir,
  });
});

app.get('/fave_events', (req, res) => {
  const { direction, event_type, search, limit, offset } = req.query;
  const result = tracker.getFaveEvents({
    direction: direction === 'received' || direction === 'sent' ? direction : null,
    eventType: event_type === 'faved' || event_type === 'unfaved' ? event_type : null,
    search: search || null,
    limit: parseInt(limit, 10) || 150,
    offset: parseInt(offset, 10) || 0,
  });
  applyAvatarUrls(result.events, ['user_id'], tracker.getCurrentAvatarMap());
  sendJson(res, result);
});

app.post('/load_faves', (req, res) => {
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'WebSocket not connected. Please connect first.' }, 503);
  }
  tracker.fetchFaves();
  sendJson(res, { result: 'faves_load_requested' });
});

// ---- Wakie-native fave actions (#13) ----
app.post('/faves/add', async (req, res) => {
  const { user_id } = req.body || {};
  if (!user_id) return sendJson(res, { ok: false, error: 'user_id_required' }, 400);
  try {
    const result = await tracker.faveUser(user_id);
    sendJson(res, result, result.ok ? 200 : 400);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'request_failed' }, 500);
  }
});

app.post('/faves/remove', async (req, res) => {
  const { user_id } = req.body || {};
  if (!user_id) return sendJson(res, { ok: false, error: 'user_id_required' }, 400);
  try {
    const result = await tracker.unfaveUser(user_id);
    sendJson(res, result, result.ok ? 200 : 400);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'request_failed' }, 500);
  }
});

app.post('/faves/confirm', async (req, res) => {
  const { user_id } = req.body || {};
  if (!user_id) return sendJson(res, { ok: false, error: 'user_id_required' }, 400);
  try {
    const result = await tracker.confirmFaveRequest(user_id);
    sendJson(res, result, result.ok ? 200 : 400);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'request_failed' }, 500);
  }
});

app.post('/faves/decline', async (req, res) => {
  const { user_id } = req.body || {};
  if (!user_id) return sendJson(res, { ok: false, error: 'user_id_required' }, 400);
  try {
    const result = await tracker.declineFaveRequest(user_id);
    sendJson(res, result, result.ok ? 200 : 400);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'request_failed' }, 500);
  }
});

// Mention candidates (user.mention.get_list) for @autocomplete in composers
app.get('/mention_users', async (req, res) => {
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'offline', message: 'Connect to Wakie first.' }, 503);
  }
  try {
    const result = await tracker.apiRequest('user.mention.get_list', {}, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    const users = Array.isArray(result.content) ? result.content : (result.content?.items || []);
    sendJson(res, { users });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

app.get('/faves/search', async (req, res) => {
  const { q } = req.query;
  try {
    const result = await tracker.findFaved(q || '');
    if (result.ok) applyAvatarUrls(result.faves || [], ['user_id'], tracker.getCurrentAvatarMap());
    sendJson(res, result, result.ok ? 200 : 400);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'request_failed' }, 500);
  }
});

// ---- Own privacy settings (#13) ----
app.get('/own_settings', (req, res) => {
  const profile = tracker.getProfile();
  sendJson(res, {
    ok: true,
    settings: profile?.settings || null,
    is_private: profile?.is_private ?? null,
    is_chat_allowed: profile?.is_chat_allowed ?? null,
    show: profile?.show || null,
  });
});

app.post('/own_settings/update', async (req, res) => {
  const { settings } = req.body || {};
  if (!settings || typeof settings !== 'object') {
    return sendJson(res, { ok: false, error: 'settings_object_required' }, 400);
  }
  try {
    const result = await tracker.updateOwnSettings(settings);
    sendJson(res, result, result.ok ? 200 : 400);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'request_failed' }, 500);
  }
});

app.get('/notifications', (req, res) => {
  const { type, status, search, limit, offset } = req.query;
  const notifications = tracker.getNotifications({
    type: type || null,
    status: status || null,
    search: search || null,
    limit: parseInt(limit) || 100,
    offset: parseInt(offset) || 0,
  });
  applyAvatarUrls(notifications, ['author_id'], tracker.getCurrentAvatarMap());
  sendJson(res, {
    notifications,
    total: notifications.length,
    stats: tracker.getNotificationStats(),
  });
});

// #13/32: mark notifications read on Wakie (activity.mark_read) + locally.
app.post('/notifications/mark_read', async (req, res) => {
  const { ids } = req.body || {};
  try {
    const result = await tracker.markNotificationsRead(Array.isArray(ids) && ids.length ? ids : null);
    sendJson(res, { ok: true, ...result, stats: tracker.getNotificationStats() });
  } catch (e) {
    sendJson(res, { ok: false, error: e.code || 'request_failed', message: e.message }, 500);
  }
});

app.post('/load_notifications', async (req, res) => {
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { ok: false, error: 'offline', message: 'WebSocket not connected. Please connect first.' }, 503);
  }
  try {
    const result = await tracker.fetchNotifications();
    if (!result.ok) {
      const status = result.error === 'offline' || result.error === 'no_account' ? 503 : 500;
      return sendJson(res, result, status);
    }
    const notifications = tracker.getNotifications({ limit: 100 });
    applyAvatarUrls(notifications, ['author_id'], tracker.getCurrentAvatarMap());
    sendJson(res, { ...result, notifications, stats: tracker.getNotificationStats() });
  } catch (err) {
    sendJson(res, { ok: false, error: err.code || 'request_failed', message: err.message }, 500);
  }
});

// ==================== Watch users & activity feed (ADDON) ====================

app.get('/watch_users', (req, res) => {
  const users = tracker.getWatchUsers(true);
  applyAvatarUrls(users, ['user_id'], tracker.getCurrentAvatarMap());
  const stats = tracker.getWatchStats();
  sendJson(res, {
    users,
    total: users.length,
    stats,
    sync: tracker.getWatchSyncStatus(),
  });
});

app.get('/watch_status', (req, res) => {
  const { user_id } = req.query;
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  const watched = tracker.getWatchUser(user_id);
  sendJson(res, {
    user_id,
    watching: Boolean(watched && watched.is_active),
    watched_user: watched || null,
    stats: tracker.getWatchStats(),
  });
});

app.post('/watch_users', (req, res) => {
  const { user_id, watch = true, name, avatar_url } = req.body || {};
  if (!user_id) return sendJson(res, { error: 'user_id required', message: 'user_id required' }, 400);
  const result = tracker.setWatchUser(user_id, Boolean(watch), { name, avatar_url });
  if (!result || result.ok === false) {
    return sendJson(res, result || { error: 'watch_failed' }, 400);
  }
  sendJson(res, {
    ok: true,
    user_id,
    watching: Boolean(watch),
    watched_user: result,
    stats: result.stats,
    sync_started: Boolean(watch && tracker.isConnected),
    sync: tracker.getWatchSyncStatus(),
  });
});

app.post('/watch_users/sync', async (req, res) => {
  const { user_id } = req.body || {};
  try {
    const result = await tracker.syncWatchUsers({ userId: user_id || null, force: true });
    sendJson(res, {
      ...result,
      stats: tracker.getWatchStats(),
      sync: tracker.getWatchSyncStatus(),
    }, result.ok ? 200 : (result.error === 'offline' ? 503 : 400));
  } catch (e) {
    sendJson(res, { ok: false, error: e.code || 'request_failed', message: e.message }, 500);
  }
});

app.get('/watch_feed', (req, res) => {
  const { user_id, type, search, limit, offset } = req.query;
  const result = tracker.getWatchFeed({
    userId: user_id || null,
    type: type || null,
    search: search || null,
    limit: parseInt(limit, 10) || 100,
    offset: parseInt(offset, 10) || 0,
  });
  applyAvatarUrls(result.activities || [], ['user_id'], tracker.getCurrentAvatarMap());
  sendJson(res, {
    activities: result.activities || [],
    total: result.total || 0,
    stats: tracker.getWatchStats(),
    sync: tracker.getWatchSyncStatus(),
  });
});

// ==================== Scheduled posts ====================

app.get('/scheduled_posts', (req, res) => {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return sendJson(res, { error: 'No active account' }, 400);
  const { status } = req.query;
  const posts = tracker.db.listScheduledPosts(accountToken, status || null);
  sendJson(res, { posts, counts: tracker.db.getScheduledPostCounts(accountToken) });
});

app.post('/scheduled_posts', (req, res) => {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return sendJson(res, { error: 'No active account' }, 400);
  const { title, scheduled_at } = req.body || {};
  const text = typeof title === 'string' ? title.trim() : '';
  if (text.length < 10) {
    return sendJson(res, { error: 'title_too_short', message: 'Post must be at least 10 characters.' }, 400);
  }
  const when = tracker.db._coerceScheduledTimestamp(scheduled_at);
  if (!when) {
    return sendJson(res, { error: 'invalid_timestamp', message: 'A valid scheduled time is required.' }, 400);
  }
  const post = tracker.db.createScheduledPost(accountToken, { title: text, scheduled_at: when, source: 'manual' });
  if (!post) return sendJson(res, { error: 'create_failed' }, 500);
  sendJson(res, { ok: true, post, counts: tracker.db.getScheduledPostCounts(accountToken) });
});

app.post('/scheduled_posts/update', (req, res) => {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return sendJson(res, { error: 'No active account' }, 400);
  const { id, title, scheduled_at } = req.body || {};
  if (!id) return sendJson(res, { error: 'id required' }, 400);
  if (title !== undefined && String(title).trim().length < 10) {
    return sendJson(res, { error: 'title_too_short', message: 'Post must be at least 10 characters.' }, 400);
  }
  const post = tracker.db.updateScheduledPost(accountToken, id, { title, scheduled_at });
  if (!post) return sendJson(res, { error: 'not_found' }, 404);
  sendJson(res, { ok: true, post, counts: tracker.db.getScheduledPostCounts(accountToken) });
});

app.post('/scheduled_posts/cancel', (req, res) => {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return sendJson(res, { error: 'No active account' }, 400);
  const { id } = req.body || {};
  if (!id) return sendJson(res, { error: 'id required' }, 400);
  const post = tracker.db.cancelScheduledPost(accountToken, id);
  if (!post) return sendJson(res, { error: 'not_found' }, 404);
  sendJson(res, { ok: true, post, counts: tracker.db.getScheduledPostCounts(accountToken) });
});

app.post('/scheduled_posts/delete', (req, res) => {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return sendJson(res, { error: 'No active account' }, 400);
  const { id } = req.body || {};
  if (!id) return sendJson(res, { error: 'id required' }, 400);
  tracker.db.deleteScheduledPost(accountToken, id);
  sendJson(res, { ok: true, counts: tracker.db.getScheduledPostCounts(accountToken) });
});

app.post('/scheduled_posts/import', (req, res) => {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return sendJson(res, { error: 'No active account' }, 400);
  const body = req.body;
  const items = Array.isArray(body) ? body : (Array.isArray(body?.posts) ? body.posts : null);
  if (!items) {
    return sendJson(res, { error: 'invalid_body', message: 'Send an array of posts or { posts: [...] }.' }, 400);
  }
  const result = tracker.db.importScheduledPosts(accountToken, items, 'import');
  sendJson(res, {
    ok: true,
    imported: result.imported,
    errors: result.errors,
    counts: tracker.db.getScheduledPostCounts(accountToken),
  });
});

app.post('/load_visitors', (req, res) => {
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'WebSocket not connected. Please connect first.' }, 503);
  }
  const { limit, is_reset } = req.body || {};
  tracker.fetchVisitors(limit || 100, Boolean(is_reset));
  tracker.fetchOwnProfile();
  sendJson(res, { result: 'visitors_load_requested', history_sync: tracker.getVisitorSyncStatus() });
});

app.post('/load_user_topics', (req, res) => {
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'WebSocket not connected. Please connect first.' }, 503);
  }
  const { user_id, last_id, limit, force } = req.body || {};
  if (!user_id) {
    return sendJson(res, { error: 'user_id required' }, 400);
  }
  const r = tracker.fetchUserTopics(user_id, last_id || null, limit || 20, { force: Boolean(force) });
  if (r && r.ok === false) return sendJson(res, r, apiErrorStatus(r));
  sendJson(res, { result: 'user_topics_requested', user_id });
});

app.get('/download_image', async (req, res) => {
  const { url, name } = req.query;
  if (!url || typeof url !== 'string' || (!url.startsWith('https://') && !url.startsWith('http://'))) {
    return sendJson(res, { error: 'Valid http/https url required' }, 400);
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      return sendJson(res, { error: `Upstream returned HTTP ${response.status}` }, 502);
    }
    const contentType = response.headers.get('content-type') || 'image/jpeg';
    const ext = contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : contentType.includes('gif') ? 'gif' : 'jpg';
    const safeName = (typeof name === 'string' && name.trim()
      ? name.trim().replace(/[^a-zA-Z0-9._-]+/g, '_')
      : `wakie_image_${Date.now()}`) + (String(name || '').match(/\.(png|jpe?g|webp|gif)$/i) ? '' : `.${ext}`);

    const arrayBuffer = await response.arrayBuffer();
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
    res.send(Buffer.from(arrayBuffer));
  } catch (err) {
    sendJson(res, { error: err.message }, 500);
  }
});

app.get('/accounts', (req, res) => {
  const accounts = tracker.db.getAppAccounts();
  sendJson(res, { accounts, active_token: tracker.getActiveAccount() });
});

app.get('/active_account', (req, res) => {
  const token = tracker.getActiveAccount();
  let account = null;

  if (token) {
    const accounts = tracker.db.getAppAccounts();
    for (const acc of accounts) {
      if (acc.token === token) {
        account = acc;
        break;
      }
    }
  }

  sendJson(res, { active_token: token, account });
});

app.get('/chats', (req, res) => {
  const { limit, offset, search } = req.query;
  const limitVal = parseInt(limit) || 100;
  const offsetVal = parseInt(offset) || 0;

  const chats = tracker.getChatsForApi(limitVal, offsetVal, search || null);
  applyAvatarUrls(chats, ['other_user_id', 'user_id'], tracker.getCurrentAvatarMap());
  const total = tracker.getChatsCount(search || null);

  sendJson(res, { chats, total, has_more: offsetVal + chats.length < total, oldest_id: tracker.getOldestChatId() });
});

app.get('/chat_messages', (req, res) => {
  const { chat_id, limit, offset, search, images_only } = req.query;

  if (!chat_id) {
    return sendJson(res, { error: 'chat_id required' }, 400);
  }

  const limitVal = parseInt(limit) || 50;
  const offsetVal = parseInt(offset) || 0;
  const imagesOnly = images_only === 'true' || images_only === '1';

  const messages = tracker.getMessagesForApi(
    chat_id,
    limitVal,
    offsetVal,
    search || null,
    imagesOnly
  );

  const total = tracker.getMessagesCount(chat_id, search || null, imagesOnly);

  sendJson(res, { messages, total, has_more: offsetVal + messages.length < total, oldest_id: tracker.getOldestMessageId(chat_id) });
});

app.get('/chat_images', (req, res) => {
  const { limit, offset, search, chat_id } = req.query;
  const limitVal = parseInt(limit) || 100;
  const offsetVal = parseInt(offset) || 0;

  const images = tracker.getChatImagesForApi(limitVal, offsetVal, search || null, chat_id || null);
  const totalMessages = tracker.getChatImagesCount(search || null, chat_id || null);

  sendJson(res, {
    images,
    total: totalMessages,
    has_more: offsetVal + limitVal < totalMessages
  });
});

app.get('/settings', (req, res) => {
  sendJson(res, tracker.db.getAllSettings());
});

// Storage & cache usage breakdown (#31): on-disk sizes for the DB, avatar cache
// and export files, plus per-table row counts so users can see what fills the DB.
function walkDirStats(rootDir) {
  let files = 0;
  let bytes = 0;
  const stack = [path.resolve(rootDir)];
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (e) {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.isFile()) {
        try {
          const st = fs.statSync(full);
          files += 1;
          bytes += st.size;
        } catch (e) {
          /* file vanished mid-walk; ignore */
        }
      }
    }
  }
  return { files, bytes };
}

function humanBytes(n) {
  if (!Number.isFinite(n)) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let v = n;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024;
    u += 1;
  }
  return `${v >= 10 || u === 0 ? Math.round(v) : v.toFixed(1)} ${units[u]}`;
}

const STORAGE_TABLES = [
  'topics', 'comments', 'messages', 'chats', 'users', 'user_profiles',
  'visitors', 'faves', 'notifications', 'watch_activities', 'watch_sessions',
  'avatar_history', 'username_history', 'bio_history', 'keyword_alert_hits',
  'topic_bookmarks', 'user_notes', 'fave_events', 'scheduled_posts',
];

app.get('/storage_stats', (req, res) => {
  try {
    const dbPath = tracker.db.dbPath;
    let dbBytes = 0;
    try {
      dbBytes = fs.statSync(dbPath).size;
    } catch (e) {
      /* DB file may not exist yet */
    }

    const avatars = walkDirStats(avatarManager.AVATAR_DIR);
    const exportsDir = path.join(__dirname, '..', 'exports');
    const exportsStats = fs.existsSync(exportsDir) ? walkDirStats(exportsDir) : { files: 0, bytes: 0 };

    const backupsStats = fs.existsSync(dbManager.BACKUPS_DIR) ? walkDirStats(dbManager.BACKUPS_DIR) : { files: 0, bytes: 0 };

    const tables = {};
    for (const t of STORAGE_TABLES) {
      try {
        const rows = tracker.db._queryAll(`SELECT COUNT(*) AS c FROM ${t}`);
        tables[t] = rows && rows[0] ? Number(rows[0].c) : 0;
      } catch (e) {
        tables[t] = null; // table not present for this schema
      }
    }

    sendJson(res, {
      database: { path: path.basename(dbPath), bytes: dbBytes, human: humanBytes(dbBytes) },
      avatars: {
        dir: path.basename(avatarManager.AVATAR_DIR),
        files: avatars.files,
        bytes: avatars.bytes,
        human: humanBytes(avatars.bytes),
      },
      exports: {
        files: exportsStats.files,
        bytes: exportsStats.bytes,
        human: humanBytes(exportsStats.bytes),
      },
      backups: {
        files: backupsStats.files,
        bytes: backupsStats.bytes,
        human: humanBytes(backupsStats.bytes),
      },
      total_bytes: dbBytes + avatars.bytes + exportsStats.bytes + backupsStats.bytes,
      total_human: humanBytes(dbBytes + avatars.bytes + exportsStats.bytes + backupsStats.bytes),
      tables,
      generated_at: new Date().toISOString(),
    });
  } catch (e) {
    sendJson(res, { error: e.message || 'storage_stats_failed' }, 500);
  }
});

// ==================== Database & Backup Manager ====================

app.get('/databases', (req, res) => {
  try {
    tracker.db._save();
    const overview = dbManager.listAllDatabasesAndBackups(tracker.db.dbPath, avatarManager.AVATAR_DIR);
    sendJson(res, {
      ok: true,
      ...overview,
      connected: tracker.isConnected,
      mode: tracker.isConnected ? 'online' : 'offline',
    });
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'list_databases_failed' }, 500);
  }
});

app.get('/database/export', (req, res) => {
  try {
    const { target, include_avatars } = req.query || {};
    const includeAvatars = include_avatars === '1' || include_avatars === 'true';
    tracker.db._save();

    let targetAbs = tracker.db.dbPath;
    if (target) {
      const resolved = dbManager.resolveAllowedPath(target, { allowZip: true, allowRoot: true });
      if (!resolved || !fs.existsSync(resolved)) {
        return sendJson(res, { ok: false, error: 'database_not_found' }, 404);
      }
      targetAbs = resolved;
    }

    const ext = path.extname(targetAbs).toLowerCase();
    if (ext === '.zip') {
      res.setHeader('Content-Disposition', `attachment; filename="${path.basename(targetAbs)}"`);
      res.setHeader('Content-Type', 'application/zip');
      return res.sendFile(targetAbs);
    }

    const base = path.basename(targetAbs, path.extname(targetAbs));
    if (includeAvatars) {
      const { buffer } = dbManager.buildBundleBufferForDb(targetAbs, avatarManager.AVATAR_DIR);
      const outName = `${base}_with_avatars.zip`;
      res.setHeader('Content-Disposition', `attachment; filename="${outName}"`);
      res.setHeader('Content-Type', 'application/zip');
      return res.send(buffer);
    }

    res.setHeader('Content-Disposition', `attachment; filename="${path.basename(targetAbs)}"`);
    res.setHeader('Content-Type', 'application/octet-stream');
    return res.sendFile(targetAbs);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'export_failed' }, 500);
  }
});

app.post('/database/backup', (req, res) => {
  try {
    const { label = '', include_avatars = false } = req.body || {};
    tracker.db._save();
    const result = dbManager.takeBackup(tracker.db.dbPath, avatarManager.AVATAR_DIR, {
      label,
      includeAvatars: Boolean(include_avatars),
    });
    const overview = dbManager.listAllDatabasesAndBackups(tracker.db.dbPath, avatarManager.AVATAR_DIR);
    sendJson(res, { ...result, ...overview });
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'backup_failed' }, 500);
  }
});

app.post('/database/create', async (req, res) => {
  try {
    const { name, switch_to = false } = req.body || {};
    const safe = dbManager.safeName(name, '');
    if (!safe) return sendJson(res, { ok: false, error: 'Valid database name is required' }, 400);

    dbManager.ensureStorageDirs();
    const destAbs = path.join(dbManager.DATABASES_DIR, `${safe}.db`);
    if (fs.existsSync(destAbs)) {
      return sendJson(res, { ok: false, error: `Database "${safe}.db" already exists` }, 409);
    }

    const WakieDB = require('./database');
    const freshDb = new WakieDB(destAbs);
    await freshDb.initPromise;
    freshDb.close();

    if (switch_to) {
      await tracker.switchDatabase(destAbs);
    }
    const overview = dbManager.listAllDatabasesAndBackups(tracker.db.dbPath, avatarManager.AVATAR_DIR);
    sendJson(res, {
      ok: true,
      created: `${safe}.db`,
      connected: tracker.isConnected,
      mode: tracker.isConnected ? 'online' : 'offline',
      ...overview,
    });
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'create_db_failed' }, 500);
  }
});

app.post('/database/switch', async (req, res) => {
  try {
    const { id, rel_path } = req.body || {};
    const targetRel = id || rel_path;
    const targetAbs = dbManager.resolveAllowedPath(targetRel, { allowZip: false, allowRoot: true });
    if (!targetAbs || !fs.existsSync(targetAbs)) {
      return sendJson(res, { ok: false, error: 'Database file not found' }, 404);
    }
    if (!dbManager.isValidSqliteFile(targetAbs)) {
      return sendJson(res, { ok: false, error: 'File is not a valid SQLite database' }, 400);
    }
    const switchResult = await tracker.switchDatabase(targetAbs);
    const overview = dbManager.listAllDatabasesAndBackups(tracker.db.dbPath, avatarManager.AVATAR_DIR);
    sendJson(res, {
      ...switchResult,
      connected: tracker.isConnected,
      mode: tracker.isConnected ? 'online' : 'offline',
      ...overview,
    });
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'switch_db_failed' }, 500);
  }
});

app.post('/database/restore', async (req, res) => {
  try {
    const { id, rel_path, restore_avatars = true, mode = 'replace' } = req.body || {};
    const srcAbs = dbManager.resolveAllowedPath(id || rel_path, { allowZip: true, allowRoot: false });
    if (!srcAbs || !fs.existsSync(srcAbs)) {
      return sendJson(res, { ok: false, error: 'Backup file not found' }, 404);
    }

    tracker.db._save();
    let safetyBackup = null;
    if (mode === 'replace') {
      safetyBackup = dbManager.takeBackup(tracker.db.dbPath, avatarManager.AVATAR_DIR, {
        label: 'pre_restore_auto',
        includeAvatars: false,
      });
    }

    const ext = path.extname(srcAbs).toLowerCase();
    let avatarsRestored = { files_restored: 0, bytes_restored: 0 };

    if (ext === '.zip') {
      const zipBuf = fs.readFileSync(srcAbs);
      const { dbEntry, allEntries } = dbManager.extractZipBackupPayload(zipBuf);
      if (mode === 'save') {
        dbManager.ensureStorageDirs();
        const destName = `${dbManager.safeName(path.basename(srcAbs, '.zip'), 'restored')}.db`;
        const destAbs = path.join(dbManager.DATABASES_DIR, destName);
        fs.writeFileSync(destAbs, dbEntry.data);
        await tracker.switchDatabase(destAbs);
      } else {
        const activeAbs = tracker.db.dbPath;
        if (tracker.isConnected || tracker.ws) tracker.disconnect();
        tracker.db.close();
        fs.writeFileSync(activeAbs, dbEntry.data);
        if (restore_avatars) {
          avatarsRestored = dbManager.safeRestoreAvatarsFromZipEntries(allEntries, avatarManager.AVATAR_DIR);
        }
        await tracker.switchDatabase(activeAbs);
      }
    } else {
      if (!dbManager.isValidSqliteFile(srcAbs)) {
        return sendJson(res, { ok: false, error: 'Backup is not a valid SQLite database' }, 400);
      }
      if (mode === 'save') {
        await tracker.switchDatabase(srcAbs);
      } else {
        const activeAbs = tracker.db.dbPath;
        if (path.resolve(srcAbs) !== path.resolve(activeAbs)) {
          if (tracker.isConnected || tracker.ws) tracker.disconnect();
          tracker.db.close();
          fs.copyFileSync(srcAbs, activeAbs);
          await tracker.switchDatabase(activeAbs);
        }
      }
    }

    const overview = dbManager.listAllDatabasesAndBackups(tracker.db.dbPath, avatarManager.AVATAR_DIR);
    sendJson(res, {
      ok: true,
      safety_backup: safetyBackup?.filename || null,
      avatars_restored: avatarsRestored,
      ...overview,
    });
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'restore_failed' }, 500);
  }
});

app.post('/database/import', express.raw({ type: '*/*', limit: '512mb' }), async (req, res) => {
  try {
    const {
      filename = 'imported.db',
      mode = 'save',
      switch_after = '0',
      restore_avatars = '1',
    } = req.query || {};

    const rawBuf = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
    if (!rawBuf.length) {
      return sendJson(res, { ok: false, error: 'Empty file uploaded' }, 400);
    }

    const isZip = rawBuf.length >= 4 && rawBuf.readUInt32LE(0) === 0x04034b50;
    let dbBuffer = rawBuf;
    let allZipEntries = [];
    let suggestedDbBase = dbManager.safeName(filename, 'imported_db');

    if (isZip) {
      const parsed = dbManager.extractZipBackupPayload(rawBuf);
      dbBuffer = parsed.dbEntry.data;
      allZipEntries = parsed.allEntries;
      suggestedDbBase = dbManager.safeName(path.basename(filename, '.zip'), 'imported_bundle');
    } else if (!dbManager.isValidSqliteBuffer(rawBuf)) {
      return sendJson(res, { ok: false, error: 'Uploaded file is not a valid SQLite (.db) or ZIP bundle' }, 400);
    }

    tracker.db._save();
    let safetyBackup = null;
    let avatarsRestored = { files_restored: 0, bytes_restored: 0 };
    let savedRelPath = '';

    if (mode === 'replace') {
      safetyBackup = dbManager.takeBackup(tracker.db.dbPath, avatarManager.AVATAR_DIR, {
        label: 'pre_import_auto',
        includeAvatars: false,
      });
      const activeAbs = tracker.db.dbPath;
      if (tracker.isConnected || tracker.ws) tracker.disconnect();
      tracker.db.close();
      fs.writeFileSync(activeAbs, dbBuffer);
      if (isZip && (restore_avatars === '1' || restore_avatars === 'true')) {
        avatarsRestored = dbManager.safeRestoreAvatarsFromZipEntries(allZipEntries, avatarManager.AVATAR_DIR);
      }
      await tracker.switchDatabase(activeAbs);
      savedRelPath = path.relative(dbManager.BACK_DIR, activeAbs).replace(/\\/g, '/');
    } else {
      dbManager.ensureStorageDirs();
      let destAbs = path.join(dbManager.DATABASES_DIR, `${suggestedDbBase}.db`);
      if (fs.existsSync(destAbs)) {
        destAbs = path.join(dbManager.DATABASES_DIR, `${suggestedDbBase}_${Date.now()}.db`);
      }
      fs.writeFileSync(destAbs, dbBuffer);
      if (isZip && (restore_avatars === '1' || restore_avatars === 'true')) {
        avatarsRestored = dbManager.safeRestoreAvatarsFromZipEntries(allZipEntries, avatarManager.AVATAR_DIR);
      }
      savedRelPath = path.relative(dbManager.BACK_DIR, destAbs).replace(/\\/g, '/');
      if (switch_after === '1' || switch_after === 'true') {
        await tracker.switchDatabase(destAbs);
      }
    }

    const overview = dbManager.listAllDatabasesAndBackups(tracker.db.dbPath, avatarManager.AVATAR_DIR);
    sendJson(res, {
      ok: true,
      saved_rel_path: savedRelPath,
      safety_backup: safetyBackup?.filename || null,
      avatars_restored: avatarsRestored,
      ...overview,
    });
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'import_failed' }, 500);
  }
});

app.post('/database/delete', (req, res) => {
  try {
    const { id, rel_path } = req.body || {};
    const targetAbs = dbManager.resolveAllowedPath(id || rel_path, { allowZip: true, allowRoot: false });
    if (!targetAbs || !fs.existsSync(targetAbs)) {
      return sendJson(res, { ok: false, error: 'Database or backup file not found in databases/ or backups/' }, 404);
    }
    if (path.resolve(targetAbs) === path.resolve(tracker.db.dbPath)) {
      return sendJson(res, { ok: false, error: 'Cannot delete the currently active database. Switch to another database first.' }, 400);
    }
    if (path.resolve(targetAbs) === path.resolve(dbManager.PRIMARY_DB_PATH)) {
      return sendJson(res, { ok: false, error: 'Cannot delete primary wakie_tracker.db' }, 400);
    }
    fs.unlinkSync(targetAbs);
    const overview = dbManager.listAllDatabasesAndBackups(tracker.db.dbPath, avatarManager.AVATAR_DIR);
    sendJson(res, { ok: true, deleted: id || rel_path, ...overview });
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'delete_failed' }, 500);
  }
});

// Online pattern / activity heatmap (#35): aggregates every timestamp we have
// observed for a user (DB last-seen, watch activities, avatar/username/bio
// changes, their topics/comments/messages) into an hour-of-day + weekday histogram.
app.get('/activity_pattern', (req, res) => {
  const userId = String(req.query.user_id || '').trim();
  if (!userId) return sendJson(res, { error: 'user_id required' }, 400);
  const token = tracker.getActiveAccount();

  const q = (sql, params) => {
    try {
      return tracker.db._queryAll(sql, params);
    } catch (e) {
      return [];
    }
  };

  const samples = [];
  const push = (rows, cols) => {
    for (const row of rows) {
      for (const col of cols) {
        const v = row[col];
        if (v) samples.push(String(v).replace(' ', 'T'));
      }
    }
  };

  push(q('SELECT last_seen FROM users WHERE account_token = ? AND user_id = ?', [token, userId]), ['last_seen']);
  push(
    q('SELECT activity_at FROM watch_activities WHERE account_token = ? AND user_id = ? LIMIT 5000', [token, userId]),
    ['activity_at']
  );
  push(
    q('SELECT first_seen, last_seen, downloaded_at FROM avatar_history WHERE account_token = ? AND user_id = ?', [token, userId]),
    ['first_seen', 'last_seen', 'downloaded_at']
  );
  push(
    q('SELECT first_seen, last_seen FROM username_history WHERE account_token = ? AND user_id = ?', [token, userId]),
    ['first_seen', 'last_seen']
  );
  push(
    q('SELECT first_seen, last_seen FROM bio_history WHERE account_token = ? AND user_id = ?', [token, userId]),
    ['first_seen', 'last_seen']
  );
  push(q('SELECT created_at FROM topics WHERE account_token = ? AND author_id = ? LIMIT 5000', [token, userId]), ['created_at']);
  push(q('SELECT created_at FROM comments WHERE account_token = ? AND author_id = ? LIMIT 5000', [token, userId]), ['created_at']);
  push(
    q("SELECT created_at, datetime(created_ts, 'unixepoch') AS ct FROM messages WHERE account_token = ? AND sender_id = ? LIMIT 5000", [token, userId]),
    ['created_at', 'ct']
  );
  push(q('SELECT fetched_at FROM user_profiles WHERE account_token = ? AND user_id = ? LIMIT 500', [token, userId]), ['fetched_at']);

  const hoursUtc = new Array(24).fill(0);
  const weekdaysUtc = new Array(7).fill(0);
  let earliest = null;
  let latest = null;
  let parsed = 0;

  for (const raw of samples) {
    const t = Date.parse(raw.endsWith('Z') || raw.includes('+') ? raw : `${raw}Z`);
    if (!Number.isFinite(t)) continue;
    parsed += 1;
    const d = new Date(t);
    hoursUtc[d.getUTCHours()] += 1;
    weekdaysUtc[d.getUTCDay()] += 1;
    if (earliest === null || t < earliest) earliest = t;
    if (latest === null || t > latest) latest = t;
  }

  sendJson(res, {
    user_id: userId,
    sample_count: parsed,
    hours_utc: hoursUtc,
    weekdays_utc: weekdaysUtc,
    earliest_sample: earliest ? new Date(earliest).toISOString() : null,
    latest_sample: latest ? new Date(latest).toISOString() : null,
    sources: {
      total_samples: samples.length,
      parsed,
    },
  });
});

// ============ Live WS feature endpoints (discovered via traffic capture) ============
// In-memory caches (these endpoints are live-only; they need a WS connection)
const liveCache = new Map();
function cacheGet(key, ttlMs) {
  const hit = liveCache.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return hit.data;
  return null;
}
function cacheSet(key, data) {
  liveCache.set(key, { at: Date.now(), data });
  return data;
}
const SLOW_TIMEOUT = 45000; // club/gift actions genuinely take 20-40s on Wakie

async function wsApi(res, action, content, opts = {}) {
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'offline', message: 'Connect to Wakie first.' }, 503);
  }
  try {
    const result = await tracker.apiRequest(action, content, opts.timeout || 20000);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || 'Wakie rejected the request.' }, 400);
    }
    return sendJson(res, result && result.content !== undefined ? result.content : result);
  } catch (e) {
    return sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
}

// #14 read receipts: mark a chat as read on Wakie
app.post('/chat/mark_read', async (req, res) => {
  const { chat_id } = req.body || {};
  if (!chat_id) return sendJson(res, { error: 'chat_id required' }, 400);
  if (!tracker.isConnected || !tracker.ws) {
    tracker.markChatReadLocal(chat_id);
    return sendJson(res, { ok: true, local_only: true, chat_unread_count: tracker.getChatUnreadCount() });
  }
  try {
    const result = await tracker.apiRequest('chat.mark_read', { chat_list: [chat_id] });
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    tracker.markChatReadLocal(chat_id);
    sendJson(res, { ok: true, response: result, chat_unread_count: tracker.getChatUnreadCount() });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// #14 hide a chat thread on Wakie (local DB history is kept)
app.post('/chat/hide', async (req, res) => {
  const { chat_id, hide = true } = req.body || {};
  if (!chat_id) return sendJson(res, { error: 'chat_id required' }, 400);
  await wsApi(res, 'chat.hide', { chat_list: [chat_id], ...(hide === false ? { hide: false } : {}) });
});

// ---- #14 Chat mechanics: send, delete message, requests, accept, delete/clear ----
app.post('/chat/send', async (req, res) => {
  const { chat_id, text, quote_id } = req.body || {};
  if (!chat_id) return sendJson(res, { error: 'chat_id required' }, 400);
  const trimmed = typeof text === 'string' ? text.trim() : '';
  if (!trimmed) return sendJson(res, { error: 'text required' }, 400);
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'offline', message: 'Connect to Wakie first.' }, 503);
  }
  try {
    const content = { id: chat_id, text: trimmed };
    if (quote_id) content.quote_id = quote_id;
    const result = await tracker.apiRequest('chat.message.send', content, 20000);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'send_failed', message: c.message || 'Wakie rejected the message.' }, 400);
    }
    // Store the sent message locally so it appears in the thread immediately.
    const msg = result && result.content !== undefined ? result.content : result;
    let stored = null;
    if (msg && typeof msg === 'object') {
      stored = chatModule.handleMessage(tracker, msg, { isRealtimePush: false });
    }
    sendJson(res, { ok: true, message: msg, stored });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

app.post('/chat/message_delete', async (req, res) => {
  const { chat_id, message_id } = req.body || {};
  if (!chat_id || !message_id) return sendJson(res, { error: 'chat_id and message_id required' }, 400);
  try {
    const result = await tracker.apiRequest('chat.message.remove', { id: chat_id, message_id }, 20000);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'delete_failed', message: c.message || '' }, 400);
    }
    // Tombstone locally too (deleted-message retention addon keeps the original).
    const accountToken = tracker.getActiveAccount();
    if (accountToken) tracker.db.markMessageDeleted(accountToken, String(message_id), new Date().toISOString());
    sendJson(res, { ok: true });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// Start a new chat / send a compliment request to locked chats (chat.request)
app.post('/chat/request', async (req, res) => {
  const { user_id, text } = req.body || {};
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'offline', message: 'Connect to Wakie first.' }, 503);
  }
  try {
    const content = { recipients: [user_id] };
    if (typeof text === 'string' && text.trim()) content.text = text.trim();
    const result = await tracker.apiRequest('chat.request', content, 20000);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || 'Wakie rejected the chat request.' }, 400);
    }
    const chat = result && result.content !== undefined ? result.content : result;
    if (chat && typeof chat === 'object' && chat.id) {
      chatModule.handleChat(tracker, chat);
    }
    sendJson(res, { ok: true, chat });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// Accept an incoming chat/compliment request (chat.accept)
app.post('/chat/accept', async (req, res) => {
  const { chat_id } = req.body || {};
  if (!chat_id) return sendJson(res, { error: 'chat_id required' }, 400);
  await wsApi(res, 'chat.accept', { id: chat_id });
});

// Delete chat thread(s) on Wakie (local history retained)
app.post('/chat/delete', async (req, res) => {
  const { chat_id } = req.body || {};
  if (!chat_id) return sendJson(res, { error: 'chat_id required' }, 400);
  await wsApi(res, 'chat.delete', { chat_list: [chat_id] });
});

// Clear messages of a thread on Wakie (local history retained)
app.post('/chat/clear', async (req, res) => {
  const { chat_id } = req.body || {};
  if (!chat_id) return sendJson(res, { error: 'chat_id required' }, 400);
  await wsApi(res, 'chat.clear', { id: chat_id });
});

// Users blocked specifically from chatting with you
app.get('/chat/blocked_list', async (req, res) => {
  await wsApi(res, 'chat.get_blocked_list', {});
});

app.post('/chat/unblock', async (req, res) => {
  const { user_id } = req.body || {};
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  await wsApi(res, 'chat.unblock', { user_id });
});

// #15 clubs: unified list (my clubs + browsable clubs). Slow on Wakie — cached 5 min.
app.get('/clubs', async (req, res) => {
  const key = 'clubs_unified';
  const cached = cacheGet(key, 5 * 60 * 1000);
  if (cached) return sendJson(res, { clubs: cached, cached: true });
  if (!tracker.isConnected) return sendJson(res, { error: 'offline', message: 'Connect to Wakie to browse clubs.' }, 503);
  try {
    const result = await tracker.apiRequest('club.get_unified_clubs_list', { direction: 'desc', limit: 40 }, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    const list = Array.isArray(result && result.content) ? result.content : [];
    cacheSet(key, list);
    sendJson(res, { clubs: list, cached: false });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// #15 single club detail (club.get is fast) + its group chats if available
app.get('/club_detail', async (req, res) => {
  const id = String(req.query.id || '').trim();
  if (!id) return sendJson(res, { error: 'id required' }, 400);
  const key = `club_${id}`;
  const cached = cacheGet(key, 60 * 1000);
  if (cached) return sendJson(res, { ...cached, cached: true });
  try {
    const detail = await tracker.apiRequest('club.get', { id }, 20000);
    if (detail && detail.ok === false) {
      const c = detail.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    let chats = null;
    try {
      const chatList = await tracker.apiRequest('club.chat.get_list', { id }, SLOW_TIMEOUT);
      if (chatList && chatList.ok !== false && Array.isArray(chatList.content)) chats = chatList.content;
    } catch (e) { /* optional */ }
    const payload = { club: detail && detail.content, club_chats: chats };
    cacheSet(key, payload);
    sendJson(res, { ...payload, cached: false });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// ---- #15 Clubs: members, join/leave, live airs ----
app.get('/club_members', async (req, res) => {
  const id = String(req.query.id || '').trim();
  const lastId = String(req.query.last_id || '').trim() || null;
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 50);
  if (!id) return sendJson(res, { error: 'id required' }, 400);
  try {
    const content = { club_id: id, direction: 'desc', limit };
    if (lastId) content.last_id = lastId;
    const result = await tracker.apiRequest('club.member.get_list', content, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    const items = Array.isArray(result.content) ? result.content : (result.content?.items || []);
    const last = items[items.length - 1];
    const nextCursor = last?.id || null;
    sendJson(res, { members: items, next_cursor: nextCursor, has_more: items.length >= limit });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

app.post('/club/join', async (req, res) => {
  const { club_id, answer } = req.body || {};
  if (!club_id) return sendJson(res, { error: 'club_id required' }, 400);
  try {
    const content = { club_id };
    if (typeof answer === 'string' && answer.trim()) content.answer = answer.trim();
    const result = await tracker.apiRequest('club.member.request', content, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { ok: false, error: c.error || 'request_failed', message: c.message || 'Wakie rejected the join request.' }, 400);
    }
    sendJson(res, { ok: true, result: result && result.content !== undefined ? result.content : result });
  } catch (e) {
    sendJson(res, { ok: false, error: e.code || 'request_failed', message: e.message }, 500);
  }
});

app.post('/club/leave', async (req, res) => {
  const { club_id } = req.body || {};
  if (!club_id) return sendJson(res, { error: 'club_id required' }, 400);
  try {
    const result = await tracker.apiRequest('club.member.remove', { club_id }, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { ok: false, error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    sendJson(res, { ok: true });
  } catch (e) {
    sendJson(res, { ok: false, error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// Live club voice airs (club.get_discovery_airs_list) — cached 60s
app.get('/club_airs', async (req, res) => {
  const cached = cacheGet('club_airs', 60 * 1000);
  if (cached) return sendJson(res, { ...cached, cached: true });
  try {
    const result = await tracker.apiRequest('club.get_discovery_airs_list', { direction: 'desc', limit: 20 }, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    const airs = Array.isArray(result.content) ? result.content : (result.content?.items || []);
    const payload = { airs };
    cacheSet('club_airs', payload);
    sendJson(res, { ...payload, cached: false });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// Live air state & permissions for one club (club.air.get)
app.get('/club_air_state', async (req, res) => {
  const id = String(req.query.id || '').trim();
  if (!id) return sendJson(res, { error: 'id required' }, 400);
  try {
    const result = await tracker.apiRequest('club.air.get', { club_id: id }, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    sendJson(res, { air: result && result.content });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// Subscribe the WS session to club update pushes (club.item.updated / club.air.updated)
app.post('/club/subscribe_events', async (req, res) => {
  const { club_ids } = req.body || {};
  if (!Array.isArray(club_ids) || club_ids.length === 0) {
    return sendJson(res, { error: 'club_ids array required' }, 400);
  }
  await wsApi(res, 'club.subscribe_club_events', { club_ids });
});

// #7 carousel: swipe-style discovery feed (topic cards)
app.get('/carousel', async (req, res) => {
  const key = 'carousel';
  const cached = cacheGet(key, 2 * 60 * 1000);
  if (cached) return sendJson(res, { cards: cached, cached: true });
  try {
    const result = await tracker.apiRequest('feed.carousel.load', {}, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    const cards = Array.isArray(result && result.content) ? result.content : [];
    cacheSet(key, cards);
    sendJson(res, { cards, cached: false });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// #7 ask the carousel for the next card after one is removed
app.post('/carousel/next', async (req, res) => {
  const { content_id, content_type = 'topic', reason = 'card_removed' } = req.body || {};
  if (!content_id) return sendJson(res, { error: 'content_id required' }, 400);
  await wsApi(res, 'feed.carousel.next', { content_id, content_type, reason });
});

// #18 gifts a user has received (plus their wishlist)
app.get('/gifts', async (req, res) => {
  const userId = String(req.query.user_id || tracker.selfUserId || '').trim();
  if (!userId) return sendJson(res, { error: 'user_id required' }, 400);
  const key = `gifts_${userId}`;
  const cached = cacheGet(key, 5 * 60 * 1000);
  if (cached) return sendJson(res, { ...cached, cached: true });
  try {
    const gifts = await tracker.apiRequest('paidfeatures.gifts.get_user_list', { user_id: userId }, SLOW_TIMEOUT);
    let wishlist = null;
    try {
      const wl = await tracker.apiRequest('paidfeatures.gifts.get_wishlist', { user_id: userId }, SLOW_TIMEOUT);
      if (wl && wl.ok !== false) wishlist = wl.content;
    } catch (e) { /* optional */ }
    if (gifts && gifts.ok === false) {
      const c = gifts.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    const payload = { user_id: userId, gifts: (gifts && gifts.content) || {}, wishlist };
    cacheSet(key, payload);
    sendJson(res, { ...payload, cached: false });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// #18 gifts store: coins balance (paidfeatures.get) + catalog (paidfeatures.gifts.get_list)
app.get('/gifts/store', async (req, res) => {
  const refresh = req.query.refresh === '1';
  const key = 'gifts_store';
  if (!refresh) {
    const cached = cacheGet(key, 5 * 60 * 1000);
    if (cached) return sendJson(res, { ...cached, cached: true });
  }
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'offline', message: 'Connect to Wakie first.' }, 503);
  }
  try {
    const store = await tracker.apiRequest('paidfeatures.get', {}, SLOW_TIMEOUT);
    if (store && store.ok === false) {
      const c = store.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    let catalog = [];
    try {
      const list = await tracker.apiRequest('paidfeatures.gifts.get_list', {}, SLOW_TIMEOUT);
      if (list && list.ok !== false) catalog = Array.isArray(list.content) ? list.content : [];
    } catch (e) { /* catalog is optional */ }
    const content = (store && store.content) || {};
    const payload = {
      coins_balance: content.coins_balance ?? null,
      active_sub: content.active_sub || null,
      special_offer: content.special_offer || null,
      catalog,
    };
    cacheSet(key, payload);
    sendJson(res, { ...payload, cached: false });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// #18 send a virtual gift (paidfeatures.gifts.send)
app.post('/gifts/send', async (req, res) => {
  const { user_id, gift_id } = req.body || {};
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  if (!gift_id) return sendJson(res, { error: 'gift_id required' }, 400);
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'offline', message: 'Connect to Wakie first.' }, 503);
  }
  try {
    const result = await tracker.apiRequest('paidfeatures.gifts.send', { user_id, gift_id }, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || 'Wakie rejected the gift.' }, 400);
    }
    // Invalidate cached store/coins balance + recipient gift list so they refetch.
    liveCache.delete('gifts_store');
    liveCache.delete(`gifts_${user_id}`);
    sendJson(res, { ok: true, response: (result && result.content) !== undefined ? result.content : result });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});


// #17 block / unblock a user (Wakie-side)
app.post('/user/block', async (req, res) => {
  const { user_id } = req.body || {};
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  await wsApi(res, 'user.block', { id: user_id });
});
app.post('/user/unblock', async (req, res) => {
  const { user_id } = req.body || {};
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  await wsApi(res, 'user.unblock', { id: user_id });
});

// #17 blocked users list (profile-level, user.get_blocked_list)
app.get('/user/blocked_list', async (req, res) => {
  try {
    const result = await tracker.getBlockedUsers();
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    const users = (result.blocked_users || []).map((item) => ({
      id: item.id,
      created: item.created,
      ...(item.user || {}),
    }));
    applyAvatarUrls(users, ['id', 'user_id'], tracker.getCurrentAvatarMap());
    sendJson(res, { ok: true, blocked_users: users });
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

// #17 reports: topic / user / club chat message (real WS actions from captured traffic)
app.post('/topics/report', async (req, res) => {
  const { topic_id, reason, text } = req.body || {};
  try {
    const result = await tracker.reportTopic(topic_id, reason || 'other', text || '');
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    sendJson(res, result);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.post('/users/report', async (req, res) => {
  const { user_id, reason, text, content_type } = req.body || {};
  try {
    const result = await tracker.reportUser(user_id, reason || 'other', text || '', content_type || 'username');
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    sendJson(res, result);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.post('/clubs/report_chat_message', async (req, res) => {
  const { club_id, message_id, reason, text } = req.body || {};
  if (!message_id) return sendJson(res, { error: 'message_id required' }, 400);
  try {
    const result = await tracker.reportClubChatMessage(club_id, message_id, reason || 'other', text || '');
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    sendJson(res, result);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

// #17 local hidden-users feed filter
app.get('/hidden_users', async (req, res) => {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return sendJson(res, { hidden_users: [] });
  const users = tracker.db.getHiddenUsers(accountToken).map((u) => ({
    user_id: u.user_id,
    name: u.name,
    avatar_url: u.avatar_url,
    hidden_at: u.hidden_at,
  }));
  applyAvatarUrls(users, ['user_id'], tracker.getCurrentAvatarMap());
  sendJson(res, { ok: true, hidden_users: users, hidden_count: users.length });
});

app.post('/hidden_users/toggle', async (req, res) => {
  const { user_id, name, avatar_url, hide } = req.body || {};
  if (!user_id) return sendJson(res, { error: 'user_id required' }, 400);
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return sendJson(res, { error: 'no_account' }, 400);
  const result = tracker.db.setHiddenUser(accountToken, user_id, name || null, avatar_url || null, hide !== false);
  sendJson(res, result);
});


// #5 "Let's talk" requests list
app.get('/talk_requests', async (req, res) => {
  const key = 'talk_requests';
  const cached = cacheGet(key, 60 * 1000);
  if (cached) return sendJson(res, { requests: cached, cached: true });
  try {
    const result = await tracker.apiRequest('talk.request.get_list', {}, SLOW_TIMEOUT);
    if (result && result.ok === false) {
      const c = result.content || {};
      return sendJson(res, { error: c.error || 'request_failed', message: c.message || '' }, 400);
    }
    const list = Array.isArray(result && result.content) ? result.content : [];
    cacheSet(key, list);
    sendJson(res, { requests: list, cached: false });
  } catch (e) {
    sendJson(res, { error: e.code || 'request_failed', message: e.message }, 500);
  }
});

// Sync queue & rate-limit guard (#25)
app.get('/sync_queue', (req, res) => {
  sendJson(res, {
    paused: tracker.isSyncPaused(),
    min_interval_ms: tracker.getRateLimitMs(),
    pending_ws_requests: tracker.pendingApiRequests ? tracker.pendingApiRequests.size : 0,
  });
});

app.post('/sync_queue', (req, res) => {
  const { paused, min_interval_ms } = req.body || {};
  const result = { paused: tracker.isSyncPaused(), min_interval_ms: tracker.getRateLimitMs() };
  if (paused !== undefined) result.paused = tracker.setSyncPaused(Boolean(paused));
  if (min_interval_ms !== undefined) result.min_interval_ms = tracker.setRateLimitMs(min_interval_ms);
  sendJson(res, result);
});

app.get('/api_failures', (req, res) => {
  const failures = tracker.getFailedApiLog();
  sendJson(res, { failures, count: failures.length });
});

app.post('/api_failures/clear', (req, res) => {
  tracker.clearFailedApiLog();
  sendJson(res, { result: 'cleared', failures: [], count: 0 });
});

app.get('/config', (req, res) => {
  const activeToken = tracker.getActiveAccount();
  sendJson(res, {
    token: activeToken || '',
    udid: DEFAULT_UDID,
    payload: activeToken ? getDefaultPayload(activeToken) : null
  });
});

app.get('/traffic', (req, res) => {
  const { type } = req.query;

  let logs = tracker.trafficLog;
  if (type && type !== 'All') {
    logs = logs.filter(l => String(l.type || '').toLowerCase() === String(type).toLowerCase());
  }

  sendJson(res, { logs: logs.slice(0, 100) });
});

app.post('/connect', async (req, res) => {
  const { token, udid } = req.body;

  if (!token) {
    return sendJson(res, { error: 'Token is required' }, 400);
  }

  const udidVal = udid || DEFAULT_UDID;

  const result = await tracker.connect(token, udidVal, null);

  if (result === 'connected') {
    tracker.startBackgroundPolling();
  }

  sendJson(res, { result, connected: tracker.isConnected });
});

app.post('/disconnect', (req, res) => {
  tracker.disconnect();
  sendJson(res, { result: 'disconnected' });
});

app.post('/my_topics/sync_all', async (req, res) => {
  const { include_comments = true, include_likes = true, force_all = false } = req.body || {};
  try {
    const result = await tracker.startMyTopicsFullSync({
      includeComments: Boolean(include_comments),
      includeLikes: Boolean(include_likes),
      forceAll: Boolean(force_all),
    });
    sendJson(res, result, result.ok ? 200 : 400);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message || 'sync_failed' }, 500);
  }
});

app.post('/my_topics/stop', (req, res) => {
  const status = tracker.stopMyTopicsFullSync();
  sendJson(res, { ok: true, status });
});

app.post('/my_topics/pause', (req, res) => {
  const status = tracker.pauseMyTopicsFullSync();
  sendJson(res, { ok: true, status });
});

app.post('/my_topics/resume', (req, res) => {
  const status = tracker.resumeMyTopicsFullSync();
  sendJson(res, { ok: true, status });
});

app.get('/my_topics/sync_status', (req, res) => {
  sendJson(res, { ok: true, status: tracker.getMyTopicsSyncStatus() });
});

app.post('/load_older', (req, res) => {
  const { feed_type, last_id } = req.body;

  // Check if WebSocket is connected
  if (!tracker.isConnected || !tracker.ws) {
    console.log('[Server] WebSocket not connected, cannot load older topics');
    return sendJson(res, { error: 'WebSocket not connected. Please connect first.' }, 503);
  }

  if (feed_type === 'my') {
    tracker.fetchMyTopics(last_id, 20);
  } else if (feed_type === 'personal') {
    tracker.fetchHistory('personal', last_id);
  } else {
    tracker.fetchHistory('live', last_id);
  }

  sendJson(res, { result: 'pagination_requested', feed_type });
});

app.post('/load_comments', async (req, res) => {
  const { topic_id, last_id, limit, wait } = req.body || {};

  if (!topic_id) return sendJson(res, { error: 'topic_id required' }, 400);

  // Check if WebSocket is connected
  if (!tracker.isConnected || !tracker.ws) {
    console.log('[Server] WebSocket not connected, cannot fetch comments');
    return sendJson(res, { error: 'WebSocket not connected. Please connect first.' }, 503);
  }

  if (wait) {
    try {
      const result = await tracker.fetchCommentsPage(topic_id, last_id || null, limit || 50);
      if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
      applyAvatarUrls(result.comments || [], ['author_id'], tracker.getCurrentAvatarMap());
      return sendJson(res, { result: 'comments_loaded', ...result });
    } catch (e) {
      const r = { ok: false, error: e.code || 'request_failed', message: e.message };
      return sendJson(res, r, apiErrorStatus(r));
    }
  }

  tracker.fetchComments(topic_id, last_id, limit || 50);

  sendJson(res, { result: 'comments_requested', topic_id });
});

app.get('/comments', (req, res) => {
  const { topic_id } = req.query;

  if (!topic_id) return sendJson(res, { error: 'topic_id required' }, 400);

  let comments = tracker.getComments(topic_id);
  let fromSnapshot = false;
  if (comments.length === 0) {
    const snap = tracker.getTopicBookmarkSnapshot(topic_id);
    if (snap && Array.isArray(snap.comments_snapshot) && snap.comments_snapshot.length > 0) {
      comments = snap.comments_snapshot;
      fromSnapshot = true;
    }
  }
  const map = tracker.getCurrentAvatarMap();
  applyAvatarUrls(comments, ['author_id'], map);
  const mentionedUsers = tracker.getMentionedUsersMap(
    comments.map((c) => `${c.text || ''} ${c.original_text || ''}`)
  );
  Object.values(mentionedUsers).forEach((mu) => {
    const av = mu.user_id ? map[mu.user_id] : null;
    if (av) mu.avatar_url = typeof av === 'string' ? av : (av.url || av.avatar_url || mu.avatar_url);
  });

  sendJson(res, { comments, from_snapshot: fromSnapshot, mentioned_users: mentionedUsers, self_user_id: tracker.selfUserId || null });
});

app.post('/comments/create', async (req, res) => {
  const { topic_id, text, quote_id } = req.body || {};
  try {
    const result = await tracker.createComment(topic_id, text, quote_id || null);
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    applyAvatarUrls(result.comments || [], ['author_id'], tracker.getCurrentAvatarMap());
    sendJson(res, result);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.post('/reactions/set', async (req, res) => {
  const { content_id, content_type, reaction_type } = req.body || {};
  try {
    const result = await tracker.setReaction(content_id, content_type || 'topic', reaction_type ?? null);
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    sendJson(res, result);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.get('/moderation/reasons', async (req, res) => {
  try {
    const result = await tracker.getModerationReasons();
    sendJson(res, result);
  } catch (e) {
    sendJson(res, { ok: false, error: e.message }, 500);
  }
});

app.post('/comments/report', async (req, res) => {
  const { comment_id, reason, text, topic_id } = req.body || {};
  try {
    const result = await tracker.reportComment(comment_id, reason, text || '', topic_id || null);
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    if (result.comments) applyAvatarUrls(result.comments, ['author_id'], tracker.getCurrentAvatarMap());
    sendJson(res, result);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.post('/comments/hide', async (req, res) => {
  const { comment_id, hide = true, topic_id } = req.body || {};
  try {
    const result = await tracker.hideComment(comment_id, hide !== false, topic_id || null);
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    if (result.comments) applyAvatarUrls(result.comments, ['author_id'], tracker.getCurrentAvatarMap());
    sendJson(res, result);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.post('/topics/kick', async (req, res) => {
  const { topic_id, user_id, comment_id } = req.body || {};
  try {
    const result = await tracker.kickTopicUser(topic_id, user_id, comment_id || null);
    if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
    sendJson(res, result);
  } catch (e) {
    const r = { ok: false, error: e.code || 'request_failed', message: e.message };
    sendJson(res, r, apiErrorStatus(r));
  }
});

app.post('/ws_probe', async (req, res) => {
  const { action, content } = req.body || {};
  if (!action) return sendJson(res, { error: 'action required' }, 400);
  if (!tracker.isConnected || !tracker.ws) {
    return sendJson(res, { error: 'offline' }, 503);
  }
  try {
    const result = await tracker.apiRequest(action, content || {}, 10000);
    sendJson(res, { ok: true, response: result });
  } catch (e) {
    sendJson(res, { ok: false, error: e.code || 'request_failed', message: e.message }, 500);
  }
});

app.post('/load_likes', (req, res) => {
  const { content_id, content_type, reaction_type, limit } = req.body;

  if (!content_id) return sendJson(res, { error: 'content_id required' }, 400);

  tracker.fetchLikesList(content_id, content_type || 'topic', reaction_type, limit || 20);

  sendJson(res, { result: 'likes_requested', content_id });
});

app.post('/load_chats', async (req, res) => {
  const { topic_id, last_id, limit, wait } = req.body || {};

  if (wait) {
    if (!tracker.isConnected || !tracker.ws) {
      return sendJson(res, { error: 'WebSocket not connected. Please connect first.' }, 503);
    }
    try {
      const result = await tracker.fetchChatsPage(last_id || null, topic_id || null, limit || 50);
      if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
      return sendJson(res, { result: 'chat_loaded', ...result });
    } catch (e) {
      const r = { ok: false, error: e.code || 'request_failed', message: e.message };
      return sendJson(res, r, apiErrorStatus(r));
    }
  }

  tracker.fetchChats(last_id, topic_id, limit || 50);

  sendJson(res, { result: 'chat_load_requested' });
});

app.post('/load_messages', async (req, res) => {
  const { chat_id, last_id, limit, wait } = req.body || {};

  if (!chat_id) return sendJson(res, { error: 'chat_id required' }, 400);

  // Check if WebSocket is connected
  if (!tracker.isConnected || !tracker.ws) {
    console.log('[Server] WebSocket not connected, cannot fetch messages');
    return sendJson(res, { error: 'WebSocket not connected. Please connect first.' }, 503);
  }

  if (wait) {
    try {
      const result = await tracker.fetchMessagesPage(chat_id, last_id || null, limit || 50);
      if (!result.ok) return sendJson(res, result, apiErrorStatus(result));
      return sendJson(res, { result: 'messages_loaded', ...result });
    } catch (e) {
      const r = { ok: false, error: e.code || 'request_failed', message: e.message };
      return sendJson(res, r, apiErrorStatus(r));
    }
  }

  tracker.fetchMessages(chat_id, last_id, limit || 50);

  sendJson(res, { result: 'messages_load_requested' });
});

app.post('/stealth_mode', (req, res) => {
  const { enabled } = req.body || {};
  const next = typeof enabled === 'boolean'
    ? enabled
    : (enabled === '1' || enabled === 'true' ? true : !tracker.isStealthMode());
  const saved = tracker.setStealthMode(next);
  sendJson(res, { ok: true, stealth_mode: saved });
});

app.post('/settings', (req, res) => {
  for (const [key, value] of Object.entries(req.body || {})) {
    if (key === 'stealth_mode') {
      tracker.setStealthMode(value === true || value === 'true' || value === '1');
    } else {
      tracker.db.setSetting(key, String(value));
    }
  }

  sendJson(res, { result: 'saved', stealth_mode: tracker.isStealthMode() });
});

app.post('/clear_topics', (req, res) => {
  const { feed_type } = req.body;

  if (!feed_type || !['live', 'personal', 'my'].includes(feed_type)) {
    return sendJson(res, { error: 'feed_type required (live, personal, my)' }, 400);
  }

  const deleted = tracker.deleteTopics(feed_type);

  sendJson(res, { result: 'cleared', feed_type, deleted });
});

app.post('/active_account', (req, res) => {
  const { token } = req.body;

  tracker.setActiveAccount(token);

  sendJson(res, { result: 'active_account_set', active_token: tracker.getActiveAccount() });
});

app.post('/accounts/delete', (req, res) => {
  const { token } = req.body;

  if (!token) {
    return sendJson(res, { error: 'token required' }, 400);
  }

  if (tracker.getActiveAccount() === token) {
    tracker.setActiveAccount(null);
  }

  tracker.deleteAccountData(token);

  sendJson(res, { result: 'deleted', token });
});

app.post('/accounts/add', (req, res) => {
  const { token, udid, name } = req.body;

  if (!token) {
    return sendJson(res, { error: 'token required' }, 400);
  }

  try {
    tracker.db.upsertAppAccount(token, udid || '', '', name || 'New Account', '');
    sendJson(res, { result: 'added', token });
  } catch (err) {
    sendJson(res, { error: err.message }, 500);
  }
});

app.post('/export/topics', (req, res) => {
  const { feed_type } = req.body;

  const { success, path } = tracker.exportTopicsCsv(feed_type);

  sendJson(res, { result: success ? 'exported' : 'failed', path });
});

app.post('/export', (req, res) => {
  const { type, user_ids, from_date, to_date, format } = req.body;

  if (!from_date || !to_date) {
    return sendJson(res, { error: 'from_date and to_date are required' }, 400);
  }

  const accountToken = tracker.getActiveAccount();
  let data = [];
  let filename = '';

  switch (type) {
    case 'topics':
      data = tracker.db.getTopicsByDateRange(accountToken, from_date, to_date, null, user_ids ? user_ids[0] : null);
      filename = 'topics_export';
      break;
    case 'users':
      data = tracker.db.getUsersByDateRange(accountToken, from_date, to_date);
      filename = 'users_export';
      break;
    case 'chats':
      data = tracker.db.getChatsByDateRange(accountToken, from_date, to_date);
      filename = 'chats_export';
      break;
    case 'messages':
      data = tracker.db.getMessagesByDateRange(accountToken, from_date, to_date);
      filename = 'messages_export';
      break;
    default:
      return sendJson(res, { error: 'Invalid type. Must be: topics, users, chats, messages' }, 400);
  }

  const fs = require('fs');
  const path = require('path');

  const exportDir = path.join(__dirname, '..', 'exports');
  if (!fs.existsSync(exportDir)) {
    fs.mkdirSync(exportDir, { recursive: true });
  }

  let output;
  let contentType;

  if (format === 'csv' && data.length > 0) {
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(',')];

    for (const row of data) {
      const values = headers.map(h => {
        const val = row[h];
        if (val === null || val === undefined) return '';
        const str = String(val);
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      });
      csvRows.push(values.join(','));
    }

    output = csvRows.join('\n');
    contentType = 'text/csv';
    filename += '.csv';
  } else {
    output = JSON.stringify(data, null, 2);
    contentType = 'application/json';
    filename += '.json';
  }

  const target = path.join(exportDir, filename);
  fs.writeFileSync(target, output, 'utf8');

  sendJson(res, {
    result: 'exported',
    path: target,
    count: data.length,
    format: format || 'json'
  });
});

app.listen(PORT, () => {
  console.log(`[DataServer] API running on http://localhost:${PORT}`);
});

module.exports = app;
