import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { chatsApi } from '../../services/api';
import { ChatCard } from '../../components/chats';
import { Button, PageLoader, EmptyState } from '../../components/ui';

export function ChatsPage() {
  const { refreshKey, connected } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [chats, setChats] = useState([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const pageSize = 100;

  const fetchChats = useCallback(async (append = false, offset = 0) => {
    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      const data = await chatsApi.get({ limit: pageSize, offset });
      const newChats = data.chats || [];

      if (append) {
        setChats(prev => {
          const existingIds = new Set(prev.map(c => c.chat_id));
          const unique = newChats.filter(c => !existingIds.has(c.chat_id));
          return [...prev, ...unique];
        });
      } else {
        setChats(newChats);
      }
      setTotal(data.total || 0);
      setHasMore(data.has_more || false);
    } catch (err) {
      console.error('Failed to fetch chats:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchChats(false, 0);
  }, [fetchChats, refreshKey]);

  const handleChatClick = (chatId) => {
    navigate(`/chats/${chatId}`);
  };

  const handleLoadMore = () => {
    fetchChats(true, chats.length);
  };

  const handleFetchOlder = async () => {
    if (!connected) return;
    setLoadingMore(true);
    try {
      // Pass null for topicId to load a general chat list page
      // Pass the oldest chat's updated_at or id if backend supported it,
      // but Wakie API uses offset or last_id based on topics.
      // We will just let the backend fetch the default page.
      await chatsApi.fetch(null, chats[chats.length - 1]?.chat_id, pageSize);
      // Wait slightly then refresh from DB
      setTimeout(() => fetchChats(false, 0), 2000);
    } catch (err) {
      console.error('Failed to fetch older chats:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Chats</h2>
        <span className="text-sm text-gray-500">{total} chats</span>
      </div>

      {loading && chats.length === 0 ? (
        <PageLoader />
      ) : chats.length === 0 ? (
        <EmptyState
          title="No chats found"
          description="Start tracking to collect chat data."
          icon={
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          }
        />
      ) : (
        <>
          <div className="space-y-3">
            {chats.map((chat) => (
              <ChatCard 
                key={chat.chat_id} 
                chat={chat} 
                onClick={() => handleChatClick(chat.chat_id)}
              />
            ))}
          </div>

          <div className="flex justify-center gap-2">
            {hasMore && (
              <Button 
                variant="outline" 
                onClick={handleLoadMore}
                loading={loadingMore}
              >
                Load More from DB
              </Button>
            )}
            {connected && (
              <Button 
                variant="primary" 
                onClick={handleFetchOlder}
                loading={loadingMore}
              >
                Fetch Older from Server
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default ChatsPage;
