const WebSocket = require('ws');
const { WSS_URL, getDefaultPayload } = require('./config');
const WakieDB = require('./database');
const feedModule = require('./feed');
const chatModule = require('./chat');
const commentsModule = require('./comments');
const likesModule = require('./likes');

class WakieTracker {
  constructor() {
    this.ws = null;
    this.isConnected = false;
    this.trafficLog = [];
    this.logCounter = 1;

    this.currentToken = '';
    this.currentUdid = '';
    this.selfUserId = '';

    this.liveFeed = {};
    this.personalFeed = {};
    this.myFeed = {};

    this.userBasicInfo = {};
    this.userStats = {};
    this.profileVisitorCount = 0;

    this.db = new WakieDB();
    this.activeAccountToken = null;
    this._initPromise = this._init();
  }

  async _init() {
    // WakieDB constructor already calls _initDb(); just wait until it's ready
    while (!this.db.ready) {
      await new Promise(r => setTimeout(r, 50));
    }
    this.activeAccountToken = this.db.getSetting('active_account_token') || this.db.getMostRecentAccountToken();
    this._loadDbIntoMemory();
  }

  async ensureReady() {
    await this._initPromise;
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

    this._loadDbIntoMemory();
  }

  getActiveAccount() {
    return this.activeAccountToken;
  }

  logTraffic(direction, data) {
    const timestamp = new Date().toTimeString().split(' ')[0];
    const parsed = typeof data === 'string' ? JSON.parse(data) : data;

    this.trafficLog.unshift({
      sequence: this.logCounter,
      time: timestamp,
      type: direction,
      action: parsed.action || null,
      request_id: parsed.request_id || null,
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
      this.logTraffic("Received", data);

      const msgType = data.type || '';
      const action = data.action || '';
      const reqId = data.request_id || '';

      if (msgType === 'bulk' || msgType === 'bulk_request') {
        this._handleBulk(data, reqId);
        return;
      }

      if (msgType === 'request' && reqId) {
        this._sendResponse(reqId);
      }

      if (reqId.startsWith('auth.login')) {
        this._handleLoginResponse(data);
      } else if (reqId.startsWith('feed.get_user_cards') || reqId.startsWith('user_topics_')) {
        // Must check BEFORE feed.get_ to avoid incorrect matching
        console.log('[Tracker] Matching my topics:', reqId);
        feedModule.handleMyTopicsResponse(this, data);
      } else if (reqId.startsWith('feed.next')) {
        feedModule.handleFeedResponse(this, data, 'live');
      } else if (reqId.startsWith('feed.personal.next')) {
        feedModule.handleFeedResponse(this, data, 'personal');
      } else if (reqId.startsWith('feed.get_')) {
        // Match feed.get_xxx patterns for feed pagination (e.g., feed.get_1234567890)
        // This includes history requests with is_history: true
        console.log('[Tracker] Matching feed get/history:', reqId);
        // Determine feed type based on content
        const content = data.content;
        const hasUserId = content && content.user_id;
        const feedType = hasUserId ? 'my' : 'live';
        feedModule.handleFeedResponse(this, data, feedType);
      } else if (reqId.startsWith('feed_get_') || reqId.startsWith('feed_get_initial')) {
        // Match feed_get_xxx patterns (legacy format)
        console.log('[Tracker] Matching feed get (legacy):', reqId);
        const content = data.content;
        const hasUserId = content && content.user_id;
        const feedType = hasUserId ? 'my' : 'live';
        feedModule.handleFeedResponse(this, data, feedType);
      } else if (reqId === 'feed.personal.get_personal' || reqId.startsWith('feed.personal.get_history') || reqId.startsWith('feed.personal.get_personal')) {
        // Original patterns for personal feed
        feedModule.handleFeedResponse(this, data, 'personal');
      } else if (reqId.startsWith('feed.personal.get_')) {
        // Match feed.personal.get_xxx patterns for history fetch
        feedModule.handleFeedResponse(this, data, 'personal');
      } else if (reqId.startsWith('chat.get_list') && !reqId.startsWith('chat.message.get_list')) {
        // Match only chat.get_list_xxx (NOT chat.message.get_list_xxx) for chat list
        console.log('[Tracker] Matching chat list:', reqId);
        chatModule.handleChatResponse(this, data);
      } else if (reqId.startsWith('chat.message.get_list')) {
        // Match chat.message.get_list_xxx for chat messages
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

      // Handle real-time update events (not responses)
      if (action === 'like.updated') {
        console.log('[Tracker] Handling like.updated event');
        likesModule.handleLikeUpdated(this, data);
      } else if (action === 'topic.participants.updated') {
        console.log('[Tracker] Handling topic.participants.updated event');
        likesModule.handleTopicParticipantsUpdated(this, data);
      }

      if (msgType === 'visitor.counter.updated') {
        // Handle visitor updates
      }

    } catch (e) {
      this.logTraffic("Error", { error: e.message, message_preview: message.slice(0, 200) });
    }
  }

  _handleBulk(data, reqId) {
    const bulkItems = data.items || data.bulk || [];

    for (const item of bulkItems) {
      const itAction = item.action;

      if (itAction === 'topic.created') {
        const content = item.content || {};
        const parsed = feedModule.parseSingleTopic(this, content, 'live');
        if (parsed) {
          this.liveFeed[parsed.topic_id] = parsed;
        }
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

  _handleLoginResponse(data) {
    const content = data.content || {};

    if (content.user_id) {
      this.selfUserId = content.user_id;
      this.isConnected = true;

      if (this.loginEvent) {
        this.loginEvent(true);
        this.loginEvent = null;
      }

      this.db.upsertAppAccount(
        this.currentToken,
        this.currentUdid,
        content.user_id,
        content.name || 'Unknown',
        content.avatar || ''
      );

      if (content.name) {
        this.userBasicInfo = {
          name: content.name,
          avatar: content.avatar || '',
          about: content.about || '',
          age: content.age || '',
          gender: content.gender || '',
          country: content.country || ''
        };

        this.userStats = content.stats || {};

        this.db.upsertSelfProfile(
          this.activeAccountToken,
          content.user_id,
          content.name,
          content.age || '',
          content.gender || '',
          content.country || '',
          content.about || '',
          content.avatar || '',
          content.stats || {}
        );
      }
    } else if (content.error) {
      this.lastLoginError = content.error;
      this.isConnected = false;

      if (this.loginEvent) {
        this.loginEvent(false);
        this.loginEvent = null;
      }
    }
  }

  connect(token, udid, payloadStr) {
    return new Promise(async (resolve) => {
      await this.ensureReady();

      if (this.ws) {
        this.ws.close();
      }

      try {
        console.log('[CONNECT] Received token:', token);
        let payload = getDefaultPayload(token);
        console.log('[CONNECT] Generated payload auth_token:', payload?.content?.auth_token);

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
        this.trafficLog = [];

        const wsUrl = WSS_URL;

        this.ws = new WebSocket(wsUrl, {
          headers: headers
        });

        this.ws.on('open', () => {
          this.ws.send(JSON.stringify(payload));
          this.logTraffic("Sent", payload);
        });

        this.ws.on('message', (data) => {
          const message = data.toString();
          this.processMessage(message);
        });

        this.ws.on('close', (code, reason) => {
          this.isConnected = false;
          this.logTraffic("System", { status: "Disconnected", code: code, msg: reason.toString() });
        });

        this.ws.on('error', (err) => {
          this.logTraffic("System", { error: err.message });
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
            cb(false);
          }
        }, 10000);

      } catch (e) {
        resolve(`error:${e.message}`);
      }
    });
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.isConnected = false;
  }

  startBackgroundPolling() {
    const poll = () => {
      let tick = 0;

      const interval = setInterval(() => {
        if (!this.isConnected || !this.ws) {
          clearInterval(interval);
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
    };

    poll();
  }

  fetchHistory(feedType, lastId) {
    feedModule.fetchHistory(this, feedType, lastId);
  }

  fetchMyTopics(lastId, limit) {
    feedModule.fetchMyTopics(this, this.ws, lastId, limit);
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

  fetchMessages(chatId, lastId, limit) {
    chatModule.fetchMessages(this, this.ws, chatId, lastId, limit);
  }

  fetchLikesList(contentId, contentType = "topic", reactionType = null, limit = 20) {
    likesModule.fetchLikesList(this, this.ws, contentId, contentType, reactionType, limit);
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

  getTopicsForApi(feedType = null, limit = 100, offset = 0, userId = null, search = null) {
    return this.db.getTopics(this.activeAccountToken, feedType, limit, offset, userId, search);
  }

  getTopicsBeforeApi(beforeId, feedType = null, limit = 100, userId = null, search = null) {
    return this.db.getTopicsBefore(this.activeAccountToken, beforeId, feedType, limit, userId, search);
  }

  getTopicsCount(feedType = null, userId = null, search = null) {
    return this.db.getTopicsCount(this.activeAccountToken, feedType, userId, search);
  }

  getUsersForApi() {
    return this.db.getAllUsers(this.activeAccountToken);
  }

  getDbStats() {
    return this.db.getStats(this.activeAccountToken);
  }

  getChatsForApi(limit = 100, offset = 0) {
    return this.db.getChats(this.activeAccountToken, limit, offset);
  }

  getChatsCount() {
    return this.db.getChatsCount(this.activeAccountToken);
  }

  getMessagesForApi(chatId, limit = 50, offset = 0) {
    return this.db.getMessages(this.activeAccountToken, chatId, limit, offset);
  }

  getMessagesCount(chatId) {
    return this.db.getMessagesCount(this.activeAccountToken, chatId);
  }

  getComments(topicId) {
    return this.db.getComments(this.activeAccountToken, topicId);
  }

  getProfile() {
    return this.db.getSelfProfile(this.activeAccountToken);
  }

  getVisitors(limit = 100) {
    return this.db.getVisitors(this.activeAccountToken, limit);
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
