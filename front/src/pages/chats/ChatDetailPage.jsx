import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { chatsApi, profileApi, resolveWakieImageUrl, usersBlockApi } from '../../services/api';
import { Avatar, Button, Card, CopyButton, Input, PageLoader, EmptyState, ImageModal, ScrollTopButton, JumpToLatestButton } from '../../components/ui';
import { MessageBubble } from '../../components/chats';

export function ChatDetailPage() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const { refreshKey, connected, fetchStatus } = useApp();
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);
  const [loadAllProgress, setLoadAllProgress] = useState('');
  const loadAllCancelledRef = useRef(false);
  const [chat, setChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [totalMessages, setTotalMessages] = useState(0);
  const [chatImages, setChatImages] = useState([]);
  const [chatImagesTotal, setChatImagesTotal] = useState(0);
  const [hasMoreImages, setHasMoreImages] = useState(false);
  const [loadingMoreImages, setLoadingMoreImages] = useState(false);
  const imagesOffsetRef = useRef(0);
  const [viewMode, setViewMode] = useState('messages'); // 'messages' | 'images'
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewImage, setPreviewImage] = useState(null);
  const [selfUserId, setSelfUserId] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const pageSize = 50;
  const displayLimitRef = useRef(pageSize);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    loadAllCancelledRef.current = true;
    setLoadingAll(false);
    setLoadAllProgress('');
    displayLimitRef.current = pageSize;
    setSearchInput('');
    setSearchQuery('');
    setViewMode('messages');
  }, [chatId]);

  useEffect(() => () => {
    loadAllCancelledRef.current = true;
  }, []);

  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const initialFetchedChatRef = useRef(null);

  const fetchChatData = useCallback(async (append = false, offset = 0) => {
    if (!chatId) return;

    if (append && offset > 0) setLoadingMore(true);

    try {
      // Remember scroll position from bottom before prepending older messages
      let scrollFromBottom = 0;
      const shouldPreserveScroll = append && offset > 0 && scrollContainerRef.current;
      if (shouldPreserveScroll) {
        const container = scrollContainerRef.current;
        scrollFromBottom = container.scrollHeight - container.scrollTop;
      }

      const [msgData, imgData, chatsData, profileData] = await Promise.all([
        chatsApi.getMessages(chatId, {
          limit: offset === 0 ? displayLimitRef.current : pageSize,
          offset,
          ...(searchQuery ? { search: searchQuery } : {}),
        }),
        chatsApi.getImages({
          chat_id: chatId,
          limit: 200,
          ...(searchQuery ? { search: searchQuery } : {}),
        }),
        chatsApi.get({ limit: 200 }),
        profileApi.get().catch(() => null),
      ]);

      setChatImages(imgData?.images || []);
      setChatImagesTotal(imgData?.total || 0);
      setHasMoreImages(Boolean(imgData?.has_more));
      imagesOffsetRef.current = 200;

      const msgs = msgData.messages || [];
      setTotalMessages(msgData.total || msgs.length);

      if (append) {
        setMessages(prev => {
          const merged = new Map(prev.map(m => [m.message_id, m]));
          let changed = false;
          for (const msg of msgs) {
            const existing = merged.get(msg.message_id);
            const nextAttLen = Array.isArray(msg.attachments) ? msg.attachments.length : 0;
            const prevAttLen = Array.isArray(existing?.attachments) ? existing.attachments.length : 0;
            if (!existing || existing.text !== msg.text || nextAttLen !== prevAttLen) {
              merged.set(msg.message_id, existing ? { ...existing, ...msg } : msg);
              changed = true;
            }
          }
          if (!changed && offset === 0) return prev;
          return Array.from(merged.values()).sort(
            (a, b) => (Number(a.created_ts) || 0) - (Number(b.created_ts) || 0)
          );
        });
      } else {
        setMessages(
          [...msgs].sort((a, b) => (Number(a.created_ts) || 0) - (Number(b.created_ts) || 0))
        );
      }

      if (offset > 0 || !append) {
        setHasMore(msgData.has_more || false);
      }

      const foundChat = (chatsData.chats || []).find(c => c.chat_id === chatId);
      setChat(foundChat);

      const profileSelfId = profileData?.profile?.user_id || profileData?.user_id || null;
      if (profileSelfId) {
        setSelfUserId(profileSelfId);
      } else if (foundChat?.other_user_id) {
        const selfMsg = msgs.find(m => m.sender_id && m.sender_id !== foundChat.other_user_id);
        if (selfMsg) setSelfUserId(selfMsg.sender_id);
      }

      // Restore scroll position when loading older messages, or scroll to bottom on first load
      if (shouldPreserveScroll) {
        requestAnimationFrame(() => {
          const container = scrollContainerRef.current;
          if (container) {
            container.scrollTop = container.scrollHeight - scrollFromBottom;
          }
        });
      } else if (!append) {
        requestAnimationFrame(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
        });
      }
    } catch (err) {
      console.error('Failed to fetch chat:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [chatId, searchQuery]);

  // Initial load + one-time WS message sync per chatId (or upon reconnect)
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchChatData(false, 0);

    if (connected && initialFetchedChatRef.current !== chatId) {
      initialFetchedChatRef.current = chatId;
      chatsApi.loadMessages(chatId, null, pageSize)
        .then(() => new Promise(resolve => setTimeout(resolve, 1800)))
        .then(() => {
          if (!cancelled) return fetchChatData(true, 0);
        })
        .catch(err => console.error('Failed triggering loadMessages:', err));
    }

    return () => {
      cancelled = true;
    };
  }, [chatId, connected, fetchChatData]);

  // Periodic background DB merge without overwriting scrolled-up history or spamming WS
  useEffect(() => {
    if (refreshKey > 0) {
      fetchChatData(true, 0);
    }
  }, [refreshKey, fetchChatData]);

  const handleLoadMoreDB = () => {
    fetchChatData(true, messages.length);
  };

  const handleFetchOlderServer = async () => {
    if (!connected || loadingMore || loadingAll) return;
    setLoadingMore(true);
    try {
      const oldestMsg = messages[0];
      await chatsApi.loadMessages(chatId, oldestMsg?.message_id || null, pageSize, true);
      await fetchChatData(true, oldestMsg ? messages.length : 0);
    } catch (err) {
      console.error('Failed to fetch older chat messages:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleLoadAllMessages = async () => {
    if (!connected || loadingAll || !chatId) return;
    setLoadingAll(true);
    loadAllCancelledRef.current = false;
    setLoadAllProgress('Starting...');

    try {
      let cursor = null;
      let iteration = 0;
      let totalInDb = totalMessages;
      const maxIterations = 400;

      while (iteration < maxIterations && !loadAllCancelledRef.current) {
        iteration++;
        setLoadAllProgress(`Loading batch ${iteration}... (${totalInDb} messages so far)`);
        const res = await chatsApi.loadMessages(chatId, cursor, 50, true);
        totalInDb = res.total ?? totalInDb;
        if (loadAllCancelledRef.current) break;

        displayLimitRef.current = Math.max(displayLimitRef.current, totalInDb, pageSize);
        await fetchChatData(true, 0);
        setLoadAllProgress(`Loading batch ${iteration}... (${totalInDb} messages loaded)`);

        if (!res.has_more || !res.next_cursor || res.next_cursor === cursor || res.count === 0) {
          break;
        }
        cursor = res.next_cursor;
      }

      if (totalInDb > 0) {
        displayLimitRef.current = Math.max(displayLimitRef.current, totalInDb);
        await fetchChatData(true, 0);
      }
      await fetchStatus();
      setLoadAllProgress(
        loadAllCancelledRef.current
          ? `Stopped at ${totalInDb} messages`
          : `Done! Full chat loaded (${totalInDb} messages)`
      );
    } catch (err) {
      console.error('Failed to load full chat:', err);
      setLoadAllProgress('Error loading full chat');
    } finally {
      setLoadingAll(false);
      setTimeout(() => setLoadAllProgress(''), 4000);
    }
  };

  const cancelLoadAllMessages = () => {
    loadAllCancelledRef.current = true;
    setLoadAllProgress('Stopping...');
  };

  const handleLoadMoreImages = async () => {
    if (!chatId || loadingMoreImages || !hasMoreImages) return;
    setLoadingMoreImages(true);
    try {
      const nextOffset = imagesOffsetRef.current;
      const imgData = await chatsApi.getImages({
        chat_id: chatId,
        limit: 200,
        offset: nextOffset,
        ...(searchQuery ? { search: searchQuery } : {}),
      });
      imagesOffsetRef.current = nextOffset + 200;
      setChatImages(prev => {
        const seen = new Set(prev.map(i => i.id));
        const extra = (imgData?.images || []).filter(i => !seen.has(i.id));
        return [...prev, ...extra];
      });
      setHasMoreImages(Boolean(imgData?.has_more));
    } catch (err) {
      console.error('Failed to load more chat images:', err);
    } finally {
      setLoadingMoreImages(false);
    }
  };

  const formatImageDateTime = (dateStr, createdTs) => {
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

  if (loading && messages.length === 0 && !searchQuery) {
    return <PageLoader />;
  }

  if (!chat && messages.length === 0 && !searchQuery) {
    return (
      <EmptyState
        title="Chat not found"
        description="The chat you're looking for doesn't exist."
        action={<Button onClick={() => navigate('/chats')}>Back to Chats</Button>}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" onClick={() => navigate('/chats')}>
          ← Back to Chats
        </Button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('messages')}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              viewMode === 'messages'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Messages
          </button>
          <button
            type="button"
            onClick={() => setViewMode('images')}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              viewMode === 'images'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            🖼️ Media ({chatImagesTotal})
          </button>
        </div>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar src={chat?.avatar_url} name={chat?.other_name} size="lg" />
            <div>
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <span>{chat?.other_name || 'Unknown'}</span>
                {chat?.other_name && (
                  <CopyButton value={chat.other_name} title={`Copy username: ${chat.other_name}`} />
                )}
              </h2>
              {chat?.updated_at && (
                <p className="text-xs text-gray-500">
                  Last activity: {new Date(chat.updated_at).toLocaleString()}
                </p>
              )}
              <p className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
                <span className="truncate">Chat ID: {chatId}</span>
                <CopyButton value={chatId} title={`Copy chat ID: ${chatId}`} />
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={async () => {
                try { await chatsApi.markRead(chatId); window.alert('Chat marked as read on Wakie.'); }
                catch (e) { window.alert(e.message || 'Failed to mark read.'); }
              }}
              className="px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
              title="Send read receipt to Wakie (chat.mark_read)"
            >
              ✓ Mark read
            </button>
            <button
              type="button"
              onClick={async () => {
                if (!window.confirm('Hide this thread on Wakie? Your local message history is kept.')) return;
                try { await chatsApi.hideThread(chatId); window.alert('Thread hidden on Wakie.'); }
                catch (e) { window.alert(e.message || 'Failed to hide thread.'); }
              }}
              className="px-2.5 py-1.5 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer"
              title="Hide thread on Wakie (chat.hide) — local history is kept"
            >
              🚫 Hide thread
            </button>
          </div>
          <div className="flex items-center gap-2 sm:w-80">
            <Input
              placeholder={viewMode === 'images' ? 'Search images in chat...' : 'Search messages in chat...'}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="flex-1"
            />
            {searchInput && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setSearchInput('');
                  setSearchQuery('');
                }}
              >
                Clear
              </Button>
            )}
          </div>
        </div>
      </Card>

      {viewMode === 'images' ? (
        <div className="p-4 bg-white rounded-lg shadow border border-gray-200">
          {chatImages.length === 0 ? (
            <EmptyState
              title={searchQuery ? 'No matching images' : 'No images in this chat'}
              description={
                searchQuery
                  ? `No images matched "${searchQuery}".`
                  : 'Fetch older messages from server to check earlier history for shared images.'
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {chatImages.map((img) => {
                  const resolvedSrc = resolveWakieImageUrl(img.url);
                  const timestampLabel = formatImageDateTime(img.created_at, img.created_ts);
                  const isOwnImg = selfUserId ? img.sender_id === selfUserId : img.sender_id !== chat?.other_user_id;
                  const senderLabel = isOwnImg ? 'You' : (chat?.other_name || img.other_name || 'Them');
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() =>
                        setPreviewImage({
                          src: resolvedSrc,
                          title: img.caption || `${chat?.other_name || 'Chat'} — Image`,
                          subtitle: [senderLabel, timestampLabel].filter(Boolean).join(' • '),
                        })
                      }
                      className="group relative aspect-square rounded-lg border border-gray-200 bg-gray-100 overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-blue-400"
                      title="Click to zoom & download"
                    >
                      <img
                        src={resolvedSrc}
                        alt={img.caption || 'Chat image'}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform"
                      />
                      <span
                        className={`absolute top-1.5 left-1.5 text-[10px] font-medium px-1.5 py-0.5 rounded ${
                          isOwnImg ? 'bg-blue-600/85 text-white' : 'bg-black/65 text-white'
                        }`}
                      >
                        {senderLabel}
                      </span>
                      <span className="absolute bottom-1.5 left-1.5 right-1.5 bg-black/65 text-white text-[11px] px-2 py-0.5 rounded truncate">
                        {timestampLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
              {hasMoreImages && (
                <div className="mt-4 flex justify-center">
                  <Button variant="outline" size="sm" onClick={handleLoadMoreImages} loading={loadingMoreImages}>
                    Load More Media
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        <div
          ref={scrollContainerRef}
          className="h-[500px] overflow-y-auto flex flex-col px-4 pb-4 bg-gray-50 rounded-lg shadow"
        >
          <div className="sticky top-0 z-10 flex flex-wrap items-center justify-center gap-2 -mx-4 px-4 pt-3 pb-2.5 mb-4 bg-gray-50 border-b border-gray-200">
            {hasMore && (
              <Button variant="outline" size="sm" onClick={handleLoadMoreDB} loading={loadingMore} disabled={loadingAll}>
                Load Older from DB
              </Button>
            )}
            {connected && !searchQuery && (
              <Button variant="primary" size="sm" onClick={handleFetchOlderServer} loading={loadingMore} disabled={loadingAll}>
                {messages.length > 0 ? 'Fetch Older from Server' : 'Fetch Messages from Server'}
              </Button>
            )}
            {connected && !searchQuery && (
              <Button
                size="sm"
                variant={loadingAll ? 'danger' : 'secondary'}
                onClick={loadingAll ? cancelLoadAllMessages : handleLoadAllMessages}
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
            <span className="text-xs text-gray-500">
              {messages.length}/{totalMessages || messages.length} messages
            </span>
            {loadAllProgress && (
              <span className="text-xs font-medium text-blue-700">
                {loadAllProgress}
              </span>
            )}
          </div>

          {messages.length === 0 && !loading ? (
            <EmptyState
              title={searchQuery ? 'No matching messages' : 'No messages'}
              description={searchQuery ? `No messages matched "${searchQuery}".` : 'No messages found in this chat.'}
            />
          ) : (
            <div className="flex flex-col space-y-4">
              {messages.map((msg, index) => {
                const prevMsg = messages[index - 1];
                const showAvatar = !prevMsg || prevMsg.sender_id !== msg.sender_id;
                const isOwn = selfUserId ? msg.sender_id === selfUserId : msg.sender_id !== chat?.other_user_id;

                return (
                  <MessageBubble
                    key={msg.message_id}
                    message={msg}
                    isOwn={isOwn}
                    showAvatar={showAvatar}
                    avatarUrl={chat?.avatar_url}
                    otherName={chat?.other_name}
                  />
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      )}

      <ImageModal
        isOpen={Boolean(previewImage)}
        onClose={() => setPreviewImage(null)}
        src={previewImage?.src}
        title={previewImage?.title}
        subtitle={previewImage?.subtitle}
      />

      {/* Floating navigation for long "Load All" chats (#30) */}
      <JumpToLatestButton targetRef={messagesEndRef} />
      <ScrollTopButton />
    </div>
  );
}

export default ChatDetailPage;
