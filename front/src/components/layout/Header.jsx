import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Badge, Avatar, Button } from '../ui';

const navItems = [
  {
    path: '/',
    label: 'Feed',
  },
  {
    path: '/users',
    label: 'Users',
  },
  {
    path: '/chats',
    label: 'Chats',
  },
  {
    path: '/faves',
    label: 'Faves',
  },
  {
    path: '/visitors',
    label: 'Visitors',
  },
  {
    path: '/notifications',
    label: 'Notifications',
  },
  {
    path: '/scheduled',
    label: 'Scheduled',
  },
  {
    path: '/watch',
    label: 'Watch',
  },
  {
    path: '/clubs',
    label: 'Clubs',
  },
  {
    path: '/discover',
    label: 'Discover',
  },
  {
    path: '/search',
    label: 'Search',
  },
  {
    path: '/accounts',
    label: 'Accounts',
  },
  {
    path: '/settings',
    label: 'Settings',
  },
  {
    path: '/export',
    label: 'Export',
  },
];

const SYNC_LABELS = {
  visitors_history: 'visitors history',
  faves: 'faves',
  notifications: 'notifications',
  avatars: 'picture cache',
  scheduler: 'scheduled posts',
  watch: 'watch feed',
};

export function Header() {
  const {
    connected,
    mode,
    session,
    stats,
    syncing,
    syncDetails,
    stealthMode,
    stealthUpdating,
    toggleStealthMode,
    activeAccount,
    accounts,
    connect,
    disconnect,
  } = useApp();

  const currentAccount = accounts.find(a => a.token === activeAccount);
  const location = useLocation();
  const navigate = useNavigate();
  const [quickQuery, setQuickQuery] = useState('');
  const activeSyncLabels = (syncDetails?.active || []).map((key) => SYNC_LABELS[key] || key);
  const syncTitle = activeSyncLabels.length > 0
    ? `Background sync running: ${activeSyncLabels.join(', ')}`
    : 'Background sync in progress';

  const handleConnectToggle = () => {
    if (connected) {
      disconnect();
    } else {
      connect();
    }
  };

  // Session / auth status indicator (#32)
  const authState = session?.auth_state || (connected ? 'authenticated' : 'disconnected');
  const sessionMeta = (() => {
    const bits = [];
    if (session?.last_connected_at) {
      bits.push(`Last online: ${new Date(session.last_connected_at).toLocaleString()}`);
    }
    if (session?.last_error) bits.push(`Last error: ${session.last_error}`);
    if (session?.next_reconnect_at && authState === 'reconnecting') {
      bits.push(`Next retry: ${new Date(session.next_reconnect_at).toLocaleTimeString()}`);
    }
    return bits.join('\n');
  })();
  const sessionPills = {
    authenticated: { cls: 'bg-emerald-100 text-emerald-800 border-emerald-300', label: 'Online', dot: 'bg-emerald-500' },
    reconnecting: { cls: 'bg-amber-100 text-amber-800 border-amber-300 animate-pulse', label: `Reconnecting${session?.reconnect_attempts ? ` (${session.reconnect_attempts})` : ''}`, dot: 'bg-amber-500' },
    auth_invalid: { cls: 'bg-red-100 text-red-800 border-red-300', label: 'Auth expired', dot: 'bg-red-500' },
    gave_up: { cls: 'bg-red-100 text-red-800 border-red-300', label: 'Reconnect failed', dot: 'bg-red-500' },
    connecting: { cls: 'bg-blue-100 text-blue-800 border-blue-300 animate-pulse', label: 'Connecting…', dot: 'bg-blue-500' },
    disconnected: { cls: 'bg-gray-100 text-gray-600 border-gray-300', label: 'Offline', dot: 'bg-gray-400' },
  };
  const pill = sessionPills[authState] || sessionPills.disconnected;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      {/* Top row - Brand and Connect */}
      <div className="px-4 py-2 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-bold text-gray-800 tracking-tight">Wake<span className="text-blue-600">Up</span></h1>
          <Badge variant={mode === 'online' ? 'primary' : 'warning'}>
            {mode === 'online' ? 'Live' : 'Local data'}
          </Badge>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${pill.cls}`}
            title={sessionMeta || 'Wakie session status'}
            aria-label={sessionMeta || `Session ${pill.label}`}
          >
            <span
              className={`inline-block h-2 w-2 rounded-full ${pill.dot} ${authState === 'authenticated' ? '' : 'animate-pulse'}`}
              aria-hidden="true"
            />
            {pill.label}
          </div>
          {stats?.sync_paused && (
            <span
              className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 text-amber-800 px-2.5 py-1 text-xs font-medium"
              title="Background sync jobs are paused (Settings → Sync queue & rate-limit guard)"
            >
              ⏸ Sync paused
            </span>
          )}
          {(authState === 'auth_invalid' || authState === 'gave_up') && (
            <button
              type="button"
              onClick={handleConnectToggle}
              className="text-xs font-medium text-blue-700 hover:text-blue-900 underline"
              title="Try connecting again with the stored account token"
            >
              Retry login
            </button>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const q = quickQuery.trim();
              navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
            }}
            className="hidden md:flex items-center"
          >
            <input
              type="search"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search offline DB…"
              aria-label="Global offline DB search"
              className="w-44 lg:w-56 px-2.5 py-1 text-xs rounded-lg border border-gray-300 bg-gray-50 text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </form>
          <button
            type="button"
            onClick={toggleStealthMode}
            disabled={stealthUpdating}
            title={
              stealthMode
                ? 'Stealth Mode ON: clicking any user only opens stored local DB data (no Wakie profile visit sent unless you explicitly click Refresh).'
                : 'Stealth Mode OFF: opening a user profile fetches live profile data from Wakie when online. Click to enable Stealth Mode.'
            }
            aria-pressed={stealthMode}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              stealthMode
                ? 'border-purple-300 bg-purple-600 text-white hover:bg-purple-700'
                : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-100'
            } ${stealthUpdating ? 'opacity-60' : ''}`}
          >
            <span aria-hidden="true">{stealthMode ? '🥷' : '👁'}</span>
            <span>{stealthMode ? 'Stealth ON' : 'Stealth OFF'}</span>
          </button>
          {syncing && (
            <div
              className="flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
              title={syncTitle}
              aria-label={syncTitle}
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
              </span>
              <span className="hidden sm:inline">Syncing</span>
            </div>
          )}
          {currentAccount && (
            <div className="flex items-center gap-2">
              <Avatar
                src={currentAccount.avatar_url}
                name={currentAccount.name}
                size="sm"
              />
              <span className="text-sm text-gray-700 hidden sm:inline">{currentAccount.name}</span>
            </div>
          )}
          <Button
            variant={connected ? 'danger' : 'primary'}
            size="sm"
            onClick={handleConnectToggle}
          >
            {connected ? 'Disconnect' : 'Connect'}
          </Button>
        </div>
      </div>

      {/* Navigation row */}
      <nav className="lg:hidden px-4 py-2 flex items-center gap-1 overflow-x-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap
                ${isActive
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {item.label}
              {item.path === '/' && stats.new_topics_count > 0 && (
                <span className="ml-1.5 text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full">
                  {stats.new_topics_count}
                </span>
              )}
              {item.path === '/faves' && stats.faved_me_count > 0 && (
                <span className="ml-1.5 text-xs bg-pink-100 text-pink-700 px-1.5 py-0.5 rounded-full">
                  {stats.faved_me_count}
                </span>
              )}
              {item.path === '/visitors' && stats.new_visitors_count > 0 && (
                <span className="ml-1.5 text-xs bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-full">
                  {stats.new_visitors_count}
                </span>
              )}
              {item.path === '/notifications' && (Number(stats.notification_unread || 0) + Number(stats.keyword_alerts_unread || 0)) > 0 && (
                <span className="ml-1.5 text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full">
                  {Number(stats.notification_unread || 0) + Number(stats.keyword_alerts_unread || 0)}
                </span>
              )}
              {item.path === '/watch' && stats.watch_users_count > 0 && (
                <span className="ml-1.5 text-xs bg-cyan-100 text-cyan-700 px-1.5 py-0.5 rounded-full">
                  {stats.watch_users_count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

export default Header;
