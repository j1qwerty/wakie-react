import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { clubsApi, carouselApi, resolveWakieImageUrl } from '../../services/api';
import { Avatar, Badge, Button, EmptyState, Loader, Modal, PageLoader, RichText, ScrollTopButton, CopyButton } from '../../components/ui';

const fmtDateTime = (s) => {
  if (!s) return '—';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? String(s) : d.toLocaleString();
};

function DiscoverMiniCard({ card, onSkip, skipping }) {
  const c = card?.content || {};
  const author = c.author || {};
  const likes = c.likes || {};
  const attachments = (Array.isArray(c.attachments) ? c.attachments : []).map(resolveWakieImageUrl).filter(Boolean);
  const avatarSrc = resolveWakieImageUrl(typeof author.avatar === 'object' ? (author.avatar?.url || '') : author.avatar);

  return (
    <div className="flex-shrink-0 min-w-0 snap-start w-[calc(25%-4.5px)] sm:w-[calc(25%-9px)] bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between overflow-hidden">
      <div className="p-1.5 sm:p-3 flex items-start gap-1.5 sm:gap-2.5 border-b border-gray-100">
        <Avatar src={avatarSrc} name={author.name || 'User'} size="sm" className="sm:w-10 sm:h-10" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 flex-wrap">
            {author.id ? (
              <Link to={`/users/${author.id}`} className="font-semibold text-[11px] sm:text-xs text-gray-900 hover:text-blue-700 truncate">
                {author.name || 'Unknown'}
              </Link>
            ) : (
              <span className="font-semibold text-[11px] sm:text-xs text-gray-900 truncate">{author.name || 'Unknown'}</span>
            )}
            {author.status === 'online' && <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" title="online" />}
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-gray-400 mt-0.5">
            {author.rating && typeof author.rating.value === 'number' && (
              <span>★ {author.rating.value.toFixed(1)}</span>
            )}
            <span className="truncate">{fmtDateTime(card.created)}</span>
          </div>
        </div>
      </div>

      <div className="p-1.5 sm:p-3 flex-1 flex flex-col justify-between gap-1.5 sm:gap-2">
        <div className="text-[11px] sm:text-xs text-gray-800 whitespace-pre-wrap line-clamp-3 sm:line-clamp-4 break-words">
          <RichText text={c.text || ''} />
        </div>
        {attachments.length > 0 && (
          <img src={attachments[0]} alt="attachment" className="rounded-lg max-h-20 sm:max-h-28 w-full object-cover" loading="lazy" />
        )}
        <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-gray-500">
          <span>❤️ {likes.count || 0}</span>
          <span>💬 {c.comments_count ?? 0}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1 px-1.5 py-1.5 sm:px-3 sm:py-2 bg-gray-50 border-t border-gray-100">
        <Link
          to={`/topic/${c.id}`}
          className="px-1.5 sm:px-2 py-0.5 sm:py-1 rounded border border-gray-300 bg-white text-[10px] sm:text-[11px] font-medium text-gray-700 hover:bg-gray-100 truncate"
        >
          Open
        </Link>
        <Button size="sm" variant="danger" loading={skipping} onClick={onSkip} title="Skip & remove card" className="!px-1.5 sm:!px-2.5 !py-0.5 sm:!py-1 !text-[10px] sm:!text-xs">
          <span className="sm:hidden">✕</span>
          <span className="hidden sm:inline">✕ Skip</span>
        </Button>
      </div>
    </div>
  );
}

export function ClubsPage() {
  const { connected, refreshKey } = useApp();
  const [loading, setLoading] = useState(true);
  const [clubs, setClubs] = useState([]);
  const [error, setError] = useState('');
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // Discover carousel row state (4 cards per row, horizontal scroll)
  const [discoverCards, setDiscoverCards] = useState([]);
  const [discoverLoading, setDiscoverLoading] = useState(true);
  const [discoverError, setDiscoverError] = useState('');
  const [skippingCardId, setSkippingCardId] = useState(null);
  const discoverRowRef = useRef(null);

  const loadDiscover = useCallback(async () => {
    setDiscoverLoading(true);
    setDiscoverError('');
    try {
      const res = await carouselApi.load();
      setDiscoverCards(res.cards || []);
    } catch (e) {
      setDiscoverError(e.message || 'Failed to load discover cards');
    } finally {
      setDiscoverLoading(false);
    }
  }, []);

  const loadClubs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await clubsApi.list();
      setClubs(res.clubs || []);
    } catch (e) {
      setError(e.message || 'Failed to load clubs');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadClubs();
    loadDiscover();
  }, [loadClubs, loadDiscover, refreshKey]);

  const handleSkipDiscover = async (card) => {
    const cid = card?.content?.id;
    if (!cid) return;
    setSkippingCardId(cid);
    try {
      await carouselApi.next(cid, 'topic', 'card_removed');
    } catch {}
    setDiscoverCards((prev) => prev.filter((item) => item?.content?.id !== cid));
    setSkippingCardId(null);
  };

  const scrollDiscoverRow = (direction) => {
    const el = discoverRowRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.9);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const openDetail = async (clubId) => {
    setDetailLoading(true);
    setDetail(null);
    try {
      const res = await clubsApi.detail(clubId);
      setDetail(res);
    } catch (e) {
      setError(e.message || 'Failed to load club detail');
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Discover Carousel Row (4 cards at a time, horizontal scroll) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Discover</h2>
            <p className="text-xs text-gray-500">Scroll horizontally to browse discovery cards.</p>
          </div>
          <div className="flex items-center gap-1.5">
            {discoverCards.length > 0 && (
              <>
                <Button size="sm" variant="outline" onClick={() => scrollDiscoverRow(-1)} title="Scroll left">‹</Button>
                <Button size="sm" variant="outline" onClick={() => scrollDiscoverRow(1)} title="Scroll right">›</Button>
              </>
            )}
            <Button size="sm" variant="ghost" onClick={loadDiscover} loading={discoverLoading}>↻ Refresh</Button>
          </div>
        </div>

        {discoverError && (
          <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {discoverError} {connected ? '' : '(connect to Wakie to load Discover cards)'}
          </div>
        )}

        {discoverLoading ? (
          <div className="p-4 flex justify-center bg-white rounded-xl border border-gray-200"><Loader /></div>
        ) : discoverCards.length === 0 ? (
          <div className="text-xs text-gray-500 bg-white rounded-xl border border-gray-200 px-4 py-4">
            {connected ? 'No discover cards returned right now.' : 'Connect to Wakie to browse Discover cards.'}
          </div>
        ) : (
          <div
            ref={discoverRowRef}
            className="flex gap-1.5 sm:gap-3 overflow-x-auto pb-2 snap-x snap-mandatory"
          >
            {discoverCards.map((card, i) => (
              <DiscoverMiniCard
                key={card?.content?.id || i}
                card={card}
                skipping={skippingCardId === card?.content?.id}
                onSkip={() => handleSkipDiscover(card)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Clubs Section */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Clubs</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Live clubs list from Wakie (<code>club.get_unified_clubs_list</code>). Your clubs and browsable clubs; detail via <code>club.get</code>.
          </p>
        </div>
        <Button size="sm" variant="ghost" onClick={loadClubs}>↻ Refresh</Button>
      </div>

      {error && (
        <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</div>
      )}

      {loading ? (
        <PageLoader />
      ) : clubs.length === 0 ? (
        <EmptyState
          title="No clubs loaded"
          description={connected ? 'Wakie returned no clubs.' : 'Connect to Wakie to browse clubs (this list is live-only).'}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {clubs.map((c) => (
            <div
              key={c.id}
              onClick={() => openDetail(c.id)}
              className="bg-white rounded-lg border border-gray-200 p-3.5 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-gray-900 truncate">{c.title || 'Untitled club'}</span>
                <Badge variant={c.type === 'private' ? 'warning' : 'success'} size="sm">{c.type || 'public'}</Badge>
                {c.category === 'my_club' && <Badge variant="primary" size="sm">My club</Badge>}
                {c.is_air_started && <Badge variant="info" size="sm">🔴 Live air</Badge>}
              </div>
              {c.question && <p className="text-[11px] text-gray-500 mt-0.5 truncate">Join question: {c.question}</p>}
              <div className="flex items-center gap-3 text-xs text-gray-600 mt-1.5">
                <span>👥 {c.stats?.members ?? 0} members</span>
                <span>★ {c.stats?.favers ?? 0} favers</span>
                {c.owner_name && <span className="truncate">👑 {c.owner_name}</span>}
              </div>
              <p className="text-[11px] text-gray-400 mt-1">Updated {fmtDateTime(c.updated)}</p>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={Boolean(detail || detailLoading)}
        onClose={() => { setDetail(null); setDetailLoading(false); }}
        title={detail?.club?.title || 'Club detail'}
      >
        {detailLoading ? (
          <div className="p-6 flex justify-center"><Loader /></div>
        ) : detail?.club ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={detail.club.type === 'private' ? 'warning' : 'success'} size="sm">{detail.club.type}</Badge>
              <span className="text-xs text-gray-600">👥 {detail.club.stats?.members ?? 0} members · ★ {detail.club.stats?.favers ?? 0} favers</span>
              {detail.club.owner_name && <span className="text-xs text-gray-600">👑 {detail.club.owner_name}</span>}
            </div>
            {detail.club.about && <p className="text-sm text-gray-700 whitespace-pre-wrap">{detail.club.about}</p>}
            {detail.club.rules && <p className="text-xs text-gray-600 whitespace-pre-wrap">📜 {detail.club.rules}</p>}
            {detail.club.question && <p className="text-xs text-indigo-700">Join question: {detail.club.question}</p>}
            <div className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
              <span className="truncate">ID: {detail.club.id}</span>
              <CopyButton value={detail.club.id} title="Copy club ID" />
            </div>
            {Array.isArray(detail.club_chats) && detail.club_chats.length > 0 && (
              <div>
                <div className="text-xs font-medium text-gray-600 mb-1">Club chats ({detail.club_chats.length})</div>
                <div className="space-y-1">
                  {detail.club_chats.slice(0, 10).map((cc, i) => (
                    <div key={cc.id || i} className="text-xs text-gray-700 bg-gray-50 border border-gray-100 rounded px-2 py-1">
                      {cc.title || cc.name || `Chat ${i + 1}`}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <a
              href={`https://wakie.com/club/${detail.club.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 text-xs font-medium text-blue-700 hover:bg-blue-100"
            >
              Open club externally
            </a>
          </div>
        ) : (
          <p className="text-sm text-gray-500">Club detail unavailable.</p>
        )}
      </Modal>

      <ScrollTopButton />
    </div>
  );
}

export default ClubsPage;
