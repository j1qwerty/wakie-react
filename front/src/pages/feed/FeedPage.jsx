import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { topicsApi, connectionApi, alertsApi, usersApi } from '../../services/api';
import { TopicCard } from '../../components/feed';
import { Link } from 'react-router-dom';
import { Button, Input, Tabs, PageLoader, EmptyState, ScrollTopButton, FilterPresetChips, FetchFromWakieIcon, CloudIcon } from '../../components/ui';
import { useDraft } from '../../hooks/useDraft';
import { useFilterPresets } from '../../hooks/useFilterPresets';
import { ScheduledPage } from '../scheduled';

const todayLocalYmd = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const daysAgoLocalYmd = (days) => {
  const dt = new Date(Date.now() - days * 86400000);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export function FeedPage() {
  const { refreshKey, stats, connected, fetchStatus } = useApp();
  const defaultToDate = todayLocalYmd();
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);
  const [loadAllProgress, setLoadAllProgress] = useState('');
  const [fetchStatusMsg, setFetchStatusMsg] = useState('');
  const [topics, setTopics] = useState([]);
  const [total, setTotal] = useState(0);
  const [feedType, setFeedType] = useState('live');
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('date_desc');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState(defaultToDate);
  const [deletedOnly, setDeletedOnly] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  // Topic composer text auto-saves as a local draft (#28) so it survives tab
  // switches, reloads and offline mode.
  const [newTopicTitle, setNewTopicTitle, draftState] = useDraft('topic:new');
  const [postingTopic, setPostingTopic] = useState(false);
  const [postTopicMessage, setPostTopicMessage] = useState('');
  const [postTopicError, setPostTopicError] = useState('');
  const [showAlertsPanel, setShowAlertsPanel] = useState(false);
  const [alertsList, setAlertsList] = useState([]);
  const [alertHits, setAlertHits] = useState([]);
  const [newAlertKw, setNewAlertKw] = useState('');
  const [newAlertColor, setNewAlertColor] = useState('amber');
  const [savingAlert, setSavingAlert] = useState(false);
  // #16 Mention autocomplete (user.mention.get_list)
  const [mentionUsers, setMentionUsers] = useState([]);
  const [mentionQuery, setMentionQuery] = useState(null); // null = closed, '' or text = active filter

  useEffect(() => {
    if (!connected || mentionUsers.length > 0) return undefined;
    usersApi.getMentionUsers().then((res) => setMentionUsers(res.users || [])).catch(() => {});
  }, [connected, mentionUsers.length]);

  const handleComposerChange = (e) => {
    const val = e.target.value;
    setNewTopicTitle(val);
    // detect trailing @query in current line
    const m = val.match(/@([^@\s]{0,24})$/);
    setMentionQuery(m ? m[1].toLowerCase() : null);
  };

  const insertMention = (u) => {
    const label = u.name || 'Unknown';
    setNewTopicTitle((prev) => prev.replace(/@([^@\s]{0,24})$/, `[${u.id}@${label}] `));
    setMentionQuery(null);
  };
  const pageSize = 20;
  // Saved filter presets (#36): one-click chips for often-used filter combos.
  const { presets: filterPresets, savePreset: saveFilterPreset, removePreset: removeFilterPreset } = useFilterPresets('feed');
  const getFeedFilters = useCallback(() => ({
    feed_type: feedType,
    sort_by: sortBy,
    from_date: fromDate,
    to_date: toDate,
    deleted_only: deletedOnly,
  }), [feedType, sortBy, fromDate, toDate, deletedOnly]);
  const applyFeedFilters = useCallback((f) => {
    if (typeof f.feed_type === 'string') setFeedType(f.feed_type);
    if (typeof f.sort_by === 'string') setSortBy(f.sort_by);
    setFromDate(f.from_date || '');
    setToDate(f.to_date || '');
    setDeletedOnly(Boolean(f.deleted_only));
  }, []);
  const lastRefreshKeyRef = useRef(refreshKey);
  const loadAllCancelledRef = useRef(false);
  const pollBusyRef = useRef(false);
  const topicsRef = useRef(topics);
  topicsRef.current = topics;
  const fetchStateRef = useRef({ loading, loadingMore, loadingAll });
  fetchStateRef.current = { loading, loadingMore, loadingAll };

  // Initial fetch or when feedType/search/filters change — full reset
  const fetchTopics = useCallback(async (append = false, beforeId = null, offsetVal = 0) => {
    if (feedType === 'scheduled' || feedType === 'keywords') {
      setLoading(false);
      setLoadingMore(false);
      return;
    }
    if (append) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    try {
      const params = { limit: pageSize, offset: offsetVal, sort: sortBy };
      if (feedType && feedType !== 'all') params.feed_type = feedType;
      if (search) params.search = search;
      if (fromDate) params.from_date = fromDate;
      if (toDate) params.to_date = toDate;
      if (deletedOnly) params.deleted_only = '1';
      if (append && beforeId && (sortBy === 'date_desc' || sortBy === 'date_asc')) {
        params.before_id = beforeId;
      }

      const data = await topicsApi.get(params);
      const newTopics = data.topics || [];

      if (append) {
        setTopics(prev => {
          const existingIds = new Set(prev.map(t => t.topic_id));
          const unique = newTopics.filter(t => !existingIds.has(t.topic_id));
          return [...prev, ...unique];
        });
      } else {
        setTopics(newTopics);
      }
      setTotal(data.total || 0);
      setHasMore(data.has_more || false);
    } catch (err) {
      console.error('Failed to fetch topics:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [feedType, search, sortBy, fromDate, toDate, deletedOnly, pageSize]);

  // Initial load + when feedType/search/filters change
  useEffect(() => {
    setFetchStatusMsg('');
    fetchTopics(false, null, 0);
  }, [feedType, search, sortBy, fromDate, toDate, deletedOnly, fetchTopics]);

  // Explicit global refresh events only (connect/disconnect/account switch/clear).
  // Reset the current feed instead of merging stale topics from another account.
  useEffect(() => {
    if (refreshKey !== lastRefreshKeyRef.current) {
      lastRefreshKeyRef.current = refreshKey;
      fetchTopics(false, null, 0);
    }
  }, [refreshKey, fetchTopics]);

  // Feed-local live update: poll the top of the current feed and PREPEND only newly
  // discovered topics. Never reloads the page, never reorders/removes existing topics,
  // and never affects other pages.
  const pollNewTopics = useCallback(async () => {
    if (pollBusyRef.current) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (sortBy !== 'date_desc' || fromDate || deletedOnly || feedType === 'saved' || feedType === 'scheduled' || feedType === 'keywords') return;
    const st = fetchStateRef.current;
    if (st.loading || st.loadingMore || st.loadingAll) return;

    pollBusyRef.current = true;
    try {
      const params = { limit: pageSize, offset: 0, sort: sortBy };
      if (feedType && feedType !== 'all') params.feed_type = feedType;
      if (search) params.search = search;
      if (toDate) params.to_date = toDate;

      const data = await topicsApi.get(params);
      const freshTopics = data.topics || [];

      setTopics(prev => {
        const existingIds = new Set(prev.map(t => t.topic_id));
        const unseen = freshTopics.filter(t => !existingIds.has(t.topic_id));
        if (unseen.length === 0) return prev;
        return [...unseen, ...prev];
      });
      setTotal(data.total || 0);
      if (data.has_more) setHasMore(true);
    } catch (err) {
      // Transient poll failure — keep the current list intact and retry on next tick.
    } finally {
      pollBusyRef.current = false;
    }
  }, [feedType, search, sortBy, fromDate, toDate, deletedOnly, pageSize]);

  useEffect(() => {
    if (!connected) return undefined;
    const interval = setInterval(pollNewTopics, 3000);
    return () => clearInterval(interval);
  }, [connected, pollNewTopics]);

  const handleFeedTypeChange = (type) => {
    setFeedType(type);
  };

  const handleLoadMore = () => {
    if (sortBy === 'date_desc' || sortBy === 'date_asc') {
      const lastId = topics[topics.length - 1]?.topic_id || null;
      fetchTopics(true, lastId, 0);
    } else {
      fetchTopics(true, null, topics.length);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTopics(false, null, 0);
  };

  const activeFilterCount = (sortBy !== 'date_desc' ? 1 : 0) + (fromDate ? 1 : 0) + (toDate && toDate !== defaultToDate ? 1 : 0) + (deletedOnly ? 1 : 0);

  const handleResetFilters = () => {
    setSortBy('date_desc');
    setFromDate('');
    setToDate(todayLocalYmd());
    setDeletedOnly(false);
  };

  const handleLoadOlder = async () => {
    if (!connected) return;
    setLoadingMore(true);
    setFetchStatusMsg('');
    try {
      const ft = feedType === 'all' ? 'live' : feedType;
      const matchingTopics = topics.filter(t => t.feed_type === ft);
      const lastTopic = matchingTopics.length > 0
        ? matchingTopics[matchingTopics.length - 1]
        : topics[topics.length - 1];
      const beforeId = lastTopic?.topic_id || null;

      await connectionApi.loadOlder(ft, beforeId);
      await new Promise(resolve => setTimeout(resolve, 2200));

      const beforeCount = topicsRef.current.length;
      if (beforeId) {
        await fetchTopics(true, beforeId);
      } else {
        await fetchTopics(false, null);
      }
      await fetchStatus();

      const added = Math.max(0, topicsRef.current.length - beforeCount);
      setFetchStatusMsg(added > 0 ? `Loaded ${added} older ${ft} topics` : `No older ${ft} topics returned`);
      setTimeout(() => setFetchStatusMsg(''), 3000);
    } catch (err) {
      console.error('Failed to load older:', err);
      setFetchStatusMsg('Failed to fetch older topics');
    } finally {
      setLoadingMore(false);
    }
  };

  const mySync = stats?.my_topics_sync || {};
  const isMyFullSyncRunning = Boolean(mySync.running);
  const wasMySyncRunningRef = useRef(false);

  // Handlers for the manual My Topics sync (start / pause / resume / stop).
  // Nothing syncs automatically: counter changes are only tracked, and the
  // detail fetch (comments + reactions) runs when the user clicks Sync.
  const handleStartMySync = async () => {
    if (!connected || isMyFullSyncRunning) return;
    setLoadAllProgress('');
    try {
      await topicsApi.syncAllMyTopics({ includeComments: true, includeLikes: true, forceAll: false });
      await fetchStatus();
    } catch (err) {
      console.error('Failed to start My Topics sync:', err);
      setLoadAllProgress(err.message || 'Failed to start My Topics sync');
    }
  };

  const handlePauseMySync = async () => {
    try {
      await topicsApi.pauseMyTopicsSync();
      await fetchStatus();
    } catch (err) {
      console.error('Failed to pause My Topics sync:', err);
    }
  };

  const handleResumeMySync = async () => {
    try {
      await topicsApi.resumeMyTopicsSync();
      await fetchStatus();
    } catch (err) {
      console.error('Failed to resume My Topics sync:', err);
    }
  };

  const handleStopMySync = async () => {
    try {
      await topicsApi.stopMyTopicsSync();
      await fetchStatus();
    } catch (err) {
      console.error('Failed to stop My Topics sync:', err);
    }
  };

  // While the My Topics sync runs, refresh status more often than the global poll.
  useEffect(() => {
    if (!isMyFullSyncRunning) return undefined;
    const interval = setInterval(() => { fetchStatus().catch(() => {}); }, 1200);
    return () => clearInterval(interval);
  }, [isMyFullSyncRunning, fetchStatus]);

  useEffect(() => {
    if (wasMySyncRunningRef.current && !isMyFullSyncRunning && feedType === 'my') {
      fetchTopics(false, null, 0);
    }
    wasMySyncRunningRef.current = isMyFullSyncRunning;
  }, [isMyFullSyncRunning, feedType, fetchTopics]);

  // Load ALL topics from server by iteratively fetching until no more topics
  // (Personal feed only — My Topics uses the dedicated manual sync above)
  const handleLoadAll = async () => {
    if (!connected) return;

    const feedTypeForLoad = feedType === 'personal' ? 'personal' : null;
    if (!feedTypeForLoad) {
      alert('Load All is only available for the Personal feed (My Topics uses Sync My Topics)');
      return;
    }

    setLoadingAll(true);
    loadAllCancelledRef.current = false;
    setLoadAllProgress('Starting...');

    try {
      const seenIds = new Set(topicsRef.current.map(t => t.topic_id));
      let lastTopicId = topicsRef.current[topicsRef.current.length - 1]?.topic_id || null;
      let totalLoaded = seenIds.size;
      const maxIterations = 100;
      let iteration = 0;

      while (iteration < maxIterations && !loadAllCancelledRef.current) {
        iteration++;
        setLoadAllProgress(`Loading batch ${iteration}... (${totalLoaded} topics so far)`);

        await connectionApi.loadOlder(feedTypeForLoad, lastTopicId);
        for (let step = 0; step < 10 && !loadAllCancelledRef.current; step++) {
          await new Promise(resolve => setTimeout(resolve, 250));
        }
        if (loadAllCancelledRef.current) {
          break;
        }

        const params = { limit: pageSize, offset: 0, feed_type: feedTypeForLoad };
        if (lastTopicId) params.before_id = lastTopicId;

        const data = await topicsApi.get(params);
        const batch = data.topics || [];
        const reallyNew = batch.filter(t => !seenIds.has(t.topic_id));

        if (reallyNew.length === 0) {
          break;
        }

        for (const t of reallyNew) {
          seenIds.add(t.topic_id);
        }

        setTopics(prev => {
          const existingIds = new Set(prev.map(t => t.topic_id));
          const unique = reallyNew.filter(t => !existingIds.has(t.topic_id));
          return [...prev, ...unique];
        });

        totalLoaded = seenIds.size;
        lastTopicId = reallyNew[reallyNew.length - 1]?.topic_id || null;
        if (!lastTopicId) break;
      }

      await fetchStatus();
      setLoadAllProgress(loadAllCancelledRef.current
        ? `Stopped at ${totalLoaded} topics`
        : `Done! ${totalLoaded} topics loaded`);
    } catch (err) {
      console.error('Failed to load all:', err);
      setLoadAllProgress('Error loading topics');
    } finally {
      setLoadingAll(false);
      setTimeout(() => setLoadAllProgress(''), 3000);
    }
  };

  const cancelLoadAll = async () => {
    loadAllCancelledRef.current = true;
    setLoadAllProgress('Stopping...');
  };

  const handleCreateTopic = async (e) => {
    e.preventDefault();
    const text = newTopicTitle.trim();
    setPostTopicError('');
    setPostTopicMessage('');
    if (!connected) {
      setPostTopicError('Connect to Wakie before posting.');
      return;
    }
    if (!text) {
      setPostTopicError('Enter your message.');
      return;
    }
    if (text.length < 10) {
      setPostTopicError('Topic: 10 characters minimum.');
      return;
    }
    setPostingTopic(true);
    try {
      const res = await topicsApi.create(text);
      setNewTopicTitle('');
      setPostTopicMessage('Topic posted.');
      if (res.topic) {
        setTopics(prev => {
          const id = res.topic.topic_id;
          if (prev.some(t => t.topic_id === id)) {
            return prev.map(t => (t.topic_id === id ? { ...t, ...res.topic } : t));
          }
          if (feedType === 'my' || feedType === 'all' || res.topic.feed_type === feedType) {
            return [res.topic, ...prev];
          }
          return prev;
        });
        setTotal(prev => prev + 1);
      } else {
        await fetchTopics(false, null);
      }
      await fetchStatus();
      setTimeout(() => setPostTopicMessage(''), 3000);
    } catch (err) {
      setPostTopicError(err.message || 'Could not post topic.');
    } finally {
      setPostingTopic(false);
    }
  };

  const handleTopicDeleted = useCallback((topicId) => {
    setTopics(prev => prev.map(t =>
      t.topic_id === topicId
        ? { ...t, deleted: 1, deleted_at: new Date().toISOString() }
        : t
    ));
  }, []);

  const handleFavoriteChange = useCallback((userId, nextFavorite) => {
    setTopics(prev => {
      const updated = prev.map(t =>
        t.author_id === userId ? { ...t, is_favorite: nextFavorite ? 1 : 0 } : t
      );
      if (feedType === 'personal' && !nextFavorite) {
        return updated.filter(t => t.feed_type === 'personal' || Boolean(t.is_favorite));
      }
      return updated;
    });
    fetchStatus();
  }, [feedType, fetchStatus]);

  const loadAlerts = useCallback(async () => {
    try {
      const res = await alertsApi.get({ limit: 50 });
      setAlertsList(res.alerts || []);
      setAlertHits(res.hits || []);
    } catch (err) {
      console.error('Failed to load keyword alerts:', err);
    }
  }, []);

  useEffect(() => {
    if (feedType === 'keywords' || showAlertsPanel) {
      loadAlerts();
    }
  }, [feedType, showAlertsPanel, loadAlerts, stats.keyword_alerts_unread]);

  const handleAddAlert = async (e) => {
    e.preventDefault();
    const kw = newAlertKw.trim();
    if (!kw || savingAlert) return;
    setSavingAlert(true);
    try {
      const res = await alertsApi.add(kw, newAlertColor, true);
      setAlertsList(res.alerts || []);
      setAlertHits(res.hits || []);
      setNewAlertKw('');
      fetchTopics(false, null, 0);
      fetchStatus();
    } catch (err) {
      console.error('Failed to add keyword alert:', err);
    } finally {
      setSavingAlert(false);
    }
  };

  const handleDeleteAlert = async (id) => {
    try {
      const res = await alertsApi.remove(id);
      setAlertsList(res.alerts || []);
      fetchTopics(false, null, 0);
      fetchStatus();
    } catch (err) {}
  };

  const handleMarkAlertsRead = async () => {
    try {
      await alertsApi.markRead();
      setAlertHits((prev) => prev.map((h) => ({ ...h, is_read: true })));
      fetchStatus();
    } catch (err) {}
  };

  const handleWatchChange = useCallback((userId, nextWatching) => {
    setTopics(prev =>
      prev.map(t => (t.author_id === userId ? { ...t, is_watching: Boolean(nextWatching) } : t))
    );
    fetchStatus();
  }, [fetchStatus]);

  const handleBookmarkChange = useCallback((topicId, nextBookmarked, bookmarkMeta) => {
    setTopics(prev => {
      if (feedType === 'saved' && !nextBookmarked) {
        return prev.filter(t => t.topic_id !== topicId);
      }
      return prev.map(t => (t.topic_id === topicId ? {
        ...t,
        is_bookmarked: Boolean(nextBookmarked),
        bookmarked_at: bookmarkMeta?.bookmarked_at || t.bookmarked_at || null,
        snapshot_comments_count: bookmarkMeta?.comments_count ?? t.snapshot_comments_count ?? 0,
      } : t));
    });
    if (feedType === 'saved' && !nextBookmarked) {
      setTotal(prev => Math.max(0, prev - 1));
    }
    fetchStatus();
  }, [feedType, fetchStatus]);

  const newTopicsCounts = stats?.new_topics_counts || { all: 0, live: 0, personal: 0, my: 0 };
  const activeNewCount = (feedType === 'saved' || feedType === 'scheduled' || feedType === 'keywords') ? 0 : (newTopicsCounts[feedType] || 0);

  useEffect(() => {
    if (feedType === 'saved' || feedType === 'scheduled' || feedType === 'keywords' || loading || activeNewCount <= 0) return undefined;
    const t = setTimeout(() => {
      topicsApi.markSeen(feedType).then(() => fetchStatus()).catch(() => {});
    }, 2500);
    return () => clearTimeout(t);
  }, [feedType, loading, activeNewCount, fetchStatus]);

  const feedTabs = [
    { id: 'live', label: 'Live', count: newTopicsCounts.live > 0 ? newTopicsCounts.live : undefined },
    {
      id: 'personal',
      title: 'Personal & Faves',
      ariaLabel: 'Faves',
      label: (
        <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.454a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.376-2.453a1 1 0 00-1.175 0l-3.376 2.453c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.286-3.967z" />
        </svg>
      ),
      count: newTopicsCounts.personal > 0 ? newTopicsCounts.personal : undefined,
    },
    { id: 'my', label: 'My', count: newTopicsCounts.my > 0 ? newTopicsCounts.my : undefined },
    {
      id: 'saved',
      title: 'Saved topics',
      ariaLabel: 'Saved',
      label: <span aria-hidden="true" className="text-base leading-none">🔖</span>,
    },
    {
      id: 'scheduled',
      title: 'Scheduled posts',
      ariaLabel: 'Scheduled',
      label: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 'keywords',
      title: 'Keyword & Topic Alerts',
      ariaLabel: 'Keyword Alerts',
      count: stats?.keyword_alerts_unread > 0 ? stats.keyword_alerts_unread : undefined,
      label: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Sticky Tabs & Feed Actions */}
      <div className="sticky top-[53px] z-20 bg-gray-100 border-b border-gray-200 -mt-4 pt-1 pb-2.5 -mx-4 px-4 space-y-2">
        <Tabs
          tabs={feedTabs}
          activeTab={feedType}
          onChange={handleFeedTypeChange}
        />

        {feedType !== 'scheduled' && feedType !== 'keywords' && (
          <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            {hasMore && topics.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleLoadMore}
                loading={loadingMore}
                disabled={loadingAll}
              >
                Load More from DB
              </Button>
            )}
            {connected && (
              <Button
                size="sm"
                variant="primary"
                onClick={handleLoadOlder}
                loading={loadingMore}
                disabled={loadingAll}
                title="Fetch older topics from Wakie (cloud)"
              >
                <FetchFromWakieIcon className="w-4 h-4" />
                Fetch Older
              </Button>
            )}
            {feedType === 'personal' && connected && (
              <Button
                size="sm"
                variant={loadingAll ? 'danger' : 'secondary'}
                onClick={loadingAll ? cancelLoadAll : handleLoadAll}
              >
                {loadingAll ? (
                  <>
                    <span className="inline-block w-3.5 h-3.5 mr-1.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Stop
                  </>
                ) : '⚡ Load All'}
              </Button>
            )}
            {feedType === 'my' && connected && (
              <span className="inline-flex items-center gap-1.5">
                {!isMyFullSyncRunning && (
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={handleStartMySync}
                    title="Manual sync: scan all My Topics, then fetch details ONLY for topics whose comment/like/react numbers changed"
                  >
                    <FetchFromWakieIcon className="w-4 h-4" />
                    Sync My Topics
                    {(mySync.pending_changes || 0) > 0 && (
                      <span className="ml-1 px-1.5 py-0.5 rounded-full bg-white/25 text-[10px] font-bold">
                        {(mySync.pending_changes || 0)} change{(mySync.pending_changes || 0) === 1 ? '' : 's'}
                      </span>
                    )}
                  </Button>
                )}
                {isMyFullSyncRunning && (
                  <>
                    <Button
                      size="sm"
                      variant={mySync.paused ? 'success' : 'warning'}
                      onClick={mySync.paused ? handleResumeMySync : handlePauseMySync}
                      title={mySync.paused ? 'Resume the paused sync' : 'Pause the sync (keeps progress, resume later)'}
                    >
                      {mySync.paused ? '▶ Resume' : '⏸ Pause'}
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={handleStopMySync}
                      title="Stop and cancel the sync"
                    >
                      ■ Stop
                    </Button>
                  </>
                )}
              </span>
            )}
          </div>

          {(feedType === 'my' && isMyFullSyncRunning) ? (
            <span className="text-xs sm:text-sm font-medium text-blue-700 flex items-center gap-2">
              {mySync.paused ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  Paused — {mySync.phase === 'topics'
                    ? `after ${mySync.topics_scanned || 0} topics scanned (page ${mySync.pages_fetched || 0})`
                    : `${mySync.queue_remaining || 0} left · 💬 ${mySync.comments_synced || 0} · 👍 ${mySync.likes_synced || 0}`}
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  {mySync.phase === 'topics'
                    ? `Scanning My Topics (${mySync.topics_scanned || 0} found, page ${mySync.pages_fetched || 0})…`
                    : mySync.phase === 'details'
                      ? `Syncing changed details (${mySync.queue_remaining || 0} left · 💬 ${mySync.comments_synced || 0} · 👍 ${mySync.likes_synced || 0})…`
                      : `${mySync.phase}…`}
                </>
              )}
            </span>
          ) : ((loadAllProgress || fetchStatusMsg || (feedType === 'my' && (mySync.pending_changes || 0) > 0)) ? (
            <span className="text-xs sm:text-sm text-blue-700 font-medium">
              {loadAllProgress || fetchStatusMsg
                || `${mySync.pending_changes || 0} of your topics have new comment/like/react activity — click "Sync My Topics" to fetch details`}
            </span>
          ) : null)}
          </div>
        )}
      </div>

      {feedType === 'scheduled' ? (
        <ScheduledPage embedded />
      ) : feedType === 'keywords' ? (
        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h3 className="text-sm font-bold text-amber-950">Keyword &amp; Topic Alerts</h3>
              <p className="text-xs text-amber-800">Highlight matching topics in the Feed and log unread local hits when matching topics arrive live.</p>
            </div>
            {alertHits.some((h) => !h.is_read) && (
              <Button size="sm" variant="outline" onClick={handleMarkAlertsRead}>
                Mark all hits read
              </Button>
            )}
          </div>

          <form onSubmit={handleAddAlert} className="flex flex-wrap gap-2 items-center">
            <Input
              placeholder="Add keyword (e.g., guitar, anime, travel)..."
              value={newAlertKw}
              onChange={(e) => setNewAlertKw(e.target.value)}
              className="flex-1 min-w-[200px]"
            />
            <select
              value={newAlertColor}
              onChange={(e) => setNewAlertColor(e.target.value)}
              className="px-2.5 py-2 text-xs border border-amber-300 rounded-lg bg-white text-gray-800"
            >
              <option value="amber">Amber highlight</option>
              <option value="blue">Blue highlight</option>
              <option value="pink">Pink highlight</option>
              <option value="green">Green highlight</option>
              <option value="purple">Purple highlight</option>
            </select>
            <Button type="submit" size="sm" variant="primary" loading={savingAlert}>
              + Add Keyword
            </Button>
          </form>

          {alertsList.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {alertsList.map((al) => (
                <span
                  key={al.id}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                    al.is_active ? 'bg-white border-amber-300 text-amber-900' : 'bg-gray-100 border-gray-300 text-gray-500 line-through'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => alertsApi.update(al.id, { is_active: !al.is_active }).then(() => { loadAlerts(); fetchTopics(false, null, 0); fetchStatus(); })}
                    className="cursor-pointer"
                    title="Click to pause/resume keyword alert"
                  >
                    🏷️ {al.keyword}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteAlert(al.id)}
                    className="text-red-600 hover:text-red-800 font-bold ml-0.5 cursor-pointer"
                    title="Remove keyword alert"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}

          {alertHits.length > 0 ? (
            <div className="bg-white border border-amber-200 rounded-lg divide-y divide-gray-100 max-h-96 overflow-y-auto">
              {alertHits.slice(0, 50).map((hit) => (
                <div key={hit.id} className={`px-3 py-2 text-xs flex items-center justify-between gap-2 ${!hit.is_read ? 'bg-amber-50/50' : ''}`}>
                  <div className="min-w-0 flex-1 flex items-center gap-1.5 flex-wrap">
                    <span className="inline-block px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">
                      {hit.keyword}
                    </span>
                    <Link
                      to={`/topic/${hit.topic_id}`}
                      className="text-blue-700 hover:underline font-medium truncate"
                    >
                      <span className="text-gray-800">{hit.author_name || 'Unknown'}:</span>{' '}
                      {hit.topic_title}
                    </Link>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {!hit.is_read && <span className="px-1.5 py-0.5 rounded bg-red-100 text-red-700 text-[10px] font-semibold">NEW</span>}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white/70 border border-amber-200 rounded-lg px-4 py-4 text-xs text-amber-900">
              No keyword hits recorded yet. Add a keyword above to highlight &amp; capture matching Live Feed topics.
            </div>
          )}
        </div>
      ) : (
        <>

      <form onSubmit={handleCreateTopic} className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 space-y-2">
        <textarea
          value={newTopicTitle}
          onChange={handleComposerChange}
          placeholder={connected ? 'Write a new topic (10 characters minimum). Type @ to mention…' : 'Connect to Wakie to post a new topic'}
          rows={2}
          maxLength={1000}
          disabled={!connected || postingTopic}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-50 disabled:text-gray-400"
        />
        {mentionQuery !== null && mentionUsers.length > 0 && (() => {
          const matches = mentionUsers
            .filter((u) => (u.name || '').toLowerCase().includes(mentionQuery) || (u.id || '').includes(mentionQuery))
            .slice(0, 6);
          if (matches.length === 0) return null;
          return (
            <div className="flex flex-wrap gap-1.5 bg-blue-50/60 border border-blue-100 rounded-lg px-2 py-1.5">
              <span className="text-[11px] text-blue-700 font-medium self-center">Mention:</span>
              {matches.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => insertMention(u)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-blue-200 text-[11px] font-medium text-blue-800 hover:bg-blue-100 cursor-pointer"
                >
                  {u.avatar ? (
                    <img src={String(u.avatar).replace('{size}', '80')} alt="" className="w-4 h-4 rounded-full object-cover" />
                  ) : null}
                  {u.name || u.id.slice(-6)}
                </button>
              ))}
            </div>
          );
        })()}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs text-gray-400">{newTopicTitle.trim().length} characters</span>
            {newTopicTitle.trim() && (
              <span
                className="inline-flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full"
                title="Unsent text is auto-saved locally and restored if you leave, reload or go offline"
              >
                <span aria-hidden="true">✎</span> Draft saved
              </span>
            )}
            {(draftState.isRestored || newTopicTitle.trim()) && newTopicTitle && (
              <button
                type="button"
                onClick={draftState.clear}
                className="text-[11px] text-gray-500 hover:text-red-600 underline"
                title="Discard this draft"
              >
                Discard draft
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            {postTopicError && <span className="text-xs text-red-600">{postTopicError}</span>}
            {postTopicMessage && <span className="text-xs text-green-700">{postTopicMessage}</span>}
            <Button type="submit" size="sm" variant="primary" loading={postingTopic} disabled={!connected}>
              Post Topic
            </Button>
          </div>
        </div>
      </form>

      <div className="space-y-2">
        <form onSubmit={handleSearch} className="flex gap-2 items-center">
          <Input
            placeholder="Search topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />
          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            aria-expanded={showFilters}
            title={showFilters ? 'Hide sort & date filters' : 'Show sort & date filters'}
            className={`relative inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
              showFilters || activeFilterCount > 0
                ? 'bg-blue-50 border-blue-300 text-blue-700'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <span className="hidden sm:inline">Filter</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center justify-center h-4 min-w-[16px] px-1 rounded-full bg-blue-600 text-white text-[10px]">
                {activeFilterCount}
              </span>
            )}
          </button>
          <Button type="submit" variant="primary">Search</Button>
        </form>

        {showFilters && (
          <div className="bg-white border border-gray-200 rounded-lg p-3 space-y-3 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Sort by</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="date_desc">Date (Newest first)</option>
                  <option value="date_asc">Date (Oldest first)</option>
                  <option value="likes_desc">Most liked / reacted</option>
                  <option value="comments_desc">Most commented</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">From date</label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">To date (defaults to today)</label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-gray-100">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const t = todayLocalYmd();
                    setFromDate(t);
                    setToDate(t);
                  }}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    fromDate === todayLocalYmd() && toDate === todayLocalYmd()
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFromDate(daysAgoLocalYmd(6));
                    setToDate(todayLocalYmd());
                  }}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  Last 7 days
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFromDate(daysAgoLocalYmd(29));
                    setToDate(todayLocalYmd());
                  }}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  Last 30 days
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFromDate('');
                    setToDate('');
                  }}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  All dates
                </button>
                <button
                  type="button"
                  onClick={() => setDeletedOnly((prev) => !prev)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    deletedOnly
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  🗑 Deleted only
                </button>
              </div>
              <Button size="sm" variant="ghost" onClick={handleResetFilters}>
                Reset filters
              </Button>
            </div>

            {/* Saved filter presets (#36) */}
            <div className="pt-2 border-t border-gray-100">
              <FilterPresetChips
                presets={filterPresets}
                onSave={saveFilterPreset}
                onRemove={removeFilterPreset}
                getFilters={getFeedFilters}
                applyFilters={applyFeedFilters}
              />
            </div>
          </div>
        )}
      </div>

      {loading && topics.length === 0 ? (
        <PageLoader />
      ) : (
        <>
          {topics.length === 0 ? (
            <EmptyState
              title="No topics found"
              description="Connect to fetch live topics or switch to offline mode to view local data."
              icon={
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              }
            />
          ) : (
            <div className="space-y-3">
              {topics.map((topic) => (
                <TopicCard
                  key={topic.topic_id}
                  topic={topic}
                  onFavoriteChange={handleFavoriteChange}
                  onWatchChange={handleWatchChange}
                  onDeleted={handleTopicDeleted}
                  onBookmarkChange={handleBookmarkChange}
                />
              ))}
            </div>
          )}
        </>
      )}
      <ScrollTopButton
        badge={activeNewCount > 0 ? activeNewCount : undefined}
        label={activeNewCount > 0 ? 'New topics' : undefined}
      />
        </>
      )}
    </div>
  );
}

export default FeedPage;
