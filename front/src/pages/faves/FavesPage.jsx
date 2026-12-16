import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { favesApi } from '../../services/api';
import { Avatar, Badge, Button, Card, EmptyState, Input, PageLoader, Tabs } from '../../components/ui';

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? dateStr : d.toLocaleDateString();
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
          {filtered.map((f) => (
            <Card
              key={`${f.direction}:${f.user_id}`}
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => navigate(`/users/${f.user_id}`)}
            >
              <div className="flex items-start gap-3">
                <Avatar src={f.avatar_url} name={f.name} size="lg" subtitle={f.name} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-gray-900 truncate">{f.name || 'Unknown'}</span>
                    {f.in_faves === 'yes' && direction === 'received' && (
                      <Badge variant="success">Mutual</Badge>
                    )}
                    {f.gender && <Badge variant="default">{f.gender}</Badge>}
                    {f.age && <Badge variant="info">{f.age} yrs</Badge>}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-1">
                    {f.country && <span>{f.country}</span>}
                    {f.rating_value > 0 && <span>★ {Number(f.rating_value).toFixed(1)} ({f.rating_count || 0})</span>}
                    <span>Faved: {formatDate(f.fave_created_at)}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mt-1">
                    {languageLabel(f.languages) && <span>{languageLabel(f.languages)}</span>}
                    {f.status && <span>{f.status}</span>}
                  </div>

                  <p className="text-[11px] text-gray-400 font-mono mt-1 truncate">ID: {f.user_id}</p>
                </div>
                <span className="text-gray-300 text-lg shrink-0">›</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavesPage;
