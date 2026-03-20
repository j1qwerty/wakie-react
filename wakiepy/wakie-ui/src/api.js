// api.js – thin wrapper around the Python data server

const BASE = "http://localhost:8765";

async function req(path, opts = {}) {
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const api = {
  status: () => req("/status"),
  config: () => req("/config"),
  profile: () => req("/profile"),
  visitors: () => req("/visitors"),
  getAccounts: () => req("/accounts"),
  activeAccount: () => req("/active_account"),
  setActiveAccount: (token) => req("/active_account", { method: "POST", body: JSON.stringify({ token }) }),
  deleteAccount: (token) => req("/accounts/delete", { method: "POST", body: JSON.stringify({ token }) }),
  getSettings: () => req("/settings"),
  saveSettings: (body) => req("/settings", { method: "POST", body: JSON.stringify(body) }),
  exportTopics: (feedType) => req("/export/topics", { method: "POST", body: JSON.stringify({ feed_type: feedType }) }),
  clearTopics: (feedType) => req("/clear_topics", { method: "POST", body: JSON.stringify({ feed_type: feedType }) }),

  topics: ({ feedType, limit = 50, offset = 0, userId, search, beforeId } = {}) => {
    const p = new URLSearchParams();
    if (feedType) p.set("feed_type", feedType);
    p.set("limit", limit);
    p.set("offset", offset);
    if (userId) p.set("user_id", userId);
    if (search) p.set("search", search);
    if (beforeId) p.set("before_id", beforeId);
    return req(`/topics?${p}`);
  },

  users: ({ search } = {}) => {
    const p = new URLSearchParams();
    if (search) p.set("search", search);
    return req(`/users?${p}`);
  },
  getUserDetail: (userId) => req(`/user_detail?user_id=${userId}`),

  getChats: (limit = 100, offset = 0) => req(`/chats?limit=${limit}&offset=${offset}`),
  getChatMessages: (topicId, limit = 50, offset = 0) =>
    req(`/chat_messages?topic_id=${topicId}&limit=${limit}&offset=${offset}`),
  loadChats: (topicId, lastId, limit) =>
    req("/load_chats", { method: "POST", body: JSON.stringify({ topic_id: topicId, last_id: lastId, limit }) }),

  connect: (body) =>
    req("/connect", { method: "POST", body: JSON.stringify(body) }),

  disconnect: () =>
    req("/disconnect", { method: "POST", body: "{}" }),

  loadOlder: (feedType, lastId) =>
    req("/load_older", { method: "POST", body: JSON.stringify({ feed_type: feedType, last_id: lastId }) }),

  traffic: (type = "All") =>
    req(`/traffic?type=${encodeURIComponent(type)}`),
};
