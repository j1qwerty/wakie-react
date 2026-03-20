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
  const oldestId = lastId || tracker.db.getOldestTopicId(tracker.getActiveAccount(), feedType);
  if (!oldestId || !tracker.ws) return;

  const action = feedType === "live" ? "feed.next" : "feed.personal.next";
  const reqId = `${action}_${Date.now()}`;

  const payload = {
    action: action,
    content: {
      content_id: oldestId,
      content_type: "topic"
    },
    request_id: reqId,
    type: "request"
  };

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

function extractItems(content) {
  if (!content) return [];
  if (Array.isArray(content)) return content;
  if (typeof content === 'object') {
    for (const key of ['items', 'data', 'topics']) {
      if (content[key] && Array.isArray(content[key])) {
        return content[key];
      }
    }
    return [content];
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
  parseSingleTopic,
};
