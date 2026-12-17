import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { notificationsApi } from '../../services/api';
import { Avatar, Badge, Button, Card, EmptyState, Input, PageLoader, Tabs, RichText, ScrollTopButton} from '../../components/ui';

const TYPE_LABELS = {
  goto_topic: 'Mention',
  topic_comment: 'Comment',
  topic_comment_quote: 'Quote',
  topic_comment_like: 'Comment like',
  topic_like: 'Topic like',
};

const TYPE_VARIANTS = {
  goto_topic: 'info',
  topic_comment: 'primary',
  topic_comment_quote: 'warning',
  topic_comment_like: 'danger',
  topic_like: 'success',
};

const prettifyType = (type) =>
  String(type || 'activity')
    .split(/[._-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

const typeLabel = (type) => TYPE_LABELS[type] || prettifyType(type);

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? dateStr : d.toLocaleString();
};

export function NotificationsPage() {
  const { connected, refreshKey, fetchStatus } = useApp();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [stats, setStats] = useState({ total: 0, unread: 0, by_type: {} });
  const [type, setType] = useState('all');
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [note, setNote] = useState('');

  const fetchNotifications = useCallback(async (opts = {}) => {
    try {
      const data = await notificationsApi.get({
        type: opts.type !== undefined ? opts.type : type,
        status: opts.status !== undefined ? opts.status : status,
        search: opts.search !== undefined ? opts.search : search,
        limit: 200,
      });
      setNotifications(data.notifications || []);
      setStats(data.stats || { total: 0, unread: 0, by_type: {} });
    } catch (err) {
      console.error('Failed to fetch notifications:', err);
    } finally {
      setLoading(false);
    }
  }, [type, status, search]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications, refreshKey]);

  // Local auto-refresh; does not hit Wakie unless the user asks for a sync.
  useEffect(() => {
    const interval = setInterval(() => {
      fetchNotifications().catch(() => {});
    }, 10000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  const handleRefreshFromWakie = async () => {
    if (!connected) return;
    setRefreshing(true);
    setNote('');
    try {
      await notificationsApi.load();
      await fetchNotifications();
      await fetchStatus();
      setNote('Notifications synced from Wakie');
      setTimeout(() => setNote(''), 3000);
    } catch (err) {
      console.error('Failed to sync notifications:', err);
      setNote(err.message || 'Failed to sync notifications');
    } finally {
      setRefreshing(false);
    }
  };

  const typeTabs = useMemo(() => {
    const byType = stats.by_type || {};
    const tabs = [{ id: 'all', label: 'All', count: stats.total || 0 }];
    Object.keys(byType)
      .sort((a, b) => (byType[b].count || 0) - (byType[a].count || 0))
      .forEach((key) => {
        tabs.push({
          id: key,
          label: typeLabel(key),
          count: byType[key].count || 0,
        });
      });
    return tabs;
  }, [stats]);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Notifications</h2>
          <p className="text-sm text-gray-500">
            Wakie activity: mentions, comments, quotes and likes.
          </p>
        </div>
        {connected && (
          <Button variant="primary" onClick={handleRefreshFromWakie} loading={refreshing}>
            Refresh from Wakie
          </Button>
        )}
      </div>

      {note && (
        <div className="text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
          {note}
        </div>
      )}

      {!connected && (
        <div className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2">
          Offline — showing stored notifications. Connect on the Accounts page to sync from Wakie.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-gray-500">
          {stats.unread || 0} unread of {stats.total || 0}
        </span>
        <div className="flex items-center gap-1">
          {[
            { id: 'all', label: 'All' },
            { id: 'new', label: 'New' },
            { id: 'read', label: 'Read' },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => setStatus(opt.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                status === opt.id ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <Input
          placeholder="Search notifications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:w-72"
        />
      </div>

      <Tabs activeTab={type} onChange={setType} tabs={typeTabs} />

      {notifications.length === 0 ? (
        <Card>
          <EmptyState
            title="No notifications"
            description={
              connected
                ? 'Click "Refresh from Wakie" to load your activity.'
                : 'Connect on the Accounts page and refresh to load your activity.'
            }
          />
        </Card>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => (
            <Card key={n.notification_id} className="hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <Avatar
                  src={n.avatar_url || n.author_avatar}
                  name={n.author_name}
                  size="md"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={TYPE_VARIANTS[n.content_type] || 'default'}>
                      {typeLabel(n.content_type)}
                    </Badge>
                    <Badge variant={n.status === 'read' ? 'default' : 'primary'}>
                      {n.status || 'new'}
                    </Badge>
                    {n.author_id ? (
                      <Link
                        to={`/users/${n.author_id}`}
                        className="font-semibold text-gray-900 hover:text-blue-600 truncate"
                      >
                        {n.author_name || 'Unknown'}
                      </Link>
                    ) : (
                      <span className="font-semibold text-gray-900 truncate">
                        {n.author_name || 'Unknown'}
                      </span>
                    )}
                    <span className="text-xs text-gray-400">{formatDate(n.created_at)}</span>
                  </div>
                  <div className="text-sm text-gray-700 mt-1">
                    <RichText text={n.text || '—'} stopPropagation={false} />
                  </div>
                  {n.topic_id && (
                    <div className="mt-1.5 flex items-center gap-3 text-xs">
                      <Link to={`/topic/${n.topic_id}${n.comment_id ? `?comment=${n.comment_id}` : ''}`} className="text-blue-600 hover:underline font-medium">
                        Open Topic →
                      </Link>
                      <a
                        href={`https://wakie.com/topic/${n.topic_id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-gray-800 underline"
                      >
                        wakie.com ↗
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <ScrollTopButton />
    </div>
  );
}

export default NotificationsPage;
