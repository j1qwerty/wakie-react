const { v4: uuidv4 } = require('uuid');

const commentsModule = require('./comments');

function fetchLiveFeed(tracker, ws) {
  if (!tracker.isConnected || !ws) return;

  const payload = {
    action: "feed.get",
    content: { direction: "desc", limit: 20 },
    request_id: "feed_get_initial",
    type: "request"
  };

  ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function fetchPersonalFeed(tracker, ws) {
  if (!tracker.isConnected || !ws) return;

  const payload = {
    action: "feed.personal.get",
    content: { direction: "desc", limit: 20 },
    request_id: "feed.personal.get_personal",
    type: "request"
  };

  ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function fetchHistory(tracker, feedType = "live", lastId = null) {
  if (!tracker.isConnected || !tracker.ws) return;

  // If lastId is explicitly provided, use it; otherwise look up oldest topic for that feed
  const oldestId = lastId || tracker.db.getOldestTopicId(tracker.getActiveAccount(), feedType);

  let action = "feed.get";
  let reqId = `feed_get_${Date.now()}`;
  const content = {
    direction: "desc",
    limit: 20
  };

  if (feedType === "personal") {
    action = "feed.personal.get";
    reqId = `feed.personal.get_${Date.now()}`;
  } else if (feedType === "my") {
    const userId = tracker.selfUserId || tracker.getProfile()?.user_id;
    if (!userId) {
      console.log('[Feed] Cannot fetch my topics: selfUserId is not resolved yet');
      return;
    }
    action = "feed.get_user_cards";
    reqId = `user_topics_${Date.now()}`;
    content.user_id = userId;
  } else {
    content.is_history = true;
  }

  if (oldestId) {
    content.last_id = oldestId;
  }

  const payload = {
    action,
    content,
    request_id: reqId,
    type: "request"
  };

  tracker.ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function fetchMyTopics(tracker, ws, lastId = null, limit = 50) {
  if (!tracker.isConnected || !ws) return;

  const userId = tracker.selfUserId || tracker.getProfile()?.user_id;
  if (!userId) return;

  const reqId = `user_topics_${Date.now()}`;

  const payload = {
    action: "feed.get_user_cards",
    content: {
      user_id: userId,
      direction: "desc",
      limit: limit
    },
    request_id: reqId,
    type: "request"
  };

  if (lastId) {
    payload.content.last_id = lastId;
  }

  ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function fetchUserTopics(tracker, ws, userId, lastId = null, limit = 20) {
  if (!tracker.isConnected || !ws || !userId) return;

  const reqId = `other_user_topics_${Date.now()}`;
  const payload = {
    action: "feed.get_user_cards",
    content: {
      user_id: userId,
      direction: "desc",
      limit: limit
    },
    request_id: reqId,
    type: "request"
  };

  if (lastId) {
    payload.content.last_id = lastId;
  }

  ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function fetchLikesList(tracker, ws, contentId, contentType = "topic", reactionType = null, limit = 20) {
  if (!tracker.isConnected || !ws) return;

  const reqId = `like.get_reactions_${Date.now()}`;

  const payload = {
    action: "like.get_reactions",
    content: {
      content_id: contentId,
      content_type: contentType,
      direction: "desc",
      limit: limit
    },
    request_id: reqId,
    type: "request"
  };

  if (reactionType) {
    payload.content.reaction_type = reactionType;
  }

  ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function handleLikesListResponse(tracker, data) {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return;

  const content = data.content || {};
  const items = content.content || [];
  const contentId = content.content_id;
  const contentType = content.content_type;

  // Store the likes info in the database
  // For now, we'll just log it - the UI will fetch this data via API
  console.log(`[Feed] Got likes list for ${contentType} ${contentId}:`, items.length, 'users');
}

function handleFeedResponse(tracker, data, feedType = "live") {
  console.log('[Feed] handleFeedResponse called for', feedType, 'with data keys:', Object.keys(data));
  const rawItems = extractItems(data.content);
  console.log('[Feed] Extracted', rawItems.length, 'items');

  tracker.db.runBatch(() => {
    for (const item of rawItems) {
      if (!item || typeof item !== 'object') continue;

      // Handle both wrapper format {id, content: {...}} and direct format
      const topic = item.content && typeof item.content === 'object' ? item.content : item;
      const parsed = parseSingleTopic(tracker, topic, feedType);

      if (parsed) {
        if (feedType === "personal") {
          tracker.personalFeed[parsed.topic_id] = parsed;
        } else if (feedType === "my") {
          tracker.myFeed[parsed.topic_id] = parsed;
        } else {
          tracker.liveFeed[parsed.topic_id] = parsed;
        }
      }
    }
  });
}

function handleMyTopicsResponse(tracker, data) {
  const rawItems = extractItems(data.content);

  tracker.db.runBatch(() => {
    for (const item of rawItems) {
      if (!item || typeof item !== 'object') continue;

      const topic = item.content && typeof item.content === 'object' ? item.content : item;
      const parsed = parseSingleTopic(tracker, topic, "my");

      if (parsed) {
        tracker.myFeed[parsed.topic_id] = parsed;
      }
    }
  });
}

function handleCommentsResponse(tracker, data) {
  return commentsModule.handleCommentsResponse(tracker, data);
}

function extractItems(content) {
  if (!content) return [];
  // Response content is directly an array of topics
  if (Array.isArray(content)) return content;
  if (typeof content === 'object') {
    // Check for items array (used by comments response)
    if (content.items && Array.isArray(content.items)) {
      return content.items;
    }
    // Check for data array (used by some feed responses)
    if (content.data && Array.isArray(content.data)) {
      return content.data;
    }
    // Check for topics array
    if (content.topics && Array.isArray(content.topics)) {
      return content.topics;
    }
    // If it's a single item object with id, return as array
    if (content.id) {
      return [content];
    }
    return [];
  }
  return [];
}

function extractTopicAttachments(topicContent, topic) {
  const candidates = []
    .concat(Array.isArray(topicContent.attachments) ? topicContent.attachments : [])
    .concat(Array.isArray(topic.attachments) ? topic.attachments : [])
    .concat(Array.isArray(topicContent.images) ? topicContent.images : [])
    .concat(Array.isArray(topic.images) ? topic.images : []);

  const urls = [];
  const seen = new Set();

  for (const item of candidates) {
    if (!item) continue;
    let rawUrl = '';
    if (typeof item === 'string') {
      rawUrl = item;
    } else if (typeof item === 'object') {
      const nested = item.content && typeof item.content === 'object' ? item.content : item;
      rawUrl = nested.url || nested.image_url || nested.image || nested.original || nested.large || nested.src || nested.preview || nested.thumbnail || '';
    }
    if (rawUrl && typeof rawUrl === 'string' && rawUrl.startsWith('http')) {
      const resolved = rawUrl.includes('wizdom-attachments.s3.amazonaws.com')
        ? rawUrl.replace('{size}', 'orig')
        : rawUrl.includes('static.wak.ie/gifts')
          ? rawUrl.replace('{size}', '304')
          : rawUrl.replace('{size}', '660');
      if (!seen.has(resolved)) {
        seen.add(resolved);
        urls.push(resolved);
      }
    }
  }

  return urls;
}

function parseSingleTopic(tracker, topic, feedType = "live") {
  if (!topic || typeof topic !== 'object') return null;

  // Handle wrapper format: { id, content: { ... }, author: { ... } }
  const topicContent = topic.content && typeof topic.content === 'object' ? topic.content : topic;
  const author = topicContent.author || topic.author || {};
  const wrapperAuthor = topic.author || {};

  const tid = topic.id;
  const aid = author.id || wrapperAuthor.id;
  const aname = author.name || wrapperAuthor.name || "Unknown";

  if (!tid || !aid) return null;

  let aurl = '';
  if (typeof author.avatar === 'string') {
    aurl = author.avatar.replace('{size}', '304');
  } else if (author.avatar && typeof author.avatar === 'object') {
    aurl = (author.avatar.url || '').replace('{size}', '304');
  } else if (typeof wrapperAuthor.avatar === 'string') {
    aurl = wrapperAuthor.avatar.replace('{size}', '304');
  } else if (wrapperAuthor.avatar && typeof wrapperAuthor.avatar === 'object') {
    aurl = (wrapperAuthor.avatar.url || '').replace('{size}', '304');
  }

  const title = topicContent.text || topicContent.title || topic.text || topic.title || '';

  let likes = 0;
  let likeCounters = {};
  let likeAvatars = {};
  let myReaction = null;
  let isLiked = false;
  if (typeof topicContent.likes === 'number') {
    likes = topicContent.likes;
  } else if (topicContent.likes && typeof topicContent.likes === 'object') {
    likes = topicContent.likes.count || 0;
    likeCounters = topicContent.likes.counters && typeof topicContent.likes.counters === 'object'
      ? topicContent.likes.counters
      : {};
    likeAvatars = topicContent.likes.avatars && typeof topicContent.likes.avatars === 'object'
      ? topicContent.likes.avatars
      : {};
    isLiked = Boolean(topicContent.likes.is_set);
    myReaction = isLiked ? (topicContent.likes.reaction_type || 'thumbs_up') : null;
  }

  const comments = topicContent.comments_count || topicContent.comments || topic.comments || 0;
  const created = topic.created || topicContent.created || new Date().toISOString();
  const attachments = extractTopicAttachments(topicContent, topic);

  // Boost & custom background features: topic.is_boosted marks a promoted topic;
  // the author's background_color (int) / background_image (Wakie Plus custom bg)
  // define the custom background the Wakie app renders behind boosted cards.
  const isBoosted = Boolean(topicContent.is_boosted || topic.is_boosted);
  const backgroundColor = Number(author.background_color ?? wrapperAuthor.background_color ?? 0) || 0;
  const backgroundImageRaw = author.background_image || wrapperAuthor.background_image || null;
  const backgroundImage = (typeof backgroundImageRaw === 'string' && backgroundImageRaw.trim())
    ? backgroundImageRaw.replace('{size}', '660')
    : null;

  const accountToken = tracker.getActiveAccount();
  let topicsCount = 1;
  const inFaves = author.in_faves === 'yes' || wrapperAuthor.in_faves === 'yes';

  if (aid && accountToken) {
    if (aid === tracker.selfUserId) {
      feedType = "my";
    }

    const age = author.age || wrapperAuthor.age || "N/A";
    const country = (author.country && author.country.title) || (wrapperAuthor.country && wrapperAuthor.country.title) || "Unknown";
    const mergedAuthor = { ...wrapperAuthor, ...author };

    topicsCount = tracker.db.upsertUser(accountToken, aid, aname, age, country, aurl, { inFaves, userObj: mergedAuthor });
  }

  const upsertMeta = tracker.db.upsertTopic(
    accountToken,
    tid,
    aid,
    aname,
    aurl,
    title,
    likes,
    comments,
    feedType,
    created,
    attachments,
    { isBoosted, backgroundColor, backgroundImage }
  );

  if (accountToken && topicContent.likes && typeof topicContent.likes === 'object') {
    tracker.db.saveLikeInfo(
      accountToken,
      tid,
      'topic',
      likes,
      likeCounters,
      likeAvatars,
      myReaction,
      isLiked
    );
  }

  // Change tracking only: when a My topic appears on any feed with changed
  // comment/like/react counters, flag it in memory. NO automatic network sync —
  // the DB diff (topics.synced_*_count) is surfaced as pending_changes and the
  // user triggers the detail fetch via the manual My Topics sync (pause/resume).
  if (
    accountToken &&
    (feedType === 'my' || (aid && tracker.selfUserId && aid === tracker.selfUserId)) &&
    typeof tracker._enqueueMyTopicSync === 'function' &&
    !tracker.myTopicsSync?.running &&
    (upsertMeta?.commentsChanged || upsertMeta?.likesChanged)
  ) {
    tracker._enqueueMyTopicSync(tid, {
      needComments: Boolean(upsertMeta.commentsChanged),
      needLikes: Boolean(upsertMeta.likesChanged),
    });
  }

  const parsed = {
    topic_id: tid,
    author_id: aid,
    author_name: aname,
    author_topics: topicsCount,
    avatar_url: aurl,
    title: title,
    likes: likes,
    reaction_counters: likeCounters,
    reaction_avatars: likeAvatars,
    my_reaction: myReaction,
    comments: comments,
    feed_type: feedType,
    attachments: attachments,
    created_at: created,
    is_boosted: isBoosted ? 1 : 0,
    background_color: backgroundColor,
    background_image: backgroundImage,
  };

  if (accountToken && aid && tracker.isWatchingUser && tracker.isWatchingUser(aid)) {
    tracker.recordWatchTopicActivity(accountToken, parsed);
  }

  return parsed;
}

module.exports = {
  fetchLiveFeed,
  fetchPersonalFeed,
  fetchHistory,
  fetchMyTopics,
  fetchUserTopics,
  fetchLikesList,
  handleFeedResponse,
  handleMyTopicsResponse,
  handleCommentsResponse,
  handleLikesListResponse,
  parseSingleTopic,
};
