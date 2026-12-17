import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { watchApi } from '../../services/api';
import { Avatar, Badge, Button, Card, EmptyState, Input, PageLoader } from '../../components/ui';

const PAGE_SIZE = 100;

const TYPE_FILTERS = [
  { value: 'all', label: 'All activity' },
  { value: 'topic', label: 'Topics' },
  { value: 'comment', label: 'Comments' },
  { value: 'like', label: 'Reactions' },
  { value: 'avatar', label: 'Pictures' },
  { value: 'username', label: 'Usernames' },
  { value: 'bio', label: 'Bios' },
  { value: 'status', label: 'Status' },
  { value: 'last_seen', label: 'Last seen' },
];

const TYPE_META = {
  topic: { label: 'Topic', variant: 'primary' },
  comment: { label: 'Comment', variant: 'info' },
  like: { label: 'Reaction', variant: 'warning' },
  avatar: { label: 'Picture', variant: 'success' },
  username: { label: 'Username', variant: 'info' },
  bio: { label: 'Bio', variant: 'info' },
  status: { label: 'Status', variant: 'default' },
  last_seen: { label: 'Last seen', variant: 'default' },
};

function fmtDateTime(value) {
  if (!value) return 'Unknown';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleString();
}

function ActivityItem({ activity }) {
  const meta = TYPE_META[activity.activity_type] || { label: activity.activity_type || 'Activity', variant: 'default' };
  const userName = activity.user_name || 'Unknown user';
  const avatarSrc = activity.user_avatar_url || activity.url || '';
  const isPicture = activity.activity_type === 'avatar';
  const pictureSrc = activity.url || activity.metadata?.avatar_url || '';
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-b-0">
      <Link to={`/users/${activity.user_id}`} className="shrink-0">
        <Avatar src={avatarSrc} name={userName} size="md" />
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Link to={`/users/${activity.user_id}`} className="font-medium text-gray-800 hover:text-blue-700 truncate">
            {userName}
          </Link>
          <Badge variant={meta.variant} size="sm">{meta.label}</Badge>
          <span className="text-xs text-gray-400 ml-auto whitespace-nowrap">
            {fmtDateTime(activity.activity_at || activity.detected_at)}
          </span>
        </div>
        <div className="text-sm text-gray-700 mt-1 break-words">
          {activity.title || meta.label}
          {activity.activity_type === 'topic' && activity.text ? (
            <span className="block text-gray-600 mt-0.5">{activity.text}</span>
          ) : null}
          {activity.activity_type === 'comment' && activity.text ? (
            <span className="block text-gray-600 mt-0.5 whitespace-pre-wrap">{activity.text}</span>
          ) : null}
          {activity.activity_type === 'last_seen' && activity.text ? (
            <span className="block text-gray-500 mt-0.5 text-xs">{activity.text}</span>
          ) : null}
        </div>
        {isPicture && pictureSrc ? (
          <a
            href={pictureSrc}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-2"
            title="Open profile picture"
          >
            <img
              src={pictureSrc}
              alt={`${userName} profile picture`}
              className="w-16 h-16 rounded-lg object-cover border border-gray-200 bg-gray-50"
              loading="lazy"
            />
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function WatchPage() {
  const { connected, refreshKey, stats: appStats, fetchStatus } = useApp();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [typeFilter, setTypeFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loadingFeed, setLoadingFeed] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncData, setSyncData] = useState(null);
  const [userFilter, setUserFilter] = useState('all'); // 'all' | 'active' | 'ended'
  const [error, setError] = useState('');
  const [note, setNote] = useState('');

  const loadUsers = useCallback(async () => {
    try {
      const data = await watchApi.list();
      setUsers(data.users || []);
      setSyncData(data.sync || null);
    } catch (err) {
      console.error('Failed to load watched users:', err);
      setError(err.message || 'Failed to load watched users');
    }
  }, []);

  const loadFeed = useCallback(async ({ reset = true, nextOffset = 0 } = {}) => {
    if (reset) setLoadingFeed(true);
    else setLoadingMore(true);
    try {
      const data = await watchApi.feed({
        type: typeFilter === 'all' ? undefined : typeFilter,
        search: search.trim() || undefined,
        limit: PAGE_SIZE,
        offset: nextOffset,
      });
      const list = data.activities || [];
      setTotal(data.total || 0);
      setSyncData(data.sync || null);
      if (reset) {
        setActivities(list);
        setOffset(list.length);
      } else {
        setActivities((prev) => [...prev, ...list]);
        setOffset((prev) => prev + list.length);
      }
    } catch (err) {
      console.error('Failed to load watch feed:', err);
      setError(err.message || 'Failed to load watch feed');
    } finally {
      setLoadingFeed(false);
      setLoadingMore(false);
    }
  }, [typeFilter, search]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await loadUsers();
      if (!cancelled) {
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [loadUsers, refreshKey]);

  useEffect(() => {
    loadFeed({ reset: true, nextOffset: 0 });
  }, [loadFeed, refreshKey, appStats.watch_activities_count]);

  const handleToggleWatch = async (user, nextWatch) => {
    setError('');
    try {
      await watchApi.set(user.user_id, nextWatch, {
        name: user.name,
        avatar_url: user.avatar_url,
      });
      await loadUsers();
      await loadFeed({ reset: true, nextOffset: 0 });
      await fetchStatus();
    } catch (err) {
      setError(err.message || 'Could not update watch list');
    }
  };

  const handleSyncNow = async () => {
    if (!connected || syncing) return;
    setSyncing(true);
    setError('');
    setNote('');
    try {
      const res = await watchApi.sync();
      if (res.ok) {
        setNote(`Synced ${res.processed || 0} watched user${(res.processed || 0) === 1 ? '' : 's'} — ${res.inserted || 0} new activit${(res.inserted || 0) === 1 ? 'y' : 'ies'}.`);
      } else {
        setError(res.message || res.error || 'Watch sync failed');
      }
      await loadUsers();
      await loadFeed({ reset: true, nextOffset: 0 });
      await fetchStatus();
    } catch (err) {
      setError(err.message || 'Watch sync failed');
    } finally {
      setSyncing(false);
      setTimeout(() => setNote(''), 5000);
    }
  };

  const handleLoadMore = async () => {
    if (loadingMore || offset >= total) return;
    await loadFeed({ reset: false, nextOffset: offset });
  };

  const handleRefresh = async () => {
    setError('');
    setLoadingFeed(true);
    await loadUsers();
    await loadFeed({ reset: true, nextOffset: 0 });
    await fetchStatus();
  };

  if (loading) return <PageLoader />;

  const syncRunning = Boolean(syncing || syncData?.running || appStats.watch_sync?.running);
  const activeWatchedUsers = users.filter((u) => u.is_active !== false);
  const endedWatchedUsers = users.filter((u) => u.is_active === false);
  const watchedCount = activeWatchedUsers.length;
  const visibleWatchUsers = userFilter === 'active'
    ? activeWatchedUsers
    : userFilter === 'ended'
      ? endedWatchedUsers
      : users;

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Watch Feed</h2>
            <p className="text-sm text-gray-500 mt-1">
              Mark users from their profile to keep a local history of their topics, comments, reactions, status, last seen, and profile picture changes.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Button size="sm" variant="outline" onClick={handleRefresh} loading={loadingFeed}>
              Refresh
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={handleSyncNow}
              loading={syncRunning}
              disabled={!connected || watchedCount === 0 || syncRunning}
              title={!connected ? 'Connect to Wakie to sync watched users' : (watchedCount === 0 ? 'Watch a user first' : 'Sync watched users from Wakie')}
            >
              Sync now
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-gray-500">
          <Badge variant="primary" size="sm">{watchedCount} currently watching</Badge>
          {endedWatchedUsers.length > 0 && (
            <Badge variant="default" size="sm">{endedWatchedUsers.length} past watched</Badge>
          )}
          <Badge variant="default" size="sm">{total} activities</Badge>
          {!connected && <Badge variant="warning" size="sm">Offline — showing local data</Badge>}
          {syncRunning && <Badge variant="info" size="sm">Syncing watched users…</Badge>}
        </div>
        {syncData?.error && (
          <div className="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            Last sync warning: {String(syncData.error)}
          </div>
        )}
        {error && (
          <div className="mt-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        {note && (
          <div className="mt-3 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            {note}
          </div>
        )}
      </Card>

      <Card
        title="Watched users & history"
        actions={(
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'all', label: `All (${users.length})` },
              { id: 'active', label: `Watching (${activeWatchedUsers.length})` },
              { id: 'ended', label: `Unwatched (${endedWatchedUsers.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setUserFilter(tab.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                  userFilter === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      >
        {visibleWatchUsers.length === 0 ? (
          <p className="text-sm text-gray-500">
            {users.length === 0
              ? <>No watched users yet. Click the eye icon under any user&apos;s DP on <Link to="/users" className="text-blue-600 hover:underline">Users</Link> or Feed.</>
              : 'No users in this filter.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {visibleWatchUsers.map((u) => {
              const isActive = u.is_active !== false;
              const sessions = Array.isArray(u.sessions) ? u.sessions : [];
              return (
                <div
                  key={u.user_id}
                  className={`flex items-start gap-3 rounded-lg border p-3 ${
                    isActive ? 'border-cyan-200 bg-white' : 'border-gray-200 bg-gray-50/70'
                  }`}
                >
                  <Link to={`/users/${u.user_id}`} className="shrink-0">
                    <Avatar src={u.avatar_url} name={u.name || 'Unknown'} size="md" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Link to={`/users/${u.user_id}`} className="font-medium text-gray-800 hover:text-blue-700 truncate">
                        {u.name || 'Unknown user'}
                      </Link>
                      <Badge variant={isActive ? 'success' : 'default'} size="sm">
                        {isActive ? 'Watching' : 'Ended'}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-600 mt-1 space-y-0.5">
                      <div>Started: <span className="font-medium">{fmtDateTime(u.started_at || u.added_at)}</span></div>
                      {!isActive && u.ended_at && (
                        <div>Ended: <span className="font-medium text-gray-700">{fmtDateTime(u.ended_at)}</span></div>
                      )}
                      {sessions.length > 1 && (
                        <div className="text-[11px] text-gray-500">
                          {sessions.length} watch periods recorded
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 flex flex-wrap gap-x-2 gap-y-0.5">
                      <span>{u.activity_count || 0} activities</span>
                      {u.latest_activity_at && <span>Latest: {fmtDateTime(u.latest_activity_at)}</span>}
                      {u.user_last_seen && <span className="text-amber-700">App last seen: {fmtDateTime(u.user_last_seen)}</span>}
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5">
                      {u.last_synced_at ? `Synced ${fmtDateTime(u.last_synced_at)}` : 'Not synced yet'}
                      {u.last_sync_error ? ` — ${u.last_sync_error}` : ''}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <Button
                        size="sm"
                        variant={isActive ? 'outline' : 'secondary'}
                        onClick={() => handleToggleWatch(u, !isActive)}
                      >
                        {isActive ? 'Unwatch' : 'Re-watch'}
                      </Button>
                      <Link to={`/users/${u.user_id}`} className="text-xs text-blue-600 hover:underline">
                        Open profile
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <Card
        title="Activity history"
        actions={(
          <div className="flex items-center gap-2 flex-wrap">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search activity…"
              className="w-44"
            />
          </div>
        )}
      >
        <div className="flex flex-wrap gap-1.5 mb-3">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setTypeFilter(f.value)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${typeFilter === f.value ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loadingFeed ? (
          <PageLoader />
        ) : activities.length === 0 ? (
          <EmptyState
            title="No watched activity yet"
            description={users.length === 0 ? 'Watch a user and their future activity will appear here.' : 'Press Sync now while connected to load watched users from Wakie.'}
          />
        ) : (
          <>
            <div>
              {activities.map((activity) => (
                <ActivityItem
                  key={activity.id || `${activity.user_id}-${activity.activity_type}-${activity.object_id}`}
                  activity={activity}
                />
              ))}
            </div>
            <div className="flex items-center justify-between gap-3 mt-3 pt-3 border-t border-gray-100">
              <span className="text-xs text-gray-500">Showing {activities.length} of {total}</span>
              {offset < total && (
                <Button size="sm" variant="outline" onClick={handleLoadMore} loading={loadingMore}>
                  Load more
                </Button>
              )}
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

export default WatchPage;
