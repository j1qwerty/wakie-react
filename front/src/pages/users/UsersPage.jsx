import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { usersApi } from '../../services/api';
import { UserCard, UserHistoryCard } from '../../components/users';
import { Button, Input, PageLoader, EmptyState, Tabs, ImageModal, ScrollTopButton, FilterPresetChips, RefreshIcon } from '../../components/ui';
import { useFilterPresets } from '../../hooks/useFilterPresets';
import { FavesPage } from '../faves';
import { WatchPage } from '../watch';

const HISTORY_PAGE_SIZE = 50;

const SORT_OPTIONS = [
  { value: 'last_seen_desc', label: 'Last seen (newest)' },
  { value: 'last_seen_asc', label: 'Last seen (oldest)' },
  { value: 'wakie_last_seen_desc', label: 'Wakie last seen (newest)' },
  { value: 'recent_change_desc', label: 'Recent change (name/pic/bio)' },
  { value: 'avatar_changes_desc', label: 'Most image versions' },
  { value: 'username_changes_desc', label: 'Most username changes' },
  { value: 'bio_changes_desc', label: 'Most bio changes' },
  { value: 'topics_desc', label: 'Most topics' },
  { value: 'comments_desc', label: 'Most comments' },
  { value: 'rating_desc', label: 'Highest rating' },
  { value: 'name_asc', label: 'Name (A → Z)' },
  { value: 'name_desc', label: 'Name (Z → A)' },
  { value: 'first_seen_desc', label: 'First seen (newest)' },
];

const tsMs = (s) => {
  if (!s) return 0;
  const t = new Date(s).getTime();
  return Number.isNaN(t) ? 0 : t;
};

export function UsersPage({ initialSection = 'users' } = {}) {
  const { refreshKey, fetchStatus, connected, stats } = useApp();
  const navigate = useNavigate();
  const [section, setSection] = useState(initialSection); // 'users' | 'faves' | 'watch'
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'history'

  useEffect(() => {
    setSection(initialSection || 'users');
  }, [initialSection]);

  // Directory state
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [onlyRenamed, setOnlyRenamed] = useState(false);

  // Saved filter presets (#36) for the directory tab.
  const { presets: userPresets, savePreset: saveUserPreset, removePreset: removeUserPreset } = useFilterPresets('users');
  const getUserFilters = useCallback(() => ({
    only_favorites: onlyFavorites,
    only_renamed: onlyRenamed,
  }), [onlyFavorites, onlyRenamed]);
  const applyUserFilters = useCallback((f) => {
    setOnlyFavorites(Boolean(f.only_favorites));
    setOnlyRenamed(Boolean(f.only_renamed));
  }, []);

  // History tab state (purely local DB unless user clicks Refresh on a card)
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState('');
  const [historyUsers, setHistoryUsers] = useState([]);
  const [historySearch, setHistorySearch] = useState('');
  const [historySort, setHistorySort] = useState('last_seen_desc');
  const [historyFilter, setHistoryFilter] = useState('all'); // 'all' | 'fav' | 'watch' | 'renamed' | 'pics' | 'bios' | 'has_bio' | 'cached'
  const [historyVisibleCount, setHistoryVisibleCount] = useState(HISTORY_PAGE_SIZE);
  const [refreshingIds, setRefreshingIds] = useState({});
  const [refreshErrors, setRefreshErrors] = useState({});
  const [previewImage, setPreviewImage] = useState(null);
  // Incremental rendering: 3314+ user cards at once wedge the tab (#perf) —
  // render 60 initially and grow on demand.
  const USER_CARD_PAGE = 60;
  const [userVisibleCount, setUserVisibleCount] = useState(USER_CARD_PAGE);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await usersApi.get(search || null);
      setUsers(data.users || []);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    } finally {
      setLoading(false);
    }
  }, [search]);

  const fetchHistoryUsers = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError('');
    try {
      const data = await usersApi.getHistory();
      setHistoryUsers(data.users || []);
    } catch (err) {
      console.error('Failed to fetch users history:', err);
      const msg = err?.message || 'Failed to load user history.';
      setHistoryError(
        msg.includes('404') || msg.toLowerCase().includes('not found')
          ? `${msg} — If you updated the app recently, restart the backend server (Ctrl+C then npm start).`
          : msg
      );
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers, refreshKey]);

  useEffect(() => {
    if (activeTab === 'history') {
      fetchHistoryUsers();
    }
  }, [activeTab, fetchHistoryUsers, refreshKey]);

  useEffect(() => {
    setHistoryVisibleCount(HISTORY_PAGE_SIZE);
  }, [historySearch, historySort, historyFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleUserClick = (userId) => {
    navigate(`/users/${userId}`);
  };

  const handleFavoriteChange = (userId, nextFavorite) => {
    setUsers((prev) =>
      prev.map((u) => (u.user_id === userId ? { ...u, is_favorite: nextFavorite ? 1 : 0 } : u))
    );
    setHistoryUsers((prev) =>
      prev.map((u) => (u.user_id === userId ? { ...u, is_favorite: Boolean(nextFavorite) } : u))
    );
    fetchStatus();
  };

  const handleWatchChange = (userId, nextWatching) => {
    setUsers((prev) =>
      prev.map((u) => (u.user_id === userId ? { ...u, is_watching: Boolean(nextWatching) } : u))
    );
    setHistoryUsers((prev) =>
      prev.map((u) => (u.user_id === userId ? { ...u, is_watching: Boolean(nextWatching) } : u))
    );
    fetchStatus();
  };

  const handleNoteUpdated = (userId, noteFields) => {
    setUsers((prev) =>
      prev.map((u) => (u.user_id === userId ? { ...u, ...noteFields } : u))
    );
    setHistoryUsers((prev) =>
      prev.map((u) => (u.user_id === userId ? { ...u, ...noteFields } : u))
    );
  };

  const handleRefreshHistoryCard = async (userId) => {
    if (!userId || refreshingIds[userId]) return;
    setRefreshingIds((prev) => ({ ...prev, [userId]: true }));
    setRefreshErrors((prev) => ({ ...prev, [userId]: '' }));
    try {
      const res = await usersApi.refreshHistoryCard(userId);
      if (res?.user) {
        setHistoryUsers((prev) => prev.map((u) => (u.user_id === userId ? res.user : u)));
      }
      fetchStatus();
    } catch (err) {
      setRefreshErrors((prev) => ({ ...prev, [userId]: err.message || 'Refresh failed' }));
    } finally {
      setRefreshingIds((prev) => ({ ...prev, [userId]: false }));
    }
  };

  const favoriteCount = users.filter((u) => Boolean(u.is_favorite)).length;
  const renamedCount = users.filter((u) => Number(u.username_changes || 0) > 0).length;
  const visibleUsers = useMemo(() => users.filter((u) => {
    if (onlyFavorites && !u.is_favorite) return false;
    if (onlyRenamed && Number(u.username_changes || 0) === 0) return false;
    return true;
  }), [users, onlyFavorites, onlyRenamed]);

  useEffect(() => { setUserVisibleCount(USER_CARD_PAGE); }, [search, onlyFavorites, onlyRenamed]);

  const shownUsers = visibleUsers.slice(0, userVisibleCount);

  const filteredAndSortedHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    const list = historyUsers.filter((u) => {
      if (historyFilter === 'fav' && !u.is_favorite) return false;
      if (historyFilter === 'watch' && !u.is_watching) return false;
      if (historyFilter === 'renamed' && Number(u.username_changes || 0) === 0) return false;
      if (historyFilter === 'pics' && Number(u.avatar_versions || 0) <= 1) return false;
      if (historyFilter === 'bios' && Number(u.bio_changes || 0) === 0) return false;
      if (historyFilter === 'has_bio' && !u.bio && (u.bio_history || []).length === 0) return false;
      if (historyFilter === 'has_notes' && !u.private_note && (u.private_tags || []).length === 0) return false;
      if (historyFilter === 'cached' && !u.profile_cached) return false;
      if (!q) return true;
      const langs = (u.languages || []).map((l) => l.title_en || l.title || l.code).join(' ').toLowerCase();
      return (
        (u.name || '').toLowerCase().includes(q) ||
        (u.user_id || '').toLowerCase().includes(q) ||
        (u.country || '').toLowerCase().includes(q) ||
        (u.bio || '').toLowerCase().includes(q) ||
        (u.private_note || '').toLowerCase().includes(q) ||
        (u.private_tags || []).some((t) => t.toLowerCase().includes(q)) ||
        langs.includes(q) ||
        (u.previous_names || []).some((n) => n.toLowerCase().includes(q)) ||
        (u.bio_history || []).some((b) => (b.bio || '').toLowerCase().includes(q))
      );
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      switch (historySort) {
        case 'last_seen_asc':
          return tsMs(a.last_seen) - tsMs(b.last_seen);
        case 'wakie_last_seen_desc':
          return tsMs(b.wakie_last_seen) - tsMs(a.wakie_last_seen) || tsMs(b.last_seen) - tsMs(a.last_seen);
        case 'recent_change_desc':
          return tsMs(b.last_change_at) - tsMs(a.last_change_at) || tsMs(b.last_seen) - tsMs(a.last_seen);
        case 'avatar_changes_desc':
          return (b.avatar_versions || 0) - (a.avatar_versions || 0) || tsMs(b.last_seen) - tsMs(a.last_seen);
        case 'username_changes_desc':
          return (b.username_changes || 0) - (a.username_changes || 0) || tsMs(b.last_seen) - tsMs(a.last_seen);
        case 'bio_changes_desc':
          return (b.bio_changes || 0) - (a.bio_changes || 0) || (b.bio_history?.length || 0) - (a.bio_history?.length || 0);
        case 'topics_desc':
          return (b.topics_found || 0) - (a.topics_found || 0);
        case 'comments_desc':
          return (b.comments_count || 0) - (a.comments_count || 0);
        case 'rating_desc':
          return (b.rating_value || 0) - (a.rating_value || 0) || (b.rating_count || 0) - (a.rating_count || 0);
        case 'name_asc':
          return String(a.name || '').localeCompare(String(b.name || ''));
        case 'name_desc':
          return String(b.name || '').localeCompare(String(a.name || ''));
        case 'first_seen_desc':
          return tsMs(b.first_seen) - tsMs(a.first_seen);
        case 'last_seen_desc':
        default:
          return tsMs(b.last_seen) - tsMs(a.last_seen);
      }
    });
    return sorted;
  }, [historyUsers, historySearch, historySort, historyFilter]);

  const visibleHistory = filteredAndSortedHistory.slice(0, historyVisibleCount);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-gray-800">
          {section === 'faves' ? 'Faves' : section === 'watch' ? 'Watch' : 'Users'}
        </h2>
        {section === 'users' && (
          <span className="text-sm text-gray-500">
            {activeTab === 'directory'
              ? `${visibleUsers.length} shown`
              : `${visibleHistory.length} of ${filteredAndSortedHistory.length} shown`}
          </span>
        )}
      </div>

      <Tabs
        activeTab={section}
        onChange={setSection}
        tabs={[
          { id: 'users', label: 'Users', count: users.length },
          { id: 'faves', label: 'Faves' },
          { id: 'watch', label: 'Watch', count: stats?.watch_users_count > 0 ? stats.watch_users_count : undefined },
        ]}
      />

      {section === 'faves' ? (
        <FavesPage embedded />
      ) : section === 'watch' ? (
        <WatchPage embedded />
      ) : (
        <>
          <Tabs
            activeTab={activeTab}
            onChange={setActiveTab}
            tabs={[
              { id: 'directory', label: 'Directory', count: users.length },
              { id: 'history', label: 'History (Stored Data)', count: historyUsers.length || users.length },
            ]}
          />

          {activeTab === 'directory' ? (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOnlyFavorites(false);
                setOnlyRenamed(false);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
                !onlyFavorites && !onlyRenamed
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              All ({users.length})
            </button>
            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
                onlyFavorites
                  ? 'bg-amber-500 text-white'
                  : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              ★ Favorites ({favoriteCount})
            </button>
            <button
              type="button"
              onClick={() => setOnlyRenamed((prev) => !prev)}
              className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors ${
                onlyRenamed
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Renamed ({renamedCount})
            </button>

            {/* Saved filter presets (#36) */}
            <FilterPresetChips
              presets={userPresets}
              onSave={saveUserPreset}
              onRemove={removeUserPreset}
              getFilters={getUserFilters}
              applyFilters={applyUserFilters}
            />
          </div>

          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              placeholder="Search users by name, past name, bio, country, or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" variant="primary">Search</Button>
          </form>

          {loading && users.length === 0 ? (
            <PageLoader />
          ) : visibleUsers.length === 0 ? (
            <EmptyState
              title={onlyFavorites ? 'No favorite users yet' : 'No users found'}
              description={
                onlyFavorites
                  ? 'Click the small star below any profile picture to add favorites.'
                  : 'Start tracking to collect user data.'
              }
            />
          ) : (
            <div className="space-y-3">
              {shownUsers.map((user) => (
                <UserCard
                  key={user.user_id}
                  user={user}
                  onClick={() => handleUserClick(user.user_id)}
                  onFavoriteChange={handleFavoriteChange}
                  onWatchChange={handleWatchChange}
                />
              ))}
              {shownUsers.length < visibleUsers.length && (
                <button
                  type="button"
                  onClick={() => setUserVisibleCount((c) => c + USER_CARD_PAGE)}
                  className="w-full py-2.5 rounded-lg border border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium transition-colors"
                >
                  Load more users ({shownUsers.length} of {visibleUsers.length} shown)
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          <div className="bg-white border border-gray-200 rounded-xl p-3 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                placeholder="Search stored history by username, past name, bio, country, language, or ID..."
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                className="flex-1"
              />
              <select
                value={historySort}
                onChange={(e) => setHistorySort(e.target.value)}
                aria-label="Sort users history"
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <Button size="sm" variant="outline" onClick={fetchHistoryUsers} loading={historyLoading} title="Reload user history from local DB (no Wakie calls)">
                <RefreshIcon className="w-4 h-4" />
                Reload DB
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: `All (${historyUsers.length})` },
                { id: 'fav', label: `★ Favorites (${historyUsers.filter((u) => u.is_favorite).length})` },
                { id: 'watch', label: `👁 Watching (${historyUsers.filter((u) => u.is_watching).length})` },
                { id: 'renamed', label: `Renamed (${historyUsers.filter((u) => u.username_changes > 0).length})` },
                { id: 'pics', label: `Pic changed (${historyUsers.filter((u) => u.avatar_versions > 1).length})` },
                { id: 'bios', label: `Bio changed (${historyUsers.filter((u) => u.bio_changes > 0).length})` },
                { id: 'has_bio', label: `Has bio (${historyUsers.filter((u) => u.bio || (u.bio_history || []).length > 0).length})` },
                { id: 'has_notes', label: `🏷 Notes/Tags (${historyUsers.filter((u) => u.private_note || (u.private_tags || []).length > 0).length})` },
                { id: 'cached', label: `Profile cached (${historyUsers.filter((u) => u.profile_cached).length})` },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setHistoryFilter(pill.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                    historyFilter === pill.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-gray-500">
              Click any card to expand all tracked info (username, image, bio history & stats) from stored data without visiting the user. Click <strong>↻ Refresh</strong> on a card to visit the user on Wakie and update their info.
            </p>
          </div>

          {historyError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between gap-3">
              <p className="text-xs text-red-700">{historyError}</p>
              <Button size="sm" variant="outline" onClick={fetchHistoryUsers} loading={historyLoading}>
                Retry
              </Button>
            </div>
          )}

          {historyLoading && historyUsers.length === 0 ? (
            <PageLoader />
          ) : !historyError && filteredAndSortedHistory.length === 0 ? (
            <EmptyState
              title="No matching user history"
              description="Try clearing your search or changing the active filter."
            />
          ) : historyError && filteredAndSortedHistory.length === 0 ? null : (
            <div className="space-y-3">
              {visibleHistory.map((user) => (
                <UserHistoryCard
                  key={user.user_id}
                  user={user}
                  connected={connected}
                  refreshing={Boolean(refreshingIds[user.user_id])}
                  refreshError={refreshErrors[user.user_id] || ''}
                  onRefresh={handleRefreshHistoryCard}
                  onFavoriteChange={handleFavoriteChange}
                  onWatchChange={handleWatchChange}
                  onPreviewImage={setPreviewImage}
                  onNoteUpdated={handleNoteUpdated}
                />
              ))}
              {visibleHistory.length < filteredAndSortedHistory.length && (
                <div className="flex justify-center pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setHistoryVisibleCount((n) => n + HISTORY_PAGE_SIZE)}
                  >
                    Show more ({(filteredAndSortedHistory.length - visibleHistory.length).toLocaleString()} remaining)
                  </Button>
                </div>
              )}
            </div>
          )}
        </>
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

export default UsersPage;
