function fetchChats(tracker, ws, lastId = null, topicId = null, limit = 50) {
  if (!tracker.isConnected || !ws) return;

  const timestamp = Date.now();
  const payload = {
    action: "chat.get_list",
    content: {
      limit: limit,
      direction: "desc"
    },
    // Use the exact format the server expects: chat.get_list_xxx
    request_id: `chat.get_list_${timestamp}`,
    type: "request"
  };

  // Note: chat.get_list doesn't use topic_id, it's for getting all chats
  if (lastId) {
    payload.content.last_id = lastId;
  }

  console.log('[Chat] Fetching chats, request_id:', payload.request_id);
  ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function fetchMessages(tracker, ws, chatId, lastId = null, limit = 50) {
  if (!tracker.isConnected || !ws) return;

  const timestamp = Date.now();
  const payload = {
    action: "chat.message.get_list",
    content: {
      // Server uses "id" not "chat_id"
      id: chatId,
      direction: "desc",
      limit: limit
    },
    // Use the exact format the server expects: chat.message.get_list_xxx
    request_id: `chat.message.get_list_${timestamp}`,
    type: "request"
  };

  if (lastId) {
    payload.content.last_id = lastId;
  }

  console.log('[Chat] Fetching messages for chat:', chatId, 'request_id:', payload.request_id);
  ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function handleChatResponse(tracker, data) {
  const rawItems = extractItems(data.content);

  for (const item of rawItems) {
    if (!item || typeof item !== 'object') continue;

    // Handle wrapped format { id, content: {...} }
    const chatData = item.content && typeof item.content === 'object' ? item.content : item;

    if (!chatData || typeof chatData !== 'object') continue;

    // Check for message: has type field or has id + topic_id + text
    // Note: Server responses don't include chat_id, messages have topic_id instead
    const isMessage = chatData.type !== undefined ||
      (chatData.id && chatData.topic_id && chatData.text !== undefined);

    // Check for chat: has recipients or updated or last_message
    const isChat = chatData.recipients || chatData.updated || chatData.last_message;

    if (isMessage) {
      handleMessage(tracker, chatData);
    } else if (isChat) {
      handleChat(tracker, chatData);
    }
  }
}

function handleMessage(tracker, msg) {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return;

  let authorId = msg.author_id;
  if (!authorId && msg.author && typeof msg.author === 'object') {
    authorId = msg.author.id;
  }
  if (!authorId && msg.sender && typeof msg.sender === 'object') {
    authorId = msg.sender.id;
  }

  let chatId = msg.chat_id || msg.topic_id;
  if (!chatId && msg.topic && typeof msg.topic === 'object') {
    chatId = msg.topic.id;
  }

  const messageId = msg.id || msg.message_id;
  if (!messageId || !chatId) return;

  const created = msg.created || new Date().toISOString();
  const createdTs = parseEpoch(created);

  tracker.db.upsertMessage(
    accountToken,
    messageId,
    chatId,
    authorId,
    msg.text || '',
    created,
    createdTs
  );
}

function handleChat(tracker, chatData) {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return;

  const chatId = chatData.id || chatData.chat_id || chatData.topic_id;
  if (!chatId) return;

  let lastMessage = '';
  if (chatData.last_message && typeof chatData.last_message === 'object') {
    lastMessage = chatData.last_message.text || '';
  } else if (typeof chatData.last_message === 'string') {
    lastMessage = chatData.last_message;
  }

  let otherUser = chatData.other_user || chatData.user || chatData.other || {};
  if (chatData.recipients && Array.isArray(chatData.recipients) && chatData.recipients.length > 0) {
    if (chatData.recipients[0].author) {
      otherUser = chatData.recipients[0].author;
    } else if (chatData.recipients[0].user) {
      otherUser = chatData.recipients[0].user;
    }
  }
  if (typeof otherUser !== 'object') otherUser = {};

  let avatar = otherUser.avatar || '';
  if (typeof avatar === 'object') {
    avatar = avatar.url || '';
  }
  if (typeof avatar === 'string') {
    avatar = avatar.replace('{size}', '304');
  }

  const otherUserId = otherUser.id;
  const otherName = otherUser.name || "Unknown";

  if (otherUserId && avatar) {
    const age = otherUser.age || "N/A";
    const country = (otherUser.country && otherUser.country.title) || "Unknown";

    tracker.db.upsertUser(accountToken, otherUserId, otherName, age, country, avatar);
  }

  tracker.db.upsertChat(
    accountToken,
    chatId,
    otherUserId,
    otherName,
    avatar,
    lastMessage,
    chatData.unread_count || 0,
    chatData.updated || chatData.created || new Date().toISOString()
  );
}

function extractItems(content) {
  if (!content) return [];
  if (Array.isArray(content)) return content;
  if (typeof content === 'object') {
    // Check for items array (used by chat.message.get_list response)
    if (content.items && Array.isArray(content.items)) {
      return content.items;
    }
    // Check for data array
    if (content.data && Array.isArray(content.data)) {
      return content.data;
    }
    // Check for chats array (used by chat.get_list response)
    if (content.chats && Array.isArray(content.chats)) {
      return content.chats;
    }
    // If it's a single item object with id, return as array
    if (content.id || content.chat_id || content.topic_id) {
      return [content];
    }
    return [];
  }
  return [];
}

function parseEpoch(created) {
  if (!created) return Math.floor(Date.now() / 1000);

  try {
    if (typeof created === 'number') {
      return Math.floor(created);
    }

    const ts = created.replace('Z', '+00:00');
    return Math.floor(new Date(ts).getTime() / 1000);
  } catch (e) {
    return Math.floor(Date.now() / 1000);
  }
}

module.exports = {
  fetchChats,
  fetchMessages,
  handleChatResponse
};
