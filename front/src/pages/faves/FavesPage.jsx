import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { favesApi } from '../../services/api';
import { Avatar, Badge, Button, Card, EmptyState, Input, PageLoader, Tabs, FavoriteStarButton, WatchEyeButton } from '../../components/ui';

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

export function FavesPage() {
  const { connected, refreshKey, fetchStatus } = useApp();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [direction, setDirection] = useState('received'); // 'received' = faved me, 'sent' = I faved
  const [faves, setFaves] = useState([]);
  const [rawCounts, setRawCounts] = useState({ my_faves: 0, faved_me: 0 });
  const [search, setSearch] = useState('');
  const [statusNote, setStatusNote] = useState('');

  const fetchFaves = useCallback(async () => {
    try {
      const data = await favesApi.get();
      setFaves(data.faves || []);
      setRawCounts(data.counts || { my_faves: 0, faved_me: 0 });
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
  const activeList = direction === 'received' ? received : sent;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return activeList;
    return activeList.filter((f) =>
      (f.name || '').toLowerCase().includes(q) ||
      (f.user_id || '').toLowerCase().includes(q) ||
      (f.country || '').toLowerCase().includes(q)
    );
  }, [activeList, search]);

  const counts = {
    received: Math.max(rawCounts.faved_me || 0, received.length),
    sent: Math.max(rawCounts.my_faves || 0, sent.length),
  };

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Faves</h2>
          <p className="text-sm text-gray-500">
            Wakie-native faves: people who faved you and people you faved. This is separate from local Favorites (★).
          </p>
        </div>
        {connected && (
          <Button variant="primary" onClick={handleSyncFaves} loading={syncing}>
            Refresh Faves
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
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-gray-500">{filtered.length} shown</span>
        <Input
          placeholder="Search faves by name, country, or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:w-80"
        />
      </div>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState
            title={direction === 'received' ? 'No one has faved you yet' : 'You have not faved anyone yet'}
            description={
              connected
                ? 'Click "Refresh Faves" to sync your fave lists from Wakie.'
                : 'Connect on the Accounts page and click "Refresh Faves" to load your fave lists.'
            }
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((f) => {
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
        </div>
      )}
    </div>
  );
}

export default FavesPage;
