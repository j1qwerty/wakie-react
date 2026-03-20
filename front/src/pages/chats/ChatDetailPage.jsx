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
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const fetchChatData = useCallback(async (append = false, offset = 0) => {
    if (!chatId) return;
    
    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      // Remember scroll position from bottom before adding new messages at top
      let scrollFromBottom = 0;
      if (append && scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        scrollFromBottom = container.scrollHeight - container.scrollTop;
      }

      const [msgData, chatsData] = await Promise.all([
        chatsApi.getMessages(chatId, { limit: pageSize, offset }),
        chatsApi.get({ limit: 100 }),
      ]);

      const msgs = msgData.messages || [];
      const isInitialFetch = !append;

      if (append) {
        setMessages(prev => {
          const existingIds = new Set(prev.map(m => m.message_id));
          const unique = msgs.filter(m => !existingIds.has(m.message_id));
          return [...unique, ...prev].sort((a, b) => new Date(a.created_ts) - new Date(b.created_ts));
        });
      } else {
        setMessages(msgs.sort((a, b) => new Date(a.created_ts) - new Date(b.created_ts)));

        // If connected natively trigger a live websocket fetch and poll back in 2s
        if (connected) {
          chatsApi.loadMessages(chatId, null, pageSize)
            .catch(err => console.error('Failed triggering loadMessages', err));
            // Let the background polling loop catch it or prompt the user directly.
        }
      }
      
      setHasMore(msgData.has_more || false);

      const foundChat = (chatsData.chats || []).find(c => c.chat_id === chatId);
      setChat(foundChat);

      if (foundChat?.other_user_id) {
        const selfMsg = msgs.find(m => m.sender_id && m.sender_id !== foundChat.other_user_id);
        if (selfMsg) setSelfUserId(selfMsg.sender_id);
      }

      // Restore scroll position
      if (append && scrollContainerRef.current) {
        requestAnimationFrame(() => {
          const container = scrollContainerRef.current;
          container.scrollTop = container.scrollHeight - scrollFromBottom;
        });
      } else if (isInitialFetch) {
        requestAnimationFrame(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
          setIsFirstLoad(false);
        });
      }
    } catch (err) {
      console.error('Failed to fetch chat:', err);
    } finally {
      if (!append) setLoading(false);
      setLoadingMore(false);
    }
  }, [chatId]);

  useEffect(() => {
    // Only refresh bottom items on background poll
    fetchChatData(false, 0);
  }, [fetchChatData, refreshKey]);

  const handleLoadMoreDB = () => {
    fetchChatData(true, messages.length);
  };

  const handleFetchOlderServer = async () => {
    if (!connected || messages.length === 0) return;
    setLoadingMore(true);
    try {
      const oldestMsg = messages[0];
      await chatsApi.loadMessages(chatId, oldestMsg.message_id, pageSize);
      // Wait slightly then refresh from DB
      setTimeout(() => fetchChatData(true, messages.length), 2000);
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
        <div className="flex justify-center gap-2 mb-4">
          {hasMore && (
            <Button variant="outline" size="sm" onClick={handleLoadMoreDB} loading={loadingMore}>
              Load Older from DB
            </Button>
          )}
          {connected && (
            <Button variant="primary" size="sm" onClick={handleFetchOlderServer} loading={loadingMore}>
              Fetch Older from Server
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
