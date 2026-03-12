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
  status:     ()        => req("/status"),
  config:     ()        => req("/config"),
  profile:    ()        => req("/profile"),
  visitors:   ()        => req("/visitors"),
  getAccounts:()        => req("/accounts"),
  getSettings: ()       => req("/settings"),
  saveSettings: (body)  => req("/settings", { method: "POST", body: JSON.stringify(body) }),
  exportTopics: ()      => req("/export/topics", { method: "POST", body: "{}" }),
  exportImages: ()      => req("/export/images", { method: "POST", body: "{}" }),

  topics: ({ feedType, limit = 50, offset = 0, userId, search } = {}) => {
    const p = new URLSearchParams();
    if (feedType) p.set("feed_type", feedType);
    p.set("limit",  limit);
    p.set("offset", offset);
    if (userId) p.set("user_id", userId);
    if (search) p.set("search",  search);
    return req(`/topics?${p}`);
  },

  users: ({ search } = {}) => {
    const p = new URLSearchParams();
    if (search) p.set("search", search);
    return req(`/users?${p}`);
  },

  getChats: () => req("/chats"),
  getChatMessages: (topicId) => req(`/chat_messages?topic_id=${topicId}`),
  loadChats: (topicId, lastId) => 
    req("/load_chats", { method: "POST", body: JSON.stringify({ topic_id: topicId, last_id: lastId }) }),

  connect: (body) =>
    req("/connect", { method: "POST", body: JSON.stringify(body) }),

  disconnect: () =>
    req("/disconnect", { method: "POST", body: "{}" }),

  loadOlder: (feedType, lastId) =>
    req("/load_older", { method: "POST", body: JSON.stringify({ feed_type: feedType, last_id: lastId }) }),

  traffic: (type = "All") =>
    req(`/traffic?type=${encodeURIComponent(type)}`),
};
