import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { usersApi, topicsApi } from '../../services/api';
import { Avatar, Button, Card, PageLoader, EmptyState } from '../../components/ui';
import { TopicCard } from '../../components/feed';

export function UserDetailPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { refreshKey } = useApp();
  const [loading, setLoading] = useState(true);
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
          <Avatar src={user.avatar_url} name={user.name} size="xl" />
          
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
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Topics by {user.name}
        </h3>
        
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
