import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { clubsApi } from '../../services/api';
import { Badge, Button, Card, EmptyState, Loader, Modal, PageLoader, ScrollTopButton, CopyButton } from '../../components/ui';

const fmtDateTime = (s) => {
  if (!s) return '—';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? String(s) : d.toLocaleString();
};

export function ClubsPage() {
  const { connected, refreshKey } = useApp();
  const [loading, setLoading] = useState(true);
  const [clubs, setClubs] = useState([]);
  const [error, setError] = useState('');
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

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
  }, [loadClubs, refreshKey]);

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
    <div className="space-y-4">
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
              Open in Wakie ↗ (join/leave/air)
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
