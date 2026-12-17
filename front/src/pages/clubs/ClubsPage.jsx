import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { clubsApi, carouselApi, resolveWakieImageUrl, topicsApi } from '../../services/api';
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

  // #15 club members (club.member.get_list) + join/leave + live air state
  const [members, setMembers] = useState([]);
  const [membersLoading, setMembersLoading] = useState(false);
  const [membersError, setMembersError] = useState('');
  const [membersCursor, setMembersCursor] = useState(null);
  const [membersHasMore, setMembersHasMore] = useState(false);
  const [joinBusy, setJoinBusy] = useState(false);
  const [joinNote, setJoinNote] = useState('');
  const [airState, setAirState] = useState(null);

  // Live airs row (club.get_discovery_airs_list)
  const [liveAirs, setLiveAirs] = useState([]);
  const [liveAirsLoading, setLiveAirsLoading] = useState(false);

  const loadLiveAirs = useCallback(async () => {
    if (!connected) return;
    setLiveAirsLoading(true);
    try {
      const res = await clubsApi.airs();
      setLiveAirs(res.airs || []);
    } catch {
      setLiveAirs([]);
    } finally {
      setLiveAirsLoading(false);
    }
  }, [connected]);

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
    loadLiveAirs();
  }, [loadClubs, loadDiscover, loadLiveAirs, refreshKey]);

  const loadMembers = useCallback(async (clubId, { append = false } = {}) => {
    if (!clubId) return;
    setMembersLoading(true);
    setMembersError('');
    try {
      const cursor = append ? membersCursor : null;
      const res = await clubsApi.members(clubId, cursor, 20);
      const list = res.members || [];
      setMembers((prev) => (append ? [...prev, ...list] : list));
      setMembersCursor(res.next_cursor || null);
      setMembersHasMore(Boolean(res.has_more && res.next_cursor));
    } catch (e) {
      setMembersError(e.message || 'Failed to load members');
      if (!append) setMembers([]);
    } finally {
      setMembersLoading(false);
    }
  }, [membersCursor]);

  const handleJoinLeave = async (club) => {
    if (!club || joinBusy) return;
    const isMember = ['member', 'member_accepted', 'moderator', 'admin', 'owner'].includes(String(club.user_club?.status || '').toLowerCase());
    const wantsJoin = !isMember;
    let answer = null;
    if (wantsJoin && club.question) {
      answer = window.prompt(`This club has a join question:\n"${club.question}"\n\nYour answer:`);
      if (answer === null) return;
    }
    setJoinBusy(true);
    setJoinNote('');
    try {
      const res = wantsJoin ? await clubsApi.join(club.id, answer) : await clubsApi.leave(club.id);
      if (res?.ok === false) {
        setJoinNote(res.message || res.error || 'Action failed');
      } else {
        setJoinNote(wantsJoin ? 'Join request sent!' : 'Left the club.');
        const fresh = await clubsApi.detail(club.id);
        setDetail((prev) => ({ ...prev, club: { ...(prev?.club || {}), ...fresh.club }, club_chats: fresh.club_chats ?? prev?.club_chats }));
      }
      setTimeout(() => setJoinNote(''), 4000);
    } catch (e) {
      setJoinNote(e.message || 'Action failed');
    } finally {
      setJoinBusy(false);
    }
  };

  const loadAirState = useCallback(async (clubId) => {
    try {
      const res = await clubsApi.airState(clubId);
      setAirState(res.air || null);
    } catch {
      setAirState(null);
    }
  }, []);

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
    setMembers([]);
    setMembersCursor(null);
    setMembersHasMore(false);
    setMembersError('');
    setAirState(null);
    setJoinNote('');
    try {
      const res = await clubsApi.detail(clubId);
      setDetail(res);
      loadMembers(clubId).catch(() => {});
      loadAirState(clubId).catch(() => {});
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

      {/* Live Club Airs (#15: club.get_discovery_airs_list) */}
      {connected && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="text-lg font-bold text-gray-800">🔴 Live Club Airs</h2>
              <p className="text-xs text-gray-500">Voice rooms live right now on Wakie.</p>
            </div>
            <Button size="sm" variant="ghost" onClick={loadLiveAirs} loading={liveAirsLoading}>↻ Refresh</Button>
          </div>
          {liveAirsLoading ? (
            <div className="p-4 flex justify-center bg-white rounded-xl border border-gray-200"><Loader /></div>
          ) : liveAirs.length === 0 ? (
            <div className="text-xs text-gray-500 bg-white rounded-xl border border-gray-200 px-4 py-3">
              No live airs right now.
            </div>
          ) : (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {liveAirs.map((c) => (
                <div
                  key={c.id}
                  onClick={() => openDetail(c.id)}
                  className="flex-shrink-0 w-56 bg-white rounded-xl border border-red-200 p-3 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse shrink-0" />
                    <span className="font-semibold text-sm text-gray-900 truncate">{c.title || 'Untitled club'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-600 mt-1.5">
                    <span>🎙 {c.air_speakers ?? 0} speaking</span>
                    <span>👥 {c.air_participants ?? 0}</span>
                  </div>
                  {c.avatars && Array.isArray(c.avatars) && c.avatars.length > 0 && (
                    <div className="flex -space-x-1.5 mt-1.5">
                      {c.avatars.slice(0, 5).map((av, i) => (
                        <img
                          key={i}
                          src={resolveWakieImageUrl(typeof av === 'string' ? av : (av.url || ''))}
                          alt="air participant"
                          className="w-5 h-5 rounded-full border border-white object-cover"
                          loading="lazy"
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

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
              {detail.club.is_air_started && <Badge variant="danger" size="sm">🔴 Live air</Badge>}
              {detail.club.user_club?.status && (
                <Badge variant="info" size="sm">You: {detail.club.user_club.status}{detail.club.user_club.roles ? ` (${detail.club.user_club.roles})` : ''}</Badge>
              )}
            </div>

            {connected && (
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  size="sm"
                  variant={['member', 'member_accepted', 'moderator', 'admin', 'owner'].includes(String(detail.club.user_club?.status || '').toLowerCase()) ? 'danger' : 'primary'}
                  onClick={() => handleJoinLeave(detail.club)}
                  loading={joinBusy}
                  title={['member', 'member_accepted', 'moderator', 'admin', 'owner'].includes(String(detail.club.user_club?.status || '').toLowerCase())
                    ? 'Leave this club on Wakie (club.member.remove)'
                    : 'Join this club or send a join request (club.member.request)'}
                >
                  {['member', 'member_accepted', 'moderator', 'admin', 'owner'].includes(String(detail.club.user_club?.status || '').toLowerCase()) ? 'Leave club' : '➕ Join club'}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    const msgId = window.prompt('Report a club chat message to Wakie moderators.\nEnter the message ID to report (from club chat):', '');
                    if (!msgId) return;
                    try {
                      await topicsApi.reportClubChatMessage(detail.club.id, msgId.trim(), 'other', 'Club chat message reported from WakeUp app');
                      window.alert('Club chat message reported to Wakie.');
                    } catch (e) { window.alert(e.message || 'Report failed.'); }
                  }}
                  title="Report a club chat message to Wakie moderators (club.chat.complaint)"
                >
                  ⚑ Report chat message
                </Button>
                {joinNote && <span className="text-xs text-blue-700 font-medium">{joinNote}</span>}
              </div>
            )}

            {airState && (
              <div className="text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-red-800">
                <span className="font-semibold">🎙 Air state:</span>{' '}
                {airState.is_air_started || airState.air ? 'Live now' : 'Not live'}
                {airState.air?.participants ? ` · 👥 ${airState.air.participants}` : ''}
                {airState.air?.speakers ? ` · 🎙 ${airState.air.speakers} speaking` : ''}
                {airState.potential !== undefined ? ` · potential ${airState.potential}` : ''}
                {airState.can_listen === false ? ' · listen blocked' : ''}
              </div>
            )}

            {detail.club.about && <p className="text-sm text-gray-700 whitespace-pre-wrap">{detail.club.about}</p>}
            {detail.club.rules && <p className="text-xs text-gray-600 whitespace-pre-wrap">📜 {detail.club.rules}</p>}
            {detail.club.question && <p className="text-xs text-indigo-700">Join question: {detail.club.question}</p>}
            <div className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
              <span className="truncate">ID: {detail.club.id}</span>
              <CopyButton value={detail.club.id} title="Copy club ID" />
            </div>

            {/* #15 Members (club.member.get_list) */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="text-xs font-medium text-gray-600">Members ({members.length}{membersHasMore ? '+' : ''})</div>
                <div className="flex items-center gap-1.5">
                  {membersError && <span className="text-[11px] text-red-600">{membersError}</span>}
                  <button
                    type="button"
                    onClick={() => loadMembers(detail.club.id)}
                    className="text-[11px] text-blue-600 hover:underline cursor-pointer"
                  >
                    Reload
                  </button>
                </div>
              </div>
              {membersLoading && members.length === 0 ? (
                <div className="py-3 flex justify-center"><Loader /></div>
              ) : members.length === 0 ? (
                <p className="text-[11px] text-gray-400">{membersError || 'No members loaded (club.member.get_list needs a live connection).'}</p>
              ) : (
                <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                  {members.map((m, i) => {
                    const u = m.user || {};
                    const uc = m.user_club || {};
                    const avatarSrc = typeof u.avatar === 'string' ? u.avatar.replace('{size}', '80') : '';
                    return (
                      <div key={m.id || i} className="flex items-center gap-2 text-xs bg-gray-50 border border-gray-100 rounded px-2 py-1.5">
                        {avatarSrc ? (
                          <img src={avatarSrc} alt={u.name || 'member'} className="w-5 h-5 rounded-full object-cover" loading="lazy" />
                        ) : (
                          <span className="w-5 h-5 rounded-full bg-gray-200" />
                        )}
                        {u.id ? (
                          <Link to={`/users/${u.id}`} className="font-medium text-gray-800 hover:text-blue-600 truncate flex-1">{u.name || 'Unknown'}</Link>
                        ) : (
                          <span className="font-medium text-gray-800 truncate flex-1">{u.name || 'Unknown'}</span>
                        )}
                        {uc.status && <Badge variant={uc.status === 'owner' ? 'primary' : 'default'} size="sm">{uc.status}</Badge>}
                        {Array.isArray(uc.roles) && uc.roles.length > 0 && (
                          <span className="text-[10px] text-gray-500 truncate max-w-[90px]">{uc.roles.join(', ')}</span>
                        )}
                      </div>
                    );
                  })}
                  {membersHasMore && (
                    <button
                      type="button"
                      onClick={() => loadMembers(detail.club.id, { append: true })}
                      disabled={membersLoading}
                      className="w-full text-[11px] text-blue-600 hover:underline py-1 cursor-pointer disabled:opacity-50"
                    >
                      {membersLoading ? 'Loading…' : 'Load more members'}
                    </button>
                  )}
                </div>
              )}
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
