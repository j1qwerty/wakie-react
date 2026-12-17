import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { usersApi } from '../../services/api';
import { UserCard } from '../../components/users';
import { Button, Input, PageLoader, EmptyState } from '../../components/ui';

export function UsersPage() {
  const { refreshKey, fetchStatus } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [onlyRenamed, setOnlyRenamed] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await usersApi.get(search || null);
      setUsers(data.users || []);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers, refreshKey]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleUserClick = (userId) => {
    navigate(`/users/${userId}`);
  };

  const handleFavoriteChange = (userId, nextFavorite) => {
    setUsers(prev =>
      prev.map(u => (u.user_id === userId ? { ...u, is_favorite: nextFavorite ? 1 : 0 } : u))
    );
    fetchStatus();
  };

  const handleWatchChange = (userId, nextWatching) => {
    setUsers(prev =>
      prev.map(u => (u.user_id === userId ? { ...u, is_watching: Boolean(nextWatching) } : u))
    );
    fetchStatus();
  };

  const favoriteCount = users.filter(u => Boolean(u.is_favorite)).length;
  const renamedCount = users.filter(u => Number(u.username_changes || 0) > 0).length;
  const visibleUsers = users.filter((u) => {
    if (onlyFavorites && !u.is_favorite) return false;
    if (onlyRenamed && Number(u.username_changes || 0) === 0) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold text-gray-800">Users</h2>
          <button
            type="button"
            onClick={() => {
              setOnlyFavorites(false);
              setOnlyRenamed(false);
            }}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
              !onlyFavorites && !onlyRenamed
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            All ({users.length})
          </button>
          <button
            type="button"
            onClick={() => setOnlyFavorites((prev) => !prev)}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
              onlyFavorites
                ? 'bg-amber-500 text-white'
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            ★ Favorites ({favoriteCount})
          </button>
          <button
            type="button"
            onClick={() => setOnlyRenamed((prev) => !prev)}
            className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
              onlyRenamed
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Renamed ({renamedCount})
          </button>
        </div>
        <span className="text-sm text-gray-500">{visibleUsers.length} shown</span>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <Input
          placeholder="Search users by name, past name, or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" variant="primary">Search</Button>
      </form>

      {loading && users.length === 0 ? (
        <PageLoader />
      ) : visibleUsers.length === 0 ? (
        <EmptyState
          title={onlyFavorites ? 'No favorite users yet' : 'No users found'}
          description={
            onlyFavorites
              ? 'Click the small star below any profile picture to add favorites.'
              : 'Start tracking to collect user data.'
          }
          icon={
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          }
        />
      ) : (
        <div className="space-y-3">
          {visibleUsers.map((user) => (
            <UserCard 
              key={user.user_id} 
              user={user} 
              onClick={() => handleUserClick(user.user_id)}
              onFavoriteChange={handleFavoriteChange}
              onWatchChange={handleWatchChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default UsersPage;
