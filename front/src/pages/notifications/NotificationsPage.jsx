import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { notificationsApi } from '../../services/api';
import { Avatar, Badge, Card, EmptyState, Input, PageLoader, RichText, ScrollTopButton, FetchFromWakieIcon } from '../../components/ui';

// ---------------------------------------------------------------------------
// Notification type metadata: icon + colors used to distinguish types inside
// merged tabs (e.g. Comments tab groups comment / quote / comment-like).
// ---------------------------------------------------------------------------
const TYPE_META = {
  goto_topic: {
    label: 'Mention · topic',
    short: 'topic',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
    chip: 'bg-blue-100 text-blue-700 border-blue-200',
  },
  goto_topic_comment: {
    label: 'Mention · comment',
    short: 'comment',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
    chip: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  },
  topic_comment: {
    label: 'Comment',
    short: 'comment',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
      </svg>
    ),
    chip: 'bg-sky-100 text-sky-700 border-sky-200',
  },
  topic_comment_quote: {
    label: 'Quote / reply',
    short: 'quote',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10M8 14h6m-8-8h10a2 2 0 012 2v7a2 2 0 01-2 2H8l-4 3v-3a1 1 0 01-1-1V8a2 2 0 012-2z" />
      </svg>
    ),
    chip: 'bg-purple-100 text-purple-700 border-purple-200',
  },
  topic_comment_like: {
    label: 'Comment like',
    short: 'like',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 002-1.732l1.472-7.356a1 1 0 00-0.983-1.188H13.5V4a2 2 0 00-2-2h-.15a1 1 0 00-1 .862L9.9 9.5H7a1 1 0 00-1 0.833z" />
      </svg>
    ),
    chip: 'bg-pink-100 text-pink-700 border-pink-200',
  },
  topic_like: {
    label: 'Topic like',
    short: 'like',
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 002-1.732l1.472-7.356a1 1 0 00-0.983-1.188H13.5V4a2 2 0 00-2-2h-.15a1 1 0 00-1 .862L9.9 9.5H7a1 1 0 00-1 0.833z" />
      </svg>
    ),
    chip: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  },
  gifts_popup: {
    label: 'Gift',
    short: 'gift',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    ),
    chip: 'bg-amber-100 text-amber-700 border-amber-200',
  },
};

const prettifyType = (type) =>
  String(type || 'activity')
    .split(/[._-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

const typeMeta = (type) => TYPE_META[type] || {
  label: prettifyType(type),
  short: type,
  icon: <span aria-hidden="true">•</span>,
  chip: 'bg-gray-100 text-gray-700 border-gray-200',
};

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  const now = new Date();
  const diff = now - d;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(diff / 3600000);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(diff / 86400000);
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString();
};

// Tab → notification content_types map. Merged tabs pass a comma-joined list
// to the backend (supported since the notifications type filter accepts lists).
const TAB_TYPES = {
  all: null,
  mentions: ['goto_topic', 'goto_topic_comment'],
  comments: ['topic_comment', 'topic_comment_quote', 'topic_comment_like'],
  likes: ['topic_like'],
  gifts: ['gifts_popup'],
};

export function NotificationsPage() {
  const { connected, refreshKey, fetchStatus } = useApp();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [markingRead, setMarkingRead] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [stats, setStats] = useState({ total: 0, unread: 0, by_type: {} });
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [note, setNote] = useState('');

  const fetchNotifications = useCallback(async (opts = {}) => {
    try {
      const tabKey = opts.tab !== undefined ? opts.tab : tab;
      const types = TAB_TYPES[tabKey];
      const isUnreadTab = tabKey === 'unread';
      const data = await notificationsApi.get({
        type: types ? types.join(',') : (isUnreadTab ? null : 'all'),
        status: isUnreadTab ? 'new' : 'all',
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
  }, [tab, search]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications, refreshKey]);

  const markAllRead = useCallback(async () => {
    if (markingRead) return;
    setMarkingRead(true);
    try {
      await notificationsApi.markRead(null);
      fetchNotifications();
    } catch (e) {
      console.error('Failed to mark notifications read:', e);
    } finally {
      setMarkingRead(false);
    }
  }, [markingRead, fetchNotifications]);

  // Local auto-refresh (DB only; never hits Wakie unless Refresh is clicked)
  useEffect(() => {
    const interval = setInterval(() => {
      fetchNotifications().catch(() => {});
    }, 15000);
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
      setNote('Synced from Wakie');
      setTimeout(() => setNote(''), 3000);
    } catch (err) {
      console.error('Failed to sync notifications:', err);
      setNote(err.message || 'Failed to sync notifications');
    } finally {
      setRefreshing(false);
    }
  };

  const tabs = useMemo(() => {
    const byType = stats.by_type || {};
    const sum = (types) => types.reduce((acc, t) => acc + (byType[t]?.count || 0), 0);
    const unreadSum = (types) => types.reduce((acc, t) => acc + (byType[t]?.unread || 0), 0);

    const mentionsCount = sum(['goto_topic', 'goto_topic_comment']);
    const commentsCount = sum(['topic_comment', 'topic_comment_quote', 'topic_comment_like']);
    const likesCount = sum(['topic_like']);
    const giftsCount = sum(['gifts_popup']);

    return [
      {
        id: 'unread',
        title: 'Unread notifications',
        label: (
          <span className="inline-flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1h6z" />
            </svg>
            <span>Unread</span>
          </span>
        ),
        count: stats.unread || 0,
      },
      { id: 'all', label: 'All', count: stats.total || 0 },
      {
        id: 'mentions',
        title: 'Mentions in topics & comments',
        label: (
          <span className="inline-flex items-center gap-1.5">
            <span className="font-bold text-sm leading-none">@</span>
            <span>Mentions</span>
          </span>
        ),
        count: mentionsCount || undefined,
      },
      {
        id: 'comments',
        title: 'Comments, quotes & comment likes',
        label: (
          <span className="inline-flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
            </svg>
            <span>Comments</span>
          </span>
        ),
        count: commentsCount || undefined,
      },
      {
        id: 'likes',
        title: 'Likes on your topics',
        label: (
          <span className="inline-flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 002-1.732l1.472-7.356a1 1 0 00-0.983-1.188H13.5V4a2 2 0 00-2-2h-.15a1 1 0 00-1 .862L9.9 9.5H7a1 1 0 00-1 0.833z" />
            </svg>
            <span>Topic like</span>
          </span>
        ),
        count: likesCount || undefined,
      },
      {
        id: 'gifts',
        title: 'Gifts & celebrations',
        label: (
          <span className="inline-flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
            <span>Gifts</span>
          </span>
        ),
        count: giftsCount || undefined,
      },
    ];
  }, [stats]);

  const activeTabMeta = tabs.find((t) => t.id === tab) || tabs[1];

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-3">
      {/* Single row: tabs + search + refresh-from-Wakie (fetch + cloud icon) */}
      <div className="flex flex-col xl:flex-row xl:items-end gap-2 -mt-2">
        <div className="flex-1 min-w-0 border-b border-gray-200">
          <nav className="-mb-px flex space-x-5 overflow-x-auto" aria-label="Notification tabs">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                title={t.title}
                aria-label={t.title}
                className={`
                  whitespace-nowrap py-2.5 px-1 border-b-2 font-medium text-sm transition-colors inline-flex items-center cursor-pointer
                  ${tab === t.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                `}
              >
                {t.label}
                {t.count !== undefined && (
                  <span className={`ml-1.5 py-0.5 px-2 rounded-full text-xs ${tab === t.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                    {t.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 shrink-0 pb-2 xl:pb-2.5">
          <Input
            placeholder="Search notifications..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sm:w-64"
          />
          <button
            type="button"
            onClick={handleRefreshFromWakie}
            disabled={!connected || refreshing}
            title={connected ? 'Fetch notifications from Wakie' : 'Connect to Wakie to fetch notifications'}
            aria-label="Fetch notifications from Wakie"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            {refreshing ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <FetchFromWakieIcon className="w-5 h-5" />
            )}
            <span className="hidden sm:inline">Fetch</span>
          </button>
          <button
            type="button"
            onClick={markAllRead}
            disabled={markingRead}
            title="Mark all notifications as read (activity.mark_read on Wakie + local)"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0 border border-gray-300"
          >
            {markingRead ? (
              <span className="inline-block w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <span aria-hidden="true">✓</span>
            )}
            <span className="hidden sm:inline">Mark all read</span>
          </button>
        </div>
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

      {notifications.length === 0 ? (
        <Card>
          <EmptyState
            title={tab === 'unread' ? 'No unread notifications' : `No ${activeTabMeta.title || 'notifications'}`}
            description={
              connected
                ? 'Click the Fetch button to load your activity from Wakie.'
                : 'Connect on the Accounts page and fetch to load your activity.'
            }
          />
        </Card>
      ) : (
        <div className="space-y-2">
          {notifications.map((n) => {
            const meta = typeMeta(n.content_type);
            const unread = n.status !== 'read';
            return (
              <div
                key={n.notification_id}
                className={`rounded-lg shadow-sm border p-3 transition-shadow hover:shadow-md border-l-4 ${
                  unread
                    ? 'bg-blue-50/70 border border-blue-200 border-l-blue-500'
                    : 'bg-white border-gray-200 border-l-transparent'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Avatar src={n.avatar_url || n.author_avatar} name={n.author_name} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold ${meta.chip}`}>
                        {meta.icon}
                        <span>{meta.label}</span>
                      </span>
                      {unread && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wide">
                          New
                        </span>
                      )}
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
                      <span className="text-xs text-gray-400">{formatDate(n.created_at || n.fetched_at)}</span>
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
              </div>
            );
          })}
        </div>
      )}
      <ScrollTopButton />
    </div>
  );
}

export default NotificationsPage;
