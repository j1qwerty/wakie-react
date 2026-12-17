import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { chatsApi, resolveWakieImageUrl } from '../../services/api';
import { ChatCard } from '../../components/chats';
import { Avatar, Button, Input, PageLoader, EmptyState, ImageModal, ScrollTopButton, FetchFromWakieIcon } from '../../components/ui';

export function ChatsPage() {
  const { refreshKey, connected, fetchStatus } = useApp();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('chats'); // 'chats' | 'images'
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);
  const [loadAllProgress, setLoadAllProgress] = useState('');
  const loadAllCancelledRef = useRef(false);
  const [chats, setChats] = useState([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const oldestStoredChatIdRef = useRef(null);

  const [imagesLoading, setImagesLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [imageTotal, setImageTotal] = useState(0);
  const [hasMoreImages, setHasMoreImages] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const pageSize = 100;

  // Debounce search input so typing filters smoothly without requiring submit
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchChats = useCallback(async (append = false, offset = 0, query = searchQuery, limitOverride = pageSize) => {
    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      const data = await chatsApi.get({
        limit: limitOverride,
        offset,
        ...(query ? { search: query } : {}),
      });
      oldestStoredChatIdRef.current = data.oldest_id || oldestStoredChatIdRef.current;
      const newChats = data.chats || [];

      if (append) {
        setChats(prev => {
          const existingIds = new Set(prev.map(c => c.chat_id));
          const unique = newChats.filter(c => !existingIds.has(c.chat_id));
          return [...prev, ...unique];
        });
      } else {
        setChats(newChats);
      }
      setTotal(data.total || 0);
      setHasMore(data.has_more || false);
    } catch (err) {
      console.error('Failed to fetch chats:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [searchQuery]);

  const fetchChatImages = useCallback(async (append = false, offset = 0, query = searchQuery) => {
    if (append) setLoadingMore(true);
    else setImagesLoading(true);

    try {
      const data = await chatsApi.getImages({
        limit: pageSize,
        offset,
        ...(query ? { search: query } : {}),
      });
      const nextImages = data.images || [];

      if (append) {
        setImages(prev => {
          const existingIds = new Set(prev.map(item => item.id));
          const unique = nextImages.filter(item => !existingIds.has(item.id));
          return [...prev, ...unique];
        });
      } else {
        setImages(nextImages);
      }
      setImageTotal(data.total || 0);
      setHasMoreImages(data.has_more || false);
    } catch (err) {
      console.error('Failed to fetch chat images:', err);
    } finally {
      setImagesLoading(false);
      setLoadingMore(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    fetchChats(false, 0, searchQuery);
    fetchChatImages(false, 0, searchQuery);
  }, [fetchChats, fetchChatImages, refreshKey, searchQuery]);

  useEffect(() => () => {
    loadAllCancelledRef.current = true;
  }, []);

  const handleChatClick = (chatId) => {
    navigate(`/chats/${chatId}`);
  };

  const handleLoadMore = () => {
    fetchChats(true, chats.length, searchQuery);
  };

  const handleLoadMoreImages = () => {
    fetchChatImages(true, images.length, searchQuery);
  };

  const handleRefreshChats = async () => {
    if (!connected || refreshing) return;
    setRefreshing(true);
    try {
      await chatsApi.fetch(null, null, pageSize);
      await new Promise(resolve => setTimeout(resolve, 1800));
      await fetchChats(false, 0, searchQuery);
    } catch (err) {
      console.error('Failed to refresh chats:', err);
    } finally {
      setRefreshing(false);
    }
  };

  const handleFetchOlder = async () => {
    if (!connected || loadingMore || loadingAll) return;
    setLoadingMore(true);
    try {
      const oldestChat = chats[chats.length - 1];
      await chatsApi.fetch(null, oldestChat?.chat_id || null, pageSize, true);
      await fetchChats(Boolean(oldestChat), oldestChat ? chats.length : 0, searchQuery);
    } catch (err) {
      console.error('Failed to fetch older chats:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleLoadAll = async () => {
    if (!connected || loadingAll) return;
    setLoadingAll(true);
    loadAllCancelledRef.current = false;
    setLoadAllProgress('Starting...');

    try {
      let cursor = oldestStoredChatIdRef.current;
      let iteration = 0;
      let totalInDb = total;
      const maxIterations = 200;

      while (iteration < maxIterations && !loadAllCancelledRef.current) {
        iteration++;
        setLoadAllProgress(`Loading batch ${iteration}... (${totalInDb} chats so far)`);
        const res = await chatsApi.fetch(null, cursor, 50, true);
        totalInDb = res.total ?? totalInDb;
        if (loadAllCancelledRef.current) break;

        await fetchChats(false, 0, searchQuery, Math.max(pageSize, totalInDb));
        setLoadAllProgress(`Loading batch ${iteration}... (${totalInDb} chats loaded)`);

        if (!res.has_more || !res.next_cursor || res.next_cursor === cursor || res.count === 0) {
          break;
        }
        cursor = res.next_cursor;
      }

      await fetchChatImages(false, 0, searchQuery);
      await fetchStatus();
      setLoadAllProgress(
        loadAllCancelledRef.current
          ? `Stopped at ${totalInDb} chats`
          : `Done! ${totalInDb} chats loaded`
      );
    } catch (err) {
      console.error('Failed to load all chats:', err);
      setLoadAllProgress('Error loading chats');
    } finally {
      setLoadingAll(false);
      setTimeout(() => setLoadAllProgress(''), 3000);
    }
  };

  const cancelLoadAll = () => {
    loadAllCancelledRef.current = true;
    setLoadAllProgress('Stopping...');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  const formatDateTime = (dateStr, createdTs) => {
    const raw = dateStr || (createdTs ? Number(createdTs) * 1000 : null);
    if (!raw) return '';
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString([], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-4">
      <div className="sticky top-16 z-20 bg-gray-50/95 backdrop-blur-sm border border-gray-200 rounded-xl px-4 py-3 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('chats')}
              className={`px-3 py-1.5 text-sm font-semibold rounded-lg transition-colors ${
                viewMode === 'chats'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
              }`}
            >
              Chats ({total})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('images')}
              className={`px-3 py-1.5 text-sm font-semibold rounded-lg transition-colors ${
                viewMode === 'images'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
              }`}
            >
              All Chat Images ({imageTotal})
            </button>
          </div>

          {connected && viewMode === 'chats' && (
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleRefreshChats}
                disabled={refreshing || loadingAll}
                title="Fetch chat list from Wakie (cloud)"
                className="px-3 py-1.5 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 inline-flex items-center gap-1.5"
              >
                <FetchFromWakieIcon className="w-4 h-4" />
                {refreshing ? 'Fetching…' : 'Fetch Chats'}
              </button>
              <button
                type="button"
                onClick={handleFetchOlder}
                disabled={loadingMore || loadingAll}
                title="Fetch older chats from Wakie (cloud)"
                className="px-3 py-1.5 text-sm font-medium rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 inline-flex items-center gap-1.5"
              >
                <FetchFromWakieIcon className="w-4 h-4" />
                {loadingMore ? 'Fetching…' : 'Fetch Older'}
              </button>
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
              {loadAllProgress && (
                <span className="text-xs sm:text-sm text-blue-700 font-medium">
                  {loadAllProgress}
                </span>
              )}
            </div>
          )}
        </div>

        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <Input
            placeholder={
              viewMode === 'images'
                ? 'Search chat images by user, caption, or message...'
                : 'Search chats by user name or message...'
            }
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="flex-1"
          />
          {searchInput && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSearchInput('');
                setSearchQuery('');
              }}
            >
              Clear
            </Button>
          )}
          <Button type="submit" variant="primary">Search</Button>
        </form>
      </div>

      {viewMode === 'chats' ? (
        loading && chats.length === 0 ? (
          <PageLoader />
        ) : chats.length === 0 ? (
          <EmptyState
            title={searchQuery ? 'No matching chats' : 'No chats found'}
            description={
              searchQuery
                ? `No chats matched "${searchQuery}". Try another keyword or clear search.`
                : 'Start tracking to collect chat data.'
            }
            icon={
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            }
          />
        ) : (
          <>
            <div className="space-y-3">
              {chats.map((chat) => (
                <ChatCard
                  key={chat.chat_id}
                  chat={chat}
                  onClick={() => handleChatClick(chat.chat_id)}
                />
              ))}
            </div>

            <div className="flex justify-center gap-2 flex-wrap">
              {hasMore && (
                <Button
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
                  variant="primary"
                  onClick={handleFetchOlder}
                  loading={loadingMore}
                  disabled={loadingAll}
                  title="Fetch older chats from Wakie (cloud)"
                >
                  <FetchFromWakieIcon className="w-4 h-4" />
                  Fetch Older
                </Button>
              )}
              {connected && (
                <Button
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
          </>
        )
      ) : imagesLoading && images.length === 0 ? (
        <PageLoader />
      ) : images.length === 0 ? (
        <EmptyState
          title={searchQuery ? 'No matching chat images' : 'No chat images cached yet'}
          description={
            searchQuery
              ? `No chat images matched "${searchQuery}".`
              : 'Open chats and fetch messages from the server to index image attachments here.'
          }
          icon={
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {images.map((img) => {
              const resolvedSrc = resolveWakieImageUrl(img.url);
              const timestampLabel = formatDateTime(img.created_at, img.created_ts);
              return (
                <div
                  key={img.id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewImage({
                        src: resolvedSrc,
                        title: img.caption || `${img.other_name || 'Chat'} — Image`,
                        subtitle: timestampLabel,
                      })
                    }
                    className="group relative aspect-square bg-gray-100 overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-400"
                    title="Click to zoom & download"
                  >
                    <img
                      src={resolvedSrc}
                      alt={img.caption || `Image from ${img.other_name || 'chat'}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform"
                    />
                    <span className="absolute bottom-1.5 right-1.5 bg-black/65 text-white text-[11px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      Zoom / Download
                    </span>
                  </button>

                  <div className="p-2.5 space-y-1 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <Avatar src={img.avatar_url} name={img.other_name} size="sm" previewable={false} />
                      <Link
                        to={`/chats/${img.chat_id}`}
                        className="font-medium text-gray-800 hover:text-blue-600 truncate"
                        title="Open conversation"
                      >
                        {img.other_name || 'Unknown'}
                      </Link>
                    </div>
                    {(img.caption || img.text) && (
                      <p className="text-gray-600 truncate">
                        {img.caption || img.text}
                      </p>
                    )}
                    <p className="text-[11px] text-gray-400 truncate">
                      {timestampLabel}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {hasMoreImages && (
            <div className="flex justify-center">
              <Button
                variant="outline"
                onClick={handleLoadMoreImages}
                loading={loadingMore}
              >
                Load More Images
              </Button>
            </div>
          )}
        </>
      )}

      <ImageModal
        isOpen={Boolean(previewImage)}
        onClose={() => setPreviewImage(null)}
        src={previewImage?.src}
        title={previewImage?.title}
        subtitle={previewImage?.subtitle}
      />
      <ScrollTopButton />
    </div>
  );
}

export default ChatsPage;
