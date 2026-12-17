const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      error: `HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}`,
    }));
    throw new Error(error.message || error.error || `HTTP ${response.status}`);
  }

  return response.json();
}

export const api = {
  get: (endpoint, params = {}) => {
    // Remove null/undefined values — URLSearchParams turns them into the string "null"
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== null && v !== undefined && v !== '')
    );
    const queryString = new URLSearchParams(cleanParams).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return request(url);
  },

  post: (endpoint, body = {}) => {
    return request(endpoint, { method: 'POST', body });
  },

  put: (endpoint, body = {}) => {
    return request(endpoint, { method: 'PUT', body });
  },

  delete: (endpoint) => {
    return request(endpoint, { method: 'DELETE' });
  },
};

export function resolveWakieImageUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (url.includes('wizdom-attachments.s3.amazonaws.com')) {
    return url
      .replace('{size}', 'orig')
      .replace(/\/(80|160|304|600|640|660)(\.[a-z0-9]+)(\?.*)?$/i, '/orig$2$3');
  }
  if (url.includes('static.wak.ie/gifts')) {
    return url
      .replace('{size}', '304')
      .replace(/\/(660|orig|original)(\.[a-z0-9]+)(\?.*)?$/i, '/304$2$3');
  }
  return url.replace('{size}', '660');
}

export function getDownloadImageUrl(url, name = 'wakie_image') {
  const resolved = resolveWakieImageUrl(url);
  // Local cached files (e.g. /api/avatar_files/...) are already served same-origin,
  // so the browser can download them directly instead of proxying through Wakie.
  if (resolved.startsWith('/api/') || resolved.startsWith('/avatar_files/')) {
    return resolved;
  }
  const params = new URLSearchParams({ url: resolved, name });
  return `${API_BASE}/download_image?${params.toString()}`;
}

export const statusApi = {
  get: () => api.get('/status'),
  getConfig: () => api.get('/config'),
  setStealthMode: (enabled) => api.post('/stealth_mode', { enabled: Boolean(enabled) }),
};

export const searchApi = {
  query: (q, limit = 30) => api.get('/search', { q, limit }),
};

export const topicsApi = {
  get: (params = {}) => api.get('/topics', params),
  getDetail: (topicId, fetchIfMissing = false) =>
    api.get('/topic', { topic_id: topicId, ...(fetchIfMissing ? { fetch: '1' } : {}) }),
  create: (title, languageCode = 'en') => api.post('/topics/create', { title, language_code: languageCode }),
  remove: (topicId) => api.post('/topics/delete', { topic_id: topicId }),
  setBookmark: (topicId, bookmarked = true, note = '') =>
    api.post('/topics/bookmark', { topic_id: topicId, bookmarked: Boolean(bookmarked), note }),
  markSeen: (feedType = 'all') => api.post('/topics/mark_seen', { feed_type: feedType }),
  getComments: (topicId) => api.get('/comments', { topic_id: topicId }),
  loadComments: (topicId, lastId = null, limit = 50, wait = false) =>
    api.post('/load_comments', { topic_id: topicId, last_id: lastId, limit, ...(wait ? { wait: true } : {}) }),
  createComment: (topicId, text, quoteId = null) =>
    api.post('/comments/create', { topic_id: topicId, text, ...(quoteId ? { quote_id: quoteId } : {}) }),
  setReaction: (contentId, contentType = 'topic', reactionType = 'thumbs_up') =>
    api.post('/reactions/set', { content_id: contentId, content_type: contentType, reaction_type: reactionType }),
  loadLikes: (contentId, contentType = 'topic', reactionType = null) =>
    api.post('/load_likes', { content_id: contentId, content_type: contentType, reaction_type: reactionType }),
  getLikes: (topicId, live = false) =>
    api.get('/topic_likes', { topic_id: topicId, ...(live ? { live: '1' } : {}) }),
  getCommentLikes: (commentId, live = false) =>
    api.get('/comment_likes', { comment_id: commentId, ...(live ? { live: '1' } : {}) }),
  getModerationReasons: () => api.get('/moderation/reasons'),
  reportComment: (commentId, reason, text = '', topicId = null) =>
    api.post('/comments/report', { comment_id: commentId, reason, text, topic_id: topicId }),
  // #17 real complaint actions (topic.complaint / user.complaint / club.chat.complaint)
  reportTopic: (topicId, reason, text = '') =>
    api.post('/topics/report', { topic_id: topicId, reason, text }),
  reportUser: (userId, reason, text = '') =>
    api.post('/users/report', { user_id: userId, reason, text }),
  reportClubChatMessage: (clubId, messageId = null, reason, text = '') =>
    api.post('/clubs/report_chat_message', { club_id: clubId, ...(messageId ? { message_id: messageId } : {}), reason, text }),
  // #17 local hidden-users feed filter
  getHiddenUsers: () => api.get('/hidden_users'),
  toggleHiddenUser: (userId, hide, name = null, avatarUrl = null) =>
    api.post('/hidden_users/toggle', { user_id: userId, hide, name, avatar_url: avatarUrl }),
  hideComment: (commentId, hide = true, topicId = null) =>
    api.post('/comments/hide', { comment_id: commentId, hide, topic_id: topicId }),
  kickUser: (topicId, userId, commentId = null) =>
    api.post('/topics/kick', { topic_id: topicId, user_id: userId, comment_id: commentId }),
  getParticipants: (topicId) => api.get('/topic_participants', { topic_id: topicId }),
  syncAllMyTopics: ({ includeComments = true, includeLikes = true, forceAll = false } = {}) =>
    api.post('/my_topics/sync_all', { include_comments: includeComments, include_likes: includeLikes, force_all: forceAll }),
  stopMyTopicsSync: () => api.post('/my_topics/stop', {}),
  pauseMyTopicsSync: () => api.post('/my_topics/pause', {}),
  resumeMyTopicsSync: () => api.post('/my_topics/resume', {}),
  getMyTopicsSyncStatus: () => api.get('/my_topics/sync_status'),
  getByDate: (fromDate, toDate, feedType = null, userId = null) =>
    api.post('/export', { type: 'topics', from_date: fromDate, to_date: toDate, feed_type: feedType, user_ids: userId ? [userId] : null }),
  export: (feedType = null) => api.post('/export/topics', { feed_type: feedType }),
};

export const usersApi = {
  get: (search = null) => api.get('/users', search ? { search } : {}),
  getMentionUsers: () => api.get('/mention_users'),
  getHistory: (userId = null) => api.get('/users/history', userId ? { user_id: userId } : {}),
  refreshHistoryCard: (userId) => api.post('/users/history/refresh', { user_id: userId }),
  getNote: (userId) => api.get('/users/note', { user_id: userId }),
  saveNote: (userId, note, tags) => api.post('/users/note', { user_id: userId, note, tags }),
  getById: (userId) => api.get('/user_detail', { user_id: userId }),
  getProfile: (userId, live = true, force = false) =>
    api.get('/user_profile', { user_id: userId, live: live ? '1' : '0', ...(force ? { force: '1' } : {}) }),
  getProfileClubs: (userId, force = false) =>
    api.get('/user_profile/clubs', { user_id: userId, ...(force ? { force: '1' } : {}) }),
  getProfileFaves: (userId, direction = 'received', lastId = null, limit = 50, force = false) =>
    api.get('/user_profile/faves', { user_id: userId, direction, last_id: lastId, limit, ...(force ? { force: '1' } : {}) }),
  getProfileTopics: (userId, lastId = null, limit = 20, force = false) =>
    api.get('/user_profile/topics', { user_id: userId, last_id: lastId, limit, ...(force ? { force: '1' } : {}) }),
  loadTopics: (userId, lastId = null, limit = 20, force = false) =>
    api.post('/load_user_topics', { user_id: userId, last_id: lastId, limit, ...(force ? { force: true } : {}) }),
  setFavorite: (userId, isFavorite, meta = {}) =>
    api.post('/users/favorite', { user_id: userId, is_favorite: isFavorite, ...meta }),
  getByDate: (fromDate, toDate) =>
    api.post('/export', { type: 'users', from_date: fromDate, to_date: toDate }),
};

export const chatsApi = {
  get: (params = {}) => api.get('/chats', params),
  getMessages: (chatId, params = {}) => api.get('/chat_messages', { chat_id: chatId, ...params }),
  getImages: (params = {}) => api.get('/chat_images', params),
  loadMessages: (chatId, lastId = null, limit = 50, wait = false) =>
    api.post('/load_messages', { chat_id: chatId, last_id: lastId, limit, ...(wait ? { wait: true } : {}) }),
  getByDate: (fromDate, toDate) =>
    api.post('/export', { type: 'chats', from_date: fromDate, to_date: toDate }),
  fetch: (topicId = null, lastId = null, limit = 50, wait = false) =>
    api.post('/load_chats', { topic_id: topicId, last_id: lastId, limit, ...(wait ? { wait: true } : {}) }),
  // #14 live chat mechanics (WS chat.mark_read / chat.hide)
  markRead: (chatId) => api.post('/chat/mark_read', { chat_id: chatId }),
  hideThread: (chatId, hide = true) => api.post('/chat/hide', { chat_id: chatId, hide }),
  sendMessage: (chatId, text, quoteId = null) =>
    api.post('/chat/send', { chat_id: chatId, text, ...(quoteId ? { quote_id: quoteId } : {}) }),
  deleteMessage: (chatId, messageId) => api.post('/chat/message_delete', { chat_id: chatId, message_id: messageId }),
  request: (userId, text = null) => api.post('/chat/request', { user_id: userId, ...(text ? { text } : {}) }),
  accept: (chatId) => api.post('/chat/accept', { chat_id: chatId }),
  deleteThread: (chatId) => api.post('/chat/delete', { chat_id: chatId }),
  clearThread: (chatId) => api.post('/chat/clear', { chat_id: chatId }),
  blockedList: () => api.get('/chat/blocked_list'),
  unblock: (userId) => api.post('/chat/unblock', { user_id: userId }),
};

export const clubsApi = {
  list: () => api.get('/clubs'),
  detail: (clubId) => api.get('/club_detail', { id: clubId }),
  members: (clubId, lastId = null, limit = 20) =>
    api.get('/club_members', { id: clubId, ...(lastId ? { last_id: lastId } : {}), limit }),
  join: (clubId, answer = null) => api.post('/club/join', { club_id: clubId, ...(answer ? { answer } : {}) }),
  leave: (clubId) => api.post('/club/leave', { club_id: clubId }),
  airs: () => api.get('/club_airs'),
  airState: (clubId) => api.get('/club_air_state', { id: clubId }),
  subscribeEvents: (clubIds) => api.post('/club/subscribe_events', { club_ids: clubIds }),
};

export const carouselApi = {
  load: () => api.get('/carousel'),
  next: (contentId, contentType = 'topic', reason = 'card_removed') =>
    api.post('/carousel/next', { content_id: contentId, content_type: contentType, reason }),
};

export const giftsApi = {
  list: (userId) => api.get('/gifts', { user_id: userId }),
  // #18 gifts store: coins balance + catalog
  store: (refresh = false) => api.get('/gifts/store', refresh ? { refresh: '1' } : {}),
  send: (userId, giftId) => api.post('/gifts/send', { user_id: userId, gift_id: giftId }),
};

export const talksApi = {
  list: () => api.get('/talk_requests'),
};

export const usersBlockApi = {
  block: (userId) => api.post('/user/block', { user_id: userId }),
  unblock: (userId) => api.post('/user/unblock', { user_id: userId }),
  // #17 Wakie blocked-users list (user.get_blocked_list)
  blockedList: () => api.get('/user/blocked_list'),
};

export const messagesApi = {
  getByDate: (fromDate, toDate, chatId = null) =>
    api.post('/export', { type: 'messages', from_date: fromDate, to_date: toDate, chat_id: chatId }),
};

export const profileApi = {
  get: () => api.get('/profile'),
  update: (fields = {}) => api.post('/profile/update', fields),
  // Omit limit to fetch the full archived visitor history.
  getVisitors: (limit = null) => api.get('/visitors', limit ? { limit } : {}),
  loadVisitors: (limit = 100, isReset = false) =>
    api.post('/load_visitors', { limit, is_reset: isReset }),
  markVisitorsSeen: () => api.post('/visitors/mark_seen', {}),
};

export const favesApi = {
  // direction: 'received' (people who faved me) | 'sent' (people I faved)
  get: (params = {}) => api.get('/faves', params),
  getEvents: (params = {}) => api.get('/fave_events', params),
  load: () => api.post('/load_faves', {}),
  add: (userId) => api.post('/faves/add', { user_id: userId }),
  remove: (userId) => api.post('/faves/remove', { user_id: userId }),
  confirm: (userId) => api.post('/faves/confirm', { user_id: userId }),
  decline: (userId) => api.post('/faves/decline', { user_id: userId }),
  searchServer: (q) => api.get('/faves/search', { q }),
};

export const ownSettingsApi = {
  get: () => api.get('/own_settings'),
  update: (settings) => api.post('/own_settings/update', { settings }),
};

export const notificationsApi = {
  get: (params = {}) => api.get('/notifications', params),
  load: () => api.post('/load_notifications', {}),
  // #13/32: mark read on Wakie (activity.mark_read) + locally.
  markRead: (ids = null) => api.post('/notifications/mark_read', { ids }),
};

export const alertsApi = {
  get: (params = {}) => api.get('/keyword_alerts', params),
  add: (keyword, highlightColor = 'amber', notify = true) =>
    api.post('/keyword_alerts', { keyword, highlight_color: highlightColor, notify }),
  update: (id, fields = {}) => api.post('/keyword_alerts/update', { id, ...fields }),
  remove: (id) => api.post('/keyword_alerts/delete', { id }),
  markRead: (ids = null) => api.post('/keyword_alerts/mark_read', { ids }),
};

export const scheduledApi = {
  get: (params = {}) => api.get('/scheduled_posts', params),
  create: (title, scheduledAt) => api.post('/scheduled_posts', { title, scheduled_at: scheduledAt }),
  update: (id, fields = {}) => api.post('/scheduled_posts/update', { id, ...fields }),
  cancel: (id) => api.post('/scheduled_posts/cancel', { id }),
  remove: (id) => api.post('/scheduled_posts/delete', { id }),
  import: (posts) => api.post('/scheduled_posts/import', Array.isArray(posts) ? { posts } : posts),
};

export const accountsApi = {
  get: () => api.get('/accounts'),
  getActive: () => api.get('/active_account'),
  setActive: (token) => api.post('/active_account', { token }),
  delete: (token) => api.post('/accounts/delete', { token }),
  add: (token, udid, name) => api.post('/accounts/add', { token, udid, name }),
};

export const connectionApi = {
  connect: (token, udid, payload) => api.post('/connect', { token, udid, payload }),
  disconnect: () => api.post('/disconnect'),
  loadOlder: (feedType, lastId) => api.post('/load_older', { feed_type: feedType, last_id: lastId }),
};

export const settingsApi = {
  get: () => api.get('/settings'),
  set: (settings) => api.post('/settings', settings),
  clearTopics: (feedType) => api.post('/clear_topics', { feed_type: feedType }),
};

export const storageApi = {
  getStats: () => api.get('/storage_stats'),
};

export const syncQueueApi = {
  get: () => api.get('/sync_queue'),
  set: (fields = {}) => api.post('/sync_queue', fields),
  getFailures: () => api.get('/api_failures'),
  clearFailures: () => api.post('/api_failures/clear', {}),
};

export const avatarApi = {
  getHistory: (userId) => api.get('/avatar_history', { user_id: userId }),
  getUsers: (search = null) => api.get('/avatar_history', search ? { search } : {}),
  getKeepList: () => api.get('/avatar_keep_list'),
  setKeep: (userId, keep, meta = {}) =>
    api.post('/avatar_keep_list', { user_id: userId, keep: Boolean(keep), ...meta }),
  updateKeep: (userId, fields = {}) =>
    api.post('/avatar_keep_list/update', { user_id: userId, ...fields }),
  clearImageData: () => api.post('/clear_image_data', {}),
};

export const usernameApi = {
  getHistory: (userId) => api.get('/username_history', { user_id: userId }),
  getUsers: (search = null) => api.get('/username_history', search ? { search } : {}),
};

export const bioApi = {
  getHistory: (userId) => api.get('/bio_history', { user_id: userId }),
};

export const watchApi = {
  list: () => api.get('/watch_users'),
  status: (userId) => api.get('/watch_status', { user_id: userId }),
  set: (userId, watch, meta = {}) =>
    api.post('/watch_users', { user_id: userId, watch: Boolean(watch), ...meta }),
  sync: (userId = null) => api.post('/watch_users/sync', userId ? { user_id: userId } : {}),
  feed: (params = {}) => api.get('/watch_feed', params),
};

export const activityApi = {
  pattern: (userId) => api.get('/activity_pattern', { user_id: userId }),
};

export const exportApi = {
  export: (type, fromDate, toDate, userIds = null, format = 'json') =>
    api.post('/export', { type, from_date: fromDate, to_date: toDate, user_ids: userIds, format }),
};

export const databaseApi = {
  list: () => api.get('/databases'),
  exportUrl: (target = '', includeAvatars = false) => {
    const params = new URLSearchParams();
    if (target) params.set('target', target);
    if (includeAvatars) params.set('include_avatars', '1');
    const qs = params.toString();
    return `${API_BASE}/database/export${qs ? `?${qs}` : ''}`;
  },
  backup: (label = '', includeAvatars = false) =>
    api.post('/database/backup', { label, include_avatars: Boolean(includeAvatars) }),
  create: (name, switchTo = false) =>
    api.post('/database/create', { name, switch_to: Boolean(switchTo) }),
  switchDb: (id) => api.post('/database/switch', { id }),
  restore: (id, { mode = 'replace', restoreAvatars = true } = {}) =>
    api.post('/database/restore', { id, mode, restore_avatars: Boolean(restoreAvatars) }),
  deleteFile: (id) => api.post('/database/delete', { id }),
  importFile: async (file, { mode = 'save', switchAfter = false, restoreAvatars = true } = {}) => {
    const params = new URLSearchParams({
      filename: file?.name || 'imported.db',
      mode,
      switch_after: switchAfter ? '1' : '0',
      restore_avatars: restoreAvatars ? '1' : '0',
    });
    const res = await fetch(`${API_BASE}/database/import?${params.toString()}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: file,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
      throw new Error(err.message || err.error || `HTTP ${res.status}`);
    }
    return res.json();
  },
};

export const trafficApi = {
  get: (type = null) => api.get('/traffic', type ? { type } : {}),
};

export default api;
