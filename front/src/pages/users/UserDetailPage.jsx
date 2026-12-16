import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { usersApi, topicsApi } from '../../services/api';
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  FavoriteStarButton,
  Loader,
  PageLoader,
  Tabs,
} from '../../components/ui';
import { TopicCard } from '../../components/feed';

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

const fmtDateTime = (s) => {
  if (!s) return '—';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? s : d.toLocaleString();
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
  const { refreshKey, connected } = useApp();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [topics, setTopics] = useState([]);
  const [profileRow, setProfileRow] = useState(null);
  const [profileRaw, setProfileRaw] = useState(null);
  const [capabilities, setCapabilities] = useState(null);
  const [profileSource, setProfileSource] = useState('');
  const [profileError, setProfileError] = useState(null);

  const [fetchingTopics, setFetchingTopics] = useState(false);
  const [topicsError, setTopicsError] = useState(null);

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
        const pdata = await usersApi.getProfile(userId, connected);
        setProfileRow(pdata.profile || null);
        setProfileRaw(pdata.raw || null);
        setCapabilities(pdata.capabilities || null);
        setProfileSource(pdata.source || '');
        setProfileError(pdata.live_error?.error || null);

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
    } catch (err) {
      console.error('Failed to fetch user:', err);
    } finally {
      setLoading(false);
    }
  }, [userId, connected]);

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
  }, [userId]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData, refreshKey]);

  const loadClubs = useCallback(async () => {
    if (!userId) return;
    setClubsLoading(true);
    setClubsError(null);
    try {
      const data = await usersApi.getProfileClubs(userId);
      setClubs(data.clubs || []);
    } catch (err) {
      console.error('Failed to fetch profile clubs:', err);
      setClubsError(err.message || 'request_failed');
      setClubs([]);
    } finally {
      setClubsLoading(false);
    }
  }, [userId]);

  const loadFaves = useCallback(async (dir, reset = false) => {
    if (!userId) return;
    setFavesLoadingDir((prev) => ({ ...prev, [dir]: true }));
    setFavesError((prev) => ({ ...prev, [dir]: null }));
    try {
      const lastId = reset ? null : favesCursors[dir];
      const data = await usersApi.getProfileFaves(userId, dir, lastId, 50);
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

  const loadTopicsLive = useCallback(async (reset = false) => {
    if (!userId) return;
    setFetchingTopics(true);
    setTopicsError(null);
    try {
      const lastId = reset ? null : (topics[topics.length - 1]?.topic_id || null);
      const data = await usersApi.getProfileTopics(userId, lastId, 20);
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

  // Auto-load allowed public sections once per opened profile when connected.
  useEffect(() => {
    if (!userId || !connected || !capabilities) return;
    if (autoLoadedForRef.current === userId) return;
    autoLoadedForRef.current = userId;

    if (capabilities.can_view_clubs && clubs === null) loadClubs();
    if (capabilities.can_view_faves) {
      loadFaves('received', true);
      loadFaves('sent', true);
    }
    if (capabilities.can_view_topics && Number(profileRaw?.stats?.topics || 0) > 0) {
      loadTopicsLive(true);
    }
  }, [userId, connected, capabilities, profileRaw, clubs, loadClubs, loadFaves, loadTopicsLive]);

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
  const about = profileRaw ? profileRaw.about : '';
  const age = profileRaw ? profileRaw.age : user.age;
  const country = profileRaw
    ? (profileRaw.country && (profileRaw.country.title || profileRaw.country.a2) || profileRaw.country)
    : user.country;
  const gender = profileRaw?.gender || user.gender || '';
  const languages = languageLabel(profileRaw?.user_languages);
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

  return (
    <div className="space-y-4">
      <Button variant="ghost" onClick={() => navigate('/users')}>
        ← Back to Users
      </Button>

      <Card>
        <div className="flex items-start gap-4">
          <div className="flex flex-col items-center gap-1 shrink-0">
            <Avatar src={avatarUrl} name={displayName} size="xl" />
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
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-gray-800">{displayName}</h2>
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
              {profileRaw?.status && <Badge variant={profileRaw.status === 'online' ? 'success' : 'default'}>{profileRaw.status}</Badge>}
              {profileRaw?.rating && Number(profileRaw.rating.count) > 0 && (
                <span className="text-sm text-gray-500">★ {Number(profileRaw.rating.value).toFixed(1)} ({profileRaw.rating.count})</span>
              )}
            </div>

            {about ? (
              <p className="text-sm text-gray-700 mt-3 whitespace-pre-wrap">{about}</p>
            ) : (
              <p className="text-xs text-gray-400 mt-3">{profileRaw ? 'No public about text.' : 'Connect to load full public profile from Wakie.'}</p>
            )}

            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
              {languages && <span>Languages: {languages}</span>}
              {profileRaw?.last_seen && <span>Last seen: {fmtDateTime(profileRaw.last_seen)}</span>}
              {profileRaw?.timezone && <span>Timezone: {profileRaw.timezone}</span>}
              {canShowBirthday && <span>Birthday: {profileRaw.birthday}</span>}
              <span>Stored topics: {user.topics_found || 0}</span>
            </div>

            <p className="text-xs text-gray-400 mt-2 font-mono">ID: {user.user_id}</p>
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
        title="Clubs"
        actions={connected && capabilities?.can_view_clubs && (
          <Button size="sm" variant="ghost" onClick={loadClubs} loading={clubsLoading}>
            Refresh
          </Button>
        )}
      >
        {!capabilities ? (
          <PrivacyLock text={connected ? 'Loading profile capabilities…' : 'Connect to Wakie to load this user’s profile and clubs.'} />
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
        ) : !connected && clubs === null ? (
          <PrivacyLock text="Connect to Wakie to load this user’s profile clubs." />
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
          <PrivacyLock text={connected ? 'Loading profile capabilities…' : 'Connect to Wakie to load this user’s fave lists.'} />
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
                  onClick={() => loadFaves(favesDir, true)}
                  loading={activeFavesLoading}
                >
                  Refresh
                </Button>
              )}
            </div>

            {!connected && activeFaves.length === 0 ? (
              <div className="mt-3"><PrivacyLock text="Connect to Wakie to load this user’s fave lists." /></div>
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
                      onClick={() => loadFaves(favesDir, false)}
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
            {topics.length > 0 && <span className="ml-2 text-xs text-gray-500 font-normal">{topics.length} stored</span>}
          </h3>
          {connected && capabilities?.can_view_topics && (
            <Button size="sm" variant="primary" onClick={() => loadTopicsLive(false)} loading={fetchingTopics}>
              Fetch Topics from Server
            </Button>
          )}
        </div>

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
        ) : topics.length === 0 ? (
          <Card>
            <EmptyState
              title="No topics"
              description={connected && capabilities?.can_view_topics
                ? 'No topics stored yet — click “Fetch Topics from Server”.'
                : 'This user hasn’t posted any topics yet.'}
            />
          </Card>
        ) : (
          <div className="space-y-3">
            {topics.map((topic) => (
              <TopicCard key={topic.topic_id} topic={topic} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDetailPage;
