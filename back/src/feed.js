const { v4: uuidv4 } = require('uuid');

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
  if (!tracker.ws) return;

  // If lastId is explicitly provided, use it
  // Otherwise try to get from DB, but still allow fetch if DB is empty
  const oldestId = lastId || tracker.db.getOldestTopicId(tracker.getActiveAccount(), feedType);

  const action = feedType === "my" ? "feed.get_user_cards" : "feed.get";
  // Use the exact format the server expects: feed.get_xxx
  const reqId = `feed.get_${Date.now()}`;

  const payload = {
    action: action,
    content: {
      direction: "desc",
      limit: 20
    },
    request_id: reqId,
    type: "request"
  };

  // For history/pagination requests, server expects is_history: true
  if (oldestId) {
    payload.content.is_history = true;
    payload.content.last_id = oldestId;
  }

  // For my topics, we need user_id
  if (feedType === "my" && tracker.selfUserId) {
    payload.content.user_id = tracker.selfUserId;
  }

  tracker.ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function fetchMyTopics(tracker, ws, lastId = null, limit = 50) {
  if (!tracker.isConnected || !ws) return;

  // Use the exact format the server expects: feed.get_user_cards_xxx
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

  // For pagination, server expects last_id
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
  if (typeof topicContent.likes === 'number') {
    likes = topicContent.likes;
  } else if (topicContent.likes && typeof topicContent.likes === 'object') {
    likes = topicContent.likes.count || 0;
  }

  const comments = topicContent.comments_count || topicContent.comments || topic.comments || 0;
  const created = topic.created || topicContent.created || new Date().toISOString();

  const accountToken = tracker.getActiveAccount();
  let topicsCount = 1;

  if (aid && accountToken) {
    if (aid === tracker.selfUserId) {
      feedType = "my";
    }

    const age = author.age || wrapperAuthor.age || "N/A";
    const country = (author.country && author.country.title) || (wrapperAuthor.country && wrapperAuthor.country.title) || "Unknown";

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
  fetchLikesList,
  handleFeedResponse,
  handleMyTopicsResponse,
  handleCommentsResponse,
  handleLikesListResponse,
  parseSingleTopic,
};
