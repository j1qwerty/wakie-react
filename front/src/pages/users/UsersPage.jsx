import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { usersApi } from '../../services/api';
import { UserCard } from '../../components/users';
import { Button, Input, PageLoader, EmptyState } from '../../components/ui';

export function UsersPage() {
  const { refreshKey } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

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

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Users</h2>
        <span className="text-sm text-gray-500">{users.length} users</span>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <Input
          placeholder="Search users by name or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" variant="primary">Search</Button>
      </form>

      {loading && users.length === 0 ? (
        <PageLoader />
      ) : users.length === 0 ? (
        <EmptyState
          title="No users found"
          description="Start tracking to collect user data."
          icon={
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          }
        />
      ) : (
        <div className="space-y-3">
          {users.map((user) => (
            <UserCard 
              key={user.user_id} 
              user={user} 
              onClick={() => handleUserClick(user.user_id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default UsersPage;
