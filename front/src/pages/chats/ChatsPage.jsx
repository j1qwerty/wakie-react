import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { chatsApi } from '../../services/api';
import { ChatCard } from '../../components/chats';
import { Button, PageLoader, EmptyState } from '../../components/ui';

export function ChatsPage() {
  const { refreshKey } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [chats, setChats] = useState([]);
  const [total, setTotal] = useState(0);

  const fetchChats = useCallback(async () => {
    setLoading(true);
    try {
      const data = await chatsApi.get({ limit: 100 });
      setChats(data.chats || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error('Failed to fetch chats:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchChats();
  }, [fetchChats, refreshKey]);

  const handleChatClick = (chatId) => {
    navigate(`/chats/${chatId}`);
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
        <div className="space-y-3">
          {chats.map((chat) => (
            <ChatCard 
              key={chat.chat_id} 
              chat={chat} 
              onClick={() => handleChatClick(chat.chat_id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ChatsPage;
