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

  connect: (body) =>
    req("/connect", { method: "POST", body: JSON.stringify(body) }),

  disconnect: () =>
    req("/disconnect", { method: "POST", body: "{}" }),

  loadOlder: (feedType) =>
    req("/load_older", { method: "POST", body: JSON.stringify({ feed_type: feedType }) }),

  traffic: (type = "All") =>
    req(`/traffic?type=${encodeURIComponent(type)}`),
};
