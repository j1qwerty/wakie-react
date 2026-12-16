import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { statusApi, accountsApi, connectionApi, settingsApi } from '../services/api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [connected, setConnected] = useState(false);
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
    my_faves_count: 0,
    faved_me_count: 0,
  });
  const [activeAccount, setActiveAccountState] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [config, setConfig] = useState(null);
  const [mode, setMode] = useState('offline');
  const [refreshKey, setRefreshKey] = useState(0);
  const lastStatsSigRef = useRef('');

  const refresh = useCallback(() => {
    setRefreshKey(k => k + 1);
  }, []);

  const fetchStatus = useCallback(async () => {
    try {
      const data = await statusApi.get();
      setConnected(data.connected);
      setStats(data);
      setMode(data.connected ? 'online' : 'offline');

      const sig = [
        data.total_topics,
        data.live_topics,
        data.personal_topics,
        data.my_topics,
        data.users_count,
        data.stored_visitors,
        data.visitor_count,
        data.chats_count,
        data.my_faves_count,
        data.faved_me_count,
        data.active_token
      ].join('|');

      if (lastStatsSigRef.current && lastStatsSigRef.current !== sig) {
        setRefreshKey(k => k + 1);
      }
      lastStatsSigRef.current = sig;
    } catch (err) {
      console.error('Failed to fetch status:', err);
    }
  }, []);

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
      }
      return result;
    } catch (err) {
      console.error('Connection failed:', err);
      throw err;
    }
  }, [config, refresh]);

  const disconnect = useCallback(async () => {
    try {
      await connectionApi.disconnect();
      setConnected(false);
      setMode('offline');
      refresh();
    } catch (err) {
      console.error('Disconnect failed:', err);
    }
  }, [refresh]);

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
    loading,
    stats,
    activeAccount,
    accounts,
    config,
    mode,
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
