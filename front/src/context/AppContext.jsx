import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { statusApi, accountsApi, connectionApi, settingsApi } from '../services/api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [connected, setConnected] = useState(false);
  const [connectionBusy, setConnectionBusy] = useState(false);
  const [wsTrafficEnabled, setWsTrafficEnabledState] = useState(() => {
    try { return localStorage.getItem('show-ws-traffic') === '1'; } catch { return false; }
  });
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total_topics: 0,
    live_topics: 0,
    personal_topics: 0,
    my_topics: 0,
    users_count: 0,
    stored_visitors: 0,
    visitor_count: 0,
    chats_count: 0,
    chat_unread_count: 0,
    my_faves_count: 0,
    faved_me_count: 0,
    notification_unread: 0,
    notification_count: 0,
  });
  const [activeAccount, setActiveAccountState] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [config, setConfig] = useState(null);
  const [mode, setMode] = useState('offline');
  const [session, setSession] = useState(null);
  const [stealthMode, setStealthModeState] = useState(false);
  const [stealthUpdating, setStealthUpdating] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncDetails, setSyncDetails] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => {
    setRefreshKey(k => k + 1);
  }, []);

  const setWsTrafficEnabled = useCallback((enabled) => {
    const next = Boolean(enabled);
    setWsTrafficEnabledState(next);
    try { localStorage.setItem('show-ws-traffic', next ? '1' : '0'); } catch {}
  }, []);

  const fetchStatus = useCallback(async () => {
    try {
      const data = await statusApi.get();
      if (!connectionBusy) setConnected(Boolean(data.connected));
      setStats(data);
      if (!connectionBusy) setMode(data.mode || (data.connected ? 'online' : 'offline'));
      setSession(data.session || null);
      setStealthModeState(Boolean(data.stealth_mode));
      setSyncing(Boolean(data.syncing));
      setSyncDetails(data.sync || null);
      // Stats are updated live for counters/sidebar only. Do NOT bump refreshKey here:
      // new live topics must never force every page (Faves, Users, Chats, Visitors, etc.)
      // to re-fetch and reload. Feed updates are handled inside FeedPage by prepending.
    } catch (err) {
      console.error('Failed to fetch status:', err);
    }
  }, [connectionBusy]);

  const fetchAccounts = useCallback(async () => {
    try {
      const data = await accountsApi.get();
      setAccounts(data.accounts || []);
      setActiveAccountState(data.active_token);
    } catch (err) {
      console.error('Failed to fetch accounts:', err);
    }
  }, []);

  const fetchConfig = useCallback(async () => {
    try {
      const data = await statusApi.getConfig();
      setConfig(data);
    } catch (err) {
      console.error('Failed to fetch config:', err);
    }
  }, []);

  const initialize = useCallback(async () => {
    setLoading(true);
    await Promise.all([fetchStatus(), fetchAccounts(), fetchConfig()]);
    setLoading(false);
  }, [fetchStatus, fetchAccounts, fetchConfig]);

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    const interval = setInterval(fetchStatus, connected ? 3000 : 5000);
    return () => clearInterval(interval);
  }, [connected, fetchStatus]);

  const setActiveAccount = useCallback(async (token) => {
    try {
      await accountsApi.setActive(token);
      setActiveAccountState(token);
      refresh();
    } catch (err) {
      console.error('Failed to set active account:', err);
    }
  }, [refresh]);

  const connect = useCallback(async (token = null, udid = null) => {
    if (connectionBusy) return null;
    setConnectionBusy(true);
    setMode('connecting');
    try {
      let payload;
      if (token) {
        payload = { token, udid: udid || '', payload: config?.payload };
      } else if (config) {
        payload = { token: config.token, udid: config.udid, payload: config.payload };
      } else {
        payload = {};
      }
      
      const result = await connectionApi.connect(
        payload.token,
        payload.udid,
        payload.payload
      );
      
      if (result.result === 'connected') {
        setConnected(true);
        setMode('online');
        refresh();
      } else {
        setConnected(false);
        setMode('offline');
      }
      return result;
    } catch (err) {
      console.error('Connection failed:', err);
      setConnected(false);
      setMode('offline');
      throw err;
    } finally {
      setConnectionBusy(false);
    }
  }, [config, refresh, connectionBusy]);

  const disconnect = useCallback(async () => {
    if (connectionBusy) return;
    setConnectionBusy(true);
    setConnected(false);
    setMode('offline');
    try {
      await connectionApi.disconnect();
      refresh();
    } catch (err) {
      console.error('Disconnect failed:', err);
    } finally {
      setConnectionBusy(false);
    }
  }, [refresh, connectionBusy]);

  const setStealthMode = useCallback(async (enabled) => {
    setStealthUpdating(true);
    try {
      const res = await statusApi.setStealthMode(Boolean(enabled));
      setStealthModeState(Boolean(res.stealth_mode));
      return Boolean(res.stealth_mode);
    } catch (err) {
      console.error('Failed to update stealth mode:', err);
      throw err;
    } finally {
      setStealthUpdating(false);
    }
  }, []);

  const toggleStealthMode = useCallback(async () => {
    return setStealthMode(!stealthMode);
  }, [setStealthMode, stealthMode]);

  const clearTopics = useCallback(async (feedType) => {
    try {
      await settingsApi.clearTopics(feedType);
      refresh();
    } catch (err) {
      console.error('Failed to clear topics:', err);
    }
  }, [refresh]);

  const value = {
    connected,
    connectionBusy,
    wsTrafficEnabled,
    setWsTrafficEnabled,
    loading,
    stats,
    activeAccount,
    accounts,
    config,
    mode,
    session,
    stealthMode,
    stealthUpdating,
    setStealthMode,
    toggleStealthMode,
    syncing,
    syncDetails,
    refreshKey,
    refresh,
    initialize,
    setActiveAccount,
    connect,
    disconnect,
    clearTopics,
    fetchStatus,
    fetchAccounts,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
