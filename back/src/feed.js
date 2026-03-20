const { v4: uuidv4 } = require('uuid');

function fetchLiveFeed(tracker, ws) {
  if (!tracker.isConnected || !ws) return;

  const payload = {
    action: "feed.get",
    content: { is_history: true, direction: "desc", limit: 20 },
    request_id: "feed.get_live",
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
  if (!tracker.ws) return;

  // If lastId is explicitly provided, use it
  // Otherwise try to get from DB, but still allow fetch if DB is empty
  const oldestId = lastId || tracker.db.getOldestTopicId(tracker.getActiveAccount(), feedType);

  const action = feedType === "live" ? "feed.get" : "feed.personal.get";
  const reqId = `${action}_history_${Date.now()}`;

  const payload = {
    action: action,
    content: {
      direction: "desc",
      limit: 20
    },
    request_id: reqId,
    type: "request"
  };

  // Only add last_id if we have one (for pagination)
  // If no last_id, the server will return the latest topics
  if (oldestId) {
    payload.content.last_id = oldestId;
  }

  tracker.ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function fetchMyTopics(tracker, ws, lastId = null, limit = 50) {
  if (!tracker.isConnected || !ws) return;

  const reqId = `feed.get_user_cards_${Date.now()}`;

  const payload = {
    action: "feed.get_user_cards",
    content: {
      user_id: tracker.selfUserId,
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

function handleFeedResponse(tracker, data, feedType = "live") {
  const rawItems = extractItems(data.content);

  for (const item of rawItems) {
    if (!item || typeof item !== 'object') continue;

    const topic = item.content && typeof item.content === 'object' ? item.content : item;
    const parsed = parseSingleTopic(tracker, topic, feedType);

    if (parsed) {
      if (feedType === "personal") {
        tracker.personalFeed[parsed.topic_id] = parsed;
      } else {
        tracker.liveFeed[parsed.topic_id] = parsed;
      }
    }
  }
}

function handleMyTopicsResponse(tracker, data) {
  const rawItems = extractItems(data.content);

  for (const item of rawItems) {
    if (!item || typeof item !== 'object') continue;

    const topic = item.content && typeof item.content === 'object' ? item.content : item;
    const parsed = parseSingleTopic(tracker, topic, "my");

    if (parsed) {
      tracker.myFeed[parsed.topic_id] = parsed;
    }
  }
}

function handleCommentsResponse(tracker, data) {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return;

  const rawItems = extractItems(data.content);
  for (const item of rawItems) {
    if (!item || typeof item !== 'object') continue;
    const comment = item.content && typeof item.content === 'object' ? item.content : item;

    if (comment.id && comment.topic_id && comment.author) {
      const authorId = comment.author.id;
      const authorName = comment.author.name || "Unknown";

      let avatarUrl = '';
      if (typeof comment.author.avatar === 'string') {
        avatarUrl = comment.author.avatar.replace('{size}', '304');
      } else if (comment.author.avatar && typeof comment.author.avatar === 'object') {
        avatarUrl = (comment.author.avatar.url || '').replace('{size}', '304');
      }

      let likesCount = 0;
      let reactionsData = { counters: {}, avatars: {} };
      if (typeof comment.likes === 'object' && comment.likes) {
        likesCount = comment.likes.count || 0;
        if (comment.likes.counters) reactionsData.counters = comment.likes.counters;
        if (comment.likes.avatars) reactionsData.avatars = comment.likes.avatars;
      } else if (typeof comment.likes === 'number') {
        likesCount = comment.likes;
      }

      const text = comment.text || "";
      const createdAt = comment.created || new Date().toISOString();

      if (authorId && avatarUrl) {
        tracker.db.upsertUser(accountToken, authorId, authorName, "N/A", "Unknown", avatarUrl);
      }

      tracker.db.upsertComment(accountToken, comment.id, comment.topic_id, authorId, authorName, avatarUrl, text, likesCount, reactionsData, createdAt);
    }
  }
}

function extractItems(content) {
  if (!content) return [];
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

function parseSingleTopic(tracker, topic, feedType = "live") {
  if (!topic || typeof topic !== 'object') return null;

  const tid = topic.id;
  const author = topic.author || {};

  if (!tid || !author || typeof author !== 'object') return null;

  const aid = author.id;
  const aname = author.name || "Unknown";

  let aurl = '';
  if (typeof author.avatar === 'string') {
    aurl = author.avatar.replace('{size}', '304');
  } else if (author.avatar && typeof author.avatar === 'object') {
    aurl = (author.avatar.url || '').replace('{size}', '304');
  }

  const title = topic.title || topic.text || '';

  let likes = 0;
  if (typeof topic.likes === 'number') {
    likes = topic.likes;
  } else if (topic.likes && typeof topic.likes === 'object') {
    likes = topic.likes.count || 0;
  }

  const comments = topic.comments || 0;
  const created = topic.created || new Date().toISOString();

  const accountToken = tracker.getActiveAccount();
  let topicsCount = 1;

  if (aid && accountToken) {
    if (aid === tracker.selfUserId) {
      feedType = "my";
    }

    const age = author.age || "N/A";
    const country = (author.country && author.country.title) || "Unknown";

    topicsCount = tracker.db.upsertUser(accountToken, aid, aname, age, country, aurl);
  }

  tracker.db.upsertTopic(
    accountToken,
    tid,
    aid,
    aname,
    aurl,
    title,
    likes,
    comments,
    feedType,
    created
  );

  return {
    topic_id: tid,
    author_id: aid,
    author_name: aname,
    author_topics: topicsCount,
    avatar_url: aurl,
    title: title,
    likes: likes,
    comments: comments,
    feed_type: feedType,
    created_at: created
  };
}

module.exports = {
  fetchLiveFeed,
  fetchPersonalFeed,
  fetchHistory,
  fetchMyTopics,
  handleFeedResponse,
  handleMyTopicsResponse,
  handleCommentsResponse,
  parseSingleTopic,
};
