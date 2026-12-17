import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { profileApi, usersApi } from '../../services/api';
import { Avatar, Badge, Button, Card, EmptyState, Input, Modal, PageLoader, FavoriteStarButton, WatchEyeButton, ScrollTopButton, FetchFromWakieIcon} from '../../components/ui';

const VISITORS_PAGE_SIZE = 100;

export function VisitorsPage() {
  const { connected, refreshKey, fetchStatus, stats: appStats } = useApp();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [fetchingServer, setFetchingServer] = useState(false);
  const [profile, setProfile] = useState(null);
  const [visitors, setVisitors] = useState([]);
  const [visitorCount, setVisitorCount] = useState(0);
  const [historySync, setHistorySync] = useState(null);
  const [visibleCount, setVisibleCount] = useState(VISITORS_PAGE_SIZE);
  const [filter, setFilter] = useState('all'); // 'all' | 'identified' | 'locked'
  const [search, setSearch] = useState('');
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [loadingVisitorTopics, setLoadingVisitorTopics] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  const fetchData = useCallback(async () => {
    try {
      const [profResp, visResp] = await Promise.all([
        profileApi.get(),
        profileApi.getVisitors(),
      ]);
      setProfile(profResp);
      setVisitors(visResp.visitors || []);
      setVisitorCount(visResp.visitor_count || profResp.visitor_count || 0);
      setHistorySync(visResp.history_sync || null);
    } catch (err) {
      console.error('Failed to load profile & visitors:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData, refreshKey]);

  // Refresh the local list when background archive adds more stored visitors or completes.
  useEffect(() => {
    if (loading) return;
    fetchData();
  }, [
    fetchData,
    loading,
    appStats.stored_visitors,
    appStats.visitor_history_sync?.running,
    appStats.visitor_history_sync?.complete,
  ]);

  useEffect(() => {
    setVisibleCount(VISITORS_PAGE_SIZE);
  }, [filter, search]);

  const handleFetchFromServer = async () => {
    if (!connected) return;
    setFetchingServer(true);
    setStatusNote('');
    try {
      const resp = await profileApi.loadVisitors(100, false);
      await new Promise((r) => setTimeout(r, 1500));
      await fetchData();
      await fetchStatus();
      const sync = resp?.history_sync;
      setStatusNote(
        sync && !sync.complete
          ? 'Latest visitors synced. Full visitor history is being archived in the background.'
          : 'Visitors & profile synced from Wakie'
      );
      setTimeout(() => setStatusNote(''), 4000);
    } catch (err) {
      console.error('Failed to load visitors:', err);
      setStatusNote('Failed to load visitors from server');
    } finally {
      setFetchingServer(false);
    }
  };

  const handleOpenVisitorProfile = async (visitor) => {
    if (visitor.matched_user_id) {
      navigate(`/users/${visitor.matched_user_id}`);
      return;
    }
    setSelectedVisitor(visitor);
  };

  const handleFetchVisitorTopics = async (userId) => {
    if (!connected || !userId) return;
    setLoadingVisitorTopics(true);
    try {
      await usersApi.loadTopics(userId, null, 20);
      await new Promise((r) => setTimeout(r, 1800));
      navigate(`/users/${userId}`);
    } catch (err) {
      console.error('Failed to fetch visitor topics:', err);
    } finally {
      setLoadingVisitorTopics(false);
    }
  };

  // Auto-clear new visitor badge shortly after viewing Visitors page
  useEffect(() => {
    if (loading || !(appStats.new_visitors_count > 0)) return undefined;
    const t = setTimeout(() => {
      profileApi.markVisitorsSeen().then(() => fetchStatus()).catch(() => {});
    }, 2000);
    return () => clearTimeout(t);
  }, [loading, appStats.new_visitors_count, fetchStatus]);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Unknown';
    const d = new Date(dateStr);
    return Number.isNaN(d.getTime()) ? dateStr : d.toLocaleString();
  };

  const identifiedCount = visitors.filter((v) => Boolean(v.matched_user_id || v.raw_user)).length;
  const lockedCount = visitors.length - identifiedCount;

  const filteredVisitors = visitors.filter((v) => {
    const isIdentified = Boolean(v.matched_user_id || v.raw_user);
    if (filter === 'identified' && !isIdentified) return false;
    if (filter === 'locked' && isIdentified) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        (v.name || '').toLowerCase().includes(q) ||
        (v.country || '').toLowerCase().includes(q) ||
        (v.user_id || '').toLowerCase().includes(q) ||
        (v.matched_user_id || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const visibleVisitors = filteredVisitors.slice(0, visibleCount);
  const syncRunning = Boolean(historySync?.running || appStats.visitor_history_sync?.running);
  const syncFetched = historySync?.fetched || appStats.visitor_history_sync?.fetched || 0;
  const syncTotal = historySync?.total || appStats.visitor_history_sync?.total || visitorCount;

  if (loading) {
    return <PageLoader />;
  }

  const basic = profile?.basic_info;
  const stats = profile?.important_stats || {};
  const customInfo = Array.isArray(stats.custom_info) ? stats.custom_info.flat() : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Profile & Visitors</h2>
          <p className="text-sm text-gray-500">
            Your Wakie profile stats and people who visited your profile
          </p>
        </div>
        {connected && (
          <Button variant="primary" onClick={handleFetchFromServer} loading={fetchingServer} title="Fetch profile & visitors from Wakie (cloud)">
            <FetchFromWakieIcon className="w-4 h-4" />
            Fetch Visitors & Profile
          </Button>
        )}
      </div>

      {statusNote && (
        <div className="text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
          {statusNote}
        </div>
      )}

      {syncRunning && (
        <div className="text-sm text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg px-4 py-2 flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          Archiving visitor history in the background
          {syncTotal > 0 && (
            <span className="text-indigo-500">
              ({Math.min(syncFetched, syncTotal).toLocaleString()} / {syncTotal.toLocaleString()} fetched, {visitors.length.toLocaleString()} stored)
            </span>
          )}
        </div>
      )}

      {/* Own Profile Summary */}
      <Card>
        {basic ? (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Avatar
                src={basic.avatar_url}
                name={basic.name}
                size="xl"
                subtitle={`${basic.country || ''} ${basic.age ? `• ${basic.age}y` : ''}`.trim()}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg font-bold text-gray-900">{basic.name}</h3>
                  {basic.gender && <Badge variant="default">{basic.gender}</Badge>}
                  {basic.age && <Badge variant="info">{basic.age} yrs</Badge>}
                  {basic.country && <Badge variant="primary">{basic.country}</Badge>}
                </div>
                {basic.about && (
                  <p className="text-sm text-gray-600 mt-1">{basic.about}</p>
                )}
                {basic.user_id && (
                  <p className="text-xs text-gray-400 font-mono mt-1">
                    ID: {basic.user_id}
                  </p>
                )}
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg px-4 py-3 text-center shrink-0">
                <div className="text-2xl font-bold text-purple-700">
                  {visitorCount ? visitorCount.toLocaleString() : visitors.length}
                </div>
                <div className="text-xs font-medium text-purple-600">Total Profile Visits</div>
              </div>
            </div>

            {customInfo.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-gray-100">
                {customInfo.map((item, idx) => (
                  <div key={`${item.t}-${idx}`} className="bg-gray-50 rounded-lg px-3 py-2">
                    <div className="text-xs text-gray-500">{item.t}</div>
                    <div className="text-sm font-semibold text-gray-800">{String(item.v)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h3 className="font-semibold text-gray-800">My Wakie Profile</h3>
              <p className="text-sm text-gray-500">
                {connected
                  ? 'Connected — click "Fetch Visitors & Profile" to load your profile.'
                  : 'Connect on the Accounts page to load your profile and profile visitors.'}
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg px-4 py-2 text-center">
              <div className="text-xl font-bold text-purple-700">{visitorCount || visitors.length}</div>
              <div className="text-xs text-purple-600">Profile Visits</div>
            </div>
          </div>
        )}
      </Card>

      {/* Visitors List Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          <Button
            size="sm"
            variant={filter === 'all' ? 'primary' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All ({visitors.length})
          </Button>
          <Button
            size="sm"
            variant={filter === 'identified' ? 'primary' : 'outline'}
            onClick={() => setFilter('identified')}
          >
            Identified Profiles ({identifiedCount})
          </Button>
          <Button
            size="sm"
            variant={filter === 'locked' ? 'primary' : 'outline'}
            onClick={() => setFilter('locked')}
          >
            Avatar Only ({lockedCount})
          </Button>
        </div>

        <Input
          placeholder="Search visitors by name, country, or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:w-72"
        />
      </div>

      {filteredVisitors.length > 0 && (
        <div className="text-xs text-gray-500">
          Showing {visibleVisitors.length.toLocaleString()} of {filteredVisitors.length.toLocaleString()} archived visitors
          {visitorCount > 0 && (
            <span> · Wakie reports {visitorCount.toLocaleString()} total visits</span>
          )}
        </div>
      )}

      {/* Visitors List */}
      {filteredVisitors.length === 0 ? (
        <Card>
          <EmptyState
            title="No profile visitors captured yet"
            description={
              connected
                ? 'Click "Fetch Visitors & Profile" above to fetch your profile visitors from Wakie (☁).'
                : 'Connect on Accounts and click "Fetch Visitors & Profile" to fetch profile visitors.'
            }
          />
        </Card>
      ) : (
        <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleVisitors.map((v) => {
            const isIdentified = Boolean(v.matched_user_id || v.raw_user);
            const visitText = `${v.visit_count || 1} ${(v.visit_count || 1) === 1 ? 'visit' : 'visits'}`;
            return (
              <Card key={v.user_id} className="hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <Avatar
                      src={v.avatar_url}
                      name={v.name}
                      size="lg"
                      subtitle={`${visitText} • Last visit: ${formatDate(v.last_seen)}`}
                    />
                    {v.matched_user_id && (
                      <div className="flex items-center gap-1">
                        <FavoriteStarButton
                          userId={v.matched_user_id}
                          isFavorite={Boolean(v.is_favorite)}
                          userName={v.name}
                          avatarUrl={v.avatar_url}
                          onChange={(uid, nextFav) => {
                            setVisitors((prev) => prev.map((x) => (x.matched_user_id === uid ? { ...x, is_favorite: nextFav } : x)));
                            fetchStatus();
                          }}
                        />
                        <WatchEyeButton
                          userId={v.matched_user_id}
                          isWatching={Boolean(v.is_watching)}
                          userName={v.name}
                          avatarUrl={v.avatar_url}
                          onChange={(uid, nextWatch) => {
                            setVisitors((prev) => prev.map((x) => (x.matched_user_id === uid ? { ...x, is_watching: nextWatch } : x)));
                            fetchStatus();
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-gray-900 truncate">
                        {v.name || 'Locked Visitor'}
                      </span>
                      {isIdentified ? (
                        <Badge variant="success">Profile Matched</Badge>
                      ) : (
                        <Badge variant="default">Avatar Preview</Badge>
                      )}
                      {Boolean(v.is_new) && <Badge variant="warning">New</Badge>}
                      {v.gender && <Badge variant="default" size="sm">{v.gender}</Badge>}
                      {v.status && (
                        <Badge variant={v.status === 'online' ? 'success' : 'default'} size="sm">
                          {v.status}
                        </Badge>
                      )}
                    </div>

                    {v.bio && (
                      <p className="text-xs text-gray-700 mt-1 line-clamp-2 whitespace-pre-wrap">{v.bio}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 mt-1">
                      <span className="font-medium text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
                        {visitText}
                      </span>
                      {v.country && v.country !== 'Unknown' && <span>{v.country}</span>}
                      {v.age && v.age !== 'N/A' && <span>Age: {v.age}</span>}
                      {Number(v.rating_count) > 0 && (
                        <span>★ {Number(v.rating_value || 0).toFixed(1)} ({v.rating_count})</span>
                      )}
                      {v.topics_found > 0 && <span>{v.topics_found} topics</span>}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs mt-1.5">
                      <span className="text-gray-500">Last visit: {formatDate(v.last_seen)}</span>
                      {v.wakie_last_seen && (
                        <span className="text-emerald-700 font-medium">
                          Last seen (Wakie): {formatDate(v.wakie_last_seen)}
                        </span>
                      )}
                      {v.app_last_seen && (
                        <span className="text-amber-700">
                          App last seen: {formatDate(v.app_last_seen)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0">
                    <Button
                      size="sm"
                      variant={isIdentified ? 'primary' : 'outline'}
                      onClick={() => handleOpenVisitorProfile(v)}
                    >
                      {isIdentified ? 'View Profile' : 'Details'}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        {visibleVisitors.length < filteredVisitors.length && (
          <div className="flex justify-center pt-2">
            <Button
              variant="outline"
              onClick={() => setVisibleCount((n) => n + VISITORS_PAGE_SIZE)}
            >
              Load more visitors ({(filteredVisitors.length - visibleVisitors.length).toLocaleString()} remaining)
            </Button>
          </div>
        )}
        </>
      )}

      {/* Visitor Details Modal (for avatar-only / locked visitors) */}
      <Modal
        isOpen={Boolean(selectedVisitor)}
        onClose={() => setSelectedVisitor(null)}
        title="Visitor Details"
        size="md"
      >
        {selectedVisitor && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar
                src={selectedVisitor.avatar_url}
                name={selectedVisitor.name}
                size="xl"
                subtitle={`${selectedVisitor.visit_count || 1} visits`}
              />
              <div>
                <h4 className="text-lg font-bold text-gray-900">
                  {selectedVisitor.name || 'Locked Visitor'}
                </h4>
                <p className="text-sm text-gray-500">
                  {selectedVisitor.visit_count || 1} profile visits • Last seen {formatDate(selectedVisitor.last_seen)}
                </p>
                <p className="text-xs text-gray-400 font-mono mt-1">
                  Visitor ID: {selectedVisitor.user_id}
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
              Wakie masks visitor names on free accounts unless unlocked with coins. As you browse feeds and comments, any user whose avatar matches this visitor is automatically linked to their full profile. Click the avatar to view it full-size or download it.
            </div>

            {selectedVisitor.matched_user_id && connected && (
              <Button
                variant="primary"
                onClick={() => handleFetchVisitorTopics(selectedVisitor.matched_user_id)}
                loading={loadingVisitorTopics}
              >
                Load User Profile & Topics
              </Button>
            )}
          </div>
        )}
      </Modal>
      <ScrollTopButton />
    </div>
  );
}

export default VisitorsPage;
