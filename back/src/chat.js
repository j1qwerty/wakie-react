function fetchChats(tracker, ws, lastId = null, topicId = null, limit = 50) {
  if (!tracker.isConnected || !ws) return;

  const timestamp = Date.now();
  const payload = {
    action: "chat.get_list",
    content: {
      limit: limit,
      direction: "desc"
    },
    request_id: `chat_list_${timestamp}`,
    type: "request"
  };

  if (topicId) {
    payload.content.topic_id = topicId;
  }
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
      id: chatId,
      direction: "desc",
      limit: limit
    },
    request_id: `chat_msg_${timestamp}`,
    type: "request"
  };

  if (lastId) {
    payload.content.last_id = lastId;
  }

  console.log('[Chat] Fetching messages for chat:', chatId, 'request_id:', payload.request_id);
  ws.send(JSON.stringify(payload));
  tracker.logTraffic("Sent", payload);
}

function handleChatResponse(tracker, data, { isRealtimePush = false } = {}) {
  if (tracker.db && typeof tracker.db.runBatch === 'function') {
    return tracker.db.runBatch(() => handleChatResponseBatch(tracker, data, { isRealtimePush }));
  }
  return handleChatResponseBatch(tracker, data, { isRealtimePush });
}

function handleChatResponseBatch(tracker, data, { isRealtimePush = false } = {}) {
  const rawItems = extractItems(data.content);
  const messageWindowsByChat = new Map();

  for (const item of rawItems) {
    if (!item || typeof item !== 'object') continue;

    // Handle wrapped format { id, content: {...} }
    const chatData = item.content && typeof item.content === 'object' ? item.content : item;

    if (!chatData || typeof chatData !== 'object') continue;

    // Chat threads always carry thread metadata (recipients, last_message, updated, etc.)
    // Note: Wakie chat objects also include `type: ""`, so check chat fields before message fields.
    const isChat = Boolean(
      chatData.recipients ||
      chatData.last_message !== undefined ||
      chatData.updated ||
      chatData.is_pending !== undefined ||
      chatData.unread_count !== undefined
    );

    const isMessage = !isChat && Boolean(
      (chatData.id || chatData.message_id) &&
      (chatData.chat_id || chatData.topic_id || chatData.topic || chatData.text !== undefined)
    );

    if (isChat) {
      handleChat(tracker, chatData);
    } else if (isMessage) {
      const saved = handleMessage(tracker, chatData, { isRealtimePush });
      if (saved && saved.chatId && Number.isFinite(saved.createdTs)) {
        if (!messageWindowsByChat.has(saved.chatId)) {
          messageWindowsByChat.set(saved.chatId, { ids: [], minTs: saved.createdTs, maxTs: saved.createdTs });
        }
        const win = messageWindowsByChat.get(saved.chatId);
        win.ids.push(saved.messageId);
        if (saved.createdTs < win.minTs) win.minTs = saved.createdTs;
        if (saved.createdTs > win.maxTs) win.maxTs = saved.createdTs;
      }
    }
  }

  const accountToken = tracker.getActiveAccount && tracker.getActiveAccount();
  if (accountToken && tracker.db && typeof tracker.db.markMissingMessagesDeleted === 'function') {
    for (const [chatId, win] of messageWindowsByChat.entries()) {
      if (win.ids.length >= 2) {
        tracker.db.markMissingMessagesDeleted(accountToken, chatId, win.ids, win.minTs, win.maxTs);
      }
    }
  }
}

function resolveAttachmentUrl(url) {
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

function extractMessageAttachments(msg) {
  const candidates = []
    .concat(Array.isArray(msg.attachments) ? msg.attachments : [])
    .concat(Array.isArray(msg.images) ? msg.images : []);

  const items = [];
  const seen = new Set();

  for (const raw of candidates) {
    if (!raw) continue;
    let url = '';
    let type = 'image';
    let caption = '';
    let width = null;
    let height = null;

    if (typeof raw === 'string') {
      url = raw;
    } else if (typeof raw === 'object') {
      type = raw.content_type || raw.type || 'image';
      const nested = raw.content && typeof raw.content === 'object' ? raw.content : raw;
      url = nested.url || nested.image_url || nested.image || nested.original || nested.large || nested.src || nested.preview || nested.thumbnail || '';
      caption = nested.caption || nested.title || '';
      width = nested.width || null;
      height = nested.height || null;
    }

    if (url && typeof url === 'string' && url.startsWith('http')) {
      const resolvedUrl = resolveAttachmentUrl(url);
      if (!seen.has(resolvedUrl)) {
        seen.add(resolvedUrl);
        items.push({
          url: resolvedUrl,
          type,
          ...(caption ? { caption } : {}),
          ...(width ? { width } : {}),
          ...(height ? { height } : {})
        });
      }
    }
  }

  return items;
}

function handleMessage(tracker, msg, { isRealtimePush = false } = {}) {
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
  const attachments = extractMessageAttachments(msg);
  const text = msg.text ||
    (attachments.length > 0 ? '' : (Array.isArray(msg.attachments) && msg.attachments.length > 0 ? '[Attachment]' : ''));

  if (authorId && msg.author && typeof msg.author === 'object') {
    let authorAvatar = msg.author.avatar || '';
    if (typeof authorAvatar === 'object') authorAvatar = authorAvatar.url || '';
    if (typeof authorAvatar === 'string') authorAvatar = authorAvatar.replace('{size}', '304');
    if (authorAvatar) {
      const age = msg.author.age || 'N/A';
      const country = (msg.author.country && msg.author.country.title) || 'Unknown';
      tracker.db.upsertUser(accountToken, authorId, msg.author.name || 'Unknown', age, country, authorAvatar, { userObj: msg.author });
    }
  }

  const isDeleted = Boolean(msg.is_deleted || msg.deleted || msg.is_available === false || msg.removed || msg.deleted_at);
  tracker.db.upsertMessage(
    accountToken,
    messageId,
    chatId,
    authorId,
    text,
    created,
    createdTs,
    attachments,
    { is_deleted: isDeleted, deleted_at: msg.deleted_at || null }
  );

  const selfId = tracker.selfUserId || (tracker.getProfile && tracker.getProfile()?.user_id) || null;
  if (isRealtimePush && !isDeleted && authorId && selfId && authorId !== selfId) {
    const preview = text || (attachments.length > 0 ? '[Attachment]' : '');
    tracker.db.incrementChatUnread(accountToken, chatId, preview, created);
  }
  return { messageId, chatId, createdTs };
}

function handleMessageRemoved(tracker, raw) {
  const accountToken = tracker.getActiveAccount && tracker.getActiveAccount();
  if (!accountToken || !raw || typeof raw !== 'object') return false;
  const payload = raw.content && typeof raw.content === 'object' ? raw.content : raw;
  const messageId = payload.message_id || payload.id;
  if (!messageId) return false;
  return tracker.db.markMessageDeleted(accountToken, String(messageId), payload.deleted_at || null);
}

function unwrapRecipientUser(recipient) {
  if (!recipient || typeof recipient !== 'object') return null;
  if (recipient.author && typeof recipient.author === 'object') return recipient.author;
  if (recipient.user && typeof recipient.user === 'object') return recipient.user;
  return recipient;
}

function handleChat(tracker, chatData) {
  const accountToken = tracker.getActiveAccount();
  if (!accountToken) return;

  const chatId = chatData.id || chatData.chat_id || chatData.topic_id;
  if (!chatId) return;

  let lastMessage = '';
  if (chatData.last_message && typeof chatData.last_message === 'object') {
    const lastAttachments = extractMessageAttachments(chatData.last_message);
    lastMessage = chatData.last_message.text ||
      (lastAttachments.length > 0
        ? (lastAttachments[0].type === 'gift' ? `[Gift${lastAttachments[0].caption ? `: ${lastAttachments[0].caption}` : ''}]` : '[Image]')
        : (Array.isArray(chatData.last_message.attachments) && chatData.last_message.attachments.length > 0
          ? '[Attachment]'
          : ''));
  } else if (typeof chatData.last_message === 'string') {
    lastMessage = chatData.last_message;
  }

  const selfId = tracker.selfUserId || (tracker.getProfile && tracker.getProfile()?.user_id) || null;
  let otherUser = chatData.other_user || chatData.user || chatData.other || null;

  if (!otherUser && Array.isArray(chatData.recipients) && chatData.recipients.length > 0) {
    const candidates = chatData.recipients.map(unwrapRecipientUser).filter(Boolean);
    otherUser = candidates.find(u => !selfId || (u.id && u.id !== selfId)) || candidates[0] || {};
  }

  if (!otherUser && chatData.author && typeof chatData.author === 'object') {
    if (!selfId || chatData.author.id !== selfId) {
      otherUser = chatData.author;
    }
  }
  if (!otherUser || typeof otherUser !== 'object') otherUser = {};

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

    tracker.db.upsertUser(accountToken, otherUserId, otherName, age, country, avatar, { userObj: otherUser });
  }

  const unreadCount = Number(chatData.unread_count ?? (chatData.is_read === false ? 1 : 0)) || 0;
  tracker.db.upsertChat(
    accountToken,
    chatId,
    otherUserId,
    otherName,
    avatar,
    lastMessage,
    unreadCount,
    chatData.updated || chatData.created || new Date().toISOString(),
    { status: chatData.status || null, raw: chatData }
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

function extractPageMeta(data, limit = 50, prevCursor = null) {
  const items = extractItems(data?.content);
  const last = items.length ? items[items.length - 1] : null;
  const inner = last && last.content && typeof last.content === 'object' ? last.content : last;
  const nextCursor = inner ? (inner.id || inner.message_id || inner.chat_id || inner.topic_id || null) : null;
  const hasMore = items.length > 0 && Boolean(nextCursor) && nextCursor !== prevCursor;
  return {
    count: items.length,
    next_cursor: nextCursor,
    has_more: hasMore,
  };
}

module.exports = {
  fetchChats,
  fetchMessages,
  handleChatResponse,
  handleMessage,
  handleMessageRemoved,
  extractPageMeta
};
