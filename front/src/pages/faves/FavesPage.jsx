import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { favesApi } from '../../services/api';
import { Avatar, Badge, Button, Card, EmptyState, Input, PageLoader, Tabs, FavoriteStarButton, WatchEyeButton, ScrollTopButton, FetchFromWakieIcon} from '../../components/ui';

const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? String(dateStr) : d.toLocaleString();
};

const languageLabel = (langs) => {
  if (!Array.isArray(langs) || langs.length === 0) return '';
  return langs
    .map((l) => l.title_en || l.title || l.code)
    .filter(Boolean)
    .slice(0, 3)
    .join(', ');
};

export function FavesPage({ embedded = false } = {}) {
  const { connected, refreshKey, fetchStatus } = useApp();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [direction, setDirection] = useState('received'); // 'received' | 'sent' | 'history'
  const [faves, setFaves] = useState([]);
  const [rawCounts, setRawCounts] = useState({ my_faves: 0, faved_me: 0 });
  const [events, setEvents] = useState([]);
  const [eventStats, setEventStats] = useState({ total: 0, received_faved: 0, received_unfaved: 0, sent_faved: 0, sent_unfaved: 0 });
  const [eventFilter, setEventFilter] = useState('all'); // 'all' | 'received_unfaved' | 'received_faved' | 'sent_unfaved' | 'sent_faved'
  const [search, setSearch] = useState('');
  const [statusNote, setStatusNote] = useState('');

  const fetchFaves = useCallback(async () => {
    try {
      const [data, evData] = await Promise.all([
        favesApi.get(),
        favesApi.getEvents({ limit: 200 }),
      ]);
      setFaves(data.faves || []);
      setRawCounts(data.counts || { my_faves: 0, faved_me: 0 });
      setEvents(evData.events || []);
      setEventStats(evData.stats || data.event_stats || { total: 0, received_faved: 0, received_unfaved: 0, sent_faved: 0, sent_unfaved: 0 });
    } catch (err) {
      console.error('Failed to fetch faves:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFaves();
  }, [fetchFaves, refreshKey]);

  const handleSyncFaves = async () => {
    if (!connected) return;
    setSyncing(true);
    setStatusNote('');
    try {
      await favesApi.load();
      // Faves arrive across multiple WS pages; poll until both lists settle.
      let prev = null;
      for (let i = 0; i < 25; i++) {
        await new Promise((r) => setTimeout(r, 700));
        const data = await favesApi.get();
        const counts = data.counts || {};
        const sig = `${counts.my_faves}:${counts.faved_me}`;
        if (prev && sig === prev) break;
        prev = sig;
        setFaves(data.faves || []);
        setRawCounts(counts);
      }
      await fetchFaves();
      await fetchStatus();
      setStatusNote('Faves synced from Wakie');
      setTimeout(() => setStatusNote(''), 3000);
    } catch (err) {
      console.error('Failed to sync faves:', err);
      setStatusNote('Failed to sync faves from Wakie');
    } finally {
      setSyncing(false);
    }
  };

  const received = useMemo(() => faves.filter((f) => f.direction === 'received'), [faves]);
  const sent = useMemo(() => faves.filter((f) => f.direction === 'sent'), [faves]);
  const incomingRequests = useMemo(() => faves.filter((f) => f.direction === 'received' && f.is_request), [faves]);
  const outgoingRequests = useMemo(() => faves.filter((f) => f.direction === 'sent' && f.is_request), [faves]);
  const activeList = direction === 'received' ? received : sent;

  const [requestBusy, setRequestBusy] = useState({});

  const handleFaveRequestAction = async (userId, action) => {
    if (!userId || requestBusy[userId]) return;
    setRequestBusy((prev) => ({ ...prev, [userId]: action }));
    setStatusNote('');
    try {
      const res = action === 'confirm'
        ? await favesApi.confirm(userId)
        : action === 'decline'
          ? await favesApi.decline(userId)
          : await favesApi.remove(userId);
      if (res?.ok === false) {
        setStatusNote(res.message || res.error || `Failed to ${action} request`);
      } else {
        setStatusNote(action === 'confirm' ? 'Fave request accepted' : action === 'decline' ? 'Fave request declined' : 'Fave request cancelled');
        await handleSyncFaves();
      }
      setTimeout(() => setStatusNote(''), 3500);
    } catch (err) {
      setStatusNote(err.message || `Failed to ${action} request`);
    } finally {
      setRequestBusy((prev) => ({ ...prev, [userId]: false }));
    }
  };

  // Incremental rendering: 800+ fave cards at once freeze the tab — 60 + Load more.
  const FAVE_PAGE = 60;
  const [faveVisibleCount, setFaveVisibleCount] = useState(FAVE_PAGE);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return activeList;
    return activeList.filter((f) =>
      (f.name || '').toLowerCase().includes(q) ||
      (f.user_id || '').toLowerCase().includes(q) ||
      (f.country || '').toLowerCase().includes(q)
    );
  }, [activeList, search]);

  useEffect(() => { setFaveVisibleCount(FAVE_PAGE); }, [direction]);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((ev) => {
      if (eventFilter === 'received_unfaved' && !(ev.direction === 'received' && ev.event_type === 'unfaved')) return false;
      if (eventFilter === 'received_faved' && !(ev.direction === 'received' && ev.event_type === 'faved')) return false;
      if (eventFilter === 'sent_unfaved' && !(ev.direction === 'sent' && ev.event_type === 'unfaved')) return false;
      if (eventFilter === 'sent_faved' && !(ev.direction === 'sent' && ev.event_type === 'faved')) return false;
      if (!q) return true;
      return (
        (ev.name || '').toLowerCase().includes(q) ||
        (ev.user_id || '').toLowerCase().includes(q) ||
        (ev.country || '').toLowerCase().includes(q) ||
        (ev.previous_names || []).some((n) => n.toLowerCase().includes(q))
      );
    });
  }, [events, eventFilter, search]);

  const counts = {
    received: Math.max(rawCounts.faved_me || 0, received.length),
    sent: Math.max(rawCounts.my_faves || 0, sent.length),
    requests: Math.max(rawCounts.incoming_requests || 0, incomingRequests.length),
    history: eventStats.total || events.length,
  };

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        {!embedded ? (
          <div>
            <h2 className="text-xl font-bold text-gray-800">Faves</h2>
            <p className="text-sm text-gray-500">
              Wakie-native faves: people who faved you and people you faved. This is separate from local Favorites (★).
            </p>
          </div>
        ) : (
          <p className="text-xs text-gray-500">
            Wakie-native faves: people who faved you and people you faved. Separate from local Favorites (★).
          </p>
        )}
        {connected && (
          <Button size={embedded ? 'sm' : 'md'} variant="primary" onClick={handleSyncFaves} loading={syncing} title="Fetch fave lists from Wakie (cloud)">
            <FetchFromWakieIcon className="w-4 h-4" />
            Fetch Faves
          </Button>
        )}
      </div>

      {statusNote && (
        <div className="text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
          {statusNote}
        </div>
      )}

      {!connected && (
        <div className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2">
          Offline — showing stored faves. Connect on the Accounts page and refresh to sync from Wakie.
        </div>
      )}

      <Tabs
        activeTab={direction}
        onChange={setDirection}
        tabs={[
          { id: 'received', label: 'Faved Me (who faved me)', count: counts.received },
          { id: 'sent', label: 'I Faved (whom I faved)', count: counts.sent },
          {
            id: 'requests',
            label: 'Requests',
            count: (rawCounts.incoming_requests || incomingRequests.length) + (rawCounts.outgoing_requests || outgoingRequests.length) || undefined,
          },
          { id: 'history', label: 'Unfaves & Fave Log', count: counts.history },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-gray-500">
          {direction === 'history'
            ? `${filteredEvents.length} events shown`
            : direction === 'requests'
              ? `${incomingRequests.length + outgoingRequests.length} pending requests`
              : `${filtered.length} shown`}
        </span>
        <div className="flex items-center gap-2">
          {(direction === 'received' || direction === 'sent') && connected && (
            <Button
              size="sm"
              variant="outline"
              onClick={async () => {
                const q = search.trim();
                if (!q) return;
                try {
                  const res = await favesApi.searchServer(q);
                  if (res?.ok !== false) {
                    setStatusNote(`Wakie server search for "${q}": ${(res.faves || []).length} match(es)`);
                    setTimeout(() => setStatusNote(''), 4000);
                  }
                } catch (err) {
                  setStatusNote(err.message || 'Server fave search failed');
                }
              }}
              disabled={!search.trim()}
              title="Search this name on Wakie's servers within your faves (faves.find_faved)"
            >
              ☁ Search on Wakie
            </Button>
          )}
          <Input
            placeholder={direction === 'history' ? 'Search events by name, past name, or ID...' : 'Search faves by name, country, or ID...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sm:w-80"
          />
        </div>
      </div>

      {direction === 'requests' ? (
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
              Incoming fave requests
              <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">{incomingRequests.length}</span>
            </h3>
            {incomingRequests.length === 0 ? (
              <Card><EmptyState title="No pending incoming requests" description="When a private-profile user asks to fave you, their request appears here for you to accept or decline." /></Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {incomingRequests.map((f) => (
                  <Card key={`req:${f.user_id}`} className="border-blue-200 bg-blue-50/40">
                    <div className="flex items-center gap-3">
                      <Avatar src={f.avatar_url} name={f.name} size="lg" subtitle={f.name} />
                      <div className="flex-1 min-w-0">
                        <button
                          type="button"
                          className="font-semibold text-gray-900 hover:text-blue-600 truncate"
                          onClick={() => navigate(`/users/${f.user_id}`)}
                        >
                          {f.name || 'Unknown'}
                        </button>
                        <div className="text-xs text-gray-500 flex flex-wrap gap-x-2">
                          {f.country && <span>{f.country}</span>}
                          {f.gender && <span>{f.gender}</span>}
                          {f.age && <span>{f.age} yrs</span>}
                        </div>
                        <div className="text-[11px] text-gray-500 mt-0.5">Requested: {formatDateTime(f.fave_created_at)}</div>
                      </div>
                      <div className="flex flex-col gap-1.5 shrink-0">
                        <Button
                          size="sm"
                          variant="success"
                          loading={requestBusy[f.user_id] === 'confirm'}
                          disabled={requestBusy[f.user_id]}
                          onClick={() => handleFaveRequestAction(f.user_id, 'confirm')}
                          title="Accept this fave request (faves.confirm)"
                        >
                          ✓ Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          loading={requestBusy[f.user_id] === 'decline'}
                          disabled={requestBusy[f.user_id]}
                          onClick={() => handleFaveRequestAction(f.user_id, 'decline')}
                          title="Decline this fave request (faves.decline)"
                        >
                          ✕ Decline
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
              Outgoing pending requests
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">{outgoingRequests.length}</span>
            </h3>
            {outgoingRequests.length === 0 ? (
              <Card><EmptyState title="No pending outgoing requests" description="When you fave a private-profile user, your pending request appears here until they accept." /></Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {outgoingRequests.map((f) => (
                  <Card key={`out:${f.user_id}`} className="border-amber-200 bg-amber-50/40">
                    <div className="flex items-center gap-3">
                      <Avatar src={f.avatar_url} name={f.name} size="lg" subtitle={f.name} />
                      <div className="flex-1 min-w-0">
                        <button
                          type="button"
                          className="font-semibold text-gray-900 hover:text-blue-600 truncate"
                          onClick={() => navigate(`/users/${f.user_id}`)}
                        >
                          {f.name || 'Unknown'}
                        </button>
                        <div className="text-xs text-gray-500 flex flex-wrap gap-x-2">
                          {f.country && <span>{f.country}</span>}
                          {f.gender && <span>{f.gender}</span>}
                          {f.age && <span>{f.age} yrs</span>}
                        </div>
                        <div className="text-[11px] text-gray-500 mt-0.5">Sent: {formatDateTime(f.fave_created_at)}</div>
                      </div>
                      <Button
                        size="sm"
                        variant="danger"
                        loading={requestBusy[f.user_id] === 'cancel'}
                        disabled={requestBusy[f.user_id]}
                        onClick={() => handleFaveRequestAction(f.user_id, 'cancel')}
                        title="Cancel this fave request (faves.remove)"
                      >
                        Cancel request
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : direction === 'history' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: `All (${eventStats.total || 0})` },
              { id: 'received_unfaved', label: `Unfaved Me (${eventStats.received_unfaved || 0})` },
              { id: 'received_faved', label: `Faved Me (${eventStats.received_faved || 0})` },
              { id: 'sent_unfaved', label: `I Unfaved (${eventStats.sent_unfaved || 0})` },
              { id: 'sent_faved', label: `I Faved (${eventStats.sent_faved || 0})` },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setEventFilter(pill.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  eventFilter === pill.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {filteredEvents.length === 0 ? (
            <Card>
              <EmptyState
                title="No fave / unfave changes logged yet"
                description="Whenever a background or manual Faves sync detects someone new faving you or removing their fave, it will appear here with timestamps."
              />
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredEvents.map((ev) => {
                const isUnfave = ev.event_type === 'unfaved';
                const badgeVariant = ev.direction === 'received'
                  ? (isUnfave ? 'danger' : 'success')
                  : (isUnfave ? 'warning' : 'primary');
                const eventLabel = ev.direction === 'received'
                  ? (isUnfave ? 'Unfaved you' : 'Faved you')
                  : (isUnfave ? 'You unfaved' : 'You faved');
                return (
                  <Card
                    key={ev.id}
                    className={`hover:shadow-md transition-shadow cursor-pointer ${isUnfave && ev.direction === 'received' ? 'border-red-200 bg-red-50/30' : ''}`}
                    onClick={() => navigate(`/users/${ev.user_id}`)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center gap-1 shrink-0">
                        <Avatar src={ev.avatar_url} name={ev.name} size="lg" subtitle={ev.name} />
                        <div className="flex items-center gap-1">
                          <FavoriteStarButton
                            userId={ev.user_id}
                            isFavorite={Boolean(ev.is_favorite)}
                            userName={ev.name}
                            avatarUrl={ev.avatar_url}
                            onChange={(uid, nextFav) => {
                              setEvents((prev) => prev.map((x) => (x.user_id === uid ? { ...x, is_favorite: nextFav } : x)));
                              fetchStatus();
                            }}
                          />
                          <WatchEyeButton
                            userId={ev.user_id}
                            isWatching={Boolean(ev.is_watching)}
                            userName={ev.name}
                            avatarUrl={ev.avatar_url}
                            onChange={(uid, nextWatch) => {
                              setEvents((prev) => prev.map((x) => (x.user_id === uid ? { ...x, is_watching: nextWatch } : x)));
                              fetchStatus();
                            }}
                          />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-gray-900 truncate">{ev.name || 'Unknown'}</span>
                          <Badge variant={badgeVariant} size="sm">{eventLabel}</Badge>
                          {ev.gender && <Badge variant="default" size="sm">{ev.gender}</Badge>}
                          {ev.age && <Badge variant="info" size="sm">{ev.age} yrs</Badge>}
                        </div>
                        {Array.isArray(ev.previous_names) && ev.previous_names.length > 0 && (
                          <div className="text-[11px] text-indigo-600 truncate mt-0.5">
                            Previously: {ev.previous_names.join(', ')}
                          </div>
                        )}
                        <div className="text-xs text-gray-600 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                          {ev.country && <span>{ev.country}</span>}
                          <span className="font-medium text-gray-800">Detected: {formatDateTime(ev.detected_at)}</span>
                          {ev.fave_created_at && <span>Originally faved: {formatDateTime(ev.fave_created_at)}</span>}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs mt-1">
                          {ev.wakie_last_seen && (
                            <span className="text-emerald-700 font-medium">
                              Last seen (Wakie): {formatDateTime(ev.wakie_last_seen)}
                            </span>
                          )}
                          {ev.app_last_seen && (
                            <span className="text-amber-700">
                              App last seen: {formatDateTime(ev.app_last_seen)}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-gray-400 font-mono mt-1 truncate">ID: {ev.user_id}</p>
                      </div>
                      <span className="text-gray-300 text-lg shrink-0">›</span>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <EmptyState
            title={direction === 'received' ? 'No one has faved you yet' : 'You have not faved anyone yet'}
            description={
              connected
                ? 'Click "Fetch Faves" to sync your fave lists from Wakie (☁).'
                : 'Connect on the Accounts page and click "Fetch Faves" to load your fave lists.'
            }
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.slice(0, faveVisibleCount).map((f) => {
            const pStats = f.profile_stats && typeof f.profile_stats === 'object' ? f.profile_stats : null;
            return (
              <Card
                key={`${f.direction}:${f.user_id}`}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/users/${f.user_id}`)}
              >
                <div className="flex items-start gap-3">
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <Avatar src={f.avatar_url} name={f.name} size="lg" subtitle={f.name} />
                    <div className="flex items-center gap-1">
                      <FavoriteStarButton
                        userId={f.user_id}
                        isFavorite={Boolean(f.is_favorite)}
                        userName={f.name}
                        avatarUrl={f.avatar_url}
                        onChange={(uid, nextFav) => {
                          setFaves((prev) => prev.map((x) => (x.user_id === uid ? { ...x, is_favorite: nextFav } : x)));
                          fetchStatus();
                        }}
                      />
                      <WatchEyeButton
                        userId={f.user_id}
                        isWatching={Boolean(f.is_watching)}
                        userName={f.name}
                        avatarUrl={f.avatar_url}
                        onChange={(uid, nextWatch) => {
                          setFaves((prev) => prev.map((x) => (x.user_id === uid ? { ...x, is_watching: nextWatch } : x)));
                          fetchStatus();
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-gray-900 truncate">{f.name || 'Unknown'}</span>
                      {f.in_faves === 'yes' && direction === 'received' && (
                        <Badge variant="success" size="sm">Mutual</Badge>
                      )}
                      {f.gender && <Badge variant="default" size="sm">{f.gender}</Badge>}
                      {f.age && <Badge variant="info" size="sm">{f.age} yrs</Badge>}
                      {f.status && (
                        <Badge variant={f.status === 'online' ? 'success' : 'default'} size="sm">
                          {f.status}
                        </Badge>
                      )}
                    </div>

                    {Array.isArray(f.previous_names) && f.previous_names.length > 0 && (
                      <div className="text-[11px] text-indigo-600 truncate mt-0.5">
                        Previously: {f.previous_names.join(', ')}
                      </div>
                    )}

                    {f.bio && (
                      <p className="text-xs text-gray-700 mt-1 line-clamp-2 whitespace-pre-wrap">{f.bio}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600 mt-1">
                      {f.country && <span>{f.country}</span>}
                      {f.rating_value > 0 && <span>★ {Number(f.rating_value).toFixed(1)} ({f.rating_count || 0})</span>}
                      {languageLabel(f.languages) && <span>Languages: {languageLabel(f.languages)}</span>}
                      {f.timezone && <span>TZ: {f.timezone}</span>}
                      {Number(f.topics_found) > 0 && <span>{f.topics_found} stored topics</span>}
                    </div>

                    {pStats && (
                      <div className="text-[11px] text-gray-500 mt-1">
                        Profile stats: {pStats.topics ?? 0} topics · {pStats.faves ?? 0} faves · {pStats.faved ?? 0} faved · {pStats.talks ?? 0} talks
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs mt-1.5">
                      <span className="text-gray-500">Faved: {formatDateTime(f.fave_created_at)}</span>
                      {f.wakie_last_seen && (
                        <span className="text-emerald-700 font-medium">
                          Last seen (Wakie): {formatDateTime(f.wakie_last_seen)}
                        </span>
                      )}
                      {f.app_last_seen && (
                        <span className="text-amber-700">
                          App last seen: {formatDateTime(f.app_last_seen)}
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] text-gray-400 font-mono mt-1 truncate">ID: {f.user_id}</p>
                  </div>
                  <span className="text-gray-300 text-lg shrink-0">›</span>
                </div>
              </Card>
            );
          })}
          {filtered.length > faveVisibleCount && (
            <button
              type="button"
              onClick={() => setFaveVisibleCount((c) => c + FAVE_PAGE)}
              className="w-full py-2.5 rounded-lg border border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium transition-colors"
            >
              Load more faves ({faveVisibleCount} of {filtered.length} shown)
            </button>
          )}
        </div>
      )}
      <ScrollTopButton />
    </div>
  );
}

export default FavesPage;
