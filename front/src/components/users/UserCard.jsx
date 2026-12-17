import React from 'react';
import { Avatar, FavoriteStarButton, WatchEyeButton } from '../ui';

export function UserCard({ user, onClick, onFavoriteChange, onWatchChange }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString();
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-center gap-1 shrink-0">
          <Avatar 
            src={user.avatar_url} 
            name={user.name} 
            size="lg" 
          />
          <div className="flex items-center gap-1">
            <FavoriteStarButton
              userId={user.user_id}
              isFavorite={Boolean(user.is_favorite)}
              userName={user.name}
              avatarUrl={user.avatar_url}
              onChange={onFavoriteChange}
            />
            <WatchEyeButton
              userId={user.user_id}
              isWatching={Boolean(user.is_watching)}
              userName={user.name}
              avatarUrl={user.avatar_url}
              onChange={onWatchChange}
            />
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-gray-900 truncate">
              {user.name}
            </span>
            {Number(user.username_changes || 0) > 0 && (
              <span
                className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-indigo-50 text-indigo-700 border border-indigo-200"
                title={`Previously known as: ${(user.previous_names || []).join(', ')}`}
              >
                {user.username_changes + 1} names
              </span>
            )}
          </div>
          {Array.isArray(user.previous_names) && user.previous_names.length > 0 && (
            <div className="text-[11px] text-indigo-600 truncate mt-0.5">
              Previously: {user.previous_names.join(', ')}
            </div>
          )}
          
          <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
            {user.age && <span>Age: {user.age}</span>}
            {user.country && <span>{user.country}</span>}
          </div>
          
          <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
              </svg>
              {user.topics_found || 0} topics
            </span>
            <span
              className="text-amber-600"
              title="App database last seen (Wakie profile last seen is shown on the user profile page when available)"
            >
              App last seen: {formatDate(user.last_seen)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserCard;
