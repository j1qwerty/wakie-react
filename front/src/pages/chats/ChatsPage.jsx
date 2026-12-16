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

  const [refreshing, setRefreshing] = useState(false);

  const handleRefreshChats = async () => {
    if (!connected || refreshing) return;
    setRefreshing(true);
    try {
      await chatsApi.fetch(null, null, pageSize);
      await new Promise(resolve => setTimeout(resolve, 1800));
      await fetchChats(false, 0);
    } catch (err) {
      console.error('Failed to refresh chats:', err);
    } finally {
      setRefreshing(false);
    }
  };

  const handleFetchOlder = async () => {
    if (!connected || loadingMore) return;
    setLoadingMore(true);
    try {
      const oldestChat = chats[chats.length - 1];
      await chatsApi.fetch(null, oldestChat?.chat_id || null, pageSize);
      await new Promise(resolve => setTimeout(resolve, 1800));
      await fetchChats(Boolean(oldestChat), oldestChat ? chats.length : 0);
    } catch (err) {
      console.error('Failed to fetch older chats:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 sticky top-0 z-10 bg-gray-50/95 backdrop-blur-sm py-2">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-gray-800">Chats</h2>
          <span className="text-sm text-gray-500">{total} chats</span>
        </div>
        {connected && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleRefreshChats}
              disabled={refreshing}
              className="px-3 py-1.5 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {refreshing ? 'Refreshing...' : 'Refresh from Server'}
            </button>
            <button
              onClick={handleFetchOlder}
              disabled={loadingMore}
              className="px-3 py-1.5 text-sm font-medium rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              {loadingMore ? 'Fetching...' : 'Fetch Older'}
            </button>
          </div>
        )}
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
