const WebSocket = require('ws');
const { WSS_URL, getDefaultPayload } = require('./config');
const WakieDB = require('./database');
const feedModule = require('./feed');
const chatModule = require('./chat');
const commentsModule = require('./comments');
const likesModule = require('./likes');
const avatarManager = require('./avatars');
const dbManager = require('./dbManager');

class WakieTracker {
  constructor() {
    this.ws = null;
    this.isConnected = false;
    this.trafficLog = [];
    this.logCounter = 1;

    this.currentToken = '';
    this.currentUdid = '';
    this.selfUserId = '';

    // Session / auth status tracking (#32):
    //   authState: 'disconnected' | 'connecting' | 'authenticated' | 'reconnecting' | 'auth_invalid' | 'gave_up'
    this.userDisconnected = true;
    this.authState = 'disconnected';
    this.reconnectAttempts = 0;
    this.reconnectTimer = null;
    this.lastConnectedAt = null;
    this.lastWsError = null;
    this.nextReconnectAt = null;

    this.liveFeed = {};
    this.personalFeed = {};
    this.myFeed = {};

    this.userBasicInfo = {};
    this.userStats = {};
    this.profileVisitorCount = 0;
    this.chatUnreadCounter = null;
    this.favesSync = {};
    this.pendingApiRequests = new Map();
    this.failedApiLog = [];
    this._sendChain = null;
    this._nextSendAt = 0;
    this.backgroundPollTimer = null;

    this.db = new WakieDB(dbManager.getStartupDbPath());
    this.activeAccountToken = null;
    this.avatarWorkerTimer = null;
    this.avatarWorkerBusy = false;
    this.notificationsTimer = null;
    this.notificationsPromise = null;
    this.notificationsBusy = false;
    this.schedulerTimer = null;
    this.schedulerBusy = false;
    this.watchTimer = null;
    this.watchSyncBusy = false;
    this._watchSyncPromise = null;
    this._myTopicSyncQueue = new Map();
    this._myTopicQueueRunning = false;
    this.myTopicsSync = {
      running: false,
      cancelled: false,
      paused: false,
      phase: 'idle',
      topics_scanned: 0,
      pages_fetched: 0,
      comments_synced: 0,
      likes_synced: 0,
      queue_total: 0,
      queue_remaining: 0,
      current_topic_id: null,
      error: null,
      started_at: null,
      updated_at: null,
    };
    this.watchSyncStatus = {
      running: false,
      accountToken: '',
      userId: null,
      currentUser: '',
      processed: 0,
      total: 0,
      inserted: 0,
      updated: 0,
      error: null,
      updatedAt: null
    };
    this.visitorsHistorySync = {
      running: false,
      accountToken: '',
      fetched: 0,
      total: 0,
      complete: false,
      error: null,
      updatedAt: null
    };
    this._visitorsHistoryPromise = null;
    this._initPromise = this._init();
  }

  async _init() {
    // WakieDB constructor already calls _initDb(); just wait until it's ready
    while (!this.db.ready) {
      await new Promise(r => setTimeout(r, 50));
    }
    this.activeAccountToken = this.db.getSetting('active_account_token') || this.db.getMostRecentAccountToken();
    this._loadDbIntoMemory();
    this.startAvatarWorker();
    this.startPostScheduler();
    this.startWatchWorker();
  }

  startAvatarWorker() {
    if (this.avatarWorkerTimer) return;
    this.avatarWorkerTimer = setInterval(() => {
      if (this.isSyncPaused()) return; // sync queue pause (#25)
      this._runAvatarWorker().catch(() => {});
    }, 2500);
    if (this.avatarWorkerTimer.unref) this.avatarWorkerTimer.unref();
    this._runAvatarWorker().catch(() => {});
  }

  async _runAvatarWorker() {
    if (this.avatarWorkerBusy) return;
    const accountToken = this.getActiveAccount();
    if (!accountToken) return;
    this.avatarWorkerBusy = true;
    try {
      await avatarManager.processPending(this.db, accountToken, 6, 3);
    } finally {
      this.avatarWorkerBusy = false;
    }
  }

  async ensureReady() {
    await this._initPromise;
  }

  async switchDatabase(targetAbsPath) {
    await this.ensureReady();
    if (!targetAbsPath) throw new Error('target_path_required');
    if (this.isConnected || this.ws) {
      this.disconnect();
    }

    const nextDb = new WakieDB(targetAbsPath);
    await nextDb.initPromise;

    this.liveFeed = {};
    this.personalFeed = {};
    this.myFeed = {};
    this.userBasicInfo = {};
    this.userStats = {};
    this.profileVisitorCount = 0;
    this.chatUnreadCounter = null;
    this.favesSync = {};
    this.selfUserId = '';

    const oldDb = this.db;
    this.db = nextDb;
    if (oldDb && typeof oldDb.close === 'function') {
      oldDb.close();
    }

    this.activeAccountToken =
      this.db.getSetting('active_account_token') || this.db.getMostRecentAccountToken();
    dbManager.saveActiveDbPath(targetAbsPath);
    this._loadDbIntoMemory();
    return {
      ok: true,
      db_path: this.db.dbPath,
      active_account_token: this.activeAccountToken,
      offline: true,
    };
  }

  _loadDbIntoMemory() {
    try {
      if (!this.activeAccountToken) return;

      const liveTopics = this.db.getTopics(this.activeAccountToken, 'live', 500);
      for (const t of liveTopics) {
        this.liveFeed[t.topic_id] = this._dbRowToMem(t);
      }

      const personalTopics = this.db.getTopics(this.activeAccountToken, 'personal', 500);
      for (const t of personalTopics) {
        this.personalFeed[t.topic_id] = this._dbRowToMem(t);
      }

      const myTopics = this.db.getTopics(this.activeAccountToken, 'my', 500);
      for (const t of myTopics) {
        this.myFeed[t.topic_id] = this._dbRowToMem(t);
      }
    } catch (e) {
      console.log(`[Tracker] Failed to load DB into memory: ${e.message}`);
    }
  }

  _dbRowToMem(row) {
    return {
      topic_id: row.topic_id,
      author_id: row.author_id,
      author_name: row.author_name,
      avatar_url: row.avatar_url,
      title: row.title,
      likes: row.likes,
      comments: row.comments,
      created_at: row.created_at,
    };
  }

  setActiveAccount(token) {
    this.activeAccountToken = token || '';
    if (token) {
      this.db.setSetting('active_account_token', token);
    } else {
      this.db.setSetting('active_account_token', '');
    }

    this.liveFeed = {};
    this.personalFeed = {};
    this.myFeed = {};
    this.userBasicInfo = {};
    this.userStats = {};
    this.profileVisitorCount = 0;
    this.chatUnreadCounter = null;
    this.favesSync = {};
    this._rejectPendingApiRequests('account_changed');

    this._loadDbIntoMemory();
  }

  _rejectPendingApiRequests(reason = 'disconnected') {
    if (!this.pendingApiRequests) return;
    for (const [, p] of this.pendingApiRequests) {
      clearTimeout(p.timer);
      const err = new Error(`Request cancelled: ${reason}`);
      err.code = reason;
      try { p.reject(err); } catch (e) {}
    }
    this.pendingApiRequests.clear();
  }

  getActiveAccount() {
    return this.activeAccountToken;
  }

  isStealthMode() {
    return this.db.getSetting('stealth_mode', '0') === '1';
  }

  setStealthMode(enabled) {
    const val = enabled ? '1' : '0';
    this.db.setSetting('stealth_mode', val);
    return val === '1';
  }

  // ---- Sync queue & rate-limit guard (#25) ----

  isSyncPaused() {
    return this.db.getSetting('sync_paused', '0') === '1';
  }

  setSyncPaused(paused) {
    const val = paused ? '1' : '0';
    this.db.setSetting('sync_paused', val);
    this.logTraffic('System', { status: paused ? 'Background sync PAUSED by user' : 'Background sync resumed' });
    return val === '1';
  }

  getRateLimitMs() {
    const v = parseInt(this.db.getSetting('rate_limit_ms', ''), 10);
    return Number.isFinite(v) && v >= 0 ? v : 250;
  }

  setRateLimitMs(ms) {
    const v = Math.max(0, Math.min(5000, parseInt(ms, 10) || 250));
    this.db.setSetting('rate_limit_ms', String(v));
    return v;
  }

  // Serialize WS request sends with a minimum interval so "Load All" loops and
  // background jobs cannot hammer Wakie and trip rate limits.
  _throttledSend(payload) {
    const socket = this.ws;
    if (!socket || socket.readyState !== WebSocket.OPEN) return Promise.reject(new Error('WebSocket not connected'));
    if (!this._sendChain) this._sendChain = Promise.resolve();
    const minInterval = this.getRateLimitMs();
    const run = async () => {
      const now = Date.now();
      const waitUntil = this._nextSendAt || 0;
      if (waitUntil > now) {
        await new Promise((r) => setTimeout(r, waitUntil - now));
      }
      const startedAt = Date.now();
      this._nextSendAt = Math.max(startedAt, waitUntil) + minInterval;
      if (this.ws !== socket || socket.readyState !== WebSocket.OPEN) {
        throw new Error('WebSocket changed before request could be sent');
      }
      const pending = payload.request_id && this.pendingApiRequests?.get(payload.request_id);
      if (pending) pending.sent_at = Date.now();
      socket.send(JSON.stringify(payload));
      this.logTraffic('Sent', { ...payload, queue_ms: pending ? Date.now() - pending.queued_at : undefined });
    };
    this._sendChain = this._sendChain.then(run, run);
    return this._sendChain;
  }

  _logApiFailure(entry) {
    if (!Array.isArray(this.failedApiLog)) this.failedApiLog = [];
    this.failedApiLog.unshift({
      at: new Date().toISOString(),
      ...entry,
    });
    if (this.failedApiLog.length > 200) this.failedApiLog.length = 200;
  }

  getFailedApiLog() {
    return Array.isArray(this.failedApiLog) ? this.failedApiLog : [];
  }

  clearFailedApiLog() {
    this.failedApiLog = [];
  }

  logTraffic(direction, data) {
    const now = new Date();
    const timestamp = now.toLocaleTimeString('en-GB', { hour12: false });
    const raw = typeof data === 'string' ? JSON.parse(data) : data;
    const parsed = raw && typeof raw === 'object' ? JSON.parse(JSON.stringify(raw)) : {};
    if (parsed.content?.auth_token) parsed.content.auth_token = '[redacted]';
    if (parsed.auth_token) parsed.auth_token = '[redacted]';

    this.trafficLog.unshift({
      sequence: this.logCounter,
      time: timestamp,
      timestamp: now.toISOString(),
      type: direction,
      action: parsed.action || null,
      request_id: parsed.request_id || null,
      latency_ms: Number.isFinite(parsed.latency_ms) ? parsed.latency_ms : undefined,
      queue_ms: Number.isFinite(parsed.queue_ms) ? parsed.queue_ms : undefined,
      content: parsed.content || parsed
    });
    this.logCounter++;

    if (this.trafficLog.length > 200) {
      this.trafficLog.pop();
    }
  }

  processMessage(message) {
    try {
      const data = JSON.parse(message);
      const reqId = data.request_id || '';
      const pending = reqId && this.pendingApiRequests?.get(reqId);
      if (pending?.sent_at) data.latency_ms = Date.now() - pending.sent_at;
      this.logTraffic("Received", data);

      const msgType = data.type || '';
      const action = data.action || '';

      // Resolve on-demand API requests initiated via apiRequest()
      if (reqId.startsWith('api.') && this.pendingApiRequests && this.pendingApiRequests.has(reqId)) {
        const pending = this.pendingApiRequests.get(reqId);
        clearTimeout(pending.timer);
        this.pendingApiRequests.delete(reqId);
        if (data && data.ok === false) {
          this._logApiFailure({
            action: pending.action,
            request_id: reqId,
            error: (data.content && data.content.error) || data.error || 'request_failed',
            message: (data.content && data.content.message) || data.message || '',
          });
        }
        pending.resolve(data);
        return;
      }

      if (msgType === 'bulk' || msgType === 'bulk_request') {
        this._handleBulk(data, reqId);
        return;
      }

      if (msgType === 'request' && reqId) {
        this._sendResponse(reqId);
      }

      if (reqId.startsWith('auth.login')) {
        this._handleLoginResponse(data);
      } else if (reqId.startsWith('other_user_topics_')) {
        console.log('[Tracker] Matching other user topics:', reqId);
        feedModule.handleFeedResponse(this, data, 'live');
      } else if (reqId.startsWith('feed.get_user_cards') || reqId.startsWith('user_topics')) {
        // Must check BEFORE feed.get_ to avoid incorrect matching
        console.log('[Tracker] Matching my topics:', reqId);
        feedModule.handleMyTopicsResponse(this, data);
      } else if (reqId.startsWith('feed.personal.')) {
        console.log('[Tracker] Matching personal feed:', reqId);
        feedModule.handleFeedResponse(this, data, 'personal');
      } else if (reqId.startsWith('feed.next')) {
        feedModule.handleFeedResponse(this, data, 'live');
      } else if (reqId.startsWith('feed_get_') || reqId.startsWith('feed.get')) {
        // Match feed_get_xxx patterns for feed pagination (e.g., feed_get_1234567890)
        console.log('[Tracker] Matching feed get:', reqId);
        const content = data.content;
        const hasUserId = content && content.user_id;
        const feedType = hasUserId ? 'my' : 'live';
        feedModule.handleFeedResponse(this, data, feedType);
      } else if (reqId.startsWith('visitor.get_list')) {
        console.log('[Tracker] Matching visitor list:', reqId);
        this._handleVisitorListResponse(data);
      } else if (reqId.startsWith('user.get_own_profile')) {
        console.log('[Tracker] Matching own profile:', reqId);
        this._handleOwnProfileResponse(data);
      } else if (reqId.startsWith('faves.get_faves_list') || reqId.startsWith('faves.get_faved_list')) {
        console.log('[Tracker] Matching faves list:', reqId.split('_')[0]);
        this._handleFavesListResponse(data);
      } else if (reqId.startsWith('chat_list_') || reqId.startsWith('chat.get_list')) {
        // Match chat_list_xxx or chat.get_list_xxx patterns for chat list
        console.log('[Tracker] Matching chat list:', reqId);
        chatModule.handleChatResponse(this, data);
      } else if (reqId.startsWith('chat_msg_') || reqId.startsWith('chat.message.get_list')) {
        // Match chat_msg_xxx or chat.message.get_list_xxx patterns for chat messages
        console.log('[Tracker] Matching chat messages:', reqId);
        chatModule.handleChatResponse(this, data);
      } else if (reqId.startsWith('comment.get_list') || reqId.startsWith('topic.comment.get_list') || data.action === 'comment.get_list' || data.action === 'topic.comment.get_list_v2') {
        console.log('[Tracker] Matching comments:', reqId);
        commentsModule.handleCommentsResponse(this, data);
      } else if (reqId.startsWith('like.get_reactions')) {
        console.log('[Tracker] Matching likes:', reqId);
        likesModule.handleLikesListResponse(this, data);
      } else {
        console.log('[Tracker] Unmatched request_id:', reqId, 'action:', action);
      }

      // Handle real-time topic removal events
      if (action === 'topic.removed' || action === 'feed.card.removed') {
        this._handleTopicRemoved(data.content || data);
      }

      // Handle real-time update events (not responses)
      if (action === 'like.updated') {
        console.log('[Tracker] Handling like.updated event');
        likesModule.handleLikeUpdated(this, data);
      } else if (action === 'topic.participants.updated') {
        console.log('[Tracker] Handling topic.participants.updated event');
        likesModule.handleTopicParticipantsUpdated(this, data);
      } else if (action === 'topic.comment.updated' || action === 'comment.updated' || action === 'comment.created' || action === 'topic.comment.created') {
        commentsModule.handleCommentsResponse(this, data);
      } else if (action === 'topic.comment.removed' || action === 'comment.removed' || action === 'comment.deleted') {
        commentsModule.handleCommentRemoved(this, data);
      } else if (action === 'chat.message.created') {
        chatModule.handleChatResponse(this, data, { isRealtimePush: true });
      } else if (action === 'chat.updated' || action === 'chat.message.updated' || action === 'chat.message.edited') {
        chatModule.handleChatResponse(this, data);
      } else if (action === 'chat.message.removed' || action === 'chat.message.deleted') {
        chatModule.handleMessageRemoved(this, data);
      } else if (action === 'topic.updated') {
        this._handleTopicUpdated(data.content || data);
      } else if (action === 'feed.card.created' || action === 'topic.created') {
        // Standalone live-feed push (previously only handled inside _handleBulk)
        const raw = data.content || {};
        const content = raw.content && typeof raw.content === 'object' ? raw.content : raw;
        const parsed = feedModule.parseSingleTopic(this, content, 'live');
        if (parsed) this.liveFeed[parsed.topic_id] = parsed;
      } else if (action === 'feed.personal.card.created' || action === 'feed.personal.topic.created') {
        // New topic from a faved user in the personal feed
        const raw = data.content || {};
        const content = raw.content && typeof raw.content === 'object' ? raw.content : raw;
        const parsed = feedModule.parseSingleTopic(this, content, 'personal');
        if (parsed) this.personalFeed[parsed.topic_id] = parsed;
      } else if (action === 'author.updated') {
        this._handleAuthorUpdated(data.content || data);
      } else if (action === 'feed.carousel.cards.created') {
        // Carousel cards pushed after feed.carousel.next — kept in memory for the Discover row
        const cards = Array.isArray(data.content) ? data.content : (data.content?.cards || []);
        if (cards.length > 0) {
          this.carouselFeedCards = [...(this.carouselFeedCards || []), ...cards].slice(-60);
        }
      } else if (action === 'feed.carousel.cards.removed') {
        const removedId = (data.content && (data.content.id || data.content.topic_id)) || null;
        if (removedId && Array.isArray(this.carouselFeedCards)) {
          this.carouselFeedCards = this.carouselFeedCards.filter(
            (c) => (c?.content?.id || c?.id) !== removedId
          );
        }
      } else if (['feed.personal.counter.updated', 'gift.new_counter.updated', 'talk.request.counter_updated', 'club.counter.updated', 'club.air.updated', 'club.item.updated', 'club.wave.updated', 'connection.reset'].includes(action)) {
        // Passive counters/state pushes — logged for the traffic panel; no action needed yet.
        this.logTraffic('Push', { action, content: data.content });
      }

      if (action === 'chat.counter.updated' || msgType === 'chat.counter.updated') {
        this._handleChatCounterUpdate(data);
      }

      if (action === 'visitor.counter.updated' || msgType === 'visitor.counter.updated') {
        this._handleVisitorCounterUpdate(data);
      }

      if (action === 'activity.counter.updated' || action === 'activity.updated' || msgType === 'activity.counter.updated') {
        this._handleActivityUpdate(data);
      }

    } catch (e) {
      this.logTraffic("Error", { error: e.message, message_preview: message.slice(0, 200) });
    }
  }

  _handleBulk(data, reqId) {
    const bulkItems = data.items || data.bulk || [];

    for (const item of bulkItems) {
      const itAction = item.action;

      if (itAction === 'topic.created' || itAction === 'feed.card.created') {
        const raw = item.content || {};
        const content = raw.content && typeof raw.content === 'object' ? raw.content : raw;
        const parsed = feedModule.parseSingleTopic(this, content, 'live');
        if (parsed) {
          this.liveFeed[parsed.topic_id] = parsed;
        }
      } else if (itAction === 'topic.removed' || itAction === 'feed.card.removed') {
        this._handleTopicRemoved(item.content || item);
      } else if (itAction === 'like.updated') {
        likesModule.handleLikeUpdated(this, item);
      } else if (itAction === 'topic.participants.updated') {
        likesModule.handleTopicParticipantsUpdated(this, item);
      } else if (itAction === 'topic.comment.updated' || itAction === 'comment.updated' || itAction === 'comment.created' || itAction === 'topic.comment.created') {
        commentsModule.handleCommentsResponse(this, item);
      } else if (itAction === 'topic.comment.removed' || itAction === 'comment.removed' || itAction === 'comment.deleted') {
        commentsModule.handleCommentRemoved(this, item);
      } else if (itAction === 'chat.message.created') {
        chatModule.handleChatResponse(this, item, { isRealtimePush: true });
      } else if (itAction === 'chat.updated' || itAction === 'chat.message.updated' || itAction === 'chat.message.edited') {
        chatModule.handleChatResponse(this, item);
      } else if (itAction === 'chat.message.removed' || itAction === 'chat.message.deleted') {
        chatModule.handleMessageRemoved(this, item);
      } else if (itAction === 'chat.counter.updated') {
        this._handleChatCounterUpdate(item);
      } else if (itAction === 'topic.updated') {
        this._handleTopicUpdated(item.content || item);
      } else if (itAction === 'feed.personal.card.created' || itAction === 'feed.personal.topic.created') {
        const raw = item.content || {};
        const content = raw.content && typeof raw.content === 'object' ? raw.content : raw;
        const parsed = feedModule.parseSingleTopic(this, content, 'personal');
        if (parsed) this.personalFeed[parsed.topic_id] = parsed;
      } else if (itAction === 'author.updated') {
        this._handleAuthorUpdated(item.content || item);
      } else if (itAction === 'feed.carousel.cards.created') {
        const cards = Array.isArray(item.content) ? item.content : (item.content?.cards || []);
        if (cards.length > 0) {
          this.carouselFeedCards = [...(this.carouselFeedCards || []), ...cards].slice(-60);
        }
      } else if (itAction === 'feed.carousel.cards.removed') {
        const removedId = (item.content && (item.content.id || item.content.topic_id)) || null;
        if (removedId && Array.isArray(this.carouselFeedCards)) {
          this.carouselFeedCards = this.carouselFeedCards.filter(
            (c) => (c?.content?.id || c?.id) !== removedId
          );
        }
      } else if (itAction === 'author.updated') {
        this._handleAuthorUpdated(item.content || item);
      } else if (itAction === 'activity.counter.updated' || itAction === 'activity.updated') {
        this._handleActivityUpdate(item);
      }
    }

    // Send a single bulk_response acknowledging all items at once
    const bulkResponse = {
      bulk: bulkItems.map(item => ({
        content: {},
        ok: true,
        request_id: item.request_id,
        type: "response"
      })),
      request_id: reqId,
      type: "bulk_response"
    };

    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(bulkResponse));
    }
  }

  _handleAuthorUpdated(payload) {
    // author.updated: passive real-time user status/name/boost updates.
    // Free signal: updates users.last_seen/status/name without visiting profiles.
    const content = payload.content && typeof payload.content === 'object' ? payload.content : payload;
    const userId = content.id || content.user_id;
    if (!userId) return;
    const accountToken = this.getActiveAccount();
    if (!accountToken) return;
    try {
      this.db.applyAuthorUpdate(accountToken, userId, content);
      if (this.isWatchingUser && this.isWatchingUser(userId)) {
        const parts = [];
        if (content.status) parts.push(`status: ${content.status}`);
        if (content.name) parts.push(`name: ${content.name}`);
        this.db.upsertWatchActivities(accountToken, userId, [{
          activity_type: 'status',
          object_id: `author_updated:${userId}:${Date.now()}`,
          title: 'Live status update',
          text: parts.join(' · ') || 'profile signal',
          activity_at: new Date().toISOString(),
          metadata: { status: content.status || null, name: content.name || null },
        }]);
      }
    } catch (e) {
      this.logTraffic('Error', { error: e.message, where: '_handleAuthorUpdated' });
    }
  }

  _handleTopicRemoved(payload) {
    const accountToken = this.getActiveAccount();
    if (!accountToken || !payload) return;
    const content = payload.content && typeof payload.content === 'object' ? payload.content : payload;
    const topicId = content.id || content.topic_id || payload.id || payload.topic_id;
    if (!topicId) return;
    this.db.markTopicDeleted(accountToken, topicId);
    delete this.liveFeed[topicId];
    delete this.personalFeed[topicId];
    delete this.myFeed[topicId];
  }

  async createTopic(title, options = {}) {
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const text = typeof title === 'string' ? title.trim() : '';
    if (!text) return { ok: false, error: 'title_missing', message: 'Enter your message.' };
    if (text.length < 10) return { ok: false, error: 'title_len_short', message: 'Topic: 10 characters min.' };

    const languageCode = (options && typeof options.language_code === 'string' && options.language_code.trim())
      ? options.language_code.trim()
      : 'en';
    try {
      const res = await this.apiRequest('topic.create', { title: text, language_code: languageCode }, 15000);
      if (!res || res.ok === false) return this._apiError(res, 'topic_create_failed');

      const accountToken = this.getActiveAccount();
      let parsed = null;
      const content = res.content;
      if (content && typeof content === 'object') {
        const candidate = content.topic || content.card || content;
        if (candidate && typeof candidate === 'object' && (candidate.id || candidate.topic_id)) {
          if (!candidate.id && candidate.topic_id) candidate.id = candidate.topic_id;
          parsed = feedModule.parseSingleTopic(this, candidate, 'my');
        }
      }
      if (parsed) return { ok: true, topic: parsed };

      // Some successful create responses do not include the card; refresh own topics.
      feedModule.fetchMyTopics(this, this.ws, null, 50);
      await new Promise(r => setTimeout(r, 700));
      const topics = this.db.getTopics(accountToken, 'my', 10);
      const found = topics.find(t => t.title === text);
      return { ok: true, topic: found || null, created: true };
    } catch (err) {
      return { ok: false, error: err.code || 'request_failed', message: err.message || 'Could not post topic.' };
    }
  }

  async deleteTopic(topicId) {
    if (!topicId) return { ok: false, error: 'topic_id_required', message: 'Topic id is required.' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const accountToken = this.getActiveAccount();
    const existing = this.db.getTopicById(accountToken, topicId);
    const ownId = this.selfUserId || this.getProfile()?.user_id;
    if (existing && existing.feed_type !== 'my' && ownId && existing.author_id && existing.author_id !== ownId) {
      return { ok: false, error: 'not_owner', message: 'Only your own topics can be deleted.' };
    }

    try {
      const res = await this.apiRequest('topic.remove', { id: topicId }, 15000);
      if (!res || res.ok === false) return this._apiError(res, 'topic_remove_failed');
      const deletedAt = new Date().toISOString();
      this.db.markTopicDeleted(accountToken, topicId, deletedAt);
      delete this.liveFeed[topicId];
      delete this.personalFeed[topicId];
      delete this.myFeed[topicId];
      return { ok: true, topic_id: topicId, deleted_at: deletedAt };
    } catch (err) {
      return { ok: false, error: err.code || 'request_failed', message: err.message || 'Could not delete topic.' };
    }
  }

  _sendResponse(reqId) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;

    const response = {
      content: {},
      ok: true,
      request_id: reqId,
      type: "response"
    };

    this.ws.send(JSON.stringify(response));
  }

  _saveProfileFromRaw(userId, profile, extraStats = {}) {
    if (!userId || !profile || typeof profile !== 'object') return;
    const avatarUrl = typeof profile.avatar === 'string'
      ? profile.avatar.replace('{size}', '304')
      : (profile.avatar?.url ? profile.avatar.url.replace('{size}', '304') : '');
    const countryTitle = (profile.country && typeof profile.country === 'object')
      ? (profile.country.title || profile.country.a2 || '')
      : (profile.country || '');

    this.userBasicInfo = {
      user_id: userId,
      name: profile.name || 'Unknown',
      avatar: avatarUrl,
      about: profile.about || '',
      age: profile.age ?? '',
      gender: profile.gender || '',
      country: countryTitle
    };

    const mergedStats = {
      ...(profile.stats || {}),
      custom_info: profile.custom_info || [],
      ...extraStats
    };
    this.userStats = mergedStats;

    this.db.upsertSelfProfile(
      this.activeAccountToken,
      userId,
      this.userBasicInfo.name,
      String(this.userBasicInfo.age || ''),
      this.userBasicInfo.gender,
      countryTitle,
      this.userBasicInfo.about,
      avatarUrl,
      mergedStats,
      {
        settings: profile.settings && typeof profile.settings === 'object' ? profile.settings : null,
        show: profile.show && typeof profile.show !== 'string' ? profile.show : null,
        params: profile.params && typeof profile.params === 'object' ? profile.params : null,
        is_private: profile.is_private,
      }
    );

    if (this.currentToken) {
      this.db.upsertAppAccount(
        this.currentToken,
        this.currentUdid || '',
        userId,
        this.userBasicInfo.name,
        avatarUrl
      );
    }
  }

  _handleOwnProfileResponse(data) {
    const profile = data.content?.profile || data.content || {};
    const userId = profile.id || this.selfUserId;
    if (userId) {
      this.selfUserId = userId;
      this._saveProfileFromRaw(userId, profile);
    }
  }

  _extractVisitorItems(content) {
    if (Array.isArray(content)) return content;
    if (Array.isArray(content?.content)) return content.content;
    if (Array.isArray(content?.visitors)) return content.visitors;
    return [];
  }

  _ingestVisitorItems(accountToken, items) {
    if (!accountToken || !Array.isArray(items) || items.length === 0) return 0;
    let stored = 0;

    this.db.runBatch(() => {
      for (const v of items) {
        if (!v || typeof v !== 'object') continue;
        const userObj = v.user && typeof v.user === 'object' ? v.user : null;
        const visitorId = v.id || userObj?.id;
        if (!visitorId) continue;

        let avatarUrl = '';
        if (userObj?.avatar) {
          avatarUrl = typeof userObj.avatar === 'string' ? userObj.avatar : (userObj.avatar.url || '');
        } else if (typeof v.preview === 'string') {
          avatarUrl = v.preview;
        } else if (typeof v.avatar === 'string') {
          avatarUrl = v.avatar;
        }
        avatarUrl = avatarUrl.replace('{size}', '304');

        const name = userObj?.name || v.name || 'Locked Visitor';
        const countryObj = userObj?.country || v.country;
        const country = (countryObj && typeof countryObj === 'object') ? (countryObj.title || countryObj.a2 || 'Unknown') : (countryObj || 'Unknown');
        const lastSeen = v.last_visit || v.last_seen || new Date().toISOString();
        const visitCount = v.visits?.count ?? v.visits_count ?? 1;

        if (userObj?.id) {
          this.db.upsertUser(
            accountToken,
            userObj.id,
            userObj.name || name,
            userObj.age || 'N/A',
            country,
            avatarUrl,
            { userObj }
          );
        }

        this.db.upsertVisitor(accountToken, visitorId, name, avatarUrl, country, lastSeen, {
          matchedUserId: userObj?.id || null,
          visitCount,
          isNew: Boolean(v.is_new),
          isLocked: !userObj,
          rawUser: userObj
        });
        stored++;
      }
    });

    return stored;
  }

  _handleVisitorListResponse(data) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return;

    const content = data.content;
    const items = this._extractVisitorItems(content);
    console.log(`[Visitors] Received ${items.length} visitors`);

    this._ingestVisitorItems(accountToken, items);

    if (typeof content?.count === 'number') {
      this.profileVisitorCount = content.count;
    }

    // Historical archive runs in the background and resumes from its stored cursor.
    this.syncVisitorHistory(false).catch((e) => {
      console.log('[Visitors] History sync error:', e.message);
    });
  }

  _handleVisitorCounterUpdate(data) {
    const content = data.content || {};
    if (typeof content.total === 'number') {
      this.profileVisitorCount = content.total;
    }
    if (this.isConnected && this.ws) {
      this.fetchVisitors(100, false);
    }
  }

  _handleChatCounterUpdate(data) {
    const content = data?.content || {};
    const rawCounter = content.counter ?? content.count ?? content.unread_count;
    if (rawCounter !== undefined && rawCounter !== null && !Number.isNaN(Number(rawCounter))) {
      const counter = Math.max(0, Number(rawCounter));
      this.chatUnreadCounter = counter;
      const accountToken = this.getActiveAccount();
      if (accountToken && counter === 0) {
        this.db.clearAllChatsUnread(accountToken);
      } else if (counter > 0 && this.isConnected && this.ws) {
        chatModule.fetchChats(this, this.ws, null, null, 25);
      }
    }
  }

  getChatUnreadCount() {
    const accountToken = this.getActiveAccount();
    const dbStats = this.db.getChatsUnreadStats(accountToken);
    const dbUnread = Number(dbStats?.unread_messages) || 0;
    if (this.isConnected && typeof this.chatUnreadCounter === 'number') {
      if (this.chatUnreadCounter === 0) return 0;
      return Math.max(dbUnread, this.chatUnreadCounter);
    }
    return dbUnread;
  }

  markChatReadLocal(chatId) {
    const accountToken = this.getActiveAccount();
    if (!accountToken || !chatId) return;
    this.db.markChatRead(accountToken, chatId);
    const dbStats = this.db.getChatsUnreadStats(accountToken);
    this.chatUnreadCounter = Number(dbStats?.unread_messages) || 0;
  }

  _handleActivityUpdate() {
    if (!this.isConnected) return;
    this._scheduleNotificationsFetch(2500);
  }

  _handleLoginResponse(data) {
    const content = data.content || {};
    const profile = content.profile && typeof content.profile === 'object' ? content.profile : {};
    const userId = content.user_id || profile.id;

    if (userId) {
      this.selfUserId = userId;
      this.isConnected = true;
      // Login succeeded: session is healthy again, reset reconnect bookkeeping.
      this.authState = 'authenticated';
      this.logTraffic('System', { status: 'Authenticated', user_id: userId });
      this.reconnectAttempts = 0;
      this.nextReconnectAt = null;
      this.lastConnectedAt = new Date().toISOString();

      if (typeof content.visitors_count === 'number') {
        this.profileVisitorCount = content.visitors_count;
      } else if (typeof content.visitor_counter === 'number') {
        this.profileVisitorCount = content.visitor_counter;
      }

      if (this.loginEvent) {
        this.loginEvent(true);
        this.loginEvent = null;
      }

      if (profile.name || content.name) {
        this._saveProfileFromRaw(userId, profile.name ? profile : content);
      } else {
        this.db.upsertAppAccount(
          this.currentToken,
          this.currentUdid || '',
          userId,
          'Unknown',
          ''
        );
      }

      // Fetch own profile, visitors, faves (both directions), and initial my topics right after login
      this.fetchOwnProfile();
      this.fetchVisitors(100, false);
      this.syncVisitorHistory(false).catch((e) => {
        console.log('[Visitors] History sync error:', e.message);
      });
      this.fetchFaves();
      feedModule.fetchMyTopics(this, this.ws, null, 50);
      this._scheduleNotificationsFetch(1500);
      this._scheduleWatchSync(4000, null, false);
    } else if (content.error) {
      this.lastLoginError = content.error;
      this.isConnected = false;
      this.authState = 'connection_error';
      // Distinguish an expired/invalid token (do not retry) from transient errors.
      const errText = String(content.error || '').toLowerCase();
      if (errText.includes('invalid') || errText.includes('auth') || errText.includes('token')) {
        this.authState = 'auth_invalid';
        this.lastWsError = content.error;
        this._cancelReconnect();
      }

      if (this.loginEvent) {
        this.loginEvent(false);
        this.loginEvent = null;
      }
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.logTraffic('System', { status: 'Login rejected; closing socket', error: content.error });
        this.ws.close(4000, 'login_failed');
      }
    }
  }

  connect(token, udid, payloadStr) {
    return new Promise(async (resolve) => {
      await this.ensureReady();

      if (this.isConnected && this.currentToken === token && this.ws?.readyState === WebSocket.OPEN) {
        this.logTraffic('System', { status: 'Connect ignored: already connected' });
        resolve('connected');
        return;
      }
      if (this.authState === 'connecting' && this.loginEvent && this.currentToken === token) {
        this.logTraffic('System', { status: 'Connect request joined existing attempt' });
        const existingLoginEvent = this.loginEvent;
        this.loginEvent = (success) => {
          existingLoginEvent(success);
          resolve(success ? 'connected' : `error:${this.lastLoginError}`);
        };
        return;
      }

      if (this.ws) {
        const previousSocket = this.ws;
        this.ws = null;
        previousSocket.removeAllListeners();
        previousSocket.close();
      }

      try {
        let payload = getDefaultPayload(token);
        console.log('[CONNECT] Opening Wakie WebSocket');

        if (payload && payload.content) {
          payload.content.now = new Date().toISOString().slice(0, 19).replace('T', 'T');
        }

        const headers = {
          'X-AUTH-TOKEN': token,
          'X-UDID': udid,
          'User-Agent': 'Wizdom/6.32.4; Android 11; sdk_gphone_x86',
          'Accept-Encoding': 'gzip',
          'Accept-Language': 'en-US',
          'Sec-WebSocket-Extensions': 'permessage-deflate; client_max_window_bits'
        };

        this.currentToken = token;
        this.currentUdid = udid;
        this.setActiveAccount(token);
        this.isConnected = false;
        this.userDisconnected = false;
        this.authState = 'connecting';
        this.trafficLog = [];
        this.logTraffic('System', { status: 'Connection attempt started', reconnect_attempt: this.reconnectAttempts });

        const wsUrl = WSS_URL;

        const socket = new WebSocket(wsUrl, {
          headers: headers
        });
        this.ws = socket;

        socket.on('open', () => {
          if (this.ws !== socket) return;
          this.logTraffic('System', { status: 'WebSocket transport open' });
          socket.send(JSON.stringify(payload));
          this.logTraffic("Sent", payload);
        });

        socket.on('message', (data) => {
          if (this.ws !== socket) return;
          const message = data.toString();
          this.processMessage(message);
        });

        socket.on('close', (code, reason) => {
          if (this.ws !== socket) return;
          this.ws = null;
          this.isConnected = false;
          this._rejectPendingApiRequests('ws_closed');
          this.logTraffic("System", { status: "Disconnected", code: code, msg: reason.toString(), reconnect_attempt: this.reconnectAttempts });
          this._maybeScheduleReconnect(code, reason.toString());
        });

        socket.on('error', (err) => {
          if (this.ws !== socket) return;
          this.lastWsError = err.message || String(err);
          this.logTraffic("System", { error: this.lastWsError });
        });

        this.loginEvent = (success) => {
          if (success) {
            resolve('connected');
          } else {
            resolve(`error:${this.lastLoginError}`);
          }
        };

        setTimeout(() => {
          if (this.loginEvent) {
            const cb = this.loginEvent;
            this.loginEvent = null;
            this.authState = 'connection_timeout';
            this.lastLoginError = 'login_timeout';
            this.logTraffic('System', { status: 'Login response timed out; closing socket' });
            cb(false);
            if (this.ws === socket && socket.readyState === WebSocket.OPEN) socket.close(4000, 'login_timeout');
          }
        }, 10000);

      } catch (e) {
        resolve(`error:${e.message}`);
      }
    });
  }

  disconnect() {
    this.userDisconnected = true;
    this._cancelReconnect();
    this.authState = 'disconnected';
    this.nextReconnectAt = null;
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.isConnected = false;
    this._rejectPendingApiRequests('disconnected');
  }

  // ---- Session / auto-reconnect helpers (#32) ----

  _cancelReconnect() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  _maybeScheduleReconnect(code, reason) {
    if (this.userDisconnected || this.isConnected) return;
    if (this.authState === 'auth_invalid') return; // token expired: user must fix it
    const MAX_ATTEMPTS = 15;
    if (this.reconnectAttempts >= MAX_ATTEMPTS) {
      this.authState = 'gave_up';
      this.lastWsError = `gave up after ${this.reconnectAttempts} reconnect attempts (last: code ${code} ${reason || ''})`;
      this.logTraffic('System', { status: 'Auto-reconnect gave up', attempts: this.reconnectAttempts });
      return;
    }
    const delay = Math.min(5000 * Math.pow(2, this.reconnectAttempts), 60000);
    this.reconnectAttempts += 1;
    this.authState = 'reconnecting';
    this.nextReconnectAt = new Date(Date.now() + delay).toISOString();
    this.lastWsError = `connection lost (code ${code}${reason ? `: ${reason}` : ''})`;
    this.logTraffic('System', {
      status: 'Auto-reconnect scheduled',
      attempt: this.reconnectAttempts,
      in_seconds: Math.round(delay / 1000),
    });
    this._cancelReconnect();
    this.reconnectTimer = setTimeout(async () => {
      this.reconnectTimer = null;
      if (this.userDisconnected || this.isConnected) return;
      this.logTraffic('System', { status: 'Auto-reconnecting', attempt: this.reconnectAttempts });
      try {
        const result = await this.connect(this.currentToken, this.currentUdid);
        if (typeof result === 'string' && result.startsWith('error')) {
          // connect() failed; retry unless the token itself was rejected.
          if (this.authState !== 'auth_invalid') this._maybeScheduleReconnect(0, result);
        }
      } catch (e) {
        this._maybeScheduleReconnect(0, e.message);
      }
    }, delay);
  }

  getSessionStatus() {
    return {
      auth_state: this.authState,
      connected: this.isConnected,
      user_disconnected: this.userDisconnected,
      reconnect_attempts: this.reconnectAttempts,
      next_reconnect_at: this.nextReconnectAt,
      last_connected_at: this.lastConnectedAt,
      last_error: this.lastWsError || this.lastLoginError || null,
      active_account_user_id: this.selfUserId || null,
    };
  }

  startBackgroundPolling() {
    if (this.backgroundPollTimer) clearInterval(this.backgroundPollTimer);
    let tick = 0;
    this.backgroundPollTimer = setInterval(() => {
        const now = Date.now();
        const drift = this._lastBackgroundPollAt ? now - this._lastBackgroundPollAt - 2000 : 0;
        this._lastBackgroundPollAt = now;
        if (drift > 1500) this.logTraffic('System', { status: 'Event loop delayed', delay_ms: drift });
        if (!this.isConnected || !this.ws) {
          clearInterval(this.backgroundPollTimer);
          this.backgroundPollTimer = null;
          return;
        }
        // Sync queue pause (#25): skip this tick entirely while paused.
        if (this.isSyncPaused()) {
          return;
        }

        try {
          feedModule.fetchLiveFeed(this, this.ws);
          feedModule.fetchPersonalFeed(this, this.ws);

          if (tick % 30 === 0) {
            feedModule.fetchMyTopics(this, this.ws, null, 50);
          }

          if (tick % 10 === 0) {
            chatModule.fetchChats(this, this.ws, null, null, 50);
          }

          tick++;
        } catch (e) {
          // Ignore polling errors
        }
      }, 2000);
  }

  fetchHistory(feedType, lastId) {
    feedModule.fetchHistory(this, feedType, lastId);
  }

  fetchMyTopics(lastId, limit) {
    feedModule.fetchMyTopics(this, this.ws, lastId, limit);
  }

  fetchUserTopics(userId, lastId = null, limit = 20, { force = false } = {}) {
    if (this.isStealthMode() && !force) {
      return { ok: false, error: 'stealth_mode', message: 'Stealth Mode is ON — click Refresh to load user topics.' };
    }
    feedModule.fetchUserTopics(this, this.ws, userId, lastId, limit);
    return { ok: true };
  }

  // ==================== On-demand public profile API ====================
  // Used by server endpoints to fetch another user's public profile sections
  // over the live WS and resolve directly via request_id (`api.*`).

  apiRequest(action, content, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      if (!this.isConnected || !this.ws || this.ws.readyState !== 1) {
        const err = new Error('WebSocket not connected');
        err.code = 'offline';
        this._logApiFailure({ action, error: 'offline', message: err.message });
        reject(err);
        return;
      }
      const request_id = `api.${action}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const timer = setTimeout(() => {
        this.pendingApiRequests.delete(request_id);
        const err = new Error(`Request timeout: ${action}`);
        err.code = 'timeout';
        this._logApiFailure({ action, request_id, error: 'timeout', message: err.message });
        reject(err);
      }, timeoutMs);
      this.pendingApiRequests.set(request_id, { resolve, reject, timer, action, queued_at: Date.now(), sent_at: null });
      const payload = { action, content: content || {}, request_id, type: 'request' };
      this._throttledSend(payload).catch((e) => {
        clearTimeout(timer);
        this.pendingApiRequests.delete(request_id);
        this._logApiFailure({ action, request_id, error: 'send_failed', message: e.message });
        reject(e);
      });
    });
  }

  _apiError(res, fallback = 'request_failed') {
    const code = res?.content?.error || res?.error || fallback;
    const message = res?.content?.message || res?.message || code;
    return { ok: false, error: code, message };
  }

  async fetchPublicProfile(userId, { force = false } = {}) {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (this.isStealthMode() && !force) {
      return {
        ok: false,
        error: 'stealth_mode',
        message: 'Stealth Mode is ON — live profile visit blocked. Click Refresh to visit explicitly.',
      };
    }
    const res = await this.apiRequest('user.get_profile', { id: userId });
    if (res && res.ok === false) return this._apiError(res);
    const profile = res && res.content && typeof res.content === 'object' ? res.content : null;
    if (!profile || !profile.id) return { ok: false, error: 'empty_profile' };
    this.db.upsertUserProfile(this.getActiveAccount(), profile);
    return { ok: true, profile };
  }

  async getUserProfileForApi(userId, fetchLive = true, { force = false } = {}) {
    const accountToken = this.getActiveAccount();
    const cached = this.db.getUserProfile(accountToken, userId);
    const stealthBlocked = this.isStealthMode() && !force;
    if (!fetchLive || stealthBlocked || !this.isConnected || !this.ws) {
      return {
        profile: cached,
        source: cached ? 'cache' : 'none',
        stealth_blocked: stealthBlocked,
      };
    }
    try {
      const live = await this.fetchPublicProfile(userId, { force });
      if (live.ok) {
        return { profile: this.db.getUserProfile(accountToken, userId), source: 'live', stealth_blocked: false };
      }
      return { profile: cached, source: cached ? 'cache' : 'none', live_error: live, stealth_blocked: false };
    } catch (e) {
      return {
        profile: cached,
        source: cached ? 'cache' : 'none',
        live_error: { ok: false, error: e.code || 'request_failed', message: e.message },
        stealth_blocked: false,
      };
    }
  }

  async fetchPublicClubs(userId, { force = false } = {}) {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (this.isStealthMode() && !force) {
      return { ok: false, error: 'stealth_mode', message: 'Stealth Mode is ON — click Refresh to load clubs.' };
    }
    const res = await this.apiRequest('club.get_user_profile_clubs_list', { user_id: userId });
    if (res && res.ok === false) return this._apiError(res);
    const clubs = Array.isArray(res.content) ? res.content : [];
    return { ok: true, clubs };
  }

  _normalizePublicFave(item, direction) {
    const user = (item && typeof item.user === 'object' && item.user) ? item.user : (item || {});
    let avatarUrl = '';
    if (typeof user.avatar === 'string') avatarUrl = user.avatar.replace('{size}', '304');
    else if (user.avatar && typeof user.avatar === 'object') avatarUrl = String(user.avatar.url || '').replace('{size}', '304');
    const country = (user.country && typeof user.country === 'object')
      ? (user.country.title || user.country.a2 || '')
      : (user.country || '');
    return {
      direction,
      fave_id: item?.id || null,
      user_id: user.id || '',
      name: user.name || 'Unknown',
      avatar_url: avatarUrl,
      gender: user.gender || '',
      age: user.age === null || user.age === undefined ? '' : String(user.age),
      country,
      status: user.status || '',
      timezone: user.timezone || '',
      languages: Array.isArray(user.user_languages) ? user.user_languages : [],
      rating_value: Number(user.rating?.value || 0),
      rating_count: Number(user.rating?.count || 0),
      in_faves: user.in_faves === 'yes' ? 'yes' : 'no',
      fave_created_at: item?.created || null,
      confirmed_at: item?.confirmed || null,
    };
  }

  async fetchPublicFaves(userId, direction = 'received', lastId = null, limit = 50, { force = false } = {}) {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (this.isStealthMode() && !force) {
      return { ok: false, error: 'stealth_mode', message: 'Stealth Mode is ON — click Refresh to load faves.' };
    }
    const dir = direction === 'sent' ? 'sent' : 'received';
    const action = dir === 'sent' ? 'faves.get_faves_list' : 'faves.get_faved_list';
    const lim = Math.max(1, Math.min(Number(limit) || 50, 50));
    const content = { user_id: userId, direction: 'desc', limit: lim };
    if (lastId) content.last_id = lastId;
    const res = await this.apiRequest(action, content);
    if (res && res.ok === false) return this._apiError(res);
    const items = Array.isArray(res.content)
      ? res.content
      : (Array.isArray(res.content?.items) ? res.content.items : []);
    const faves = items.map(it => this._normalizePublicFave(it, dir));
    const last = items[items.length - 1];
    const nextCursor = last?.id || null;
    const hasMore = items.length === lim && !!nextCursor && nextCursor !== lastId;
    return { ok: true, direction: dir, faves, nextCursor, hasMore, count: faves.length };
  }

  // ---- Wakie-native fave actions (#13) ---------------------------------------
  // faves.add / faves.remove / faves.confirm / faves.decline / faves.find_faved
  async faveUser(userId) {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (!this.isConnected || !this.ws) return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    const res = await this.apiRequest('faves.add', { user_id: userId }, 20000);
    if (res && res.ok === false) return this._apiError(res);
    // Refresh the sent faves list so the new fave/request shows up immediately.
    this.fetchFaves().catch(() => {});
    return { ok: true, result: res.content };
  }

  async unfaveUser(userId) {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (!this.isConnected || !this.ws) return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    const res = await this.apiRequest('faves.remove', { user_id: userId }, 20000);
    if (res && res.ok === false) return this._apiError(res);
    this.fetchFaves().catch(() => {});
    return { ok: true, result: res.content };
  }

  async confirmFaveRequest(userId) {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (!this.isConnected || !this.ws) return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    const res = await this.apiRequest('faves.confirm', { user_id: userId }, 20000);
    if (res && res.ok === false) return this._apiError(res);
    this.fetchFaves().catch(() => {});
    return { ok: true };
  }

  async declineFaveRequest(userId) {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (!this.isConnected || !this.ws) return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    const res = await this.apiRequest('faves.decline', { user_id: userId }, 20000);
    if (res && res.ok === false) return this._apiError(res);
    this.fetchFaves().catch(() => {});
    return { ok: true };
  }

  async findFaved(input) {
    if (!input || !String(input).trim()) return { ok: true, faves: [] };
    if (!this.isConnected || !this.ws) return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    const res = await this.apiRequest('faves.find_faved', { input: String(input).trim() }, 20000);
    if (res && res.ok === false) return this._apiError(res);
    const items = Array.isArray(res.content)
      ? res.content
      : (Array.isArray(res.content?.items) ? res.content.items : []);
    return { ok: true, faves: items.map((it) => this._normalizePublicFave(it, 'received')) };
  }

  // Own privacy settings (#13): forwards settings fields to `user.update` and
  // re-fetches the own profile so the local DB reflects Wakie's state.
  async updateOwnSettings(settings = {}) {
    if (!settings || typeof settings !== 'object' || Object.keys(settings).length === 0) {
      return { ok: false, error: 'no_settings' };
    }
    if (!this.isConnected || !this.ws) return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    const res = await this.apiRequest('user.update', { settings }, 20000);
    if (res && res.ok === false) return this._apiError(res);
    try { await this.apiRequest('user.get_own_profile', {}, 15000); } catch (e) {}
    const profile = this.getProfile();
    return { ok: true, settings: profile?.settings || res.content?.settings || null };
  }

  async fetchPublicTopics(userId, lastId = null, limit = 20, { force = false } = {}) {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (this.isStealthMode() && !force) {
      return { ok: false, error: 'stealth_mode', message: 'Stealth Mode is ON — click Load Topics to fetch live topics.' };
    }
    const lim = Math.max(1, Math.min(Number(limit) || 20, 50));
    const content = { user_id: userId, direction: 'desc', limit: lim };
    if (lastId) content.last_id = lastId;
    const res = await this.apiRequest('feed.get_user_cards', content);
    if (res && res.ok === false) return this._apiError(res);
    const items = Array.isArray(res.content)
      ? res.content
      : (Array.isArray(res.content?.items) ? res.content.items : []);
    const topics = [];
    for (const item of items) {
      if (!item || typeof item !== 'object') continue;
      const topic = item.content && typeof item.content === 'object' ? item.content : item;
      const parsed = feedModule.parseSingleTopic(this, topic, 'live');
      if (parsed) {
        this.liveFeed[parsed.topic_id] = parsed;
        topics.push(parsed);
      }
    }
    const last = items[items.length - 1];
    const nextCursor = last?.id || last?.content?.id || topics[topics.length - 1]?.topic_id || null;
    const hasMore = items.length === lim && !!nextCursor && nextCursor !== lastId;
    return { ok: true, topics, nextCursor, hasMore, count: topics.length };
  }

  // ==================== Notifications (activity.get) ====================

  _scheduleNotificationsFetch(delay = 2000) {
    if (this.notificationsTimer) clearTimeout(this.notificationsTimer);
    this.notificationsTimer = setTimeout(() => {
      this.notificationsTimer = null;
      if (this.isSyncPaused()) { // sync queue pause (#25): retry shortly
        this._scheduleNotificationsFetch(10000);
        return;
      }
      this.fetchNotifications().catch(() => {});
    }, Math.max(500, Number(delay) || 2000));
    if (this.notificationsTimer.unref) this.notificationsTimer.unref();
  }

  async fetchNotifications() {
    const accountToken = this.getActiveAccount();
    if (!accountToken) {
      return { ok: false, error: 'no_account', message: 'No active account selected.' };
    }
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    if (this.notificationsPromise) return this.notificationsPromise;

    this.notificationsBusy = true;
    this.notificationsPromise = (async () => {
      try {
        const res = await this.apiRequest('activity.get', {}, 15000);
        if (!res || res.ok === false) {
          return this._apiError(res, 'notifications_fetch_failed');
        }
        const content = res.content;
        let items = [];
        if (Array.isArray(content)) {
          items = content;
        } else if (Array.isArray(content?.items)) {
          items = content.items;
        } else if (Array.isArray(content?.notifications)) {
          items = content.notifications;
        } else if (Array.isArray(content?.activity)) {
          items = content.activity;
        }
        const saved = this.db.upsertNotifications(accountToken, items);
        this.notificationsLastFetch = new Date().toISOString();
        return {
          ok: true,
          fetched: items.length,
          saved,
          stats: this.db.getNotificationStats(accountToken),
        };
      } catch (err) {
        return {
          ok: false,
          error: err.code || 'request_failed',
          message: err.message || 'Could not load notifications.',
        };
      } finally {
        this.notificationsBusy = false;
        this.notificationsPromise = null;
      }
    })();

    return this.notificationsPromise;
  }

  getNotifications(options = {}) {
    return this.db.getNotifications(this.getActiveAccount(), options);
  }

  getNotificationStats() {
    return this.db.getNotificationStats(this.getActiveAccount());
  }

  // #13/32: mark notifications as read on Wakie (activity.mark_read) + locally.
  async markNotificationsRead(ids = null) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account' };
    const local = this.db.markNotificationsRead(accountToken, ids);
    if (!this.isConnected || !this.ws) {
      return { ok: true, local_only: true, marked: local };
    }
    try {
      // activity.mark_read takes ONE id (string) per call: { id: "<notification_id>" }.
      const targets = ids && ids.length
        ? ids
        : (this.db.getNotifications(accountToken, { status: 'new', limit: 200 }) || []).map((n) => n.notification_id);
      let markedWakie = 0;
      let lastErr = null;
      for (const nid of targets.slice(0, 200)) {
        try {
          const res = await this.apiRequest('activity.mark_read', { id: nid }, 15000);
          if (res && res.ok === false) { lastErr = this._apiError(res); } else { markedWakie += 1; }
        } catch (e) { lastErr = e.message; }
      }
      if (markedWakie === 0 && lastErr) {
        return { ok: true, local_only: true, marked: local, wakie_error: lastErr };
      }
      return { ok: true, marked: local, marked_on_wakie: markedWakie, wakie: true };
    } catch (e) {
      return { ok: true, local_only: true, marked: local, wakie_error: e.message };
    }
  }

  // ==================== Scheduled posts ====================

  startPostScheduler() {
    if (this.schedulerTimer) return;
    this.schedulerTimer = setInterval(() => {
      if (this.isSyncPaused()) return; // sync queue pause (#25)
      this._runPostScheduler().catch(() => {});
    }, 12000);
    if (this.schedulerTimer.unref) this.schedulerTimer.unref();
  }

  async _runPostScheduler() {
    if (this.schedulerBusy) return;
    const accountToken = this.getActiveAccount();
    if (!accountToken) return;
    // Leave due posts pending while offline; they will be sent on reconnect.
    if (!this.isConnected || !this.ws) return;

    const due = this.db.getDueScheduledPosts(accountToken, new Date().toISOString(), 5);
    if (!due.length) return;

    this.schedulerBusy = true;
    try {
      for (const post of due) {
        if (!this.isConnected || !this.ws) break;
        const result = await this.createTopic(post.title);
        if (result && result.ok) {
          const topicId = result.topic?.topic_id || result.topic?.id || null;
          this.db.markScheduledPostPosted(accountToken, post.id, topicId);
          console.log(`[Scheduler] Posted scheduled post #${post.id}`);
        } else if (result && result.error === 'offline') {
          break;
        } else {
          this.db.markScheduledPostFailed(accountToken, post.id, result?.message || result?.error || 'post_failed');
          console.log(`[Scheduler] Failed scheduled post #${post.id}: ${result?.error || 'unknown'}`);
        }
      }
    } finally {
      this.schedulerBusy = false;
    }
  }

  // Fetches BOTH fave directions:
  //  - faves.get_faves_list -> 'sent'     (people I faved / my faves)
  //  - faves.get_faved_list -> 'received' (people who faved me)
  // Pagination cursor is the fave-relationship `id` (NOT user.id).
  fetchFaves() {
    if (!this.isConnected || !this.ws || !this.selfUserId) return;
    this.favesSync = {
      sent: { action: 'faves.get_faves_list', items: [], nextLastId: null, done: false, pages: 0 },
      received: { action: 'faves.get_faved_list', items: [], nextLastId: null, done: false, pages: 0 },
    };
    this._requestFavePage('sent');
    this._requestFavePage('received');
  }

  fetchFavorites() {
    return this.fetchFaves();
  }

  _requestFavePage(direction) {
    const st = this.favesSync && this.favesSync[direction];
    if (!st || st.done || !this.isConnected || !this.ws || !this.selfUserId) return;
    const payload = {
      action: st.action,
      content: {
        user_id: this.selfUserId,
        direction: 'desc',
        limit: 50,
        ...(st.nextLastId ? { last_id: st.nextLastId } : {}),
      },
      request_id: `${st.action}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      type: 'request',
    };
    this.ws.send(JSON.stringify(payload));
    this.logTraffic('Sent', payload);
  }

  _handleFavesListResponse(data) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return;
    const rid = data.request_id || '';
    const direction = rid.startsWith('faves.get_faved_list') ? 'received' : 'sent';
    const st = this.favesSync && this.favesSync[direction];
    if (!st) return;

    if (data.ok === false) {
      st.done = true;
      st.error = data.error || data.content?.error || 'faves_fetch_failed';
      console.warn(`[Faves] Sync aborted (${direction}) due to WS error:`, st.error);
      return;
    }

    const items = Array.isArray(data.content)
      ? data.content
      : (Array.isArray(data.content?.items) ? data.content.items : []);

    st.pages++;
    if (items.length) {
      st.items.push(...items);
      const last = items[items.length - 1];
      const nextId = last?.id || null;
      if (items.length < 50 || !nextId || nextId === st.nextLastId) {
        st.done = true;
      } else {
        st.nextLastId = nextId;
      }
    } else {
      st.done = true;
    }

    if (st.done) {
      const count = this.db.syncFaves(accountToken, direction, st.items);
      console.log(`[Faves] Synced ${direction}: ${count} users (${st.pages} pages)`);
    } else {
      this._requestFavePage(direction);
    }
  }

  getFavesForApi(direction = null, search = null, { requestStatus = null } = {}) {
    return this.db.getFaves(this.activeAccountToken, direction, search, { requestStatus });
  }

  getFaveEvents(options = {}) {
    return this.db.getFaveEvents(this.activeAccountToken, options);
  }

  getFaveEventStats() {
    return this.db.getFaveEventStats(this.activeAccountToken);
  }

  setUserFavorite(userId, isFavorite, fallbackUser = null) {
    return this.db.setUserFavorite(this.getActiveAccount(), userId, isFavorite, fallbackUser);
  }

  fetchOwnProfile() {
    if (!this.isConnected || !this.ws) return;
    const payload = {
      action: "user.get_own_profile",
      content: {},
      request_id: `user.get_own_profile_${Date.now()}`,
      type: "request"
    };
    this.ws.send(JSON.stringify(payload));
    this.logTraffic("Sent", payload);
  }

  fetchVisitors(limit = 100, isResetNewCounter = false) {
    if (!this.isConnected || !this.ws) return;
    const safeLimit = Math.min(Math.max(parseInt(limit, 10) || 100, 1), 100);
    const payload = {
      action: "visitor.get_list_v2",
      content: {
        direction: "desc",
        is_reset_new_counter: Boolean(isResetNewCounter),
        limit: safeLimit
      },
      request_id: `visitor.get_list_v2_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: "request"
    };
    this.ws.send(JSON.stringify(payload));
    this.logTraffic("Sent", payload);

    // While offline history is incomplete, keep archiving older pages in the background.
    this.syncVisitorHistory(false).catch((e) => {
      console.log('[Visitors] History sync error:', e.message);
    });
  }

  getVisitorSyncStatus() {
    const accountToken = this.getActiveAccount();
    const complete = accountToken
      ? this.db.getSetting(`visitors_history_complete_${accountToken}`, '0') === '1'
      : false;
    return {
      ...this.visitorsHistorySync,
      complete: this.visitorsHistorySync.running ? this.visitorsHistorySync.complete : complete
    };
  }

  getSyncStatus() {
    const visitorSync = this.getVisitorSyncStatus();
    const favesActive = ['sent', 'received'].some((dir) => {
      const st = this.favesSync && this.favesSync[dir];
      return Boolean(st && !st.done);
    });
    const components = {
      visitors_history: Boolean(visitorSync.running),
      faves: favesActive,
      notifications: Boolean(this.notificationsBusy),
      avatars: Boolean(this.avatarWorkerBusy),
      scheduler: Boolean(this.schedulerBusy),
      watch: Boolean(this.watchSyncBusy),
      chats: Boolean(this.chatsSyncBusy),
      my_topics: Boolean(this.myTopicsSync?.running),
    };
    const active = Object.keys(components).filter((key) => components[key]);
    return {
      syncing: active.length > 0,
      active,
      components,
      visitor_history: visitorSync,
      updatedAt: new Date().toISOString(),
    };
  }

  async syncVisitorHistory(force = false) {
    if (!this.isConnected || !this.ws || this.ws.readyState !== 1) return;
    if (this.isSyncPaused() && !force) return; // sync queue pause (#25)
    const accountToken = this.getActiveAccount();
    if (!accountToken) return;

    if (this._visitorsHistoryPromise) return this._visitorsHistoryPromise;

    const completeKey = `visitors_history_complete_${accountToken}`;
    const cursorKey = `visitors_history_cursor_${accountToken}`;
    const isComplete = this.db.getSetting(completeKey, '0') === '1';
    if (isComplete && !force) {
      this.visitorsHistorySync = {
        ...this.visitorsHistorySync,
        running: false,
        accountToken,
        complete: true,
        error: null
      };
      return;
    }

    if (force) {
      this.db.setSetting(completeKey, '0');
      this.db.setSetting(cursorKey, '');
    }

    let cursor = this.db.getSetting(cursorKey, '') || null;
    const initialStored = this.db.getVisitorsCount(accountToken);
    this.visitorsHistorySync = {
      running: true,
      accountToken,
      fetched: 0,
      total: this.profileVisitorCount || initialStored || 0,
      complete: false,
      error: null,
      updatedAt: new Date().toISOString()
    };

    this._visitorsHistoryPromise = (async () => {
      let fetched = 0;
      let total = this.profileVisitorCount || 0;
      let pageCount = 0;
      const pageSize = 100;

      try {
        while (this.isConnected && this.ws && this.ws.readyState === 1 && this.getActiveAccount() === accountToken) {
          const content = {
            direction: 'desc',
            is_reset_new_counter: false,
            limit: pageSize
          };
          if (cursor) content.last_id = cursor;

          const res = await this.apiRequest('visitor.get_list_v2', content, 15000);
          if (!res || res.ok === false) {
            const errCode = res?.content?.error || res?.error || 'visitor_history_request_failed';
            throw new Error(errCode);
          }

          const payload = res.content || {};
          if (typeof payload.count === 'number') {
            total = payload.count;
            this.profileVisitorCount = payload.count;
          }

          const items = this._extractVisitorItems(payload);
          if (items.length === 0) {
            this.db.setSetting(completeKey, '1');
            this.db.setSetting(cursorKey, '');
            this.visitorsHistorySync = {
              ...this.visitorsHistorySync,
              running: false,
              fetched,
              total,
              complete: true,
              error: null,
              updatedAt: new Date().toISOString()
            };
            return;
          }

          this._ingestVisitorItems(accountToken, items);
          fetched += items.length;
          pageCount++;

          const lastId = items[items.length - 1]?.id;
          if (items.length < pageSize || !lastId || lastId === cursor) {
            this.db.setSetting(completeKey, '1');
            this.db.setSetting(cursorKey, '');
            this.visitorsHistorySync = {
              ...this.visitorsHistorySync,
              running: false,
              fetched,
              total,
              complete: true,
              error: null,
              updatedAt: new Date().toISOString()
            };
            console.log(`[Visitors] History archive complete: ${fetched} items in ${pageCount} pages (stored=${this.db.getVisitorsCount(accountToken)})`);
            return;
          }

          cursor = lastId;
          this.db.setSetting(cursorKey, cursor);
          this.visitorsHistorySync = {
            ...this.visitorsHistorySync,
            running: true,
            fetched,
            total,
            complete: false,
            error: null,
            updatedAt: new Date().toISOString()
          };

          // Be gentle with Wakie while walking potentially hundreds of pages.
          await new Promise((resolve) => setTimeout(resolve, 25));
        }
      } catch (e) {
        this.visitorsHistorySync = {
          ...this.visitorsHistorySync,
          running: false,
          fetched,
          total,
          complete: false,
          error: e.message || 'sync_failed',
          updatedAt: new Date().toISOString()
        };
        console.log('[Visitors] History sync stopped:', e.message);
      }
    })();

    try {
      await this._visitorsHistoryPromise;
    } finally {
      this._visitorsHistoryPromise = null;
    }
  }

  fetchComments(topicId, lastId) {
    if (!this.isConnected || !this.ws) return;
    const reqId = `topic.comment.get_list_v2_${Date.now()}`;
    const payload = {
      action: "topic.comment.get_list_v2",
      content: { topic_id: topicId, direction: "desc", limit: 50 },
      request_id: reqId,
      type: "request"
    };
    if (lastId) payload.content.last_id = lastId;
    this.ws.send(JSON.stringify(payload));
    this.logTraffic("Sent", payload);
  }

  fetchChats(lastId, topicId, limit) {
    chatModule.fetchChats(this, this.ws, lastId, topicId, limit);
  }

  async fetchChatsPage(lastId = null, topicId = null, limit = 50) {
    const safeLimit = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100);
    const content = { limit: safeLimit, direction: 'desc' };
    if (topicId) content.topic_id = topicId;
    if (lastId) content.last_id = lastId;
    this.chatsSyncBusy = true;
    try {
      const res = await this.apiRequest('chat.get_list', content);
      if (res && res.ok === false) return this._apiError(res);
      chatModule.handleChatResponse(this, res);
      const page = chatModule.extractPageMeta(res, safeLimit, lastId);
      return { ok: true, ...page, total: this.getChatsCount() };
    } finally {
      this.chatsSyncBusy = false;
    }
  }

  fetchMessages(chatId, lastId, limit) {
    chatModule.fetchMessages(this, this.ws, chatId, lastId, limit);
  }

  async fetchMessagesPage(chatId, lastId = null, limit = 50) {
    if (!chatId) return { ok: false, error: 'chat_id_required' };
    const safeLimit = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100);
    const content = { id: chatId, direction: 'desc', limit: safeLimit };
    if (lastId) content.last_id = lastId;
    this.chatsSyncBusy = true;
    try {
      const res = await this.apiRequest('chat.message.get_list', content);
      if (res && res.ok === false) return this._apiError(res);
      chatModule.handleChatResponse(this, res);
      const page = chatModule.extractPageMeta(res, safeLimit, lastId);
      return { ok: true, ...page, total: this.getMessagesCount(chatId) };
    } finally {
      this.chatsSyncBusy = false;
    }
  }

  fetchLikesList(contentId, contentType = "topic", reactionType = null, limit = 50) {
    likesModule.fetchLikesList(this, this.ws, contentId, contentType, reactionType, "desc", limit);
  }

  _handleTopicUpdated(content) {
    const accountToken = this.getActiveAccount();
    if (!accountToken || !content || !content.id) return;
    if (content.likes && typeof content.likes === 'object') {
      const likesObj = content.likes;
      const isSet = likesObj.is_set !== undefined ? Boolean(likesObj.is_set) : undefined;
      const myReaction = likesObj.is_set !== undefined
        ? (likesObj.is_set ? (likesObj.reaction_type || 'thumbs_up') : null)
        : undefined;
      this.db.saveLikeInfo(
        accountToken,
        content.id,
        'topic',
        likesObj.count || 0,
        likesObj.counters || {},
        likesObj.avatars || {},
        myReaction,
        isSet
      );
    }
    if (typeof content.comments === 'number') {
      this.db._run(
        'UPDATE topics SET comments = ? WHERE topic_id = ? AND account_token = ?',
        [content.comments, content.id, accountToken]
      );
    }
  }

  async _tryApiActions(attempts, timeoutMs = 15000) {
    let lastError = null;
    for (const { action, content } of attempts) {
      try {
        const res = await this.apiRequest(action, content, timeoutMs);
        if (res && res.ok !== false) {
          return { ok: true, action, response: res };
        }
        const errInfo = this._apiError(res);
        lastError = { ...errInfo, action };
        const code = String(errInfo.error || '').toLowerCase();
        // Only fall through to alternate action names when server rejects the action itself.
        if (!['action_not_found', 'unknown_action', 'method_not_found', 'not_found'].includes(code)) {
          return lastError;
        }
      } catch (e) {
        lastError = { ok: false, error: e.code || 'request_failed', message: e.message, action };
        if (e.code === 'offline' || e.code === 'timeout') return lastError;
      }
    }
    return lastError || { ok: false, error: 'request_failed', message: 'Action failed' };
  }

  async fetchCommentsPage(topicId, lastId = null, limit = 50) {
    if (!topicId) return { ok: false, error: 'topic_id_required' };
    const safeLimit = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100);
    const content = { topic_id: topicId, direction: 'desc', limit: safeLimit };
    if (lastId) content.last_id = lastId;
    const res = await this.apiRequest('topic.comment.get_list_v2', content);
    if (res && res.ok === false) return this._apiError(res);
    const parsed = commentsModule.handleCommentsResponse(this, res, topicId);
    const comments = this.getComments(topicId);
    if (!lastId && !parsed.has_more) {
      const accountToken = this.getActiveAccount();
      if (accountToken) this.db.markTopicCommentsSynced(accountToken, topicId);
    }
    return { ok: true, ...parsed, comments };
  }

  async syncAllTopicComments(topicId, { stopCheck = null } = {}) {
    if (!topicId) return { ok: false, error: 'topic_id_required' };
    let cursor = null;
    let pages = 0;
    const seenCursors = new Set();
    while (pages < 40) {
      if (stopCheck && stopCheck()) return { ok: false, stopped: true };
      const page = await this.fetchCommentsPage(topicId, cursor, 50);
      if (!page || page.ok === false) return page || { ok: false, error: 'comments_fetch_failed' };
      pages += 1;
      if (!page.has_more || !page.next_cursor || seenCursors.has(page.next_cursor)) break;
      seenCursors.add(page.next_cursor);
      cursor = page.next_cursor;
    }
    const accountToken = this.getActiveAccount();
    if (accountToken) this.db.markTopicCommentsSynced(accountToken, topicId);
    return { ok: true, pages };
  }

  async fetchLikesListSync(contentId, contentType = 'topic', reactionType = null, limit = 50) {
    if (!contentId) return { ok: false, error: 'content_id_required' };
    const content = {
      content_id: contentId,
      content_type: contentType || 'topic',
      direction: 'desc',
      limit: Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100),
    };
    if (reactionType) content.reaction_type = reactionType;
    const res = await this.apiRequest('like.get_reactions', content);
    if (res && res.ok === false) return this._apiError(res);
    likesModule.handleLikesListResponse(this, res, { contentId, contentType });
    if ((contentType || 'topic') === 'topic') {
      const accountToken = this.getActiveAccount();
      if (accountToken) this.db.markTopicLikesSynced(accountToken, contentId);
    }
    const likes = (contentType === 'topic_comment')
      ? this.getCommentLikes(contentId)
      : this.getTopicLikes(contentId);
    return { ok: true, likes };
  }

  getMyTopicsSyncStatus() {
    const accountToken = this.getActiveAccount();
    let pendingChanges = 0;
    let pendingComments = 0;
    let pendingLikes = 0;
    if (accountToken) {
      try {
        const pending = this.db.getMyTopicsNeedingSync(accountToken, { forceAll: false });
        pendingChanges = pending.length;
        pendingComments = pending.filter((t) => t.needComments).length;
        pendingLikes = pending.filter((t) => t.needLikes).length;
      } catch {}
    }
    return {
      ...this.myTopicsSync,
      pending_changes: pendingChanges,
      pending_comments: pendingComments,
      pending_likes: pendingLikes,
      pausable: true,
    };
  }

  // Change tracking ONLY — never triggers network activity by itself.
  // When a My topic appears on any feed with changed comment/like/react counters,
  // the diff is already persisted in the DB (topics.synced_*_count vs live counters)
  // and surfaced as `pending_changes` in the sync status. Details are fetched only
  // when the user explicitly runs startMyTopicsFullSync().
  _enqueueMyTopicSync(topicId, { needComments = false, needLikes = false } = {}) {
    if (!topicId || (!needComments && !needLikes)) return;
    if (!this._myTopicSyncQueue) this._myTopicSyncQueue = new Map();
    const prev = this._myTopicSyncQueue.get(topicId) || { needComments: false, needLikes: false };
    this._myTopicSyncQueue.set(topicId, {
      needComments: prev.needComments || needComments,
      needLikes: prev.needLikes || needLikes,
      detected_at: new Date().toISOString(),
    });
    // No auto-drain: manual sync only.
  }

  // Wait while paused. Resolves false if cancelled/stopped, true to continue.
  async _waitForMyTopicSyncResume() {
    while (this.myTopicsSync.paused && !this.myTopicsSync.cancelled) {
      this.myTopicsSync.phase = 'paused';
      this.myTopicsSync.updated_at = new Date().toISOString();
      await new Promise((r) => setTimeout(r, 700));
    }
    return !this.myTopicsSync.cancelled;
  }

  stopMyTopicsFullSync() {
    if (this.myTopicsSync.running) {
      this.myTopicsSync.cancelled = true;
      this.myTopicsSync.paused = false;
      this.myTopicsSync.phase = 'stopping';
      this.myTopicsSync.updated_at = new Date().toISOString();
    }
    this._myTopicSyncQueue.clear();
    return this.getMyTopicsSyncStatus();
  }

  pauseMyTopicsFullSync() {
    if (this.myTopicsSync.running && !this.myTopicsSync.paused) {
      this.myTopicsSync.paused = true;
      this.myTopicsSync.phase = 'pausing';
      this.myTopicsSync.updated_at = new Date().toISOString();
    }
    return this.getMyTopicsSyncStatus();
  }

  resumeMyTopicsFullSync() {
    if (this.myTopicsSync.running && this.myTopicsSync.paused) {
      this.myTopicsSync.paused = false;
      this.myTopicsSync.phase = 'resuming';
      this.myTopicsSync.resumed_at = new Date().toISOString();
      this.myTopicsSync.updated_at = new Date().toISOString();
    }
    return this.getMyTopicsSyncStatus();
  }

  async startMyTopicsFullSync({ includeComments = true, includeLikes = true, forceAll = false } = {}) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account' };
    if (!this.isConnected || !this.ws) return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    if (this.myTopicsSync.running) return { ok: true, already_running: true, status: this.getMyTopicsSyncStatus() };

    this.myTopicsSync = {
      running: true,
      cancelled: false,
      paused: false,
      phase: 'topics',
      topics_scanned: 0,
      pages_fetched: 0,
      comments_synced: 0,
      likes_synced: 0,
      queue_total: 0,
      queue_remaining: 0,
      current_topic_id: null,
      error: null,
      started_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const run = (async () => {
      try {
        // Ensure we know our selfUserId
        let userId = this.selfUserId || this.getProfile()?.user_id || '';
        if (!userId) {
          const ownRes = await this.apiRequest('user.get_own_profile', {}).catch(() => null);
          userId = ownRes?.content?.id || ownRes?.content?.user_id || this.selfUserId || '';
        }

        // Phase 1: Page through all My Topics via feed.get_user_cards
        const seenCursors = new Set();
        const scanCursorKey = `my_topics_scan_cursor:${accountToken}`;
        let lastId = this.db.getSetting(scanCursorKey, null) || null;
        while (!this.myTopicsSync.cancelled && this.isConnected) {
          if (!(await this._waitForMyTopicSyncResume())) break;
          if (!this.isConnected) break;
          const content = { direction: 'desc', limit: 50 };
          if (userId) content.user_id = userId;
          if (lastId) content.last_id = lastId;
          const res = await this.apiRequest('feed.get_user_cards', content, 20000);
          if (!res || res.ok === false) break;

          const items = Array.isArray(res.content)
            ? res.content
            : (Array.isArray(res.content?.items) ? res.content.items : []);
          feedModule.handleMyTopicsResponse(this, res);

          this.myTopicsSync.pages_fetched += 1;
          this.myTopicsSync.topics_scanned += items.length;
          this.myTopicsSync.updated_at = new Date().toISOString();

          const last = items[items.length - 1];
          const nextCursor = last?.id || last?.content?.id || null;
          if (!nextCursor || seenCursors.has(nextCursor)) break;
          seenCursors.add(nextCursor);
          lastId = nextCursor;
          this.db.setSetting(scanCursorKey, lastId);
          if (items.length < 50) break;
          await new Promise((r) => setTimeout(r, Math.max(250, this.getRateLimitMs())));
        }

        // Phase 2: One-by-one sync for topics whose comment/like counters changed or were never synced
        if (!this.myTopicsSync.cancelled && this.isConnected && (includeComments || includeLikes)) {
          this.myTopicsSync.phase = 'details';
          const targets = this.db.getMyTopicsNeedingSync(accountToken, { forceAll });
          this.myTopicsSync.queue_total = targets.length;
          this.myTopicsSync.queue_remaining = targets.length;
          this.myTopicsSync.updated_at = new Date().toISOString();

          for (let i = 0; i < targets.length; i++) {
            if (this.myTopicsSync.cancelled || !this.isConnected || this.isSyncPaused()) break;
            if (!(await this._waitForMyTopicSyncResume())) break;
            if (!this.isConnected) break;
            const t = targets[i];
            this.myTopicsSync.current_topic_id = t.topic_id;
            this.myTopicsSync.queue_remaining = targets.length - i;
            this.myTopicsSync.updated_at = new Date().toISOString();

            if (includeComments && t.needComments) {
              const cRes = await this.syncAllTopicComments(t.topic_id, {
                stopCheck: () => this.myTopicsSync.cancelled || !this.isConnected || this.isSyncPaused(),
              }).catch(() => null);
              if (cRes?.ok) this.myTopicsSync.comments_synced += 1;
            }
            if (includeLikes && t.needLikes && !this.myTopicsSync.cancelled && this.isConnected && !this.isSyncPaused()) {
              const lRes = await this.fetchLikesListSync(t.topic_id, 'topic', null, 50).catch(() => null);
              if (lRes?.ok) this.myTopicsSync.likes_synced += 1;
            }
            await new Promise((r) => setTimeout(r, Math.max(200, this.getRateLimitMs())));
          }
          this.myTopicsSync.queue_remaining = 0;
          this.myTopicsSync.current_topic_id = null;
        }

        this.myTopicsSync.phase = this.myTopicsSync.cancelled
          ? 'stopped'
          : (this.myTopicsSync.error ? 'error' : 'done');
      } catch (e) {
        this.myTopicsSync.error = e.message || 'my_topics_sync_failed';
        this.myTopicsSync.phase = 'error';
      } finally {
        this.myTopicsSync.running = false;
        this.myTopicsSync.updated_at = new Date().toISOString();
      }
    })();

    this._myTopicsSyncPromise = run;
    return { ok: true, started: true, status: this.getMyTopicsSyncStatus() };
  }

  enrichTopicsReactions(topicsList, avatarMap = null) {
    const accountToken = this.getActiveAccount();
    if (!accountToken || !Array.isArray(topicsList) || topicsList.length === 0) return topicsList;
    return this.db.enrichTopicsReactions(accountToken, topicsList, avatarMap || this.getCurrentAvatarMap());
  }

  async setReaction(contentId, contentType = 'topic', reactionType = 'thumbs_up') {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account' };
    if (!contentId) return { ok: false, error: 'content_id_required' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const cType = contentType === 'topic_comment' ? 'topic_comment' : 'topic';
    const nextReaction = reactionType ? String(reactionType).trim() : null;
    const action = nextReaction ? 'like.set' : 'like.remove';
    const payload = nextReaction
      ? { content_id: contentId, content_type: cType, reaction_type: nextReaction }
      : { content_id: contentId, content_type: cType };

    const res = await this.apiRequest(action, payload);
    if (res && res.ok === false) return this._apiError(res);

    // Update local state immediately so UI reflects reaction even before push arrives.
    const current = cType === 'topic_comment'
      ? this.db.getCommentLikes(accountToken, contentId)
      : this.db.getTopicLikes(accountToken, contentId);
    const counters = { ...(current.counters || {}) };
    const prevReaction = current.my_reaction || null;
    if (prevReaction && counters[prevReaction] > 0) {
      counters[prevReaction] = Math.max(0, counters[prevReaction] - 1);
      if (counters[prevReaction] === 0) delete counters[prevReaction];
    }
    if (nextReaction) {
      counters[nextReaction] = (counters[nextReaction] || 0) + 1;
    }
    const totalCount = Object.values(counters).reduce((sum, n) => sum + (Number(n) || 0), 0);
    this.db.saveLikeInfo(
      accountToken,
      contentId,
      cType,
      totalCount,
      counters,
      current.avatars || {},
      nextReaction,
      Boolean(nextReaction)
    );
    if (cType === 'topic_comment') {
      this.db.updateCommentFromPush(accountToken, contentId, {
        likes: {
          count: totalCount,
          counters,
          avatars: current.avatars || {},
          is_set: Boolean(nextReaction),
          reaction_type: nextReaction,
        },
      });
    }

    // Best-effort refresh of reactor avatars/users from server.
    this.fetchLikesListSync(contentId, cType, null, 50).catch(() => {});

    return {
      ok: true,
      content_id: contentId,
      content_type: cType,
      my_reaction: nextReaction,
      likes: cType === 'topic_comment'
        ? this.db.getCommentLikes(accountToken, contentId)
        : this.db.getTopicLikes(accountToken, contentId),
    };
  }

  async createComment(topicId, text, quoteId = null) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account' };
    const cleanText = typeof text === 'string' ? text.trim() : '';
    if (!topicId) return { ok: false, error: 'topic_id_required' };
    if (!cleanText) return { ok: false, error: 'empty_comment', message: 'Comment text is required.' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }

    const attempts = quoteId
      ? [
          { action: 'topic.comment.create', content: { topic_id: topicId, text: cleanText, quote_id: quoteId } },
          { action: 'topic.comment.create', content: { topic_id: topicId, text: cleanText, reply_to_id: quoteId } },
          { action: 'comment.create', content: { topic_id: topicId, text: cleanText, quote_id: quoteId } },
          { action: 'comment.reply.create', content: { topic_id: topicId, comment_id: quoteId, text: cleanText } },
        ]
      : [
          { action: 'topic.comment.create', content: { topic_id: topicId, text: cleanText } },
          { action: 'comment.create', content: { topic_id: topicId, text: cleanText } },
        ];

    const attemptRes = await this._tryApiActions(attempts);
    if (!attemptRes.ok) return attemptRes;

    const res = attemptRes.response;
    const rawComment = res?.content && typeof res.content === 'object' ? res.content : null;
    if (rawComment && rawComment.id) {
      commentsModule.upsertCommentItem(this, accountToken, rawComment, topicId);
    }

    // Refresh comments from server so parent quote + canonical IDs are synced.
    await this.fetchCommentsPage(topicId, null, 50).catch(() => {});
    return { ok: true, action: attemptRes.action, comments: this.getComments(topicId) };
  }

  async getModerationReasons() {
    const fallbackCommentReasons = [
      { text: 'Pornography or highly sexual', reason: 'porno', is_need_clarify: false },
      { text: 'Sexually Suggestive', reason: 'sexually_suggestive', is_need_clarify: false },
      { text: 'Bullying or direct hate', reason: 'harassment', is_need_clarify: false },
      { text: 'Language Mismatch', reason: 'wrong_language', is_need_clarify: false },
      { text: 'Spam or advertising', reason: 'spam', is_need_clarify: false },
      { text: 'Invasion of Privacy', reason: 'privacy', is_need_clarify: false },
      { text: 'Promoting illegal acts', reason: 'illegal', is_need_clarify: false },
      { text: 'Provocative content', reason: 'provocative_content', is_need_clarify: false },
    ];
    if (this._cachedModerationReasons) {
      return { ok: true, reasons: this._cachedModerationReasons, source: 'cache' };
    }
    if (!this.isConnected || !this.ws) {
      return { ok: true, reasons: { comment: { violate: fallbackCommentReasons } }, source: 'fallback' };
    }
    try {
      const res = await this.apiRequest('moderation.get_reasons_list', {});
      if (res && res.ok !== false && res.content) {
        this._cachedModerationReasons = res.content;
        return { ok: true, reasons: res.content, source: 'live' };
      }
    } catch (e) {
      // Fall back to known Wakie reasons.
    }
    return { ok: true, reasons: { comment: { violate: fallbackCommentReasons } }, source: 'fallback' };
  }

  async hideComment(commentId, hide = true, topicId = null) {
    if (!commentId) return { ok: false, error: 'comment_id_required' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const hideBool = Boolean(hide);
    const attempts = hideBool
      ? [
          { action: 'topic.comment.hide', content: { id: commentId, ...(topicId ? { topic_id: topicId } : {}) } },
          { action: 'topic.comment.hide', content: { comment_id: commentId, ...(topicId ? { topic_id: topicId } : {}) } },
          { action: 'comment.hide', content: { id: commentId } },
        ]
      : [
          { action: 'topic.comment.unhide', content: { id: commentId, ...(topicId ? { topic_id: topicId } : {}) } },
          { action: 'topic.comment.unhide', content: { comment_id: commentId, ...(topicId ? { topic_id: topicId } : {}) } },
          { action: 'comment.unhide', content: { id: commentId } },
        ];

    const res = await this._tryApiActions(attempts);
    if (!res.ok) return res;

    const accountToken = this.getActiveAccount();
    if (accountToken) {
      this.db.updateCommentFromPush(accountToken, commentId, {
        is_hidden_by_owner: hideBool,
        is_hidden: hideBool,
      });
    }
    return { ok: true, hidden: hideBool, action: res.action, comments: topicId ? this.getComments(topicId) : undefined };
  }

  async kickTopicUser(topicId, userId, commentId = null) {
    if (!topicId || !userId) return { ok: false, error: 'topic_id_and_user_id_required' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const attempts = [
      { action: 'topic.kick', content: { topic_id: topicId, user_id: userId } },
      { action: 'topic.user.kick', content: { topic_id: topicId, user_id: userId } },
      { action: 'topic.participant.kick', content: { topic_id: topicId, user_id: userId } },
      { action: 'topic.participants.kick', content: { topic_id: topicId, user_id: userId } },
      ...(commentId ? [{ action: 'topic.comment.kick', content: { topic_id: topicId, user_id: userId, comment_id: commentId } }] : []),
    ];
    return this._tryApiActions(attempts);
  }

  // #17 Reporting: real actions + payload schemas confirmed live against Wakie:
  //  - topic.complaint {id, reason:'other', text?}
  //  - topic.comment.complaint {id, reason:'other', text?}
  //  - user.complaint {id, reason:'other', content_type: 'username'|'profile_bio'|'profile_avatar', text?}
  //  - club.chat.complaint {club_id, message_id, reason:'other', text?}
  // Wakie only accepts reason:'other' (the violate-list names like 'spam' return reason_bad_value);
  // the chosen category goes into `text`.
  async reportTopic(topicId, reason = 'other', text = '') {
    if (!topicId) return { ok: false, error: 'topic_id_required' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const cleanText = typeof text === 'string' ? text.trim() : '';
    const res = await this._tryApiActions([
      { action: 'topic.complaint', content: { id: topicId, reason: 'other', ...(cleanText ? { text: cleanText } : {}) } },
    ]);
    if (!res.ok) return res;
    const accountToken = this.getActiveAccount();
    if (accountToken) {
      this.db.markTopicReported(accountToken, topicId, true);
    }
    return { ok: true, action: res.action, response: res.response };
  }

  async reportComment(commentId, reason = 'other', text = '', topicId = null) {
    if (!commentId) return { ok: false, error: 'comment_id_required' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const cleanText = typeof text === 'string' ? text.trim() : '';
    const res = await this._tryApiActions([
      { action: 'topic.comment.complaint', content: { id: commentId, reason: 'other', ...(cleanText ? { text: cleanText } : {}) } },
    ]);
    if (!res.ok) return res;

    const accountToken = this.getActiveAccount();
    if (accountToken) {
      this.db.updateCommentFromPush(accountToken, commentId, {
        complaint: { is_set: true, text: cleanText || 'other' },
      });
    }
    return { ok: true, action: res.action, comments: topicId ? this.getComments(topicId) : undefined };
  }

  async reportUser(userId, reason = 'other', text = '', contentType = 'username') {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const cleanText = typeof text === 'string' ? text.trim() : '';
    const validTypes = ['username', 'profile_bio', 'profile_avatar'];
    const type = validTypes.includes(contentType) ? contentType : 'username';
    const res = await this._tryApiActions([
      { action: 'user.complaint', content: { id: userId, reason: 'other', content_type: type, ...(cleanText ? { text: cleanText } : {}) } },
    ]);
    return res.ok ? { ok: true, action: res.action, response: res.response } : res;
  }

  async reportClubChatMessage(clubId, messageId = null, reason = 'other', text = '') {
    if (!clubId) return { ok: false, error: 'club_id_required' };
    if (!messageId) return { ok: false, error: 'message_id_required' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const cleanText = typeof text === 'string' ? text.trim() : '';
    const res = await this._tryApiActions([
      { action: 'club.chat.complaint', content: { club_id: clubId, message_id: messageId, reason: 'other', ...(cleanText ? { text: cleanText } : {}) } },
    ]);
    return res.ok ? { ok: true, action: res.action, response: res.response } : res;
  }

  // #17 Blocked users list (profile-level blocking, distinct from chat blocking).
  async getBlockedUsers() {
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first.' };
    }
    const res = await this.apiRequest('user.get_blocked_list', {}, 45000);
    if (res && res.ok === false) return this._apiError(res);
    const list = Array.isArray(res && res.content) ? res.content : [];
    return { ok: true, blocked_users: list };
  }

  getTopicLikes(topicId) {
    return likesModule.getTopicLikesFromDb(this, topicId);
  }

  getCommentLikes(commentId) {
    return likesModule.getCommentLikesFromDb(this, commentId);
  }

  getTopicParticipants(topicId) {
    return this.db.getTopicParticipants(this.getActiveAccount(), topicId);
  }

  getTopicsForApi(feedType = null, limit = 100, offset = 0, userId = null, search = null, options = {}) {
    return this.db.getTopics(this.activeAccountToken, feedType, limit, offset, userId, search, options);
  }

  getTopicsBeforeApi(beforeId, feedType = null, limit = 100, userId = null, search = null, options = {}) {
    return this.db.getTopicsBefore(this.activeAccountToken, beforeId, feedType, limit, userId, search, options);
  }

  getTopicsCount(feedType = null, userId = null, search = null, options = {}) {
    return this.db.getTopicsCount(this.activeAccountToken, feedType, userId, search, options);
  }

  setTopicBookmark(topicId, bookmarked, meta = {}) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account', message: 'No active account selected.' };
    if (!topicId) return { ok: false, error: 'topic_id_required', message: 'topic_id required' };
    const bookmark = this.db.setTopicBookmark(accountToken, topicId, Boolean(bookmarked), meta);
    const stats = this.db.getStats(accountToken);
    return { ok: true, bookmark, saved_count: stats.saved_topics || 0 };
  }

  getSavedTopics(options = {}) {
    return this.db.getSavedTopics(this.getActiveAccount(), options);
  }

  getTopicBookmarkMap() {
    return this.db.getTopicBookmarkMap(this.getActiveAccount());
  }

  getTopicBookmarkSnapshot(topicId) {
    return this.db.getTopicBookmarkSnapshot(this.getActiveAccount(), topicId);
  }

  markFeedSeen(feedType = 'all') {
    return this.db.markFeedSeen(this.getActiveAccount(), feedType);
  }

  markVisitorsSeen() {
    return this.db.markVisitorsSeen(this.getActiveAccount());
  }

  getKeywordAlerts() {
    return this.db.getKeywordAlerts(this.getActiveAccount());
  }

  addKeywordAlert(keyword, opts = {}) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account', message: 'No active account selected.' };
    if (!keyword || !String(keyword).trim()) return { ok: false, error: 'keyword_required', message: 'Keyword is required.' };
    const alert = this.db.addKeywordAlert(accountToken, keyword, opts);
    return {
      ok: Boolean(alert),
      alert,
      alerts: this.db.getKeywordAlerts(accountToken),
      hits: this.db.getKeywordAlertHits(accountToken),
      stats: this.db.getKeywordAlertStats(accountToken),
    };
  }

  updateKeywordAlert(id, fields = {}) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account' };
    const alert = this.db.updateKeywordAlert(accountToken, id, fields);
    if (!alert) return { ok: false, error: 'not_found' };
    return { ok: true, alert, alerts: this.db.getKeywordAlerts(accountToken), stats: this.db.getKeywordAlertStats(accountToken) };
  }

  deleteKeywordAlert(id) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account' };
    this.db.deleteKeywordAlert(accountToken, id);
    return { ok: true, alerts: this.db.getKeywordAlerts(accountToken), stats: this.db.getKeywordAlertStats(accountToken) };
  }

  getKeywordAlertHits(opts = {}) {
    return this.db.getKeywordAlertHits(this.getActiveAccount(), opts);
  }

  markKeywordAlertsRead(ids = null) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account' };
    this.db.markKeywordAlertsRead(accountToken, ids);
    return { ok: true, stats: this.db.getKeywordAlertStats(accountToken) };
  }

  getKeywordAlertStats() {
    return this.db.getKeywordAlertStats(this.getActiveAccount());
  }

  getActiveAlertKeywords() {
    return this.db.getActiveAlertKeywords(this.getActiveAccount());
  }

  getMentionedUsersMap(texts = []) {
    return this.db.getMentionedUsersMap(this.getActiveAccount(), texts);
  }

  async getTopicDetail(topicId, { fetchIfMissing = false } = {}) {
    const accountToken = this.getActiveAccount();
    if (!accountToken || !topicId) return { ok: false, error: 'topic_id_required' };
    let detail = this.db.getTopicByIdFull(accountToken, topicId);
    let fetchError = null;

    if (!detail?.found && fetchIfMissing && this.isConnected && this.ws) {
      const attempts = [
        { action: 'topic.get', content: { id: topicId } },
        { action: 'topic.get', content: { topic_id: topicId } },
      ];
      try {
        const res = await this._tryApiActions(attempts);
        if (res.ok && res.response?.content) {
          const raw = res.response.content;
          const cardObj = raw.content && typeof raw.content === 'object' ? raw.content : raw;
          if (cardObj && (cardObj.id || cardObj.topic_id)) {
            const targetFeed = cardObj.author?.in_faves === 'yes' ? 'personal' : 'live';
            feedModule.parseSingleTopic(this, cardObj, targetFeed);
          }
        } else if (res && !res.ok) {
          fetchError = res.message || res.error || 'Topic could not be fetched from Wakie';
        }
      } catch (e) {
        fetchError = e.message || 'Topic fetch failed';
      }
      detail = this.db.getTopicByIdFull(accountToken, topicId);
    }

    if (fetchIfMissing && this.isConnected && this.ws && (!detail?.comments || detail.comments.length === 0)) {
      try {
        await this.fetchCommentsPage(topicId, null, 50);
        detail = this.db.getTopicByIdFull(accountToken, topicId);
      } catch {}
    }

    const texts = [
      detail?.topic?.title || '',
      ...(detail?.comments || []).map((c) => `${c.text || ''} ${c.original_text || ''}`),
    ];
    const mentionedUsers = this.db.getMentionedUsersMap(accountToken, texts);
    return { ok: true, ...detail, fetch_error: fetchError, mentioned_users: mentionedUsers };
  }

  getUsersForApi() {
    return this.db.getAllUsers(this.activeAccountToken);
  }

  // ==================== Watch users & activity feed (ADDON) ====================

  startWatchWorker() {
    if (this.watchTimer) return;
    this.watchTimer = setInterval(() => {
      if (!this.isConnected || !this.ws) return;
      if (this.isSyncPaused()) return; // sync queue pause (#25)
      const accountToken = this.getActiveAccount();
      if (!accountToken) return;
      const stats = this.db.getWatchStats(accountToken);
      if (!stats.watched_users) return;
      this.syncWatchUsers({ force: false }).catch(() => {});
    }, 60000);
    if (this.watchTimer.unref) this.watchTimer.unref();
  }

  _scheduleWatchSync(delay = 1000, userId = null, force = false) {
    if (this._watchOneShotTimer) clearTimeout(this._watchOneShotTimer);
    this._watchOneShotTimer = setTimeout(() => {
      this._watchOneShotTimer = null;
      this.syncWatchUsers({ userId, force }).catch(() => {});
    }, Math.max(250, Number(delay) || 1000));
    if (this._watchOneShotTimer.unref) this._watchOneShotTimer.unref();
  }

  setWatchUser(userId, watch, meta = {}) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account', message: 'No active account selected.' };
    if (!userId) return { ok: false, error: 'user_id_required', message: 'user_id required' };
    const result = this.db.setWatchUser(accountToken, userId, Boolean(watch), meta);
    if (watch) {
      this.db.backfillWatchActivitiesFromLocal(accountToken, userId);
      this._scheduleWatchSync(300, userId, true);
    }
    return { ok: true, ...result, stats: this.db.getWatchStats(accountToken) };
  }

  isWatchingUser(userId) {
    return this.db.isWatchingUser(this.getActiveAccount(), userId);
  }

  getWatchUsers(includeInactive = true) {
    return this.db.getWatchUsers(this.getActiveAccount(), includeInactive);
  }

  getWatchUsersMap() {
    return this.db.getWatchUsersMap(this.getActiveAccount());
  }

  getWatchUser(userId) {
    return this.db.getWatchUser(this.getActiveAccount(), userId);
  }

  getWatchFeed(options = {}) {
    return this.db.getWatchFeed(this.getActiveAccount(), options);
  }

  getWatchStats() {
    return this.db.getWatchStats(this.getActiveAccount());
  }

  getWatchSyncStatus() {
    return {
      ...this.watchSyncStatus,
      watched_users: this.db.getWatchStats(this.getActiveAccount()).watched_users,
    };
  }

  recordWatchTopicActivity(accountToken, topic) {
    if (!accountToken || !topic || !topic.topic_id || !topic.author_id) return;
    if (!this.db.isWatchingUser(accountToken, topic.author_id)) return;
    this.db.upsertWatchActivities(accountToken, topic.author_id, [{
      activity_type: 'topic',
      object_id: topic.topic_id,
      topic_id: topic.topic_id,
      title: 'Posted a topic',
      text: topic.title || '',
      activity_at: topic.created_at || new Date().toISOString(),
      metadata: { likes: topic.likes || 0, comments: topic.comments || 0 },
    }]);
  }

  recordWatchCommentActivity(accountToken, comment) {
    if (!accountToken || !comment || !comment.comment_id || !comment.author_id) return;
    if (!this.db.isWatchingUser(accountToken, comment.author_id)) return;
    this.db.upsertWatchActivities(accountToken, comment.author_id, [{
      activity_type: 'comment',
      object_id: comment.comment_id,
      topic_id: comment.topic_id || null,
      title: comment.topic_title ? `Commented on: ${comment.topic_title}` : 'Commented on a topic',
      text: comment.text || '',
      activity_at: comment.created_at || new Date().toISOString(),
    }]);
  }

  async syncWatchUsers({ userId = null } = {}) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account', message: 'No active account selected.' };
    if (this._watchSyncPromise) return this._watchSyncPromise;

    const allWatched = this.db.getWatchUsers(accountToken, false);
    const targets = userId ? allWatched.filter((u) => u.user_id === userId) : allWatched;
    if (userId && targets.length === 0) {
      return { ok: false, error: 'not_watching', message: 'This user is not on the watch list.' };
    }
    if (targets.length === 0) {
      return { ok: true, processed: 0, total: 0, inserted: 0, updated: 0, message: 'No watched users.' };
    }

    this.watchSyncBusy = true;
    this.watchSyncStatus = {
      running: true,
      accountToken,
      userId: userId || null,
      currentUser: '',
      processed: 0,
      total: targets.length,
      inserted: 0,
      updated: 0,
      error: null,
      updatedAt: new Date().toISOString(),
    };

    // Passive sync only: gathers all tracked topics, comments, reactions, messages,
    // avatar/username/bio changes, and last-seen updates from local DB & passive feeds
    // WITHOUT ever calling user.get_profile (so we never visit the watched user's profile).
    const run = async () => {
      let insertedTotal = 0;
      let updatedTotal = 0;
      let processed = 0;
      let lastError = null;
      try {
        for (const target of targets) {
          if (this.getActiveAccount() !== accountToken) break;
          this.watchSyncStatus.currentUser = target.name || target.user_id;
          let targetError = null;

          try {
            const u = this.db.getUserById(accountToken, target.user_id);
            if (u) {
              this.db.upsertWatchUserMeta(accountToken, target.user_id, {
                name: u.name || target.name,
                avatar_url: u.avatar_url || target.avatar_url,
              });
            }
            const local = this.db.backfillWatchActivitiesFromLocal(accountToken, target.user_id);
            insertedTotal += local.inserted;
            updatedTotal += local.updated;
          } catch (e) {
            targetError = e.code || e.message || 'sync_failed';
          }

          this.db.setWatchUserSyncResult(accountToken, target.user_id, targetError);
          if (targetError) lastError = targetError;
          processed++;
          this.watchSyncStatus.processed = processed;
          this.watchSyncStatus.inserted = insertedTotal;
          this.watchSyncStatus.updated = updatedTotal;
          this.watchSyncStatus.error = lastError;
          this.watchSyncStatus.updatedAt = new Date().toISOString();
        }
        return {
          ok: true,
          processed,
          total: targets.length,
          inserted: insertedTotal,
          updated: updatedTotal,
          error: lastError,
        };
      } finally {
        this.watchSyncBusy = false;
        this.watchSyncStatus = {
          ...this.watchSyncStatus,
          running: false,
          currentUser: '',
          updatedAt: new Date().toISOString(),
        };
      }
    };

    this._watchSyncPromise = run();
    try {
      return await this._watchSyncPromise;
    } finally {
      this._watchSyncPromise = null;
    }
  }

  getCurrentAvatarMap() {
    return this.db.getCurrentAvatarMap(this.activeAccountToken);
  }

  getAvatarHistory(userId) {
    return this.db.getAvatarHistory(this.activeAccountToken, userId);
  }

  getAvatarUsersSummary(search = null) {
    return this.db.getAvatarUsersSummary(this.activeAccountToken, search);
  }

  getAvatarDataStats() {
    return this.db.getAvatarDataStats(this.activeAccountToken);
  }

  getUsernameHistory(userId) {
    return this.db.getUsernameHistory(this.activeAccountToken, userId);
  }

  getUsernameUsersSummary(search = null) {
    return this.db.getUsernameUsersSummary(this.activeAccountToken, search);
  }

  getUsernameDataStats() {
    return this.db.getUsernameDataStats(this.activeAccountToken);
  }

  getUsernameChangesMap() {
    return this.db.getUsernameChangesMap(this.activeAccountToken);
  }

  getBioHistory(userId) {
    return this.db.getBioHistory(this.activeAccountToken, userId);
  }

  getBioChangesMap() {
    return this.db.getBioChangesMap(this.activeAccountToken);
  }

  getUsersHistory(userId = null) {
    return this.db.getUsersHistory(this.activeAccountToken, { userId });
  }

  getUserNote(userId) {
    return this.db.getUserNote(this.getActiveAccount(), userId);
  }

  setUserNote(userId, fields = {}) {
    const accountToken = this.getActiveAccount();
    if (!accountToken) return { ok: false, error: 'no_account', message: 'No active account selected.' };
    if (!userId) return { ok: false, error: 'user_id_required', message: 'user_id required' };
    const saved = this.db.setUserNote(accountToken, userId, fields);
    return { ok: true, ...saved };
  }

  async refreshUserHistoryCard(userId) {
    if (!userId) return { ok: false, error: 'user_id_required' };
    if (!this.isConnected || !this.ws) {
      return { ok: false, error: 'offline', message: 'Connect to Wakie first to visit and refresh this user.' };
    }
    const res = await this.fetchPublicProfile(userId, { force: true });
    if (!res.ok) return res;
    const cards = this.getUsersHistory(userId);
    return { ok: true, user: cards[0] || null };
  }

  getAvatarKeepList() {
    return this.db.getAvatarKeepList(this.activeAccountToken);
  }

  setAvatarKeep(userId, keep, meta = {}) {
    return this.db.setAvatarKeep(this.activeAccountToken, userId, keep, meta);
  }

  updateAvatarKeep(userId, fields = {}) {
    return this.db.updateAvatarKeep(this.activeAccountToken, userId, fields);
  }

  clearAvatarImageData() {
    return avatarManager.clearImageData(this.db, this.activeAccountToken);
  }

  deleteAccountData(accountToken) {
    if (!accountToken) return;
    this.db.deleteAccountData(accountToken);
    avatarManager.deleteAccountFiles(accountToken);
  }

  getDbStats() {
    return this.db.getStats(this.activeAccountToken);
  }

  getChatsForApi(limit = 100, offset = 0, search = null) {
    return this.db.getChats(this.activeAccountToken, limit, offset, search);
  }

  getChatsCount(search = null) {
    return this.db.getChatsCount(this.activeAccountToken, search);
  }

  getMessagesForApi(chatId, limit = 50, offset = 0, search = null, imagesOnly = false) {
    return this.db.getMessages(this.activeAccountToken, chatId, limit, offset, search, imagesOnly);
  }

  getOldestMessageId(chatId) {
    return this.db.getOldestMessageId(this.activeAccountToken, chatId);
  }

  getOldestChatId() {
    return this.db.getOldestChatId(this.activeAccountToken);
  }

  getMessagesCount(chatId, search = null, imagesOnly = false) {
    return this.db.getMessagesCount(this.activeAccountToken, chatId, search, imagesOnly);
  }

  getChatImagesForApi(limit = 100, offset = 0, search = null, chatId = null) {
    return this.db.getChatImages(this.activeAccountToken, limit, offset, search, chatId);
  }

  getChatImagesCount(search = null, chatId = null) {
    return this.db.getChatImagesCount(this.activeAccountToken, search, chatId);
  }

  getComments(topicId) {
    return this.db.getComments(this.activeAccountToken, topicId);
  }

  getProfile() {
    return this.db.getSelfProfile(this.activeAccountToken);
  }

  getVisitors(limit = null) {
    return this.db.getVisitors(this.activeAccountToken, limit);
  }

  getVisitorsCount() {
    return this.db.getVisitorsCount(this.activeAccountToken);
  }

  globalSearch(query, opts = {}) {
    return this.db.globalSearch(this.getActiveAccount(), query, opts);
  }

  deleteTopics(feedType) {
    return this.db.deleteTopics(this.activeAccountToken, feedType);
  }

  exportTopicsCsv(feedType = null) {
    const topics = this.db.getTopics(this.activeAccountToken, feedType, 100000);
    if (!topics || topics.length === 0) {
      return { success: false, path: null };
    }

    const fs = require('fs');
    const path = require('path');

    const exportDir = path.join(__dirname, '..', 'exports');
    if (!fs.existsSync(exportDir)) {
      fs.mkdirSync(exportDir, { recursive: true });
    }

    const suffix = feedType || 'all';
    const target = path.join(exportDir, `topics_${suffix}_export.csv`);

    const headers = Object.keys(topics[0]);
    const csvRows = [headers.join(',')];

    for (const topic of topics) {
      const values = headers.map(h => {
        const val = topic[h];
        if (val === null || val === undefined) return '';
        const str = String(val);
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      });
      csvRows.push(values.join(','));
    }

    fs.writeFileSync(target, csvRows.join('\n'), 'utf8');
    return { success: true, path: target };
  }
}

module.exports = WakieTracker;
