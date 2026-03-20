import React from 'react';
import { Avatar, Badge } from '../ui';

export function TopicCard({ topic, onClick }) {
  const feedTypeColors = {
    live: 'bg-blue-100 text-blue-800',
    personal: 'bg-purple-100 text-purple-800',
    my: 'bg-green-100 text-green-800',
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start gap-3">
        <Avatar 
          src={topic.avatar_url} 
          name={topic.author_name} 
          size="lg" 
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-gray-900 truncate">
              {topic.author_name}
            </span>
            <Badge className={feedTypeColors[topic.feed_type] || ''}>
              {topic.feed_type}
            </Badge>
            {topic.author_topics > 0 && (
              <span className="text-xs text-gray-500">
                {topic.author_topics} posts
              </span>
            )}
          </div>
          
          <p className="text-gray-700 text-sm line-clamp-3 mb-3">
            {topic.title}
          </p>
          
          <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
            <span>{formatDate(topic.created_at)}</span>
            <div className="flex items-center gap-3">
              <button 
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors border border-gray-100"
                onClick={(e) => { e.stopPropagation(); /* TODO: Implement like action if backend supports it */ }}
              >
                <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                </svg>
                <span className="font-medium text-gray-700">{topic.likes || 0}</span>
              </button>
              
              <button 
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors border border-gray-100"
                onClick={(e) => { e.stopPropagation(); onClick?.(); }}
              >
                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                </svg>
                <span className="font-medium text-gray-700">{topic.comments || 0}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopicCard;
