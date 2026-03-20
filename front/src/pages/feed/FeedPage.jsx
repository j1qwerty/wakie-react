import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { topicsApi, connectionApi } from '../../services/api';
import { TopicCard } from '../../components/feed';
import { Button, Input, Tabs, PageLoader, EmptyState } from '../../components/ui';

export function FeedPage() {
  const { refreshKey, stats, connected } = useApp();
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);
  const [loadAllProgress, setLoadAllProgress] = useState('');
  const [topics, setTopics] = useState([]);
  const [total, setTotal] = useState(0);
  const [feedType, setFeedType] = useState('all');
  const [search, setSearch] = useState('');
  const [hasMore, setHasMore] = useState(false);
  const pageSize = 20;
  const lastRefreshKeyRef = useRef(refreshKey);
  const loadAllCancelledRef = useRef(false);

  // Initial fetch or when feedType/search changes — full reset
  const fetchTopics = useCallback(async (append = false, offset = 0) => {
    if (append) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    try {
      const params = { limit: pageSize, offset };
      if (feedType && feedType !== 'all') params.feed_type = feedType;
      if (search) params.search = search;

      const data = await topicsApi.get(params);
      const newTopics = data.topics || [];

      if (append) {
        setTopics(prev => {
          // Deduplicate by topic_id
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
    fetchTopics(false, 0);
  }, [feedType, search]);

  // On refreshKey (polling), silently refresh top topics without replacing
  useEffect(() => {
    if (refreshKey !== lastRefreshKeyRef.current) {
      lastRefreshKeyRef.current = refreshKey;
      // Silently refresh the first page to get new topics at the top
      const doRefresh = async () => {
        try {
          const params = { limit: pageSize, offset: 0 };
          if (feedType && feedType !== 'all') params.feed_type = feedType;
          if (search) params.search = search;

          const data = await topicsApi.get(params);
          const freshTopics = data.topics || [];

          setTopics(prev => {
            // Merge: new topics at top, keep existing ones that aren't in the fresh batch
            const freshIds = new Set(freshTopics.map(t => t.topic_id));
            const kept = prev.filter(t => !freshIds.has(t.topic_id));
            return [...freshTopics, ...kept];
          });
          setTotal(data.total || 0);
        } catch (err) {
          // Ignore refresh errors
        }
      };
      doRefresh();
    }
  }, [refreshKey, feedType, search, pageSize]);

  const handleFeedTypeChange = (type) => {
    setFeedType(type);
  };

  const handleLoadMore = () => {
    fetchTopics(true, topics.length);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTopics(false, 0);
  };

  const handleLoadOlder = async () => {
    if (!connected) return;
    setLoadingMore(true);
    try {
      const ft = feedType === 'all' ? 'live' : feedType;
      // Find the last topic in the list that matches this feed type so we paginate the correct stream
      const matchingTopics = topics.filter(t => t.feed_type === ft);
      const lastTopic = matchingTopics.length > 0 ? matchingTopics[matchingTopics.length - 1] : topics[topics.length - 1];

      await connectionApi.loadOlder(ft, lastTopic?.topic_id);
      // Wait a moment for backend to fetch, then refresh - append to existing topics
      setTimeout(() => fetchTopics(true, topics.length), 2000);
    } catch (err) {
      console.error('Failed to load older:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  // Load ALL topics from server by iteratively fetching until no more topics
  const handleLoadAll = async () => {
    if (!connected) return;

    const feedTypeForLoad = feedType === 'my' ? 'my_topics' : feedType === 'personal' ? 'personal' : null;
    if (!feedTypeForLoad) {
      alert('Load All is only available for Personal and My Topics feeds');
      return;
    }

    setLoadingAll(true);
    loadAllCancelledRef.current = false;
    setLoadAllProgress('Starting...');

    try {
      let lastTopicId = null;
      let totalLoaded = 0;
      const maxIterations = 100; // Safety limit
      let iteration = 0;

      while (iteration < maxIterations && !loadAllCancelledRef.current) {
        iteration++;
        setLoadAllProgress(`Loading batch ${iteration}... (${totalLoaded} topics so far)`);

        // Send request to load older topics
        await connectionApi.loadOlder(feedTypeForLoad, lastTopicId);

        // Wait for the backend to process the response and store in DB
        await new Promise(resolve => setTimeout(resolve, 2500));

        // Fetch from local DB to get the new topics
        const data = await topicsApi.get({
          limit: pageSize * iteration,
          offset: 0,
          feed_type: feedTypeForLoad
        });

        const newTopics = data.topics || [];

        if (newTopics.length === 0 || newTopics.length === totalLoaded) {
          // No new topics, we're done
          break;
        }

        // Find the newest topics that we haven't seen
        const currentIds = new Set(topics.map(t => t.topic_id));
        const reallyNew = newTopics.filter(t => !currentIds.has(t.topic_id));

        if (reallyNew.length === 0) {
          // No more new topics
          break;
        }

        // Add to our list
        setTopics(prev => {
          const existingIds = new Set(prev.map(t => t.topic_id));
          const unique = reallyNew.filter(t => !existingIds.has(t.topic_id));
          return [...prev, ...unique];
        });

        totalLoaded = topics.length + unique.length;

        // Get the last topic ID for next iteration
        lastTopicId = newTopics[newTopics.length - 1]?.topic_id;

        if (!lastTopicId) break;
      }

      setLoadAllProgress(loadAllCancelledRef.current
        ? `Stopped at ${totalLoaded} topics`
        : `Done! Loaded ${totalLoaded} topics`);

      // Final refresh from DB
      setTimeout(() => fetchTopics(false, 0), 1000);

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
  };

  const feedTabs = [
    { id: 'all', label: 'All', count: stats.total_topics },
    { id: 'live', label: 'Live', count: stats.live_topics },
    { id: 'personal', label: 'Personal', count: stats.personal_topics },
    { id: 'my', label: 'My Topics', count: stats.my_topics },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Feed</h2>
        <span className="text-sm text-gray-500">{total} topics</span>
      </div>

      {/* Sticky Tabs */}
      <div className="sticky top-0 z-10 bg-gray-100 py-2 -mx-4 px-4 -mt-4">
        <Tabs
          tabs={feedTabs}
          activeTab={feedType}
          onChange={handleFeedTypeChange}
        />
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
                <TopicCard key={topic.topic_id} topic={topic} />
              ))}
            </div>
          )}

          <div className="flex justify-center gap-2 mt-4 flex-wrap">
            {hasMore && topics.length > 0 && (
              <Button
                variant="outline"
                onClick={handleLoadMore}
                loading={loadingMore}
              >
                Load More from DB
              </Button>
            )}
            {connected && (
              <Button
                variant="primary"
                onClick={handleLoadOlder}
                loading={loadingMore}
              >
                Fetch Older from Server
              </Button>
            )}
            {/* Load All button for Personal and My Topics */}
            {(feedType === 'personal' || feedType === 'my') && connected && (
              <Button
                variant={loadingAll ? "outline" : "secondary"}
                onClick={loadingAll ? cancelLoadAll : handleLoadAll}
                loading={loadingAll}
              >
                {loadingAll ? '⏹ Stop' : '⚡ Load All'}
              </Button>
            )}
          </div>

          {/* Load All Progress */}
          {loadAllProgress && (
            <div className="text-center text-sm text-blue-600 mt-2 font-medium">
              {loadAllProgress}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default FeedPage;
