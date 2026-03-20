import React from 'react';
import { Avatar, Badge } from '../ui';

export function ChatCard({ chat, onClick }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    if (days < 7) return `${days}d`;
    
    return date.toLocaleDateString();
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <Avatar 
            src={chat.avatar_url} 
            name={chat.other_name} 
            size="lg" 
          />
          {chat.unread_count > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {chat.unread_count > 9 ? '9+' : chat.unread_count}
            </span>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-900 truncate">
              {chat.other_name || 'Unknown'}
            </span>
            <span className="text-xs text-gray-500">
              {formatDate(chat.updated_at)}
            </span>
          </div>
          
          {chat.last_message && (
            <p className="text-sm text-gray-600 truncate mt-1">
              {chat.last_message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatCard;
