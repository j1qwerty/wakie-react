import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { avatarApi, usernameApi, bioApi, usersApi, topicsApi, watchApi, usersBlockApi, favesApi, chatsApi } from '../../services/api';
import {
  ActivityPattern,
  Avatar,
  Badge,
  Button,
  Card,
  CopyButton,
  EmptyState,
  FavoriteStarButton,
  FetchFromWakieIcon,
  WatchEyeButton,
  ImageModal,
  Loader,
  PageLoader,
  Tabs,
} from '../../components/ui';
import { TopicCard } from '../../components/feed';
import { GiftsCard, SendGiftModal } from '../../components/ui';

const SHOW_LABELS = {
  country: 'Country',
  age: 'Age',
  age_only: 'Age',
  age_only_day: 'Age (day)',
  topics_list: 'Topics',
  clubs_list: 'Clubs',
  faves_list: 'Faves / Faved By',
  extended_stats: 'Extended stats',
  gifts: 'Gifts',
};

const errorText = (code) => {
  const map = {
    access_forbidden: 'Hidden by this user’s privacy settings.',
    user_denied: 'Hidden by this user’s privacy settings.',
    offline: 'Not connected to Wakie — connect first.',
    timeout: 'Wakie request timed out.',
    request_failed: 'Request failed.',
  };
  return map[code] || code || 'Unavailable';
};

const fmtDate = (s) => {
  if (!s) return '—';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? s : d.toLocaleDateString();
};

const todayLocalYmd = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

const fmtDateTime = (s) => {
  if (!s) return '—';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? s : d.toLocaleString();
};

const fmtBytes = (bytes) => {
  const n = Number(bytes || 0);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
};

const languageLabel = (langs) => {
  if (!Array.isArray(langs) || !langs.length) return '';
  return langs.map((l) => l.title_en || l.title || l.code).filter(Boolean).join(', ');
};

function PrivacyLock({ text }) {
  return (
    <div className="text-sm text-gray-500 bg-gray-50 border border-dashed border-gray-200 rounded-lg px-4 py-4">
      {text}
    </div>
  );
}

export function UserDetailPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { refreshKey, connected, stealthMode } = useApp();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [topics, setTopics] = useState([]);
  const [profileRow, setProfileRow] = useState(null);
  const [profileRaw, setProfileRaw] = useState(null);
  const [capabilities, setCapabilities] = useState(null);
  const [profileSource, setProfileSource] = useState('');
  const [profileError, setProfileError] = useState(null);
  const [stealthBlocked, setStealthBlocked] = useState(false);
  const [refreshingProfile, setRefreshingProfile] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [tagsDraft, setTagsDraft] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [noteError, setNoteError] = useState('');

  const [avatarHistory, setAvatarHistory] = useState(null);
  const [avatarHistoryLoading, setAvatarHistoryLoading] = useState(false);
  const [avatarHistoryError, setAvatarHistoryError] = useState(null);
  const [avatarKeepSaving, setAvatarKeepSaving] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const [usernameHistory, setUsernameHistory] = useState(null);
  const [usernameHistoryLoading, setUsernameHistoryLoading] = useState(false);
  const [usernameHistoryError, setUsernameHistoryError] = useState(null);

  const [bioHistory, setBioHistory] = useState(null);
  const [bioHistoryLoading, setBioHistoryLoading] = useState(false);
  const [bioHistoryError, setBioHistoryError] = useState(null);

  const [watching, setWatching] = useState(false);
  const [wakieFaveState, setWakieFaveState] = useState(null); // null=unknown, 'yes'=faved, 'request'=pending request
  const [wakieFaveBusy, setWakieFaveBusy] = useState(false);

  const handleWakieFaveToggle = async () => {
    if (wakieFaveBusy || !connected) return;
    setWakieFaveBusy(true);
    try {
      const isRequest = wakieFaveState === 'request';
      if (wakieFaveState === 'yes' || isRequest) {
        // Unfave / cancel pending request
        const res = await favesApi.remove(user.user_id);
        if (res?.ok === false) {
          alert(res.message || res.error || 'Failed to remove fave on Wakie');
        } else {
          setWakieFaveState(null);
        }
      } else {
        const res = await favesApi.add(user.user_id);
        if (res?.ok === false) {
          alert(res.message || res.error || 'Failed to fave on Wakie');
        } else {
          // Private profiles create a pending request instead of an instant fave.
          setWakieFaveState(isPrivate ? 'request' : 'yes');
        }
      }
    } catch (err) {
      alert(err.message || 'Fave action failed');
    } finally {
      setWakieFaveBusy(false);
    }
  };
  const [watchSaving, setWatchSaving] = useState(false);
  const [watchError, setWatchError] = useState(null);
  const [showSendGift, setShowSendGift] = useState(false);

  const [fetchingTopics, setFetchingTopics] = useState(false);
  const [topicsError, setTopicsError] = useState(null);
  const [showTopicFilters, setShowTopicFilters] = useState(false);
  const [topicSort, setTopicSort] = useState('date_desc');
  const [topicFromDate, setTopicFromDate] = useState('');
  const [topicToDate, setTopicToDate] = useState(() => todayLocalYmd());

  const [clubs, setClubs] = useState(null);
  const [clubsLoading, setClubsLoading] = useState(false);
  const [clubsError, setClubsError] = useState(null);

  const [favesDir, setFavesDir] = useState('received');
  const [favesByDir, setFavesByDir] = useState({ sent: [], received: [] });
  const [favesCursors, setFavesCursors] = useState({ sent: null, received: null });
  const [favesHasMore, setFavesHasMore] = useState({ sent: false, received: false });
  const [favesLoadingDir, setFavesLoadingDir] = useState({ sent: false, received: false });
  const [favesError, setFavesError] = useState({ sent: null, received: null });

  const autoLoadedForRef = useRef(null);

  const fetchUserData = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const [userData, topicsData] = await Promise.all([
        usersApi.getById(userId),
        topicsApi.get({ user_id: userId, limit: 100 }),
      ]);

      let baseUser = userData.user;
      setTopics(topicsData.topics || []);

      try {
        const pdata = await usersApi.getProfile(userId, connected && !stealthMode, false);
        setProfileRow(pdata.profile || null);
        setProfileRaw(pdata.raw || null);
        setCapabilities(pdata.capabilities || null);
        setProfileSource(pdata.source || '');
        setProfileError(pdata.live_error?.error || null);
        setStealthBlocked(Boolean(pdata.stealth_blocked));

        if (!baseUser && pdata.profile) {
          const row = pdata.profile;
          baseUser = {
            user_id: row.user_id,
            name: row.name,
            avatar_url: row.avatar_url,
            age: row.age,
            country: row.country,
            gender: row.gender,
            topics_found: 0,
          };
        }
      } catch (err) {
        console.error('Failed to fetch public profile:', err);
        setProfileError(err.message || 'request_failed');
      }

      setUser(baseUser);
      setNoteDraft(baseUser?.private_note || '');
      setTagsDraft(Array.isArray(baseUser?.private_tags) ? baseUser.private_tags.join(', ') : '');
    } catch (err) {
      console.error('Failed to fetch user:', err);
    } finally {
      setLoading(false);
    }
  }, [userId, connected, stealthMode]);

  const handleExplicitRefreshProfile = useCallback(async () => {
    if (!userId || refreshingProfile) return;
    setRefreshingProfile(true);
    setProfileError(null);
    try {
      const pdata = await usersApi.getProfile(userId, true, true);
      setProfileRow(pdata.profile || null);
      setProfileRaw(pdata.raw || null);
      setCapabilities(pdata.capabilities || null);
      setProfileSource(pdata.source || '');
      setProfileError(pdata.live_error?.error || null);
      setStealthBlocked(Boolean(pdata.stealth_blocked));
      const [userData, topicsData] = await Promise.all([
        usersApi.getById(userId),
        topicsApi.get({ user_id: userId, limit: 100 }),
      ]);
      if (userData?.user) setUser(userData.user);
      if (topicsData?.topics) setTopics(topicsData.topics);
    } catch (err) {
      console.error('Failed to refresh public profile:', err);
      setProfileError(err.message || 'request_failed');
    } finally {
      setRefreshingProfile(false);
    }
  }, [userId, refreshingProfile]);

  const loadAvatarHistory = useCallback(async () => {
    if (!userId) return;
    setAvatarHistoryLoading(true);
    setAvatarHistoryError(null);
    try {
      const data = await avatarApi.getHistory(userId);
      setAvatarHistory(data);
    } catch (err) {
      console.error('Failed to fetch picture history:', err);
      setAvatarHistoryError(err.message || 'request_failed');
    } finally {
      setAvatarHistoryLoading(false);
    }
  }, [userId]);

  const loadUsernameHistory = useCallback(async () => {
    if (!userId) return;
    setUsernameHistoryLoading(true);
    setUsernameHistoryError(null);
    try {
      const data = await usernameApi.getHistory(userId);
      setUsernameHistory(data);
    } catch (err) {
      console.error('Failed to fetch username history:', err);
      setUsernameHistoryError(err.message || 'request_failed');
    } finally {
      setUsernameHistoryLoading(false);
    }
  }, [userId]);

  const loadBioHistory = useCallback(async () => {
    if (!userId) return;
    setBioHistoryLoading(true);
    setBioHistoryError(null);
    try {
      const data = await bioApi.getHistory(userId);
      setBioHistory(data);
    } catch (err) {
      console.error('Failed to fetch bio history:', err);
      setBioHistoryError(err.message || 'request_failed');
    } finally {
      setBioHistoryLoading(false);
    }
  }, [userId]);

  // Sync the Wakie-native fave state from the loaded raw profile
  // (in_faves: 'yes' means we already faved them).
  useEffect(() => {
    if (profileRaw && typeof profileRaw === 'object') {
      if (profileRaw.in_faves === 'yes') {
        setWakieFaveState('yes');
      } else if (wakieFaveState === 'yes') {
        setWakieFaveState(null);
      }
    }
  }, [profileRaw]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    autoLoadedForRef.current = null;
    setClubs(null);
    setClubsError(null);
    setFavesDir('received');
    setFavesByDir({ sent: [], received: [] });
    setFavesCursors({ sent: null, received: null });
    setFavesHasMore({ sent: false, received: false });
    setFavesError({ sent: null, received: null });
    setTopicsError(null);
    setProfileRow(null);
    setProfileRaw(null);
    setCapabilities(null);
    setProfileError(null);
    setStealthBlocked(false);
    setAvatarHistory(null);
    setAvatarHistoryError(null);
    setUsernameHistory(null);
    setUsernameHistoryError(null);
    setBioHistory(null);
    setBioHistoryError(null);
    setPreviewImage(null);
    setWatching(false);
    setWatchError(null);
  }, [userId]);

  const loadWatchStatus = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await watchApi.status(userId);
      setWatching(Boolean(data.watching));
    } catch (err) {
      console.error('Failed to load watch status:', err);
    }
  }, [userId]);

  useEffect(() => {
    loadWatchStatus();
  }, [loadWatchStatus, refreshKey]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData, refreshKey]);

  useEffect(() => {
    loadAvatarHistory();
    loadUsernameHistory();
    loadBioHistory();
  }, [loadAvatarHistory, loadUsernameHistory, loadBioHistory, refreshKey]);

  const loadClubs = useCallback(async (force = false) => {
    if (!userId) return;
    setClubsLoading(true);
    setClubsError(null);
    try {
      const data = await usersApi.getProfileClubs(userId, force);
      setClubs(data.clubs || []);
    } catch (err) {
      console.error('Failed to fetch profile clubs:', err);
      setClubsError(err.message || 'request_failed');
      setClubs([]);
    } finally {
      setClubsLoading(false);
    }
  }, [userId]);

  const loadFaves = useCallback(async (dir, reset = false, force = false) => {
    if (!userId) return;
    setFavesLoadingDir((prev) => ({ ...prev, [dir]: true }));
    setFavesError((prev) => ({ ...prev, [dir]: null }));
    try {
      const lastId = reset ? null : favesCursors[dir];
      const data = await usersApi.getProfileFaves(userId, dir, lastId, 50, force);
      const items = data.faves || [];
      setFavesByDir((prev) => ({
        ...prev,
        [dir]: reset ? items : [...prev[dir], ...items],
      }));
      setFavesCursors((prev) => ({ ...prev, [dir]: data.nextCursor || null }));
      setFavesHasMore((prev) => ({ ...prev, [dir]: Boolean(data.hasMore) }));
    } catch (err) {
      console.error(`Failed to fetch faves (${dir}):`, err);
      setFavesError((prev) => ({ ...prev, [dir]: err.message || 'request_failed' }));
    } finally {
      setFavesLoadingDir((prev) => ({ ...prev, [dir]: false }));
    }
  }, [userId, favesCursors]);

  const loadTopicsLive = useCallback(async (reset = false, force = false) => {
    if (!userId) return;
    setFetchingTopics(true);
    setTopicsError(null);
    try {
      const lastId = reset ? null : (topics[topics.length - 1]?.topic_id || null);
      const data = await usersApi.getProfileTopics(userId, lastId, 20, force);
      const topicsData = await topicsApi.get({ user_id: userId, limit: 100 });
      setTopics(topicsData.topics || []);
      if (data.hasMore === false && (topicsData.topics || []).length === 0) {
        setTopics([]);
      }
    } catch (err) {
      console.error('Failed to fetch user topics:', err);
      setTopicsError(err.message || 'request_failed');
    } finally {
      setFetchingTopics(false);
    }
  }, [userId, topics]);

  // Auto-load allowed public sections once per opened profile when connected (skipped in Stealth Mode).
  useEffect(() => {
    if (!userId || !connected || !capabilities || stealthMode) return;
    if (autoLoadedForRef.current === userId) return;
    autoLoadedForRef.current = userId;

    if (capabilities.can_view_clubs && clubs === null) loadClubs(false);
    if (capabilities.can_view_faves) {
      loadFaves('received', true, false);
      loadFaves('sent', true, false);
    }
    if (capabilities.can_view_topics && Number(profileRaw?.stats?.topics || 0) > 0) {
      loadTopicsLive(true, false);
    }
  }, [userId, connected, stealthMode, capabilities, profileRaw, clubs, loadClubs, loadFaves, loadTopicsLive]);

  const stats = profileRaw?.stats || profileRow?.stats || {};
  const customInfo = useMemo(() => {
    if (!Array.isArray(profileRaw?.custom_info)) return [];
    return profileRaw.custom_info.flat().filter((x) => x && x.t);
  }, [profileRaw]);

  const statItems = useMemo(() => ([
    ['Topics', stats.topics],
    ['Faves (they faved)', stats.faves],
    ['Faved By (faved them)', stats.faved],
    ['Clubs', stats.clubs],
    ['Profile clubs', stats.profile_clubs],
    ['Talks', stats.talks],
    ['Topics answered', stats.topics_answered],
    ['Topics requested', stats.topics_requested],
  ].filter(([, v]) => v !== undefined && v !== null)), [stats]);

  const otherDir = favesDir === 'received' ? 'sent' : 'received';
  const otherDirIds = useMemo(
    () => new Set((favesByDir[otherDir] || []).map((f) => f.user_id)),
    [favesByDir, otherDir],
  );

  const filteredTopics = useMemo(() => {
    const fromIso = topicFromDate ? new Date(`${topicFromDate}T00:00:00.000`).getTime() : null;
    const toIso = topicToDate ? new Date(`${topicToDate}T23:59:59.999`).getTime() : null;
    const list = topics.filter((t) => {
      const ts = new Date(t.created_at || t.fetched_at || 0).getTime();
      if (fromIso && !Number.isNaN(fromIso) && ts < fromIso) return false;
      if (toIso && !Number.isNaN(toIso) && ts > toIso) return false;
      return true;
    });
    const sorted = [...list];
    sorted.sort((a, b) => {
      const ta = new Date(a.created_at || a.fetched_at || 0).getTime();
      const tb = new Date(b.created_at || b.fetched_at || 0).getTime();
      if (topicSort === 'date_asc') return ta - tb;
      if (topicSort === 'likes_desc') return (b.likes || 0) - (a.likes || 0) || tb - ta;
      if (topicSort === 'comments_desc') return (b.comments || 0) - (a.comments || 0) || tb - ta;
      return tb - ta;
    });
    return sorted;
  }, [topics, topicSort, topicFromDate, topicToDate]);

  if (loading) {
    return <PageLoader />;
  }

  if (!user) {
    return (
      <EmptyState
        title="User not found"
        description="The user you're looking for doesn't exist."
        action={<Button onClick={() => navigate('/users')}>Back to Users</Button>}
      />
    );
  }

  const displayName = profileRaw?.name || user.name || 'Unknown';
  const avatarUrl = profileRow?.avatar_url || user.avatar_url || '';
  const about = profileRaw ? profileRaw.about : (user.bio || '');
  const age = profileRaw ? profileRaw.age : user.age;
  const country = profileRaw
    ? (profileRaw.country && (profileRaw.country.title || profileRaw.country.a2) || profileRaw.country)
    : user.country;
  const gender = profileRaw?.gender || user.gender || '';
  const userStatus = profileRaw?.status || user.status || '';
  const ratingVal = profileRaw?.rating ? Number(profileRaw.rating.value || 0) : Number(user.rating_value || 0);
  const ratingCnt = profileRaw?.rating ? Number(profileRaw.rating.count || 0) : Number(user.rating_count || 0);
  const languages = languageLabel(profileRaw?.user_languages || user.languages);
  const showList = capabilities?.show || [];
  const isPrivate = Boolean(capabilities?.is_private);
  // Raw `birthday` can be populated even when age is hidden (e.g. public show: []),
  // so only display it when an age flag is actually shared and the profile is not private.
  const canShowBirthday = Boolean(
    profileRaw?.birthday &&
    !isPrivate &&
    showList.some((s) => s === 'age' || s === 'age_only')
  );
  const activeFaves = favesByDir[favesDir] || [];
  const activeCursor = favesCursors[favesDir];
  const activeMore = favesHasMore[favesDir];
  const activeFavesLoading = favesLoadingDir[favesDir];
  const activeFavesError = favesError[favesDir];
  const pictureHistory = avatarHistory?.history || [];
  const pictureKept = Boolean(avatarHistory?.kept);
  const nameHistory = usernameHistory?.history || [];
  const bioHistoryList = bioHistory?.history || [];
  const pastNames = nameHistory.filter((n) => !n.is_current).map((n) => n.name).filter(Boolean);
  const wakieLastSeen = profileRaw?.last_seen || user.wakie_last_seen || null;
  const appLastSeen = user.last_seen || null;

  const toggleAvatarKeep = async () => {
    setAvatarKeepSaving(true);
    setAvatarHistoryError(null);
    try {
      const nextKeep = !pictureKept;
      const res = await avatarApi.setKeep(user.user_id, nextKeep, {
        name: displayName,
        avatar_url: avatarUrl,
      });
      setAvatarHistory((prev) => ({
        ...(prev || { history: [], total: 0 }),
        user_id: user.user_id,
        name: displayName,
        avatar_url: avatarUrl,
        kept: Boolean(res.keep),
        keep: res.keep ? {
          user_id: user.user_id,
          name: displayName,
          avatar_url: avatarUrl,
        } : null,
      }));
    } catch (err) {
      console.error('Failed to update keep list:', err);
      setAvatarHistoryError(err.message || 'Could not update keep list');
    } finally {
      setAvatarKeepSaving(false);
    }
  };

  const toggleWatch = async () => {
    setWatchSaving(true);
    setWatchError(null);
    try {
      const nextWatch = !watching;
      const res = await watchApi.set(user.user_id, nextWatch, {
        name: displayName,
        avatar_url: avatarUrl,
      });
      setWatching(Boolean(res.watching));
    } catch (err) {
      console.error('Failed to update watch status:', err);
      setWatchError(err.message || 'Could not update watch list');
    } finally {
      setWatchSaving(false);
    }
  };

  const handleSaveDetailNote = async (e) => {
    e?.preventDefault();
    if (!userId || savingNote) return;
    setSavingNote(true);
    setNoteError('');
    try {
      const res = await usersApi.saveNote(userId, noteDraft, tagsDraft);
      setUser((prev) => (prev ? {
        ...prev,
        private_note: res.note || '',
        private_tags: res.tags || [],
        note_updated_at: res.updated_at || null,
      } : prev));
      setEditingNote(false);
    } catch (err) {
      setNoteError(err.message || 'Failed to save note');
    } finally {
      setSavingNote(false);
    }
  };

  const openPicturePreview = (item) => {
    const currentLabel = item.is_current ? 'Current picture' : 'Old picture';
    setPreviewImage({
      src: item.display_url || item.avatar_url || avatarUrl,
      title: `${displayName} — ${currentLabel}`,
      subtitle: `First seen ${fmtDateTime(item.first_seen)} · Last seen ${fmtDateTime(item.last_seen)}`,
    });
  };

  return (
    <div className="space-y-4">
      {previewImage && (
        <ImageModal
          isOpen={Boolean(previewImage)}
          onClose={() => setPreviewImage(null)}
          src={previewImage.src}
          title={previewImage.title}
          subtitle={previewImage.subtitle}
        />
      )}
      <Button variant="ghost" onClick={() => navigate('/users')}>
        ← Back to Users
      </Button>

      <Card>
        <div className="flex items-start gap-4">
          <div className="flex flex-col items-center gap-1 shrink-0">
            <Avatar src={avatarUrl} name={displayName} size="xl" />
            <div className="flex items-center gap-1">
              <FavoriteStarButton
                userId={user.user_id}
                isFavorite={Boolean(user.is_favorite)}
                userName={displayName}
                avatarUrl={avatarUrl}
                onChange={(uid, nextFav) => {
                  setUser((prev) => (prev ? { ...prev, is_favorite: nextFav ? 1 : 0 } : prev));
                  setTopics((prev) => prev.map((t) => (t.author_id === uid ? { ...t, is_favorite: nextFav ? 1 : 0 } : t)));
                }}
              />
              <WatchEyeButton
                userId={user.user_id}
                isWatching={watching}
                userName={displayName}
                avatarUrl={avatarUrl}
                onChange={(uid, nextWatch) => {
                  setWatching(Boolean(nextWatch));
                  setTopics((prev) => prev.map((t) => (t.author_id === uid ? { ...t, is_watching: Boolean(nextWatch) } : t)));
                }}
              />
              <button
                type="button"
                onClick={handleWakieFaveToggle}
                disabled={!connected || wakieFaveBusy}
                title={
                  wakieFaveState === 'yes'
                    ? 'Remove from your Wakie faves (faves.remove)'
                    : wakieFaveState === 'request'
                      ? 'Cancel pending fave request (faves.remove)'
                      : connected
                        ? `Fave this user on Wakie (faves.add)${isPrivate ? ' — private profile sends a request' : ''}`
                        : 'Connect to Wakie to fave'
                }
                className={`w-7 h-7 flex items-center justify-center rounded-full border transition-colors disabled:opacity-50 cursor-pointer ${
                  wakieFaveState === 'yes'
                    ? 'bg-rose-50 border-rose-300 text-rose-600 hover:bg-rose-100'
                    : wakieFaveState === 'request'
                      ? 'bg-amber-50 border-amber-300 text-amber-600 hover:bg-amber-100'
                      : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {wakieFaveBusy ? (
                  <span className="inline-block w-3.5 h-3.5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                ) : wakieFaveState === 'request' ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill={wakieFaveState === 'yes' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-gray-800">{displayName}</h2>
              <Button
                size="sm"
                variant={watching ? 'primary' : 'outline'}
                onClick={toggleWatch}
                loading={watchSaving}
                title={watching ? 'Stop tracking this user in Watch Feed' : 'Track this user in Watch Feed'}
              >
                {watching ? '★ Watching' : '☆ Watch user'}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleExplicitRefreshProfile}
                loading={refreshingProfile}
                disabled={!connected}
                title={
                  !connected
                    ? 'Connect to Wakie first to visit and refresh this user profile'
                    : (stealthMode
                        ? 'Explicit Refresh: visits this profile on Wakie and updates stored data even while Stealth Mode is ON'
                        : 'Refresh public profile from Wakie')
                }
              >
                <FetchFromWakieIcon className="w-4 h-4" />
                Refresh profile
              </Button>
              {isPrivate && <Badge variant="warning">Private profile</Badge>}
              {profileRaw?.in_faves === 'yes' && <Badge variant="primary">In my faves</Badge>}
              {profileRaw?.name_hidden && <Badge variant="default">Name hidden</Badge>}
              {profileRow?.fetched_at && (
                <span className="text-[11px] text-gray-400">
                  Profile fetched {fmtDateTime(profileRow.fetched_at)}
                  {profileSource ? ` (${profileSource})` : ''}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
              {gender && <Badge variant="default">{gender}</Badge>}
              {age !== null && age !== undefined && age !== '' && <Badge variant="info">{age} yrs</Badge>}
              {country && <Badge variant="default">{country}</Badge>}
              {userStatus && <Badge variant={userStatus === 'online' ? 'success' : 'default'}>{userStatus}</Badge>}
              {ratingCnt > 0 && (
                <span className="text-sm text-gray-500">★ {ratingVal.toFixed(1)} ({ratingCnt})</span>
              )}
            </div>

            {about ? (
              <p className="text-sm text-gray-700 mt-3 whitespace-pre-wrap">{about}</p>
            ) : (
              <p className="text-xs text-gray-400 mt-3">
                {profileRaw
                  ? 'No public about text.'
                  : (stealthMode ? 'Showing stored DB info (Stealth Mode ON). Click ↻ Refresh profile to visit on Wakie.' : 'Connect to load full public profile from Wakie.')}
              </p>
            )}

            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
              {languages && <span>Languages: {languages}</span>}
              {wakieLastSeen ? (
                <span
                  className="text-emerald-700 font-medium"
                  title="Last seen reported by Wakie in this user's public profile"
                >
                  Last seen (Wakie): {fmtDateTime(wakieLastSeen)}
                </span>
              ) : appLastSeen ? (
                <span
                  className="text-amber-700 font-medium"
                  title="Wakie profile did not provide last seen; this is the last time the app database tracked this user"
                >
                  Last seen (app DB): {fmtDateTime(appLastSeen)}
                </span>
              ) : null}
              {profileRaw?.timezone && <span>Timezone: {profileRaw.timezone}</span>}
              {canShowBirthday && <span>Birthday: {profileRaw.birthday}</span>}
              <span>Stored topics: {user.topics_found || 0}</span>
            </div>

            <div className="text-xs text-gray-400 mt-2 font-mono flex items-center gap-1.5 flex-wrap">
              <span>ID: {user.user_id}</span>
              <CopyButton value={user.user_id} title={`Copy user ID: ${user.user_id}`} />
              <CopyButton value={user.name} title={`Copy username: ${user.name}`} />
              <CopyButton
                value={`https://wakie.com/user/${user.user_id}`}
                title="Copy profile link"
              />
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <button
                type="button"
                onClick={async () => {
                  if (!connected) { alert('Connect to Wakie first.'); return; }
                  const compliment = window.prompt(`Send a chat request / compliment to ${user.name}?\n(Leave the text empty to send a plain chat request)`,'');
                  if (compliment === null) return;
                  try {
                    const res = await chatsApi.request(user.user_id, compliment.trim() || null);
                    window.alert(res?.ok ? 'Chat request sent on Wakie.' : (res?.message || 'Request failed.'));
                  } catch (e) { window.alert(e.message || 'Failed to send chat request.'); }
                }}
                className="text-xs text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                title="Start a chat or send a compliment request on Wakie (chat.request)"
              >
                💬 Chat / Compliment
              </button>
              <span className="text-gray-300">·</span>
              <button
                type="button"
                onClick={async () => {
                  if (!window.confirm(`Block ${user.name} on Wakie? They will not be able to interact with you.`)) return;
                  try { await usersBlockApi.block(user.user_id); window.alert('User blocked on Wakie.'); }
                  catch (e) { window.alert(e.message || 'Failed to block.'); }
                }}
                className="text-xs text-red-600 hover:text-red-800 font-medium cursor-pointer"
                title="Block this user on Wakie (user.block)"
              >
                🚫 Block user
              </button>
              <span className="text-gray-300">·</span>
              <button
                type="button"
                onClick={async () => {
                  if (!window.confirm(`Unblock ${user.name} on Wakie?`)) return;
                  try { await usersBlockApi.unblock(user.user_id); window.alert('User unblocked on Wakie.'); }
                  catch (e) { window.alert(e.message || 'Failed to unblock.'); }
                }}
                className="text-xs text-gray-500 hover:text-gray-800 font-medium cursor-pointer"
                title="Unblock this user on Wakie (user.unblock)"
              >
                Unblock
              </button>
              <span className="text-gray-300">·</span>
              <button
                type="button"
                onClick={async () => {
                  if (!connected) { window.alert('Connect to Wakie first to report a user.'); return; }
                  if (!window.confirm(`Report ${user.name}'s profile to Wakie moderators?`)) return;
                  try {
                    await topicsApi.reportUser(user.user_id, 'other', 'Profile reported from WakeUp app', 'username');
                    window.alert('Profile reported to Wakie.');
                  } catch (e) { window.alert(e.message || 'Failed to report user.'); }
                }}
                className="text-xs text-orange-600 hover:text-orange-800 font-medium cursor-pointer"
                title="Report this profile to Wakie moderators (user.complaint)"
              >
                ⚑ Report user
              </button>
              <span className="text-gray-300">·</span>
              <button
                type="button"
                onClick={async () => {
                  if (!window.confirm(`Hide ${user.name}'s topics from your local feeds? (local only — Wakie is not notified)`)) return;
                  try {
                    await topicsApi.toggleHiddenUser(user.user_id, true, user.name, user.avatar_url || null);
                    window.alert(`${user.name} hidden. Manage in Settings → Privacy.`);
                  } catch (e) { window.alert(e.message || 'Failed to hide user topics.'); }
                }}
                className="text-xs text-gray-500 hover:text-gray-800 font-medium cursor-pointer"
                title="Hide this user's topics from my feeds (local filter)"
              >
                🙈 Hide topics
              </button>
            </div>
            {pastNames.length > 0 && (
              <p className="text-xs text-indigo-700 mt-1">
                Previously known as: {pastNames.join(', ')}
              </p>
            )}
            {watching && (
              <p className="text-xs text-cyan-700 mt-1">
                Watched — activity is tracked in{' '}
                <button type="button" onClick={() => navigate('/watch')} className="underline hover:text-cyan-900">
                  Watch Feed
                </button>{' '}
                (local addon).
              </p>
            )}

            <div className="flex items-center gap-3 flex-wrap">
              <GiftsCard userId={user.user_id} />
              <button
                type="button"
                onClick={() => setShowSendGift(true)}
                disabled={!connected}
                title={connected ? 'Send a virtual gift on Wakie (paidfeatures.gifts.send)' : 'Connect to Wakie to send gifts'}
                className={`text-xs font-medium cursor-pointer ${connected ? 'text-amber-600 hover:text-amber-800' : 'text-gray-400'}`}
              >
                🎁 Send a gift
              </button>
            </div>
            {showSendGift && (
              <SendGiftModal
                userId={user.user_id}
                userName={user.name}
                onClose={() => setShowSendGift(false)}
                onSent={() => { /* gift list refreshes next open */ }}
              />
            )}

            {/* Online pattern built from every logged activity (#35) */}
            <div className="mt-2">
              <ActivityPattern userId={user.user_id} compact={false} />
            </div>
            {watchError && (
              <p className="text-xs text-red-600 mt-1">{watchError}</p>
            )}
          </div>
        </div>

        {statItems.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
            {statItems.map(([label, value]) => (
              <div key={label} className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2">
                <div className="text-lg font-semibold text-gray-800">{Number(value).toLocaleString()}</div>
                <div className="text-[11px] text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        )}

        {customInfo.length > 0 && (
          <div className="mt-4">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Custom info</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
              {customInfo.map((item, idx) => (
                <div key={`${item.t}-${idx}`} className="flex justify-between gap-3 text-sm border-b border-gray-100 py-1">
                  <span className="text-gray-500">{item.t}</span>
                  <span className="text-gray-800 font-medium text-right">{typeof item.v === 'object' ? JSON.stringify(item.v) : String(item.v)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 space-y-2">
          {(stealthMode || stealthBlocked) && (
            <div className="text-xs text-purple-800 bg-purple-50 border border-purple-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2 flex-wrap">
              <span>
                🥷 <strong>Stealth Mode is ON</strong> — opened stored local DB data without sending a live profile visit.
              </span>
              {connected && (
                <Button size="sm" variant="outline" onClick={handleExplicitRefreshProfile} loading={refreshingProfile}>
                  ↻ Visit &amp; Refresh now
                </Button>
              )}
            </div>
          )}
          {profileError && (
            <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              {profileRow
                ? `Showing cached profile. Live refresh failed: ${errorText(profileError)}`
                : `Could not load full profile: ${errorText(profileError)}`}
            </div>
          )}

          {capabilities && (
            <div className="text-xs text-gray-500 flex flex-wrap items-center gap-1.5">
              <span>{isPrivate ? 'Private account restrictions apply.' : 'Public visibility settings:'}</span>
              {showList.length === 0 ? (
                <span className="italic">none shared</span>
              ) : (
                showList.map((s) => (
                  <Badge key={s} variant="default" size="sm">{SHOW_LABELS[s] || s}</Badge>
                ))
              )}
              {isPrivate && <span className="text-amber-700">(private profiles hide topics, clubs, and fave lists)</span>}
            </div>
          )}
        </div>
      </Card>

      <Card
        title="Private Notes & Tags (Local only)"
        actions={(
          <Button size="sm" variant="ghost" onClick={() => setEditingNote((v) => !v)}>
            {editingNote ? 'Cancel' : (user.private_note || (user.private_tags || []).length > 0 ? 'Edit' : '+ Add note / tags')}
          </Button>
        )}
      >
        {editingNote ? (
          <form onSubmit={handleSaveDetailNote} className="space-y-2.5">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Tags (comma-separated)</label>
              <input
                type="text"
                value={tagsDraft}
                onChange={(e) => setTagsDraft(e.target.value)}
                placeholder="e.g., alt account, met in X club"
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Private Note</label>
              <textarea
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Stored locally in your SQLite database only..."
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400"
              />
            </div>
            {noteError && <p className="text-xs text-red-600">{noteError}</p>}
            <div className="flex justify-end">
              <Button type="submit" size="sm" variant="primary" loading={savingNote}>
                Save Note &amp; Tags
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-2">
            {Array.isArray(user.private_tags) && user.private_tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {user.private_tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-800 border border-violet-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
            {user.private_note ? (
              <p className="text-sm text-gray-800 whitespace-pre-wrap">{user.private_note}</p>
            ) : (!Array.isArray(user.private_tags) || user.private_tags.length === 0) ? (
              <p className="text-xs text-gray-400 italic">No private notes or tags yet — click &ldquo;+ Add note / tags&rdquo; to attach local-only context.</p>
            ) : null}
          </div>
        )}
      </Card>

      <Card
        title="Picture history"
        actions={(
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              size="sm"
              variant="ghost"
              onClick={loadAvatarHistory}
              loading={avatarHistoryLoading}
            >
              Refresh
            </Button>
            <Button
              size="sm"
              variant={pictureKept ? 'primary' : 'outline'}
              onClick={toggleAvatarKeep}
              loading={avatarKeepSaving}
            >
              {pictureKept ? '★ Kept in image data' : 'Keep image data'}
            </Button>
          </div>
        )}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span>{pictureHistory.length} saved picture version{pictureHistory.length === 1 ? '' : 's'}</span>
          {pictureKept && <Badge variant="success" size="sm">Saved keep-list user</Badge>}
          {avatarHistory?.local_url && <Badge variant="info" size="sm">Cached locally</Badge>}
          <span className="text-gray-400">Users on the keep list are not deleted when you clear image data in Settings.</span>
        </div>

        {avatarHistoryError && (
          <div className="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            {avatarHistoryError}
          </div>
        )}

        {avatarHistoryLoading && !avatarHistory ? (
          <div className="py-6 flex justify-center"><Loader /></div>
        ) : pictureHistory.length === 0 ? (
          <p className="text-sm text-gray-500 mt-3">
            No saved pictures yet for this user. New pictures are recorded automatically as they are seen.
          </p>
        ) : (
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[520px] overflow-y-auto pr-1">
            {pictureHistory.map((item) => (
              <div
                key={item.id || `${item.avatar_key}-${item.first_seen}`}
                className={`rounded-lg border p-2 ${item.is_current ? 'border-blue-300 bg-blue-50/50' : 'border-gray-200 bg-white'}`}
              >
                <button
                  type="button"
                  onClick={() => openPicturePreview(item)}
                  className="block w-full aspect-square rounded-md overflow-hidden bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  title="Open picture preview"
                >
                  <img
                    src={item.display_url || item.avatar_url}
                    alt={`${displayName} picture`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      if (item.avatar_url && e.currentTarget.src !== item.avatar_url) {
                        e.currentTarget.src = item.avatar_url;
                      }
                    }}
                  />
                </button>
                <div className="mt-2 flex flex-wrap items-center gap-1">
                  {item.is_current && <Badge variant="primary" size="sm">Current</Badge>}
                  <Badge
                    variant={item.status === 'downloaded' ? 'success' : item.status === 'failed' ? 'danger' : 'warning'}
                    size="sm"
                  >
                    {item.status === 'downloaded' ? 'Cached' : item.status === 'failed' ? 'Failed' : 'Pending'}
                  </Badge>
                  {item.local_url && item.file_size > 0 && (
                    <span className="text-[10px] text-gray-400">{fmtBytes(item.file_size)}</span>
                  )}
                </div>
                <div className="text-[11px] text-gray-500 mt-1 space-y-0.5">
                  <div>First: {fmtDateTime(item.first_seen)}</div>
                  <div>Last: {fmtDateTime(item.last_seen)}</div>
                  {item.last_error && <div className="text-red-500 truncate" title={item.last_error}>{item.last_error}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card
        title="Username history"
        actions={(
          <Button
            size="sm"
            variant="ghost"
            onClick={loadUsernameHistory}
            loading={usernameHistoryLoading}
          >
            Refresh
          </Button>
        )}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span>{nameHistory.length} recorded username{nameHistory.length === 1 ? '' : 's'}</span>
          {Number(usernameHistory?.changes || 0) > 0 && (
            <Badge variant="info" size="sm">
              {usernameHistory.changes} change{usernameHistory.changes === 1 ? '' : 's'}
            </Badge>
          )}
          <span className="text-gray-400">New usernames are recorded automatically whenever this user is seen.</span>
        </div>

        {usernameHistoryError && (
          <div className="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            {usernameHistoryError}
          </div>
        )}

        {usernameHistoryLoading && !usernameHistory ? (
          <div className="py-4 flex justify-center"><Loader /></div>
        ) : nameHistory.length === 0 ? (
          <p className="text-sm text-gray-500 mt-3">
            No username history recorded yet for this user.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-gray-100 border border-gray-200 rounded-lg max-h-72 overflow-y-auto">
            {nameHistory.map((item) => (
              <div
                key={item.id || `${item.name}-${item.first_seen}`}
                className={`flex items-center justify-between gap-3 px-3 py-2 ${item.is_current ? 'bg-blue-50/40' : 'bg-white'}`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-medium text-sm text-gray-800 truncate">{item.name}</span>
                  {item.is_current && <Badge variant="primary" size="sm">Current</Badge>}
                </div>
                <div className="text-[11px] text-gray-500 text-right shrink-0">
                  <span>First: {fmtDateTime(item.first_seen)}</span>
                  <span className="mx-1.5">·</span>
                  <span>Last: {fmtDateTime(item.last_seen)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card
        title="Bio history"
        actions={(
          <Button
            size="sm"
            variant="ghost"
            onClick={loadBioHistory}
            loading={bioHistoryLoading}
          >
            Refresh
          </Button>
        )}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span>{bioHistoryList.length} recorded bio{bioHistoryList.length === 1 ? '' : 's'}</span>
          {Number(bioHistory?.changes || 0) > 0 && (
            <Badge variant="info" size="sm">
              {bioHistory.changes} change{bioHistory.changes === 1 ? '' : 's'}
            </Badge>
          )}
          <span className="text-gray-400">Bio changes are recorded automatically whenever seen.</span>
        </div>

        {bioHistoryError && (
          <div className="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            {bioHistoryError}
          </div>
        )}

        {bioHistoryLoading && !bioHistory ? (
          <div className="py-4 flex justify-center"><Loader /></div>
        ) : bioHistoryList.length === 0 ? (
          <p className="text-sm text-gray-500 mt-3">
            No bio history recorded yet for this user.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-gray-100 border border-gray-200 rounded-lg max-h-72 overflow-y-auto">
            {bioHistoryList.map((item) => (
              <div
                key={item.id || `${item.bio}-${item.first_seen}`}
                className={`px-3 py-2.5 ${item.is_current ? 'bg-blue-50/40' : 'bg-white'}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  {item.is_current ? <Badge variant="primary" size="sm">Current</Badge> : <Badge variant="default" size="sm">Past</Badge>}
                  <span className="text-[11px] text-gray-500">
                    First: {fmtDateTime(item.first_seen)} · Last: {fmtDateTime(item.last_seen)}
                  </span>
                </div>
                <p className="text-sm text-gray-800 whitespace-pre-wrap">{item.bio}</p>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card
        title="Clubs"
        actions={connected && capabilities?.can_view_clubs && (
          <Button size="sm" variant="ghost" onClick={() => loadClubs(true)} loading={clubsLoading}>
            Refresh
          </Button>
        )}
      >
        {!capabilities ? (
          <PrivacyLock
            text={
              stealthMode
                ? 'Stealth Mode is ON — click ↻ Refresh profile above to check clubs on Wakie.'
                : (connected ? 'Loading profile capabilities…' : 'Connect to Wakie to load this user’s profile and clubs.')
            }
          />
        ) : !capabilities.can_view_clubs ? (
          <PrivacyLock
            text={isPrivate
              ? 'Clubs are hidden because this profile is private.'
              : 'This user does not share their clubs list (clubs_list not enabled).'}
          />
        ) : clubsLoading && clubs === null ? (
          <div className="py-4 flex justify-center"><Loader /></div>
        ) : clubsError ? (
          <PrivacyLock text={`Could not load clubs: ${errorText(clubsError)}`} />
        ) : clubs === null ? (
          <PrivacyLock
            text={stealthMode
              ? 'Stealth Mode is ON — click Refresh above to load clubs from Wakie.'
              : 'Connect to Wakie to load this user’s profile clubs.'}
          />
        ) : (clubs || []).length === 0 ? (
          <p className="text-sm text-gray-500">No profile clubs to show.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {clubs.map((club) => (
              <div key={club.id} className="border border-gray-200 rounded-lg p-3 flex items-start gap-3">
                <Avatar src={club.avatar} name={club.title} size="lg" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-gray-800 truncate">{club.title}</span>
                    {club.type && <Badge variant={club.type === 'private' ? 'warning' : 'info'} size="sm">{club.type}</Badge>}
                  </div>
                  {club.description && (
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 whitespace-pre-wrap">{club.description}</p>
                  )}
                  <div className="text-[11px] text-gray-500 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                    <span>Members: {club.stats?.members ?? '—'}</span>
                    {club.owner_name && <span>Owner: {club.owner_name}</span>}
                    {club.user_club?.joined && <span>Joined: {fmtDate(club.user_club.joined)}</span>}
                    {club.user_club?.roles?.length > 0 && <span>Roles: {club.user_club.roles.join(', ')}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card title="Faves">
        {!capabilities ? (
          <PrivacyLock
            text={
              stealthMode
                ? 'Stealth Mode is ON — click ↻ Refresh profile above to check fave lists on Wakie.'
                : (connected ? 'Loading profile capabilities…' : 'Connect to Wakie to load this user’s fave lists.')
            }
          />
        ) : !capabilities.can_view_faves ? (
          <PrivacyLock
            text={isPrivate
              ? 'Fave lists are hidden because this profile is private.'
              : 'This user does not share their fave lists (faves_list not enabled).'}
          />
        ) : (
          <>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <Tabs
                activeTab={favesDir}
                onChange={setFavesDir}
                tabs={[
                  { id: 'received', label: 'Faved By (who faved them)', count: stats.faved },
                  { id: 'sent', label: 'Their Faves (whom they faved)', count: stats.faves },
                ]}
              />
              {connected && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => loadFaves(favesDir, true, true)}
                  loading={activeFavesLoading}
                >
                  Refresh
                </Button>
              )}
            </div>

            {!connected && activeFaves.length === 0 ? (
              <div className="mt-3"><PrivacyLock text="Connect to Wakie to load this user’s fave lists." /></div>
            ) : stealthMode && activeFaves.length === 0 && !activeFavesLoading && !activeFavesError ? (
              <div className="mt-3"><PrivacyLock text="Stealth Mode is ON — click Refresh above to load fave lists from Wakie." /></div>
            ) : activeFavesError ? (
              <div className="mt-3"><PrivacyLock text={`Could not load faves: ${errorText(activeFavesError)}`} /></div>
            ) : activeFavesLoading && activeFaves.length === 0 ? (
              <div className="py-4 flex justify-center"><Loader /></div>
            ) : activeFaves.length === 0 ? (
              <p className="text-sm text-gray-500 mt-3">No faves to show in this list.</p>
            ) : (
              <>
                <div className="mt-3 space-y-2 max-h-[480px] overflow-y-auto pr-1">
                  {activeFaves.map((f) => (
                    <div
                      key={`${favesDir}:${f.fave_id || f.user_id}`}
                      onClick={() => navigate(`/users/${f.user_id}`)}
                      className="flex items-center gap-3 border border-gray-200 rounded-lg p-2.5 hover:bg-gray-50 cursor-pointer"
                    >
                      <Avatar src={f.avatar_url} name={f.name} size="md" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-gray-800 truncate">{f.name}</span>
                          {f.gender && <Badge variant="default" size="sm">{f.gender}</Badge>}
                          {f.age && <Badge variant="info" size="sm">{f.age} yrs</Badge>}
                          {otherDirIds.has(f.user_id) && <Badge variant="success" size="sm">Mutual</Badge>}
                        </div>
                        <div className="text-[11px] text-gray-500 flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
                          {f.country && <span>{f.country}</span>}
                          {f.rating_value > 0 && <span>★ {Number(f.rating_value).toFixed(1)} ({f.rating_count || 0})</span>}
                          <span>Faved: {fmtDate(f.fave_created_at)}</span>
                          {languageLabel(f.languages) && <span>{languageLabel(f.languages)}</span>}
                        </div>
                      </div>
                      <span className="text-gray-300 text-lg shrink-0">›</span>
                    </div>
                  ))}
                </div>
                {activeMore && (
                  <div className="mt-3">
                    <Button
                      size="sm"
                      variant="primary"
                      loading={activeFavesLoading}
                      onClick={() => loadFaves(favesDir, false, true)}
                    >
                      Load more {favesDir === 'received' ? 'Faved By' : 'Their Faves'}
                    </Button>
                    {activeCursor && <span className="text-[11px] text-gray-400 ml-2">cursor: {activeCursor}</span>}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </Card>

      <div>
        <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
          <h3 className="text-lg font-semibold text-gray-800">
            Topics by {displayName}
            {topics.length > 0 && (
              <span className="ml-2 text-xs text-gray-500 font-normal">
                {filteredTopics.length} of {topics.length} stored
              </span>
            )}
          </h3>
          <div className="flex items-center gap-2">
            {topics.length > 0 && (
              <button
                type="button"
                onClick={() => setShowTopicFilters((prev) => !prev)}
                title={showTopicFilters ? 'Hide sort & date filters' : 'Show sort & date filters'}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                  showTopicFilters || topicFromDate || topicSort !== 'date_desc'
                    ? 'bg-blue-50 border-blue-300 text-blue-700'
                    : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <span>Filter</span>
              </button>
            )}
            {connected && capabilities?.can_view_topics && (
              <Button size="sm" variant="primary" onClick={() => loadTopicsLive(false, true)} loading={fetchingTopics} title="Fetch this user's topics from Wakie (cloud)">
                <FetchFromWakieIcon className="w-4 h-4" />
                Fetch Topics
              </Button>
            )}
          </div>
        </div>

        {showTopicFilters && topics.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-3 mb-3 grid grid-cols-1 sm:grid-cols-4 gap-2 items-end">
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">Sort by</label>
              <select
                value={topicSort}
                onChange={(e) => setTopicSort(e.target.value)}
                className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded-lg bg-white text-gray-700"
              >
                <option value="date_desc">Date (Newest first)</option>
                <option value="date_asc">Date (Oldest first)</option>
                <option value="likes_desc">Most liked</option>
                <option value="comments_desc">Most commented</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">From date</label>
              <input
                type="date"
                value={topicFromDate}
                onChange={(e) => setTopicFromDate(e.target.value)}
                className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded-lg bg-white text-gray-700"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">To date (today default)</label>
              <input
                type="date"
                value={topicToDate}
                onChange={(e) => setTopicToDate(e.target.value)}
                className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded-lg bg-white text-gray-700"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const t = todayLocalYmd();
                  setTopicFromDate(t);
                  setTopicToDate(t);
                }}
              >
                Today
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setTopicSort('date_desc');
                  setTopicFromDate('');
                  setTopicToDate(todayLocalYmd());
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        )}

        {topicsError && (
          <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-3">
            {errorText(topicsError)}
          </div>
        )}

        {capabilities && !capabilities.can_view_topics ? (
          <Card>
            <PrivacyLock
              text={isPrivate
                ? 'Topics are hidden because this profile is private.'
                : 'This user does not share their topics list (topics_list not enabled).'}
            />
          </Card>
        ) : filteredTopics.length === 0 ? (
          <Card>
            <EmptyState
              title="No topics"
              description={topics.length > 0
                ? 'No topics match the selected date filter.'
                : (connected && capabilities?.can_view_topics
                    ? 'No topics stored yet — click “Fetch Topics”.'
                    : 'This user hasn’t posted any topics yet.')}
            />
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredTopics.map((topic) => (
              <TopicCard key={topic.topic_id} topic={topic} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDetailPage;
