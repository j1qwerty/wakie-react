import React, { useState, useEffect, useRef } from "react";
import { api } from "../api";
import { formatDistanceToNow } from "date-fns";

export function ChatsPage({ connected, canFetchRemote }) {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingChats, setLoadingChats] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [totalChats, setTotalChats] = useState(0);
  const [offset, setOffset] = useState(0);
  const [messageOffset, setMessageOffset] = useState(0);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchChats();
    // Load chats via websocket
    if (canFetchRemote) {
      api.loadChats(null, null, 50).catch(console.error);
    }
  }, [canFetchRemote]);

  const fetchChats = async (append = false) => {
    try {
      setLoadingChats(true);
      const currentOffset = append ? offset : 0;
      if (append && canFetchRemote) {
        const lastId = chats.length > 0 ? chats[chats.length - 1].topic_id : null;
        await api.loadChats(null, lastId, 50);
        await new Promise((r) => setTimeout(r, 1200));
      }
      const res = await api.getChats(100, currentOffset);
      if (append) {
        setChats(prev => [...prev, ...(res.chats || [])]);
        setOffset(currentOffset + (res.chats || []).length);
      } else {
        setChats(res.chats || []);
        setOffset((res.chats || []).length);
      }
      setTotalChats(res.total || 0);
    } catch (err) {
      console.error("Failed to fetch chats", err);
    } finally {
      setLoadingChats(false);
    }
  };

  const loadChatHandler = async (topicId) => {
    try {
      setLoadingMessages(true);
      setActiveChat(topicId);
      setMessageOffset(0);
      const res = await api.getChatMessages(topicId, 50, 0);
      setMessages(res.messages || []);
      // Also request fresh from websocket
      if (canFetchRemote) {
        api.loadChats(topicId, null, 50).catch(console.error);
      }
    } catch (err) {
      console.error("Failed to load topic messages", err);
    } finally {
      setLoadingMessages(false);
    }
  };

  const loadOlderMessages = async () => {
    if (!activeChat || messages.length === 0) return;
    const lastId = messages[messages.length - 1].message_id;
    if (canFetchRemote) {
      api.loadChats(activeChat, lastId, 50).catch(console.error);
      await new Promise((r) => setTimeout(r, 1200));
    }
    const nextOffset = messageOffset + 50;
    const res = await api.getChatMessages(activeChat, 50, nextOffset);
    if (res.messages && res.messages.length > 0) {
      setMessages((prev) => [...prev, ...res.messages]);
      setMessageOffset(nextOffset);
    }
  };

  useEffect(() => {
    if (!canFetchRemote) return;

    if (!activeChat) {
      const interval = setInterval(fetchChats, 5000);
      return () => clearInterval(interval);
    } else {
      const interval = setInterval(async () => {
        try {
          const res = await api.getChatMessages(activeChat, 50, 0);
          if (res.messages) {
            setMessages((prev) => {
              const known = new Set(prev.map((m) => m.message_id));
              const newOnes = res.messages.filter((m) => !known.has(m.message_id));
              return newOnes.length > 0 ? [...newOnes, ...prev] : prev;
            });
          }
        } catch (e) { }
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [activeChat, canFetchRemote]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleBack = () => {
    setActiveChat(null);
    setMessages([]);
    setMessageOffset(0);
    fetchChats();
  };

  if (activeChat) {
    const chatInfo = chats.find((c) => c.topic_id === activeChat);
    return (
      <div className="flex flex-col h-full bg-surface-900 border-x border-surface-700 mx-auto w-full max-w-[430px] shadow-2xl overflow-hidden relative pb-16">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 bg-surface-800/80 backdrop-blur-md sticky top-0 z-10 border-b border-surface-700/50">
          <button
            onClick={handleBack}
            className="p-2 -ml-2 text-text-400 hover:text-white rounded-full hover:bg-surface-700 transition"
          >
            ← Back
          </button>

          <img
            src={chatInfo?.avatar_url || "https://ui-avatars.com/api/?name=?&background=random"}
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover border border-surface-600 bg-surface-800"
            onError={(e) => {
              e.target.src = "https://ui-avatars.com/api/?name=User&background=random";
            }}
          />
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-white truncate leading-tight">
              {chatInfo?.other_name || chatInfo?.other_user_id || "Unknown"}
            </h2>
          </div>
        </div>

        {/* Messages list */}
        <div className="flex flex-col-reverse flex-1 overflow-y-auto p-4 gap-4 pb-20 scrollbar-hide">
          <div ref={messagesEndRef} />
          {messages.map((m) => {
            const isMe = m.author_id !== chatInfo?.other_user_id;
            return (
              <div key={m.message_id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 shadow-md 
                  ${isMe
                      ? "bg-primary-600 text-white rounded-br-sm"
                      : "bg-surface-700 text-text-100 rounded-bl-sm"
                    }`}
                >
                  <div className="text-[15px] leading-relaxed break-words">{m.text}</div>
                  <div
                    className={`text-[10px] mt-1 ${isMe ? "text-primary-200" : "text-text-400"
                      }`}
                  >
                    {new Date(m.created_at || m.created_ts * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="pt-2 text-center pb-2">
            <button
              onClick={loadOlderMessages}
              className="text-primary-400 text-sm hover:underline"
            >
              Load Older Messages {loadingMessages && "..."}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Chats List View
  return (
    <div className="flex flex-col h-full bg-surface-900 border-x border-surface-700 mx-auto w-full max-w-[430px] shadow-2xl overflow-hidden relative pb-16">
      <div className="p-4 bg-surface-800/80 backdrop-blur-md sticky top-0 z-10 border-b border-surface-700/50 flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-text-400 bg-clip-text text-transparent">
          Chats
        </h1>
        <button
          onClick={fetchChats}
          className="text-primary-400 hover:text-primary-300 text-sm"
        >
          ↻ Refresh
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {loadingChats && chats.length === 0 ? (
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : chats.length === 0 ? (
          <div className="text-center text-text-400 mt-10">No chats found in database.</div>
        ) : (
          <div className="flex flex-col gap-2 pb-20">
            {chats.map((c) => (
              <div
                key={c.topic_id}
                onClick={() => loadChatHandler(c.topic_id)}
                className="flex items-center gap-4 p-3 rounded-2xl bg-surface-800/50 hover:bg-surface-800 border border-surface-700/50 transition cursor-pointer group"
              >
                <div className="relative shrink-0">
                  <img
                    src={c.avatar_url || "https://ui-avatars.com/api/?name=?&background=random"}
                    alt="avatar"
                    className="w-14 h-14 rounded-full object-cover border-2 border-surface-700 group-hover:border-primary-500 transition-colors"
                    onError={(e) => {
                      e.target.src = "https://ui-avatars.com/api/?name=User&background=random";
                    }}
                  />
                  {c.unread_count > 0 && (
                    <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-surface-800">
                      {c.unread_count}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span className="font-semibold text-text-100 truncate pr-2 group-hover:text-primary-400 transition-colors">
                      {c.other_name || c.other_user_id || "Unknown"}
                    </span>
                    <span className="text-[11px] text-text-500 shrink-0 whitespace-nowrap">
                      {c.updated_at ? (
                        formatDistanceToNow(new Date(c.updated_at), { addSuffix: true })
                      ) : ""}
                    </span>
                  </div>
                  <span className="text-sm text-text-400 truncate pr-2 group-hover:text-text-300 transition-colors">
                    {c.last_message || "Started a chat"}
                  </span>
                </div>
              </div>
            ))}
            {chats.length < totalChats && (
              <button
                onClick={() => fetchChats(true)}
                disabled={loadingChats}
                className="w-full py-3 mt-2 bg-surface-800 border border-surface-700 rounded-xl text-xs font-bold text-primary-400 hover:bg-surface-750 transition-all active:scale-[0.99] disabled:opacity-50"
              >
                {loadingChats ? "Loading..." : `Load More Chats (${totalChats - chats.length} more)`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
