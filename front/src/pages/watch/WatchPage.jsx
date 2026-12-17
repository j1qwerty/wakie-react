import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { watchApi } from '../../services/api';
import { Avatar, Badge, Button, Card, EmptyState, Input, PageLoader, ScrollTopButton, ActivityPattern, RefreshIcon} from '../../components/ui';

const PAGE_SIZE = 100;

const TYPE_FILTERS = [
  { value: 'all', label: 'All activity' },
  { value: 'topic', label: 'Topics' },
  { value: 'comment', label: 'Comments' },
  { value: 'like', label: 'Reactions' },
  { value: 'message', label: 'Messages' },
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
  message: { label: 'Message', variant: 'info' },
  avatar: { label: 'Picture', variant: 'success' },
  username: { label: 'Username', variant: 'info' },
  bio: { label: 'Bio', variant: 'info' },
  status: { label: 'Status', variant: 'default' },
  last_seen: { label: 'Last seen', variant: 'default' },
};

const BREAKDOWN_LABELS = [
  ['topic', 'Topics'],
  ['comment', 'Comments'],
  ['like', 'Reactions'],
  ['message', 'Messages'],
  ['avatar', 'Pics'],
  ['username', 'Names'],
  ['bio', 'Bios'],
  ['status', 'Status'],
  ['last_seen', 'Last seen'],
];

function fmtDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleString();
}

function fmtDuration(ms) {
  const totalSec = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
  if (totalSec < 60) return `${totalSec}s`;
  const mins = Math.floor(totalSec / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hrs < 24) return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs}h`;
  const days = Math.floor(hrs / 24);
  const remHrs = hrs % 24;
  return remHrs > 0 ? `${days}d ${remHrs}h` : `${days}d`;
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
          {(activity.activity_type === 'topic' || activity.activity_type === 'comment' || activity.activity_type === 'message' || activity.activity_type === 'bio') && activity.text ? (
            <span className="block text-gray-600 mt-0.5 whitespace-pre-wrap">{activity.text}</span>
          ) : null}
          {(activity.activity_type === 'last_seen' || activity.activity_type === 'username') && activity.text ? (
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

export function WatchPage({ embedded = false } = {}) {
  const { connected, refreshKey, stats: appStats, fetchStatus } = useApp();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [search, setSearch] = useState('');
  const [loadingFeed, setLoadingFeed] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncData, setSyncData] = useState(null);
  const [userFilter, setUserFilter] = useState('all'); // 'all' | 'active' | 'ended'
  const [expandedSessions, setExpandedSessions] = useState({});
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
        user_id: selectedUserId || undefined,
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
  }, [typeFilter, search, selectedUserId]);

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
    if (syncing) return;
    setSyncing(true);
    setError('');
    setNote('');
    try {
      const res = await watchApi.sync();
      if (res.ok) {
        setNote(`Synced ${res.processed || 0} watched user${(res.processed || 0) === 1 ? '' : 's'} passively — ${res.inserted || 0} new activit${(res.inserted || 0) === 1 ? 'y' : 'ies'}.`);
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

  const activeWatchedUsers = useMemo(() => users.filter((u) => u.is_active !== false), [users]);
  const endedWatchedUsers = useMemo(() => users.filter((u) => u.is_active === false), [users]);
  const visibleWatchUsers = userFilter === 'active'
    ? activeWatchedUsers
    : userFilter === 'ended'
      ? endedWatchedUsers
      : users;

  const allSessionsChronological = useMemo(() => {
    const items = [];
    for (const u of users) {
      const sessions = Array.isArray(u.sessions) ? u.sessions : [];
      sessions.forEach((s, idx) => {
        items.push({
          key: `${u.user_id}-${s.id || idx}-${s.started_at}`,
          user_id: u.user_id,
          name: u.name || 'Unknown user',
          avatar_url: u.avatar_url || '',
          started_at: s.started_at,
          ended_at: s.ended_at,
          duration_ms: s.duration_ms || 0,
          active: !s.ended_at && u.is_active !== false,
          activity_count: u.activity_count || 0,
        });
      });
    }
    items.sort((a, b) => new Date(b.started_at || 0).getTime() - new Date(a.started_at || 0).getTime());
    return items;
  }, [users]);

  if (loading) return <PageLoader />;

  const syncRunning = Boolean(syncing || syncData?.running || appStats.watch_sync?.running);
  const watchedCount = activeWatchedUsers.length;
  const selectedUserObj = selectedUserId ? users.find((u) => u.user_id === selectedUserId) : null;

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex items-start justify-between gap-3 flex-wrap">
          {!embedded ? (
            <div>
              <h2 className="text-xl font-bold text-gray-800">Watch Feed</h2>
              <p className="text-sm text-gray-500 mt-1">
                Tracks watched users passively from feeds, comments, reactions, chats, and local DB — never visits their Wakie profile.
              </p>
            </div>
          ) : (
            <div>
              <h3 className="text-base font-bold text-gray-800">Watch Feed</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Tracks watched users passively from feeds, comments, reactions, chats, and local DB — never visits their Wakie profile.
              </p>
            </div>
          )}
          <div className="flex items-center gap-2 flex-wrap">
            <Button size="sm" variant="outline" onClick={handleRefresh} loading={loadingFeed} title="Refresh local watch data (no Wakie calls)">
              <RefreshIcon className="w-4 h-4" />
              Refresh
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={handleSyncNow}
              loading={syncRunning}
              disabled={watchedCount === 0 || syncRunning}
              title={watchedCount === 0 ? 'Watch a user first' : 'Sync watched users from passive/local data without visiting profiles'}
            >
              Sync now
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-gray-500">
          <Badge variant="primary" size="sm">{watchedCount} currently watching</Badge>
          {endedWatchedUsers.length > 0 && (
            <Badge variant="default" size="sm">{endedWatchedUsers.length} past watched (unwatched)</Badge>
          )}
          <Badge variant="default" size="sm">{allSessionsChronological.length} watch sessions</Badge>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visibleWatchUsers.map((u) => {
              const isActive = u.is_active !== false;
              const sessions = Array.isArray(u.sessions) ? u.sessions : [];
              const breakdown = u.activity_breakdown || {};
              const showSessions = Boolean(expandedSessions[u.user_id]);
              const isFiltered = selectedUserId === u.user_id;

              return (
                <div
                  key={u.user_id}
                  className={`rounded-lg border p-3.5 space-y-2.5 ${
                    isActive ? 'border-cyan-200 bg-white' : 'border-gray-200 bg-gray-50/80'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Link to={`/users/${u.user_id}`} className="shrink-0">
                      <Avatar src={u.avatar_url} name={u.name || 'Unknown'} size="lg" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Link to={`/users/${u.user_id}`} className="font-semibold text-gray-900 hover:text-blue-700 truncate">
                          {u.name || 'Unknown user'}
                        </Link>
                        <Badge variant={isActive ? 'success' : 'default'} size="sm">
                          {isActive ? 'Watching' : 'Unwatched'}
                        </Badge>
                        {u.status && (
                          <Badge variant={u.status === 'online' ? 'success' : 'default'} size="sm">
                            {u.status}
                          </Badge>
                        )}
                      </div>

                      {Array.isArray(u.previous_names) && u.previous_names.length > 0 && (
                        <div className="text-[11px] text-indigo-600 truncate">
                          Previously: {u.previous_names.join(', ')}
                        </div>
                      )}

                      <div className="text-xs text-gray-600 mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5">
                        {u.gender && <span>{u.gender}</span>}
                        {u.age && u.age !== 'N/A' && <span>{u.age} yrs</span>}
                        {u.country && u.country !== 'Unknown' && <span>{u.country}</span>}
                        {Number(u.rating_count) > 0 && (
                          <span>★ {Number(u.rating_value || 0).toFixed(1)} ({u.rating_count})</span>
                        )}
                        {Number(u.topics_found) > 0 && <span>{u.topics_found} topics</span>}
                      </div>

                      {u.bio && (
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2 whitespace-pre-wrap">{u.bio}</p>
                      )}

                      {/* Online pattern from logged activity (#35) */}
                      <ActivityPattern userId={u.user_id} />
                    </div>
                  </div>

                  {/* Watch Timestamps & Durations */}
                  <div className="bg-gray-50 border border-gray-200/70 rounded-lg p-2.5 text-xs space-y-1">
                    <div className="flex flex-wrap gap-x-4 gap-y-0.5">
                      <span>Started: <strong className="text-gray-800">{fmtDateTime(u.started_at || u.added_at)}</strong></span>
                      {!isActive && u.ended_at && (
                        <span>Ended: <strong className="text-gray-800">{fmtDateTime(u.ended_at)}</strong></span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-gray-600">
                      {u.first_watched_at && u.first_watched_at !== (u.started_at || u.added_at) && (
                        <span>First watched: {fmtDateTime(u.first_watched_at)}</span>
                      )}
                      <span>Total watched: <strong>{fmtDuration(u.total_duration_ms)}</strong></span>
                      <span>Sessions: <strong>{sessions.length}</strong></span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[11px]">
                      {u.wakie_last_seen && (
                        <span className="text-emerald-700 font-medium">
                          Last seen (Wakie): {fmtDateTime(u.wakie_last_seen)}
                        </span>
                      )}
                      {u.user_last_seen && (
                        <span className="text-amber-700">
                          App last seen: {fmtDateTime(u.user_last_seen)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Activity Breakdown */}
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <Badge variant="primary" size="sm">{u.activity_count || 0} total activities</Badge>
                    {BREAKDOWN_LABELS.map(([key, label]) => (
                      breakdown[key] > 0 ? (
                        <Badge key={key} variant="default" size="sm">
                          {label}: {breakdown[key]}
                        </Badge>
                      ) : null
                    ))}
                    {u.latest_activity_at && (
                      <span className="text-gray-400">Latest: {fmtDateTime(u.latest_activity_at)}</span>
                    )}
                  </div>

                  {/* Session History Accordion */}
                  {sessions.length > 0 && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setExpandedSessions((prev) => ({ ...prev, [u.user_id]: !prev[u.user_id] }))}
                        className="text-xs text-blue-600 hover:underline font-medium"
                      >
                        {showSessions ? '▾ Hide watch sessions' : `▸ Show ${sessions.length} watch session${sessions.length === 1 ? '' : 's'}`}
                      </button>
                      {showSessions && (
                        <div className="mt-1.5 border border-gray-200 rounded bg-white divide-y divide-gray-100 text-[11px]">
                          {sessions.map((s, idx) => (
                            <div key={s.id || idx} className="px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <span className="font-medium text-gray-700">#{sessions.length - idx}:</span>{' '}
                                <span>{fmtDateTime(s.started_at)}</span>
                                {' → '}
                                <span className={s.ended_at ? 'text-gray-700' : 'text-emerald-700 font-medium'}>
                                  {s.ended_at ? fmtDateTime(s.ended_at) : 'Active'}
                                </span>
                              </div>
                              <span className="text-gray-500">{fmtDuration(s.duration_ms)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="text-[11px] text-gray-400 flex items-center justify-between gap-2 flex-wrap">
                    <span>
                      {u.last_synced_at ? `Synced ${fmtDateTime(u.last_synced_at)}` : 'Passive tracking ready'}
                      {u.last_sync_error ? ` — ${u.last_sync_error}` : ''}
                    </span>
                    <span className="font-mono">{u.user_id}</span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap pt-1">
                    <Button
                      size="sm"
                      variant={isActive ? 'outline' : 'secondary'}
                      onClick={() => handleToggleWatch(u, !isActive)}
                    >
                      {isActive ? 'Unwatch' : 'Re-watch'}
                    </Button>
                    <Button
                      size="sm"
                      variant={isFiltered ? 'primary' : 'outline'}
                      onClick={() => setSelectedUserId(isFiltered ? null : u.user_id)}
                    >
                      {isFiltered ? 'Showing feed ✓' : 'Filter feed'}
                    </Button>
                    <Link to={`/users/${u.user_id}`} className="text-xs text-blue-600 hover:underline ml-auto">
                      Open profile →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {allSessionsChronological.length > 0 && (
        <Card title={`Watch & Unwatch Sessions Log (${allSessionsChronological.length})`}>
          <div className="border border-gray-200 rounded-lg divide-y divide-gray-100 max-h-72 overflow-y-auto">
            {allSessionsChronological.map((s) => (
              <div key={s.key} className="px-3 py-2 flex items-center justify-between gap-3 flex-wrap text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Avatar src={s.avatar_url} name={s.name} size="sm" />
                  <Link to={`/users/${s.user_id}`} className="font-medium text-gray-800 hover:text-blue-700 truncate">
                    {s.name}
                  </Link>
                  <Badge variant={s.active ? 'success' : 'default'} size="sm">
                    {s.active ? 'Watching' : 'Unwatched'}
                  </Badge>
                </div>
                <div className="text-gray-600 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                  <span>Started: <strong>{fmtDateTime(s.started_at)}</strong></span>
                  <span>Ended: <strong>{s.ended_at ? fmtDateTime(s.ended_at) : 'Active'}</strong></span>
                  <span>Duration: <strong>{fmtDuration(s.duration_ms)}</strong></span>
                  <span>{s.activity_count} activities</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card
        title="Activity history"
        actions={(
          <div className="flex items-center gap-2 flex-wrap">
            {selectedUserObj && (
              <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 rounded-full px-2.5 py-1 text-xs text-blue-800">
                <span>User: <strong>{selectedUserObj.name}</strong></span>
                <button type="button" onClick={() => setSelectedUserId(null)} className="underline">
                  Clear
                </button>
              </div>
            )}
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
            description={users.length === 0 ? 'Watch a user and their activity will appear here passively.' : 'Press Sync now to backfill local passive activity or browse feeds while connected.'}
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
      <ScrollTopButton />
    </div>
  );
}

export default WatchPage;
