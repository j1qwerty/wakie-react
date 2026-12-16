import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { chatsApi, profileApi } from '../../services/api';
import { Avatar, Button, Card, PageLoader, EmptyState } from '../../components/ui';
import { MessageBubble } from '../../components/chats';

export function ChatDetailPage() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const { refreshKey, connected } = useApp();
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [chat, setChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [selfUserId, setSelfUserId] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const pageSize = 50;

  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const initialFetchedChatRef = useRef(null);

  const fetchChatData = useCallback(async (append = false, offset = 0) => {
    if (!chatId) return;

    if (append && offset > 0) setLoadingMore(true);

    try {
      // Remember scroll position from bottom before prepending older messages
      let scrollFromBottom = 0;
      const shouldPreserveScroll = append && offset > 0 && scrollContainerRef.current;
      if (shouldPreserveScroll) {
        const container = scrollContainerRef.current;
        scrollFromBottom = container.scrollHeight - container.scrollTop;
      }

      const [msgData, chatsData, profileData] = await Promise.all([
        chatsApi.getMessages(chatId, { limit: pageSize, offset }),
        chatsApi.get({ limit: 200 }),
        profileApi.get().catch(() => null),
      ]);

      const msgs = msgData.messages || [];

      if (append) {
        setMessages(prev => {
          const merged = new Map(prev.map(m => [m.message_id, m]));
          let changed = false;
          for (const msg of msgs) {
            const existing = merged.get(msg.message_id);
            const nextAttLen = Array.isArray(msg.attachments) ? msg.attachments.length : 0;
            const prevAttLen = Array.isArray(existing?.attachments) ? existing.attachments.length : 0;
            if (!existing || existing.text !== msg.text || nextAttLen !== prevAttLen) {
              merged.set(msg.message_id, existing ? { ...existing, ...msg } : msg);
              changed = true;
            }
          }
          if (!changed && offset === 0) return prev;
          return Array.from(merged.values()).sort(
            (a, b) => (Number(a.created_ts) || 0) - (Number(b.created_ts) || 0)
          );
        });
      } else {
        setMessages(
          [...msgs].sort((a, b) => (Number(a.created_ts) || 0) - (Number(b.created_ts) || 0))
        );
      }

      if (offset > 0 || !append) {
        setHasMore(msgData.has_more || false);
      }

      const foundChat = (chatsData.chats || []).find(c => c.chat_id === chatId);
      setChat(foundChat);

      const profileSelfId = profileData?.profile?.user_id || profileData?.user_id || null;
      if (profileSelfId) {
        setSelfUserId(profileSelfId);
      } else if (foundChat?.other_user_id) {
        const selfMsg = msgs.find(m => m.sender_id && m.sender_id !== foundChat.other_user_id);
        if (selfMsg) setSelfUserId(selfMsg.sender_id);
      }

      // Restore scroll position when loading older messages, or scroll to bottom on first load
      if (shouldPreserveScroll) {
        requestAnimationFrame(() => {
          const container = scrollContainerRef.current;
          if (container) {
            container.scrollTop = container.scrollHeight - scrollFromBottom;
          }
        });
      } else if (!append) {
        requestAnimationFrame(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
        });
      }
    } catch (err) {
      console.error('Failed to fetch chat:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [chatId]);

  // Initial load + one-time WS message sync per chatId (or upon reconnect)
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchChatData(false, 0);

    if (connected && initialFetchedChatRef.current !== chatId) {
      initialFetchedChatRef.current = chatId;
      chatsApi.loadMessages(chatId, null, pageSize)
        .then(() => new Promise(resolve => setTimeout(resolve, 1800)))
        .then(() => {
          if (!cancelled) return fetchChatData(true, 0);
        })
        .catch(err => console.error('Failed triggering loadMessages:', err));
    }

    return () => {
      cancelled = true;
    };
  }, [chatId, connected, fetchChatData]);

  // Periodic background DB merge without overwriting scrolled-up history or spamming WS
  useEffect(() => {
    if (refreshKey > 0) {
      fetchChatData(true, 0);
    }
  }, [refreshKey, fetchChatData]);

  const handleLoadMoreDB = () => {
    fetchChatData(true, messages.length);
  };

  const handleFetchOlderServer = async () => {
    if (!connected || loadingMore) return;
    setLoadingMore(true);
    try {
      const oldestMsg = messages[0];
      await chatsApi.loadMessages(chatId, oldestMsg?.message_id || null, pageSize);
      await new Promise(resolve => setTimeout(resolve, 1800));
      await fetchChatData(true, oldestMsg ? messages.length : 0);
    } catch (err) {
      console.error('Failed to fetch older chat messages:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  if (loading && messages.length === 0) {
    return <PageLoader />;
  }

  if (!chat && messages.length === 0) {
    return (
      <EmptyState
        title="Chat not found"
        description="The chat you're looking for doesn't exist."
        action={<Button onClick={() => navigate('/chats')}>Back to Chats</Button>}
      />
    );
  }

  return (
    <div className="space-y-4">
      <Button variant="ghost" onClick={() => navigate('/chats')}>
        ← Back to Chats
      </Button>

      <Card>
        <div className="flex items-center gap-3">
          <Avatar src={chat?.avatar_url} name={chat?.other_name} size="lg" />
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {chat?.other_name || 'Unknown'}
            </h2>
            {chat?.updated_at && (
              <p className="text-xs text-gray-500">
                Last activity: {new Date(chat.updated_at).toLocaleString()}
              </p>
            )}
          </div>
        </div>
      </Card>

      <div 
        ref={scrollContainerRef} 
        className="h-[500px] overflow-y-auto flex flex-col p-4 bg-gray-50 rounded-lg shadow"
      >
        <div className="sticky top-0 z-10 flex justify-center gap-2 mb-4 py-1 bg-gray-50/95 backdrop-blur-sm">
          {hasMore && (
            <Button variant="outline" size="sm" onClick={handleLoadMoreDB} loading={loadingMore}>
              Load Older from DB
            </Button>
          )}
          {connected && (
            <Button variant="primary" size="sm" onClick={handleFetchOlderServer} loading={loadingMore}>
              {messages.length > 0 ? 'Fetch Older from Server' : 'Fetch Messages from Server'}
            </Button>
          )}
        </div>

        {messages.length === 0 && !loading ? (
          <EmptyState title="No messages" description="No messages found in this chat." />
        ) : (
          <div className="flex flex-col space-y-4">
            {messages.map((msg, index) => {
              const prevMsg = messages[index - 1];
              const showAvatar = !prevMsg || prevMsg.sender_id !== msg.sender_id;
              const isOwn = selfUserId ? msg.sender_id === selfUserId : msg.sender_id !== chat?.other_user_id;
              
              return (
                <MessageBubble
                  key={msg.message_id}
                  message={msg}
                  isOwn={isOwn}
                  showAvatar={showAvatar}
                  avatarUrl={chat?.avatar_url}
                  otherName={chat?.other_name}
                />
              );
            })}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatDetailPage;
