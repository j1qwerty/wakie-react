import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { usersApi, topicsApi } from '../../services/api';
import { Avatar, Button, Card, PageLoader, EmptyState, FavoriteStarButton } from '../../components/ui';
import { TopicCard } from '../../components/feed';

export function UserDetailPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { refreshKey, connected } = useApp();
  const [loading, setLoading] = useState(true);
  const [fetchingTopics, setFetchingTopics] = useState(false);
  const [user, setUser] = useState(null);
  const [topics, setTopics] = useState([]);

  const fetchUserData = useCallback(async () => {
    if (!userId) return;
    
    setLoading(true);
    try {
      const [userData, topicsData] = await Promise.all([
        usersApi.getById(userId),
        topicsApi.get({ user_id: userId, limit: 50 })
      ]);
      
      setUser(userData.user);
      setTopics(topicsData.topics || []);
    } catch (err) {
      console.error('Failed to fetch user:', err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData, refreshKey]);

  const handleFetchUserTopics = async () => {
    if (!connected || !userId) return;
    setFetchingTopics(true);
    try {
      const lastId = topics[topics.length - 1]?.topic_id || null;
      await usersApi.loadTopics(userId, lastId, 20);
      await new Promise((r) => setTimeout(r, 1800));
      await fetchUserData();
    } catch (err) {
      console.error('Failed to fetch user topics:', err);
    } finally {
      setFetchingTopics(false);
    }
  };

  if (loading) {
    return <PageLoader />;
  }

  if (!user) {
    return (
      <EmptyState
        title="User not found"
        description="The user you're looking for doesn't exist."
        action={
          <Button onClick={() => navigate('/users')}>Back to Users</Button>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <Button variant="ghost" onClick={() => navigate('/users')}>
        ← Back to Users
      </Button>

      <Card>
        <div className="flex items-start gap-4">
          <div className="flex flex-col items-center gap-1 shrink-0">
            <Avatar src={user.avatar_url} name={user.name} size="xl" />
            <FavoriteStarButton
              userId={user.user_id}
              isFavorite={Boolean(user.is_favorite)}
              userName={user.name}
              avatarUrl={user.avatar_url}
              onChange={(uid, nextFav) => {
                setUser(prev => (prev ? { ...prev, is_favorite: nextFav ? 1 : 0 } : prev));
                setTopics(prev => prev.map(t => (t.author_id === uid ? { ...t, is_favorite: nextFav ? 1 : 0 } : t)));
              }}
            />
          </div>
          
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
            
            <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
              {user.age && <span>Age: {user.age}</span>}
              {user.country && <span>Country: {user.country}</span>}
              <span>Topics: {user.topics_found || 0}</span>
            </div>
            
            {user.last_seen && (
              <p className="text-xs text-gray-500 mt-2">
                Last seen: {new Date(user.last_seen).toLocaleString()}
              </p>
            )}
            
            <p className="text-xs text-gray-400 mt-1 font-mono">
              ID: {user.user_id}
            </p>
          </div>
        </div>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
          <h3 className="text-lg font-semibold text-gray-800">
            Topics by {user.name}
          </h3>
          {connected && (
            <Button size="sm" variant="primary" onClick={handleFetchUserTopics} loading={fetchingTopics}>
              Fetch Topics from Server
            </Button>
          )}
        </div>
        
        {topics.length === 0 ? (
          <Card>
            <EmptyState
              title="No topics"
              description="This user hasn't posted any topics yet."
            />
          </Card>
        ) : (
          <div className="space-y-3">
            {topics.map((topic) => (
              <TopicCard key={topic.topic_id} topic={topic} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDetailPage;
