import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { avatarApi, usernameApi, usersApi, storageApi, syncQueueApi, profileApi, databaseApi, ownSettingsApi, chatsApi, usersBlockApi, topicsApi } from '../../services/api';
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  PageLoader,
  Tabs,
} from '../../components/ui';
import { TrafficPanel } from '../../components/traffic';
import { FetchFromWakieIcon } from '../../components/ui/icons';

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

export function SettingsPage() {
  const navigate = useNavigate();
  const {
    activeAccount,
    stealthMode,
    stealthUpdating,
    setStealthMode,
    connected,
    wsTrafficEnabled,
    setWsTrafficEnabled,
    refresh,
    fetchStatus,
    fetchAccounts,
  } = useApp();

  const [settingsTab, setSettingsTab] = useState('general'); // 'general' | 'database' | 'images'
  const importFileRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [stats, setStats] = useState({});
  const [trackedUsers, setTrackedUsers] = useState([]);
  const [usernameUsers, setUsernameUsers] = useState([]);
  const [usernameStats, setUsernameStats] = useState({});
  const [usernameFilter, setUsernameFilter] = useState('');
  const [keepUsers, setKeepUsers] = useState([]);
  const [filter, setFilter] = useState('');

  const [addQuery, setAddQuery] = useState('');
  const [addResults, setAddResults] = useState([]);
  const [addSearched, setAddSearched] = useState(false);
  const [addSearching, setAddSearching] = useState(false);

  const [rowBusy, setRowBusy] = useState({});
  const [noteDrafts, setNoteDrafts] = useState({});

  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [clearResult, setClearResult] = useState(null);

  // Storage & cache usage breakdown (#31) & Database & Backup manager
  const [storageStats, setStorageStats] = useState(null);
  const [storageLoading, setStorageLoading] = useState(false);
  const [dbOverview, setDbOverview] = useState(null);
  const [dbBusy, setDbBusy] = useState(false);
  const [dbNotice, setDbNotice] = useState(null); // { type: 'ok'|'err', text }
  const [backupLabel, setBackupLabel] = useState('');
  const [backupWithAvatars, setBackupWithAvatars] = useState(true);
  const [newDbName, setNewDbName] = useState('');
  const [newDbSwitch, setNewDbSwitch] = useState(true);
  const [importMode, setImportMode] = useState('save'); // 'save' | 'replace'
  const [importSwitchAfter, setImportSwitchAfter] = useState(true);
  const [importRestoreAvatars, setImportRestoreAvatars] = useState(true);
  const [importingFile, setImportingFile] = useState(false);

  // Edit own profile (#26)
  const [selfProfile, setSelfProfile] = useState(null);
  const [profileDraftName, setProfileDraftName] = useState('');
  const [profileDraftAbout, setProfileDraftAbout] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState(null);

  const loadSelfProfile = useCallback(async () => {
    try {
      const res = await profileApi.get();
      const info = res.basic_info || null;
      setSelfProfile(info);
      if (info) {
        setProfileDraftName(info.name || '');
        setProfileDraftAbout(info.about || '');
      }
    } catch (err) {
      console.error('Failed to load own profile:', err);
    }
  }, []);

  const saveProfile = useCallback(async () => {
    setProfileSaving(true);
    setProfileMsg(null);
    try {
      const fields = {};
      if (profileDraftName.trim() && profileDraftName.trim() !== (selfProfile?.name || '')) {
        fields.name = profileDraftName.trim();
      }
      if (profileDraftAbout !== (selfProfile?.about || '')) {
        fields.about = profileDraftAbout.trim();
      }
      if (Object.keys(fields).length === 0) {
        setProfileMsg({ type: 'err', text: 'No changes to save.' });
        return;
      }
      const res = await profileApi.update(fields);
      setProfileMsg({ type: 'ok', text: `Profile updated (${res.updated_fields.join(', ')}).` });
      await loadSelfProfile();
    } catch (err) {
      setProfileMsg({ type: 'err', text: err.message || 'Profile update failed.' });
    } finally {
      setProfileSaving(false);
    }
  }, [profileDraftName, profileDraftAbout, selfProfile, loadSelfProfile]);

  useEffect(() => {
    loadSelfProfile();
  }, [loadSelfProfile, activeAccount]);

  // Sync queue & rate-limit guard (#25)
  const [syncQueue, setSyncQueue] = useState({ paused: false, min_interval_ms: 250, pending_ws_requests: 0 });
  const [syncQueueBusy, setSyncQueueBusy] = useState(false);
  const [apiFailures, setApiFailures] = useState([]);
  const [rateLimitDraft, setRateLimitDraft] = useState('');

  const loadStorageStats = useCallback(async () => {
    setStorageLoading(true);
    try {
      const [sRes, dRes] = await Promise.all([
        storageApi.getStats(),
        databaseApi.list().catch(() => null),
      ]);
      setStorageStats(sRes);
      if (dRes) setDbOverview(dRes);
    } catch (err) {
      console.error('Failed to load storage stats:', err);
    } finally {
      setStorageLoading(false);
    }
  }, []);

  const handleTakeBackup = async () => {
    setDbBusy(true);
    setDbNotice(null);
    try {
      const res = await databaseApi.backup(backupLabel.trim(), backupWithAvatars);
      setBackupLabel('');
      setDbOverview(res);
      await loadStorageStats();
      setDbNotice({
        type: 'ok',
        text: `Backup created: ${res.filename} (${res.human}${res.includes_avatars ? `, ${res.avatar_files} avatar files bundled` : ''}).`,
      });
    } catch (err) {
      setDbNotice({ type: 'err', text: err.message || 'Backup failed.' });
    } finally {
      setDbBusy(false);
    }
  };

  const handleCreateDb = async (e) => {
    e.preventDefault();
    if (!newDbName.trim()) return;
    setDbBusy(true);
    setDbNotice(null);
    try {
      const res = await databaseApi.create(newDbName.trim(), newDbSwitch);
      setNewDbName('');
      await reloadEverythingAfterDbChange(
        newDbSwitch
          ? `Created & switched to "${res.created}" in Offline Mode.`
          : `Created empty database "${res.created}".`
      );
    } catch (err) {
      setDbNotice({ type: 'err', text: err.message || 'Create database failed.' });
    } finally {
      setDbBusy(false);
    }
  };

  const handleSwitchDb = async (dbItem) => {
    if (!dbItem?.id || dbItem.is_active) return;
    setDbBusy(true);
    setDbNotice(null);
    try {
      await databaseApi.switchDb(dbItem.id);
      await reloadEverythingAfterDbChange(
        `Switched active database to "${dbItem.name}" (Offline Mode active — live Wakie WS disconnected so local snapshot stays clean).`
      );
    } catch (err) {
      setDbNotice({ type: 'err', text: err.message || 'Database switch failed.' });
    } finally {
      setDbBusy(false);
    }
  };

  const handleRestoreBackup = async (item, mode = 'replace') => {
    if (!item?.id) return;
    setDbBusy(true);
    setDbNotice(null);
    try {
      const res = await databaseApi.restore(item.id, { mode, restoreAvatars: true });
      const avatarInfo = res.avatars_restored?.files_restored
        ? ` + ${res.avatars_restored.files_restored} avatars restored`
        : '';
      const safety = res.safety_backup ? ` (auto-saved previous DB as ${res.safety_backup})` : '';
      await reloadEverythingAfterDbChange(`Restored "${item.name}"${avatarInfo}${safety}.`);
    } catch (err) {
      setDbNotice({ type: 'err', text: err.message || 'Restore failed.' });
    } finally {
      setDbBusy(false);
    }
  };

  const handleDeleteDbOrBackup = async (item) => {
    if (!item?.id) return;
    setDbBusy(true);
    setDbNotice(null);
    try {
      const res = await databaseApi.deleteFile(item.id);
      setDbOverview(res);
      await loadStorageStats();
      setDbNotice({ type: 'ok', text: `Deleted "${item.name}".` });
    } catch (err) {
      setDbNotice({ type: 'err', text: err.message || 'Delete failed.' });
    } finally {
      setDbBusy(false);
    }
  };

  const handleImportFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setImportingFile(true);
    setDbNotice(null);
    try {
      const res = await databaseApi.importFile(file, {
        mode: importMode,
        switchAfter: importSwitchAfter,
        restoreAvatars: importRestoreAvatars,
      });
      const avatarInfo = res.avatars_restored?.files_restored
        ? ` + ${res.avatars_restored.files_restored} avatars restored`
        : '';
      const safety = res.safety_backup ? ` (previous DB backed up as ${res.safety_backup})` : '';
      await reloadEverythingAfterDbChange(
        importMode === 'replace'
          ? `Replaced active database from "${file.name}"${avatarInfo}${safety}.`
          : `Imported "${file.name}" as ${res.saved_rel_path}${importSwitchAfter ? ' and switched to it (Offline Mode)' : ''}${avatarInfo}.`
      );
    } catch (err) {
      setDbNotice({ type: 'err', text: err.message || 'Database import failed.' });
    } finally {
      setImportingFile(false);
    }
  };

  const loadSyncQueue = useCallback(async () => {
    try {
      const [queueRes, failuresRes] = await Promise.all([
        syncQueueApi.get(),
        syncQueueApi.getFailures(),
      ]);
      setSyncQueue(queueRes);
      setRateLimitDraft(String(queueRes.min_interval_ms ?? 250));
      setApiFailures(failuresRes.failures || []);
    } catch (err) {
      console.error('Failed to load sync queue state:', err);
    }
  }, []);

  const updateSyncQueue = useCallback(async (fields) => {
    setSyncQueueBusy(true);
    setActionError(null);
    try {
      const res = await syncQueueApi.set(fields);
      setSyncQueue(res);
      if (fields.min_interval_ms !== undefined) setRateLimitDraft(String(res.min_interval_ms));
    } catch (err) {
      setActionError(err.message || 'Failed to update sync queue settings');
    } finally {
      setSyncQueueBusy(false);
    }
  }, []);

  const clearApiFailures = useCallback(async () => {
    try {
      await syncQueueApi.clearFailures();
      setApiFailures([]);
    } catch (err) {
      setActionError(err.message || 'Failed to clear failed API log');
    }
  }, []);

  const keepIds = useMemo(() => new Set(keepUsers.map((u) => u.user_id)), [keepUsers]);

  const applyKeepResponse = useCallback((res, userId, keep) => {
    if (res.stats) setStats(res.stats);
    if (Array.isArray(res.keep_users)) {
      setKeepUsers(res.keep_users);
      setNoteDrafts((prev) => {
        const next = { ...prev };
        res.keep_users.forEach((k) => {
          if (next[k.user_id] === undefined) next[k.user_id] = k.note || '';
        });
        if (keep === false && userId) delete next[userId];
        return next;
      });
    }
    if (userId !== undefined) {
      setTrackedUsers((prev) => prev.map((u) => (
        u.user_id === userId ? { ...u, kept: Boolean(keep) } : u
      )));
    }
  }, []);

  const loadAll = useCallback(async (opts = {}) => {
    if (!opts.silent) setLoading(true);
    setError(null);
    try {
      const [historyRes, keepRes, usernameRes] = await Promise.all([
        avatarApi.getUsers(),
        avatarApi.getKeepList(),
        usernameApi.getUsers(),
      ]);
      setStats(historyRes.stats || keepRes.stats || {});
      setTrackedUsers(historyRes.users || []);
      setUsernameUsers(usernameRes.users || []);
      setUsernameStats(usernameRes.stats || {});
      const keeps = keepRes.keep_users || [];
      setKeepUsers(keeps);
      setNoteDrafts(Object.fromEntries(keeps.map((k) => [k.user_id, k.note || ''])));
    } catch (err) {
      console.error('Failed to load image data settings:', err);
      setError(err.message || 'Failed to load image data settings');
    } finally {
      if (!opts.silent) setLoading(false);
    }
  }, []);

  const reloadEverythingAfterDbChange = useCallback(async (noticeText) => {
    await Promise.all([
      loadStorageStats(),
      loadAll({ silent: true }),
      fetchStatus(),
      fetchAccounts(),
    ]);
    refresh();
    if (noticeText) setDbNotice({ type: 'ok', text: noticeText });
  }, [loadStorageStats, loadAll, fetchStatus, fetchAccounts, refresh]);


  useEffect(() => {
    loadAll();
  }, [loadAll, activeAccount]);

  useEffect(() => {
    loadStorageStats();
  }, [loadStorageStats, activeAccount]);

  useEffect(() => {
    loadSyncQueue();
  }, [loadSyncQueue, activeAccount]);

  const toggleKeep = useCallback(async (user, nextKeep) => {
    if (!user?.user_id) return;
    const uid = user.user_id;
    setRowBusy((prev) => ({ ...prev, [uid]: true }));
    setActionError(null);
    try {
      const res = await avatarApi.setKeep(uid, nextKeep, {
        name: user.name,
        avatar_url: user.avatar_url || user.display_url || '',
      });
      applyKeepResponse(res, uid, nextKeep);
    } catch (err) {
      console.error('Failed to update keep list:', err);
      setActionError(err.message || 'Failed to update keep list');
    } finally {
      setRowBusy((prev) => {
        const next = { ...prev };
        delete next[uid];
        return next;
      });
    }
  }, [applyKeepResponse]);

  const saveNote = useCallback(async (userId) => {
    setRowBusy((prev) => ({ ...prev, [userId]: true }));
    setActionError(null);
    try {
      const res = await avatarApi.updateKeep(userId, { note: noteDrafts[userId] || '' });
      if (Array.isArray(res.keep_users)) setKeepUsers(res.keep_users);
    } catch (err) {
      console.error('Failed to save keep-list note:', err);
      setActionError(err.message || 'Failed to save keep-list note');
    } finally {
      setRowBusy((prev) => {
        const next = { ...prev };
        delete next[userId];
        return next;
      });
    }
  }, [noteDrafts]);

  const searchUsersToAdd = useCallback(async () => {
    setAddSearching(true);
    setActionError(null);
    try {
      const data = await usersApi.get(addQuery.trim() || null);
      const matches = (data.users || []).filter((u) => !keepIds.has(u.user_id));
      setAddResults(matches.slice(0, 20));
      setAddSearched(true);
    } catch (err) {
      console.error('Failed to search users:', err);
      setActionError(err.message || 'Failed to search users');
    } finally {
      setAddSearching(false);
    }
  }, [addQuery, keepIds]);

  const addKeepFromSearch = useCallback(async (user) => {
    await toggleKeep(user, true);
    setAddResults((prev) => prev.filter((u) => u.user_id !== user.user_id));
  }, [toggleKeep]);

  const handleClearImageData = useCallback(async () => {
    setClearing(true);
    setActionError(null);
    try {
      const res = await avatarApi.clearImageData();
      setClearResult(res);
      setShowClearConfirm(false);
      await loadAll({ silent: true });
    } catch (err) {
      console.error('Failed to clear image data:', err);
      setActionError(err.message || 'Failed to clear image data');
    } finally {
      setClearing(false);
    }
  }, [loadAll]);

  const filteredTracked = useMemo(() => {
    const term = filter.trim().toLowerCase();
    if (!term) return trackedUsers;
    return trackedUsers.filter((u) => (
      String(u.name || '').toLowerCase().includes(term) ||
      String(u.user_id || '').toLowerCase().includes(term)
    ));
  }, [trackedUsers, filter]);

  const filteredUsernameUsers = useMemo(() => {
    const term = usernameFilter.trim().toLowerCase();
    const list = usernameUsers;
    if (!term) return list;
    return list.filter((u) => (
      String(u.name || '').toLowerCase().includes(term) ||
      String(u.user_id || '').toLowerCase().includes(term) ||
      (u.previous_names || []).some((pn) => String(pn).toLowerCase().includes(term))
    ));
  }, [usernameUsers, usernameFilter]);

  if (loading) return <PageLoader />;

  const statCards = [
    { label: 'Users with pictures', value: Number(stats.users_with_avatars || 0).toLocaleString() },
    { label: 'Saved picture versions', value: Number(stats.total_versions || 0).toLocaleString() },
    { label: 'Cached local files', value: Number(stats.downloaded_files || 0).toLocaleString(), sub: fmtBytes(stats.downloaded_bytes) },
    { label: 'Pending downloads', value: Number(stats.pending || 0).toLocaleString(), sub: stats.failed ? `${stats.failed} failed` : '' },
    { label: 'Saved keep-list users', value: Number(keepUsers.length || stats.kept_users || 0).toLocaleString() },
    { label: 'Kept picture versions', value: Number(stats.kept_versions || 0).toLocaleString(), sub: fmtBytes(stats.kept_bytes) },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Settings</h2>
          <p className="text-xs text-gray-500 mt-1">
            Profile, Stealth Mode, Sync Guard, Database &amp; Backup (with Avatars), and Picture Keep-List.
          </p>
        </div>
        <Button size="sm" variant="ghost" onClick={() => { loadAll({ silent: true }); loadStorageStats(); }}>
          ↻ Refresh
        </Button>
      </div>

      <Tabs
        activeTab={settingsTab}
        onChange={setSettingsTab}
        tabs={[
          { id: 'general', label: 'General' },
          { id: 'privacy', label: 'Privacy & Chats' },
          {
            id: 'database',
            label: 'Database & Backup',
            count: dbOverview?.databases?.length || undefined,
          },
          {
            id: 'images',
            label: 'Images & Keep List',
            count: keepUsers.length || undefined,
          },
        ]}
      />

      {dbNotice && (
        <div
          className={`text-sm rounded-lg px-4 py-3 border flex items-center justify-between gap-3 ${
            dbNotice.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          <span>{dbNotice.text}</span>
          <button type="button" className="text-xs underline shrink-0" onClick={() => setDbNotice(null)}>
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </div>
      )}
      {actionError && (
        <div className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex items-center justify-between gap-3">
          <span>{actionError}</span>
          <button type="button" className="text-xs underline" onClick={() => setActionError(null)}>Dismiss</button>
        </div>
      )}

      {settingsTab === 'general' && (
        <>

      <Card title="Edit your profile (#26)">
        <div className="space-y-3">
          {selfProfile ? (
            <>
              <div className="flex items-center gap-3">
                <Avatar src={selfProfile.avatar_url} name={selfProfile.name} size="lg" />
                <div className="text-xs text-gray-500">
                  <div className="font-medium text-gray-700 text-sm">{selfProfile.name}</div>
                  <div>ID: {selfProfile.user_id}</div>
                  <div>{[selfProfile.age, selfProfile.gender, selfProfile.country].filter(Boolean).join(' · ')}</div>
                </div>
              </div>
              <label className="block">
                <span className="text-xs font-medium text-gray-600">Nickname (min 2 characters)</span>
                <Input
                  value={profileDraftName}
                  onChange={(e) => setProfileDraftName(e.target.value)}
                  placeholder="Your nickname"
                  className="mt-1"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-gray-600">About / bio</span>
                <textarea
                  value={profileDraftAbout}
                  onChange={(e) => setProfileDraftAbout(e.target.value)}
                  placeholder="Tell people what you are about…"
                  rows={2}
                  maxLength={300}
                  className="mt-1 w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </label>
              <div className="flex items-center gap-3">
                <Button size="sm" variant="primary" loading={profileSaving} onClick={saveProfile}>
                  Save profile
                </Button>
                {profileMsg && (
                  <span className={`text-xs ${profileMsg.type === 'ok' ? 'text-green-700' : 'text-red-600'}`}>
                    {profileMsg.text}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-gray-400">
                Updates are sent live to Wakie via WS <code>user.update</code> (needs connection); your profile is re-fetched right after.
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-500">Loading your profile…</p>
          )}
        </div>
      </Card>

      <Card
        title="Stealth Mode (Global Privacy Switch)"
        actions={(
          <Button
            size="sm"
            variant={stealthMode ? 'primary' : 'outline'}
            loading={stealthUpdating}
            onClick={() => setStealthMode(!stealthMode).catch((e) => setActionError(e.message || 'Failed to toggle Stealth Mode'))}
          >
            {stealthMode ? '🥷 Stealth Mode: ON' : 'Stealth Mode: OFF'}
          </Button>
        )}
      >
        <p className="text-sm text-gray-600">
          When <span className="font-semibold text-gray-800">Stealth Mode</span> is ON, clicking any user anywhere in the app
          (Feed, Directory, Faves, Visitors, Chats, Notifications, Watch) opens only their stored local DB card and
          <span className="font-semibold text-gray-800"> blocks all automatic live profile-visit API calls</span> (`user.get_profile`).
          You can still manually visit a profile anytime by clicking an explicit <span className="font-medium text-gray-800">↻ Refresh</span> button.
        </p>
      </Card>

      <Card
        title="Sync queue & rate-limit guard"
        actions={(
          <Button
            size="sm"
            variant={syncQueue.paused ? 'primary' : 'outline'}
            loading={syncQueueBusy}
            onClick={() => updateSyncQueue({ paused: !syncQueue.paused })}
          >
            {syncQueue.paused ? '▶ Resume background sync' : '⏸ Pause background sync'}
          </Button>
        )}
      >
        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-800">{syncQueue.paused ? 'Background jobs are paused' : 'Background jobs are running'}</span>
            {' '}— pausing stops feed polls, visitors/faves/notifications sync, watch feed checks, the avatar
            download worker and scheduled post publishing, so nothing hits Wakie while you investigate or run
            manual "Load All" fetches. Scheduled posts that come due stay pending and publish after you resume.
          </p>
          <div className="flex flex-wrap items-end gap-3">
            <label className="text-xs text-gray-600">
              <span className="block mb-1 font-medium">Minimum interval between WS requests (ms)</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={5000}
                  step={50}
                  value={rateLimitDraft}
                  onChange={(e) => setRateLimitDraft(e.target.value)}
                  className="w-24 px-2 py-1 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  title="All WebSocket requests are serialized with at least this delay to avoid Wakie rate limits"
                />
                <Button
                  size="sm"
                  variant="outline"
                  disabled={syncQueueBusy || rateLimitDraft === String(syncQueue.min_interval_ms)}
                  onClick={() => updateSyncQueue({ min_interval_ms: rateLimitDraft })}
                >
                  Apply
                </Button>
              </div>
            </label>
            <span className="text-[11px] text-gray-400 pb-1.5">
              Pending WS requests right now: <strong>{syncQueue.pending_ws_requests ?? 0}</strong>
            </span>
          </div>
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-medium text-gray-600">
                Failed API calls (last 200{apiFailures.length ? `, ${apiFailures.length} shown` : ''})
              </span>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="ghost" onClick={loadSyncQueue}>↻ Refresh</Button>
                {apiFailures.length > 0 && (
                  <Button size="sm" variant="ghost" onClick={clearApiFailures}>Clear log</Button>
                )}
              </div>
            </div>
            {apiFailures.length === 0 ? (
              <p className="text-xs text-gray-400">No failed Wakie API calls recorded. Nice.</p>
            ) : (
              <div className="max-h-44 overflow-y-auto border border-gray-200 rounded-lg divide-y divide-gray-100">
                {apiFailures.map((f, idx) => (
                  <div key={`${f.at}-${idx}`} className="flex items-center gap-2 px-2.5 py-1.5 text-[11px]">
                    <span className="text-gray-400 shrink-0">{fmtDateTime(f.at)}</span>
                    <span className="font-mono text-gray-700 truncate shrink">{f.action}</span>
                    <span className="px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 font-semibold shrink-0">
                      {f.error || 'error'}
                    </span>
                    {f.message && (
                      <span className="text-gray-500 truncate" title={f.message}>{f.message}</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>

      <Card title="WebSocket traffic panel">
        <label className="flex items-start gap-3 text-sm text-gray-700 cursor-pointer">
          <input type="checkbox" checked={wsTrafficEnabled} onChange={(e) => setWsTrafficEnabled(e.target.checked)} className="mt-1" />
          <span>
            <span className="block font-medium">Show live WebSocket traffic on the right (desktop)</span>
            <span className="block text-xs text-gray-500 mt-1">Shows timestamps, request/response timing, sent and received tags, and color-coded traffic categories. The panel is hidden on smaller screens.</span>
          </span>
        </label>
      </Card>
        </>
      )}

      {settingsTab === 'privacy' && (
        <>
          <PrivacySettingsCard connected={connected} />
          <ChatBlockedUsersCard connected={connected} />
          <BlockedUsersCard connected={connected} />
          <HiddenUsersCard />
        </>
      )}

      {settingsTab === 'database' && (
        <>
          <Card
            title="Active database & storage overview"
            actions={(
              <Button size="sm" variant="ghost" loading={storageLoading} onClick={loadStorageStats}>
                ↻ Re-measure
              </Button>
            )}
          >
            {storageStats ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Badge variant={connected ? 'success' : 'warning'}>
                    {connected ? 'Live (Online)' : 'Offline Mode'}
                  </Badge>
                  <span className="font-semibold text-gray-800">
                    Active DB: {dbOverview?.active?.name || storageStats.database?.path || 'wakie_tracker.db'}
                  </span>
                  {dbOverview?.active?.folder && (
                    <Badge variant="default" size="sm">{dbOverview.active.folder}</Badge>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <div className="text-[11px] text-gray-500">Active database</div>
                    <div className="text-base font-semibold text-gray-800">{storageStats.database?.human || '—'}</div>
                    <div className="text-[10px] text-gray-400 truncate" title={dbOverview?.active?.rel_path || storageStats.database?.path}>
                      {dbOverview?.active?.name || storageStats.database?.path}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <div className="text-[11px] text-gray-500">Images / Avatars</div>
                    <div className="text-base font-semibold text-gray-800">{storageStats.avatars?.human || '—'}</div>
                    <div className="text-[10px] text-gray-400">{Number(storageStats.avatars?.files || 0).toLocaleString()} files</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <div className="text-[11px] text-gray-500">Backups</div>
                    <div className="text-base font-semibold text-gray-800">{storageStats.backups?.human || '0 B'}</div>
                    <div className="text-[10px] text-gray-400">{Number(storageStats.backups?.files || 0).toLocaleString()} files</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <div className="text-[11px] text-gray-500">Export files</div>
                    <div className="text-base font-semibold text-gray-800">{storageStats.exports?.human || '—'}</div>
                    <div className="text-[10px] text-gray-400">{Number(storageStats.exports?.files || 0).toLocaleString()} files</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                    <div className="text-[11px] text-blue-600">Total on disk</div>
                    <div className="text-base font-semibold text-blue-800">{storageStats.total_human || '—'}</div>
                    <div className="text-[10px] text-blue-400">{fmtBytes(storageStats.total_bytes || 0)}</div>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-gray-500 mb-1.5">Rows stored per table (active DB)</div>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(storageStats.tables || {})
                      .filter(([, count]) => count !== null && count !== undefined)
                      .sort((a, b) => b[1] - a[1])
                      .map(([table, count]) => (
                        <span
                          key={table}
                          className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full border border-gray-200 bg-white text-gray-600"
                          title={`${table}: ${Number(count).toLocaleString()} rows`}
                        >
                          <span className="text-gray-400">{table}</span>
                          <span className="font-semibold text-gray-700">{Number(count).toLocaleString()}</span>
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">{storageLoading ? 'Measuring disk usage…' : 'Storage usage unavailable.'}</p>
            )}
          </Card>

          <Card title="Export & Import Database (with Images / Avatars)">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={databaseApi.exportUrl('', false)}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors"
                >
                  ⬇ Export Active DB (.db)
                </a>
                <a
                  href={databaseApi.exportUrl('', true)}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition-colors"
                >
                  ⬇ Export DB + Avatars Bundle (.zip)
                </a>
                <span className="text-xs text-gray-500">
                  DB: {storageStats?.database?.human || '—'} · Avatars: {storageStats?.avatars?.human || '0 B'} ({Number(storageStats?.avatars?.files || 0).toLocaleString()} files)
                </span>
              </div>

              <div className="border-t border-gray-100 pt-3 space-y-2.5">
                <div className="text-xs font-semibold text-gray-700">Import `.db` / `.sqlite` or `.zip` bundle</div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-700">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="importMode"
                      value="save"
                      checked={importMode === 'save'}
                      onChange={() => setImportMode('save')}
                    />
                    <span>Save as separate switchable offline DB</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="importMode"
                      value="replace"
                      checked={importMode === 'replace'}
                      onChange={() => setImportMode('replace')}
                    />
                    <span>Replace active database (auto-backups current DB first)</span>
                  </label>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
                  {importMode === 'save' && (
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={importSwitchAfter}
                        onChange={(e) => setImportSwitchAfter(e.target.checked)}
                      />
                      <span>Switch to imported DB right away (Offline Mode)</span>
                    </label>
                  )}
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={importRestoreAvatars}
                      onChange={(e) => setImportRestoreAvatars(e.target.checked)}
                    />
                    <span>Restore bundled avatar files (if `.zip`)</span>
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    ref={importFileRef}
                    type="file"
                    accept=".db,.sqlite,.sqlite3,.zip"
                    className="hidden"
                    onChange={handleImportFileChange}
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    loading={importingFile}
                    onClick={() => importFileRef.current?.click()}
                  >
                    📂 Choose File &amp; Import
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card
            title={`Switch Databases for Offline Mode (${dbOverview?.databases?.length || 0})`}
            actions={(
              <Button size="sm" variant="ghost" loading={storageLoading} onClick={loadStorageStats}>
                ↻ Refresh list
              </Button>
            )}
          >
            <div className="space-y-3">
              <p className="text-xs text-gray-500">
                Switching to another database automatically disconnects Wakie into <span className="font-semibold text-gray-700">Offline Mode</span> so local snapshots stay untouched.
              </p>

              <form onSubmit={handleCreateDb} className="flex flex-wrap items-center gap-2">
                <Input
                  placeholder="New empty database name (e.g. offline_archive)"
                  value={newDbName}
                  onChange={(e) => setNewDbName(e.target.value)}
                  className="flex-1 min-w-[220px]"
                />
                <label className="inline-flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newDbSwitch}
                    onChange={(e) => setNewDbSwitch(e.target.checked)}
                  />
                  <span>Switch after create</span>
                </label>
                <Button type="submit" size="sm" variant="outline" loading={dbBusy} disabled={!newDbName.trim()}>
                  + Create DB
                </Button>
              </form>

              {!dbOverview?.databases?.length ? (
                <p className="text-xs text-gray-400">No database files found.</p>
              ) : (
                <div className="border border-gray-200 rounded-lg divide-y divide-gray-100">
                  {dbOverview.databases.map((dbItem) => (
                    <div key={dbItem.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-xs">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-gray-900 truncate">{dbItem.name}</span>
                          {dbItem.is_active && <Badge variant="success" size="sm">Active</Badge>}
                          {dbItem.is_primary && <Badge variant="primary" size="sm">Primary</Badge>}
                          <Badge variant="default" size="sm">{dbItem.folder}</Badge>
                        </div>
                        <div className="text-[11px] text-gray-500 mt-0.5">
                          Size: <span className="font-medium text-gray-700">{dbItem.human}</span> ({Number(dbItem.bytes || 0).toLocaleString()} B) · Updated {fmtDateTime(dbItem.modified_at)}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {!dbItem.is_active && (
                          <Button
                            size="sm"
                            variant="primary"
                            loading={dbBusy}
                            onClick={() => handleSwitchDb(dbItem)}
                          >
                            Use (Offline)
                          </Button>
                        )}
                        <a
                          href={databaseApi.exportUrl(dbItem.id, false)}
                          download
                          className="px-2.5 py-1 rounded border border-gray-300 bg-white text-xs text-gray-700 hover:bg-gray-50"
                        >
                          Export
                        </a>
                        {!dbItem.is_active && !dbItem.is_primary && (
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={dbBusy}
                            onClick={() => handleDeleteDbOrBackup(dbItem)}
                          >
                            Delete
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          <Card title={`Backups (${dbOverview?.backups?.length || 0})`}>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  placeholder="Optional backup label (e.g. before_cleanup)"
                  value={backupLabel}
                  onChange={(e) => setBackupLabel(e.target.value)}
                  className="flex-1 min-w-[200px]"
                />
                <label className="inline-flex items-center gap-1.5 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={backupWithAvatars}
                    onChange={(e) => setBackupWithAvatars(e.target.checked)}
                  />
                  <span>Include Images / Avatars (.zip)</span>
                </label>
                <Button size="sm" variant="primary" loading={dbBusy} onClick={handleTakeBackup}>
                  💾 Take Backup Now
                </Button>
              </div>

              {!dbOverview?.backups?.length ? (
                <p className="text-xs text-gray-400">No backups saved yet. Take one above anytime.</p>
              ) : (
                <div className="border border-gray-200 rounded-lg divide-y divide-gray-100">
                  {dbOverview.backups.map((b) => (
                    <div key={b.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-xs">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-gray-900 truncate">{b.name}</span>
                          <Badge variant={b.format === 'zip' ? 'info' : 'default'} size="sm">
                            {b.format === 'zip' ? 'ZIP + Avatars' : 'SQLite .db'}
                          </Badge>
                          {b.is_active && <Badge variant="success" size="sm">Active</Badge>}
                        </div>
                        <div className="text-[11px] text-gray-500 mt-0.5">
                          Size: <span className="font-medium text-gray-700">{b.human}</span>
                          {b.includes_avatars && (
                            <> · Avatars: {Number(b.avatar_files || 0).toLocaleString()} files ({b.avatar_human})</>
                          )}
                          {' '}· {fmtDateTime(b.modified_at)}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={databaseApi.exportUrl(b.id, false)}
                          download
                          className="px-2.5 py-1 rounded border border-gray-300 bg-white text-xs text-gray-700 hover:bg-gray-50"
                        >
                          Download
                        </a>
                        {b.format === 'db' && !b.is_active && (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={dbBusy}
                            onClick={() => handleSwitchDb(b)}
                          >
                            Use (Offline)
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={dbBusy}
                          onClick={() => handleRestoreBackup(b, 'replace')}
                          title="Replace active DB with this backup (auto-backups current DB first)"
                        >
                          Restore
                        </Button>
                        {!b.is_active && (
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={dbBusy}
                            onClick={() => handleDeleteDbOrBackup(b)}
                          >
                            Delete
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          <Card
            title="Images & Avatars Cache"
            actions={(
              <Button size="sm" variant="outline" onClick={() => setSettingsTab('images')}>
                Manage Keep List ({keepUsers.length}) →
              </Button>
            )}
          >
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                  <div className="text-[11px] text-gray-500">Avatar files on disk</div>
                  <div className="text-base font-semibold text-gray-800">{Number(storageStats?.avatars?.files || 0).toLocaleString()}</div>
                  <div className="text-[10px] text-gray-400">{storageStats?.avatars?.human || '0 B'}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                  <div className="text-[11px] text-gray-500">Tracked users w/ pics</div>
                  <div className="text-base font-semibold text-gray-800">{Number(stats.users_with_avatars || 0).toLocaleString()}</div>
                  <div className="text-[10px] text-gray-400">{Number(stats.total_versions || 0).toLocaleString()} versions</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                  <div className="text-[11px] text-gray-500">Keep-list preserved</div>
                  <div className="text-base font-semibold text-gray-800">{Number(keepUsers.length || stats.kept_users || 0).toLocaleString()} users</div>
                  <div className="text-[10px] text-gray-400">{fmtBytes(stats.kept_bytes || 0)}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                  <div className="text-[11px] text-gray-500">Pending downloads</div>
                  <div className="text-base font-semibold text-gray-800">{Number(stats.pending || 0).toLocaleString()}</div>
                  <div className="text-[10px] text-gray-400">{stats.failed ? `${stats.failed} failed` : 'queue healthy'}</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    setClearResult(null);
                    setShowClearConfirm(true);
                  }}
                >
                  Clear unkept image data
                </Button>
                <span className="text-xs text-gray-500">
                  Preserves {keepUsers.length} keep-list user{keepUsers.length === 1 ? '' : 's'}.
                </span>
              </div>
              {clearResult && (
                <div className="text-xs text-green-800 bg-green-50 border border-green-200 rounded-lg px-3 py-2.5">
                  Image data cleared: {clearResult.files_deleted || 0} file{(clearResult.files_deleted || 0) === 1 ? '' : 's'} deleted
                  ({fmtBytes(clearResult.bytes_freed || 0)} freed).
                </div>
              )}
            </div>
          </Card>
        </>
      )}

      {settingsTab === 'images' && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
            {statCards.map((card) => (
              <Card key={card.label} className="!p-3">
                <div className="text-lg font-semibold text-gray-800">{card.value}</div>
                <div className="text-[11px] text-gray-500 leading-tight mt-0.5">{card.label}</div>
                {card.sub && <div className="text-[10px] text-gray-400 mt-1">{card.sub}</div>}
              </Card>
            ))}
          </div>

          <Card title="Clear image data">
        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            Deletes saved picture-version history and cached image files for every tracked user who is
            <span className="font-semibold text-gray-800"> not </span>
            on your saved keep list. Keep-list users and their picture files are preserved.
          </p>
          <p className="text-xs text-gray-500">
            The current picture of a cleared user is remembered as cleared, so the same picture will not be
            downloaded again immediately. If that user later changes picture, the new picture is tracked and
            cached again as normal.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="danger"
              onClick={() => {
                setClearResult(null);
                setShowClearConfirm(true);
              }}
            >
              Clear unkept image data
            </Button>
            <span className="text-xs text-gray-500">
              Preserving {keepUsers.length} saved keep-list user{keepUsers.length === 1 ? '' : 's'}
            </span>
          </div>
          {clearResult && (
            <div className="text-xs text-green-800 bg-green-50 border border-green-200 rounded-lg px-3 py-2.5">
              Image data cleared: {clearResult.files_deleted || 0} file{(clearResult.files_deleted || 0) === 1 ? '' : 's'} deleted
              ({fmtBytes(clearResult.bytes_freed || 0)} freed), {clearResult.histories_deleted || 0} history row{(clearResult.histories_deleted || 0) === 1 ? '' : 's'} removed
              across {clearResult.users_cleared || 0} user{(clearResult.users_cleared || 0) === 1 ? '' : 's'}.
              Preserved {clearResult.kept_users || 0} keep-list user{(clearResult.kept_users || 0) === 1 ? '' : 's'}
              ({clearResult.kept_histories || 0} picture version{(clearResult.kept_histories || 0) === 1 ? '' : 's'}).
              {clearResult.files_failed > 0 ? ` ${clearResult.files_failed} file(s) could not be deleted.` : ''}
            </div>
          )}
        </div>
      </Card>

      <Card
        title={`Saved keep list (${keepUsers.length})`}
        actions={(
          <Button size="sm" variant="ghost" onClick={() => loadAll({ silent: true })}>
            Reload
          </Button>
        )}
      >
        <p className="text-sm text-gray-600">
          Users in this saved list are exempt from Clear image data. Add or remove users here, or use
          <span className="font-medium text-gray-800"> Keep image data </span>
          on a user&apos;s profile. The list is saved per active account and can be edited anytime.
        </p>

        <div className="mt-3 flex flex-col sm:flex-row gap-2 sm:items-end">
          <Input
            className="flex-1"
            placeholder="Search all users by name or ID to add to keep list…"
            value={addQuery}
            onChange={(e) => setAddQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                searchUsersToAdd();
              }
            }}
          />
          <Button variant="primary" onClick={searchUsersToAdd} loading={addSearching}>
            Search users
          </Button>
        </div>

        {addSearched && (
          <div className="mt-3 border border-gray-200 rounded-lg divide-y divide-gray-100 max-h-72 overflow-y-auto">
            {addResults.length === 0 ? (
              <p className="text-xs text-gray-500 px-3 py-2.5">No matching users outside the keep list.</p>
            ) : addResults.map((u) => (
              <div key={u.user_id} className="flex items-center gap-3 px-3 py-2">
                <Avatar src={u.avatar_url} name={u.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">{u.name}</div>
                  <div className="text-[11px] text-gray-400 font-mono truncate">{u.user_id}</div>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  loading={Boolean(rowBusy[u.user_id])}
                  onClick={() => addKeepFromSearch(u)}
                >
                  Add to keep list
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4">
          {keepUsers.length === 0 ? (
            <div className="text-sm text-gray-500 border border-dashed border-gray-200 rounded-lg px-4 py-4">
              No saved keep-list users yet. Add users above or from their profile; they will be skipped by Clear image data.
            </div>
          ) : (
            <div className="space-y-2">
              {keepUsers.map((u) => (
                <div key={u.user_id} className="border border-gray-200 rounded-lg p-3 flex items-start gap-3">
                  <Avatar src={u.avatar_url} name={u.name} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        className="font-medium text-gray-800 hover:text-blue-600 truncate"
                        onClick={() => navigate(`/users/${u.user_id}`)}
                      >
                        {u.name}
                      </button>
                      <Badge variant="success" size="sm">Kept</Badge>
                      <Badge variant="default" size="sm">
                        {u.history_count || 0} picture{(u.history_count || 0) === 1 ? '' : 's'}
                      </Badge>
                    </div>
                    <div className="text-[11px] text-gray-400 font-mono mt-0.5 truncate">ID: {u.user_id}</div>
                    <div className="mt-2 flex flex-col sm:flex-row gap-2 sm:items-center">
                      <input
                        className="flex-1 px-2 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Note (optional)"
                        value={noteDrafts[u.user_id] ?? ''}
                        onChange={(e) => setNoteDrafts((prev) => ({ ...prev, [u.user_id]: e.target.value }))}
                      />
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          size="sm"
                          variant="secondary"
                          loading={Boolean(rowBusy[u.user_id])}
                          onClick={() => saveNote(u.user_id)}
                        >
                          Save note
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          loading={Boolean(rowBusy[u.user_id])}
                          onClick={() => toggleKeep({
                            user_id: u.user_id,
                            name: u.name,
                            avatar_url: u.avatar_url,
                          }, false)}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      <Card
        title="Tracked users & picture history"
        actions={(
          <span className="text-xs text-gray-500">{filteredTracked.length} of {trackedUsers.length} shown</span>
        )}
      >
        <p className="text-sm text-gray-600">
          Open any user to see every saved picture version. New pictures are recorded automatically when they are seen.
        </p>
        <div className="mt-3">
          <Input
            placeholder="Filter tracked users by name or ID…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        {trackedUsers.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No tracked pictures yet"
              description="Users with profile pictures will appear here as Wakie data is synced."
            />
          </div>
        ) : filteredTracked.length === 0 ? (
          <p className="text-sm text-gray-500 mt-4">No tracked users match that filter.</p>
        ) : (
          <div className="mt-4 border border-gray-200 rounded-lg divide-y divide-gray-100 max-h-[620px] overflow-y-auto">
            {filteredTracked.map((u) => (
              <div key={u.user_id} className="flex items-center gap-3 px-3 py-2.5 flex-wrap sm:flex-nowrap">
                <Avatar src={u.display_url || u.avatar_url} name={u.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      className="font-medium text-gray-800 hover:text-blue-600 truncate"
                      onClick={() => navigate(`/users/${u.user_id}`)}
                    >
                      {u.name}
                    </button>
                    {u.kept && <Badge variant="success" size="sm">Kept</Badge>}
                    {u.current_status === 'pending' && <Badge variant="warning" size="sm">Pending</Badge>}
                    {u.current_status === 'failed' && <Badge variant="danger" size="sm">Failed</Badge>}
                  </div>
                  <div className="text-[11px] text-gray-400 font-mono truncate">ID: {u.user_id}</div>
                  {Array.isArray(u.previous_names) && u.previous_names.length > 0 && (
                    <div className="text-[11px] text-indigo-600 truncate">
                      Previously: {u.previous_names.join(', ')}
                    </div>
                  )}
                  <div className="text-[11px] text-gray-500 mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5">
                    <span>{u.history_count || 0} picture version{(u.history_count || 0) === 1 ? '' : 's'}</span>
                    <span>Last picture: {fmtDateTime(u.last_picture_seen || u.last_seen)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => navigate(`/users/${u.user_id}`)}
                  >
                    View history
                  </Button>
                  <Button
                    size="sm"
                    variant={u.kept ? 'outline' : 'secondary'}
                    loading={Boolean(rowBusy[u.user_id])}
                    onClick={() => toggleKeep({
                      user_id: u.user_id,
                      name: u.name,
                      avatar_url: u.avatar_url,
                    }, !u.kept)}
                  >
                    {u.kept ? 'Remove keep' : 'Keep'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card
        title={`Tracked usernames (${Number(usernameStats.users_tracked || usernameUsers.length || 0).toLocaleString()} users · ${Number(usernameStats.users_changed || 0).toLocaleString()} renamed)`}
        actions={(
          <span className="text-xs text-gray-500">
            {filteredUsernameUsers.length} of {usernameUsers.length} shown · {Number(usernameStats.total_versions || 0).toLocaleString()} versions
          </span>
        )}
      >
        <p className="text-sm text-gray-600">
          Users who changed their username appear first. Open any user to view their full username timeline.
        </p>
        <div className="mt-3">
          <Input
            placeholder="Filter by current/past username or ID…"
            value={usernameFilter}
            onChange={(e) => setUsernameFilter(e.target.value)}
          />
        </div>
        {filteredUsernameUsers.length === 0 ? (
          <p className="text-sm text-gray-500 mt-4">No tracked username records match that filter.</p>
        ) : (
          <div className="mt-4 border border-gray-200 rounded-lg divide-y divide-gray-100 max-h-80 overflow-y-auto">
            {filteredUsernameUsers.slice(0, 100).map((u) => (
              <div key={u.user_id} className="flex items-center justify-between gap-3 px-3 py-2 flex-wrap sm:flex-nowrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      className="font-medium text-gray-800 hover:text-blue-600 truncate"
                      onClick={() => navigate(`/users/${u.user_id}`)}
                    >
                      {u.name}
                    </button>
                    {u.changed && (
                      <Badge variant="info" size="sm">{u.history_count} names</Badge>
                    )}
                  </div>
                  <div className="text-[11px] text-gray-400 font-mono truncate">ID: {u.user_id}</div>
                  {Array.isArray(u.previous_names) && u.previous_names.length > 0 && (
                    <div className="text-[11px] text-indigo-600 truncate">
                      Previously: {u.previous_names.join(', ')}
                    </div>
                  )}
                </div>
                <div className="text-[11px] text-gray-500 shrink-0">
                  Last seen: {fmtDateTime(u.last_username_seen)}
                </div>
                <Button size="sm" variant="ghost" onClick={() => navigate(`/users/${u.user_id}`)}>
                  View history
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>
        </>
      )}

      <Modal
        isOpen={showClearConfirm}
        onClose={() => { if (!clearing) setShowClearConfirm(false); }}
        title="Clear image data"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-700">
            This permanently removes saved picture history and cached image files for all tracked users who
            are not on the saved keep list.
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm space-y-1">
            <div>
              <span className="font-semibold text-gray-800">{keepUsers.length}</span> saved keep-list user{keepUsers.length === 1 ? '' : 's'} will be preserved.
            </div>
            <div className="text-xs text-gray-500">
              Cleared users keep their current picture baseline, so only a future picture change starts a new history entry/download.
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              onClick={() => setShowClearConfirm(false)}
              disabled={clearing}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleClearImageData}
              loading={clearing}
            >
              Clear unkept image data
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default SettingsPage;

// ---------------------------------------------------------------------------
// Privacy & Chats settings (#13): read / update your own Wakie privacy settings
// via `user.get_own_profile` (settings object) and `user.update` (partial
// settings payload). Fields mirror the Wakie app privacy screen.
// ---------------------------------------------------------------------------
const SHOW_IN_PROFILE_OPTIONS = [
  'faves_list', 'country', 'topics_list', 'gifts', 'age', 'age_only',
  'age_only_day', 'clubs_list', 'extended_stats',
];

const PRIVACY_SELECT_FIELDS = [
  { key: 'show_online', label: 'Who can see when I am online', options: ['nobody', 'faves', 'everyone'] },
  { key: 'mention', label: 'Who can mention me', options: ['everyone', 'faves', 'nobody'] },
  { key: 'chat_topic_reply', label: 'Who can reply to my topic comments', options: ['everyone', 'faves', 'nobody'] },
  { key: 'directcall', label: 'Direct calls (Let\'s talk)', options: ['allowed', 'faves', 'nobody'] },
];

const PRIVACY_TOGGLE_FIELDS = [
  { key: 'private', label: 'Private profile', hint: 'Others must send a fave request before seeing your full profile & faving you' },
  { key: 'show_location_to_others', label: 'Show my location to others', hint: 'Display my country/timezone on my profile' },
  { key: 'gifts_hidden', label: 'Hide my gifts', hint: 'Do not show gifts I received on my profile' },
  { key: 'show_18_topics', label: 'Show 18+ topics in feed', hint: 'Include adult topics in my feed' },
  { key: 'show_actions', label: 'Show profile quick actions', hint: 'Show action buttons on my profile for others' },
  { key: 'antispam', label: 'Anti-spam protection', hint: 'Rate-limit strangers messaging me' },
];

function PrivacySettingsCard({ connected }) {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState('');
  const [noteType, setNoteType] = useState('ok');
  const [isPrivateProfile, setIsPrivateProfile] = useState(null);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await ownSettingsApi.get();
      setSettings(res?.settings || null);
      setIsPrivateProfile(res?.is_private ?? null);
    } catch (err) {
      setSettings(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadSettings(); }, [loadSettings]);

  const setField = (key, value) => {
    setSettings((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const toggleShowInProfile = (opt) => {
    setSettings((prev) => {
      if (!prev) return prev;
      const list = Array.isArray(prev.show_in_profile) ? [...prev.show_in_profile] : [];
      const idx = list.indexOf(opt);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(opt);
      return { ...prev, show_in_profile: list };
    });
  };

  const handleSave = async () => {
    if (!settings || saving) return;
    setSaving(true);
    setNote('');
    try {
      const payload = {};
      for (const f of PRIVACY_TOGGLE_FIELDS) {
        payload[f.key] = Boolean(settings[f.key]);
      }
      for (const f of PRIVACY_SELECT_FIELDS) {
        if (settings[f.key] !== undefined) payload[f.key] = settings[f.key];
      }
      payload.show_in_profile = Array.isArray(settings.show_in_profile) ? settings.show_in_profile : [];
      const res = await ownSettingsApi.update(payload);
      if (res?.ok === false) {
        setNoteType('err');
        setNote(res.message || res.error || 'Wakie rejected the settings update.');
      } else {
        setNoteType('ok');
        setNote('Privacy settings saved to Wakie.');
        if (res?.settings) setSettings(res.settings);
        setTimeout(() => setNote(''), 4000);
      }
    } catch (err) {
      setNoteType('err');
      setNote(err.message || 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Card><p className="text-sm text-gray-500">Loading your privacy settings…</p></Card>;
  }

  if (!settings) {
    return (
      <Card title="Privacy & Chats">
        <EmptyState
          title="No stored settings yet"
          description={connected
            ? 'Connect is on — your settings load from Wakie after the next profile sync. Try again in a moment.'
            : 'Connect to Wakie and refresh your profile to load your privacy settings.'}
        />
        <div className="mt-3 flex justify-center">
          <Button size="sm" variant="outline" onClick={loadSettings}>Retry</Button>
        </div>
      </Card>
    );
  }

  return (
    <Card
      title="Privacy & Chats"
      actions={(
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={loadSettings} title="Reload settings from stored profile">Reload</Button>
          <Button size="sm" variant="primary" onClick={handleSave} loading={saving} disabled={!connected}
            title={connected ? 'Save these settings to Wakie (user.update)' : 'Connect to Wakie to save'}>
            Save to Wakie
          </Button>
        </div>
      )}
    >
      <div className="space-y-4">
        {note && (
          <div className={`text-sm rounded-lg px-3 py-2 border ${noteType === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-700'}`}>
            {note}
          </div>
        )}
        {isPrivateProfile !== null && (
          <div className="text-xs text-gray-500">
            Current profile privacy: <Badge variant={isPrivateProfile ? 'warning' : 'success'}>{isPrivateProfile ? 'Private' : 'Public'}</Badge>
          </div>
        )}

        <div>
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">Profile & visibility</h4>
          <div className="space-y-2">
            {PRIVACY_TOGGLE_FIELDS.map((f) => (
              <label key={f.key} className="flex items-start gap-3 p-2.5 rounded-lg border border-gray-200 bg-white cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={Boolean(settings[f.key])}
                  onChange={(e) => setField(f.key, e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-gray-800">{f.label}</span>
                  <span className="block text-[11px] text-gray-500">{f.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">Who can…</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PRIVACY_SELECT_FIELDS.map((f) => (
              <div key={f.key}>
                <label className="block text-xs font-medium text-gray-600 mb-1">{f.label}</label>
                <select
                  value={settings[f.key] !== undefined && settings[f.key] !== null ? String(settings[f.key]) : ''}
                  onChange={(e) => setField(f.key, e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {(f.options.includes(String(settings[f.key])) ? f.options : [String(settings[f.key] ?? ''), ...f.options])
                    .filter(Boolean).map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">Show on my profile</h4>
          <div className="flex flex-wrap gap-1.5">
            {SHOW_IN_PROFILE_OPTIONS.map((opt) => {
              const active = Array.isArray(settings.show_in_profile) && settings.show_in_profile.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleShowInProfile(opt)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {active ? '✓ ' : ''}{opt.replace(/_/g, ' ')}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-gray-500 mt-1.5">These mirror Wakie's "show in profile" allow-list (faves list, country, topics, gifts, age…).</p>
        </div>

        <p className="text-[11px] text-gray-400">
          Changes are sent to Wakie via <code>user.update</code> when you press "Save to Wakie" and re-fetched into your local profile immediately after.
        </p>
      </div>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Chat-blocked users (#14): chat.get_blocked_list + chat.unblock.
// Wakie keeps a separate block list for chats — this shows & unblocks them.
// ---------------------------------------------------------------------------
function ChatBlockedUsersCard({ connected }) {
  const [list, setList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState('');
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    if (!connected) return;
    setLoading(true);
    setNote('');
    try {
      const res = await chatsApi.blockedList();
      const items = Array.isArray(res) ? res : (Array.isArray(res?.items) ? res.items : []);
      setList(items);
    } catch (err) {
      setList([]);
      setNote(err.message || 'Failed to load blocked chat users.');
    } finally {
      setLoading(false);
    }
  }, [connected]);

  const unblock = async (userId) => {
    if (!userId || busyId) return;
    setBusyId(userId);
    try {
      await chatsApi.unblock(userId);
      setList((prev) => (prev || []).filter((u) => (u.user?.id || u.user_id) !== userId));
      setNote('User unblocked from chats.');
      setTimeout(() => setNote(''), 3000);
    } catch (err) {
      setNote(err.message || 'Unblock failed.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <Card
      title="Blocked chat users"
      actions={(
        <Button size="sm" variant="ghost" onClick={load} loading={loading} disabled={!connected}
          title={connected ? 'Fetch chat-blocked users from Wakie (chat.get_blocked_list)' : 'Connect to Wakie first'}>
          Load from Wakie
        </Button>
      )}
    >
      <div className="space-y-2">
        <p className="text-[11px] text-gray-500">
          Users you blocked specifically from chatting with you (separate from profile blocking).
        </p>
        {note && <p className="text-xs text-blue-700">{note}</p>}
        {list === null ? (
          <p className="text-xs text-gray-400">{connected ? 'Click "Load from Wakie" to fetch the list.' : 'Connect to Wakie to view.'}</p>
        ) : list.length === 0 ? (
          <p className="text-xs text-gray-500">No chat-blocked users.</p>
        ) : (
          <div className="space-y-1.5">
            {list.map((it, idx) => {
              const u = it.user || {};
              const uid = u.id || it.user_id || `idx-${idx}`;
              return (
                <div key={uid} className="flex items-center gap-2.5 p-2 rounded-lg border border-gray-200 bg-white">
                  <Avatar src={typeof u.avatar === 'string' ? u.avatar.replace('{size}', '80') : ''} name={u.name || 'Unknown'} size="sm" />
                  <span className="text-sm font-medium text-gray-800 truncate flex-1">{u.name || 'Unknown'}</span>
                  {it.created && <span className="text-[11px] text-gray-400">{new Date(it.created).toLocaleDateString()}</span>}
                  <Button size="sm" variant="outline" onClick={() => unblock(u.id || it.user_id)} loading={busyId === (u.id || it.user_id)}>
                    Unblock
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Wakie blocked users (#17): user.get_blocked_list + user.unblock.
// Profile-level blocking (distinct from the chat block list above).
// ---------------------------------------------------------------------------
function BlockedUsersCard({ connected }) {
  const [list, setList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState('');
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    if (!connected) return;
    setLoading(true);
    setNote('');
    try {
      const res = await usersBlockApi.blockedList();
      const items = Array.isArray(res?.blocked_users) ? res.blocked_users : (Array.isArray(res) ? res : []);
      setList(items);
    } catch (err) {
      setList([]);
      setNote(err.message || 'Failed to load blocked users.');
    } finally {
      setLoading(false);
    }
  }, [connected]);

  const unblock = async (userId) => {
    if (!userId || busyId) return;
    setBusyId(userId);
    try {
      await usersBlockApi.unblock(userId);
      setList((prev) => (prev || []).filter((u) => (u.id || u.user_id) !== userId));
      setNote('User unblocked on Wakie.');
      setTimeout(() => setNote(''), 3000);
    } catch (err) {
      setNote(err.message || 'Unblock failed.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <Card
      title="Blocked users (Wakie)"
      actions={(
        <Button size="sm" variant="ghost" onClick={load} loading={loading} disabled={!connected}
          title={connected ? 'Fetch blocked users from Wakie (user.get_blocked_list)' : 'Connect to Wakie first'}>
          <span className="inline-flex items-center gap-1"><FetchFromWakieIcon className="w-3.5 h-3.5" /> Fetch from Wakie</span>
        </Button>
      )}
    >
      <div className="space-y-2">
        <p className="text-[11px] text-gray-500">
          Users you blocked on Wakie (profile-level). Unblock here or from a user's profile page.
        </p>
        {note && <p className="text-xs text-blue-700">{note}</p>}
        {list === null ? (
          <p className="text-xs text-gray-400">{connected ? 'Click "Fetch from Wakie" to load the list.' : 'Connect to Wakie to view.'}</p>
        ) : list.length === 0 ? (
          <p className="text-xs text-gray-500">No blocked users.</p>
        ) : (
          <div className="space-y-1.5">
            {list.map((u, idx) => {
              const uid = u.id || u.user_id || `idx-${idx}`;
              return (
                <div key={uid} className="flex items-center gap-2.5 p-2 rounded-lg border border-gray-200 bg-white">
                  <Avatar src={typeof u.avatar === 'string' ? u.avatar.replace('{size}', '80') : (u.avatar_url || '')} name={u.name || 'Unknown'} size="sm" />
                  <span className="text-sm font-medium text-gray-800 truncate flex-1">{u.name || 'Unknown'}</span>
                  {u.created && <span className="text-[11px] text-gray-400">{new Date(u.created).toLocaleDateString()}</span>}
                  <Button size="sm" variant="outline" onClick={() => unblock(u.id || u.user_id)} loading={busyId === (u.id || u.user_id)}>
                    Unblock
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Hidden users (#17): local-only "hide this user's topics from my feeds" filter.
// Stored in the hidden_users table; feeds exclude their topics while hidden.
// ---------------------------------------------------------------------------
function HiddenUsersCard() {
  const [list, setList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState('');
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setNote('');
    try {
      const res = await topicsApi.getHiddenUsers();
      setList(Array.isArray(res?.hidden_users) ? res.hidden_users : []);
    } catch (err) {
      setList([]);
      setNote(err.message || 'Failed to load hidden users.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const unhide = async (userId) => {
    if (!userId || busyId) return;
    setBusyId(userId);
    try {
      await topicsApi.toggleHiddenUser(userId, false);
      setList((prev) => (prev || []).filter((u) => u.user_id !== userId));
      setNote('User unhidden — their topics will show in feeds again.');
      setTimeout(() => setNote(''), 3000);
    } catch (err) {
      setNote(err.message || 'Unhide failed.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <Card
      title="Hidden from my feeds (local)"
      actions={(
        <Button size="sm" variant="ghost" onClick={load} loading={loading}>
          Refresh
        </Button>
      )}
    >
      <div className="space-y-2">
        <p className="text-[11px] text-gray-500">
          Local filter: topics from these users are hidden from Live/Fave/Saved feeds (use "Hide user's topics" on any topic card). Wakie is not notified.
        </p>
        {note && <p className="text-xs text-blue-700">{note}</p>}
        {list === null ? (
          <p className="text-xs text-gray-400">Loading…</p>
        ) : list.length === 0 ? (
          <p className="text-xs text-gray-500">No hidden users.</p>
        ) : (
          <div className="space-y-1.5">
            {list.map((u) => (
              <div key={u.user_id} className="flex items-center gap-2.5 p-2 rounded-lg border border-gray-200 bg-white">
                <Avatar src={u.avatar_url || ''} name={u.name || 'Unknown'} size="sm" />
                <span className="text-sm font-medium text-gray-800 truncate flex-1">{u.name || u.user_id}</span>
                {u.hidden_at && <span className="text-[11px] text-gray-400">{new Date(u.hidden_at).toLocaleDateString()}</span>}
                <Button size="sm" variant="outline" onClick={() => unhide(u.user_id)} loading={busyId === u.user_id}>
                  Unhide
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
