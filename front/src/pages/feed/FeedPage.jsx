import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { topicsApi, connectionApi } from '../../services/api';
import { TopicCard } from '../../components/feed';
import { Button, Input, Tabs, PageLoader, EmptyState } from '../../components/ui';

export function FeedPage() {
  const { refreshKey, stats, connected, fetchStatus } = useApp();
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);
  const [loadAllProgress, setLoadAllProgress] = useState('');
  const [fetchStatusMsg, setFetchStatusMsg] = useState('');
  const [topics, setTopics] = useState([]);
  const [total, setTotal] = useState(0);
  const [feedType, setFeedType] = useState('all');
  const [search, setSearch] = useState('');
  const [hasMore, setHasMore] = useState(false);
  const pageSize = 20;
  const lastRefreshKeyRef = useRef(refreshKey);
  const loadAllCancelledRef = useRef(false);
  const pollBusyRef = useRef(false);
  const topicsRef = useRef(topics);
  topicsRef.current = topics;
  const fetchStateRef = useRef({ loading, loadingMore, loadingAll });
  fetchStateRef.current = { loading, loadingMore, loadingAll };

  // Initial fetch or when feedType/search changes — full reset
  const fetchTopics = useCallback(async (append = false, beforeId = null) => {
    if (append) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    try {
      const params = { limit: pageSize, offset: 0 };
      if (feedType && feedType !== 'all') params.feed_type = feedType;
      if (search) params.search = search;
      if (append && beforeId) params.before_id = beforeId;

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
  }, [feedType, search, pageSize]);

  // Initial load + when feedType/search changes
  useEffect(() => {
    setFetchStatusMsg('');
    fetchTopics(false, null);
  }, [feedType, search, fetchTopics]);

  // Explicit global refresh events only (connect/disconnect/account switch/clear).
  // Reset the current feed instead of merging stale topics from another account.
  useEffect(() => {
    if (refreshKey !== lastRefreshKeyRef.current) {
      lastRefreshKeyRef.current = refreshKey;
      fetchTopics(false, null);
    }
  }, [refreshKey, fetchTopics]);

  // Feed-local live update: poll the top of the current feed and PREPEND only newly
  // discovered topics. Never reloads the page, never reorders/removes existing topics,
  // and never affects other pages.
  const pollNewTopics = useCallback(async () => {
    if (pollBusyRef.current) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    const st = fetchStateRef.current;
    if (st.loading || st.loadingMore || st.loadingAll) return;

    pollBusyRef.current = true;
    try {
      const params = { limit: pageSize, offset: 0 };
      if (feedType && feedType !== 'all') params.feed_type = feedType;
      if (search) params.search = search;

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
  }, [feedType, search, pageSize]);

  useEffect(() => {
    if (!connected) return undefined;
    const interval = setInterval(pollNewTopics, 3000);
    return () => clearInterval(interval);
  }, [connected, pollNewTopics]);

  const handleFeedTypeChange = (type) => {
    setFeedType(type);
  };

  const handleLoadMore = () => {
    const lastId = topics[topics.length - 1]?.topic_id || null;
    fetchTopics(true, lastId);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTopics(false, null);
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

  // Load ALL topics from server by iteratively fetching until no more topics
  const handleLoadAll = async () => {
    if (!connected) return;

    const feedTypeForLoad = feedType === 'my' ? 'my' : feedType === 'personal' ? 'personal' : null;
    if (!feedTypeForLoad) {
      alert('Load All is only available for Personal and My Topics feeds');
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

  const cancelLoadAll = () => {
    loadAllCancelledRef.current = true;
    setLoadAllProgress('Stopping...');
  };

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

  const feedTabs = [
    { id: 'all', label: 'All', count: stats.total_topics },
    { id: 'live', label: 'Live', count: stats.live_topics },
    { id: 'personal', label: 'Personal & Favs', count: stats.personal_topics },
    { id: 'my', label: 'My Topics', count: stats.my_topics },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Feed</h2>
        <span className="text-sm text-gray-500">{total} topics</span>
      </div>

      {/* Sticky Tabs & Feed Actions */}
      <div className="sticky top-[98px] z-20 bg-gray-100 border-b border-gray-200 py-2.5 -mx-4 px-4 space-y-2">
        <Tabs
          tabs={feedTabs}
          activeTab={feedType}
          onChange={handleFeedTypeChange}
        />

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
              >
                Fetch Older from Server
              </Button>
            )}
            {(feedType === 'personal' || feedType === 'my') && connected && (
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
                ) : (
                  '⚡ Load All'
                )}
              </Button>
            )}
          </div>

          {(loadAllProgress || fetchStatusMsg) && (
            <span className="text-xs sm:text-sm text-blue-700 font-medium">
              {loadAllProgress || fetchStatusMsg}
            </span>
          )}
        </div>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <Input
          placeholder="Search topics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" variant="primary">Search</Button>
      </form>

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
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default FeedPage;
