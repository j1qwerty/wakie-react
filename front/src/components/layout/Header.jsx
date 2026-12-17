import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Avatar } from '../ui';

const navItems = [
  {
    path: '/',
    label: 'Feed',
  },
  {
    path: '/visitors',
    label: 'Visitors',
  },
  {
    path: '/notifications',
    label: 'Notifications',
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
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  const activeSyncLabels = (syncDetails?.active || []).map((key) => SYNC_LABELS[key] || key);
  const syncTitle = activeSyncLabels.length > 0
    ? `Background sync running: ${activeSyncLabels.join(', ')}`
    : 'Background sync in progress';

  const newVisitorsCount = Number(stats?.new_visitors_count || 0);
  const notificationsUnreadCount = Number(stats?.notification_unread || 0) + Number(stats?.keyword_alerts_unread || 0);
  const chatUnreadCount = Number(stats?.chat_unread_count || 0);

  useEffect(() => {
    setUserMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!userMenuOpen) return;
    const handleOutsideClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, [userMenuOpen]);

  const handleConnectToggle = () => {
    if (connected) {
      disconnect();
    } else {
      connect();
    }
    setUserMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      {/* Top row - Brand and quick controls */}
      <div className="px-4 py-2 flex items-center justify-between gap-3 border-b border-gray-100">
        <div className="flex items-center gap-2 shrink-0">
          <Link to="/" className="text-lg font-bold text-gray-800 tracking-tight">
            Wake<span className="text-blue-600">Up</span>
          </Link>
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              mode === 'online' ? 'bg-emerald-500' : 'bg-amber-400'
            }`}
            title={mode === 'online' ? 'Live (Online)' : 'Local data (Offline)'}
            aria-label={mode === 'online' ? 'Live' : 'Local data'}
          />
          {/* <Badge variant={mode === 'online' ? 'primary' : 'warning'}>
            {mode === 'online' ? 'Live' : 'Local data'}
          </Badge> */}
        </div>

        <div className="flex items-center gap-2.5">
          {/* Before search bar: blinking blue sync dot + icon-only Stealth Mode toggle */}
          {syncing && (
            <span
              className="relative flex h-2.5 w-2.5 shrink-0"
              title={syncTitle}
              aria-label={syncTitle}
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
            </span>
          )}

          <button
            type="button"
            onClick={toggleStealthMode}
            disabled={stealthUpdating}
            title={
              stealthMode
                ? 'Stealth Mode ON: clicking any user only opens stored local DB data (no Wakie profile visit sent unless you explicitly click Refresh).'
                : 'Stealth Mode OFF: opening a user profile fetches live profile data from Wakie when online. Click to enable Stealth Mode.'
            }
            aria-label={stealthMode ? 'Stealth Mode ON' : 'Stealth Mode OFF'}
            aria-pressed={stealthMode}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full border text-sm transition-colors cursor-pointer shrink-0 ${
              stealthMode
                ? 'border-purple-400 bg-purple-600 text-white hover:bg-purple-700'
                : 'border-gray-300 bg-white text-gray-600 hover:bg-gray-100'
            } ${stealthUpdating ? 'opacity-60' : ''}`}
          >
            {stealthMode ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            )}
          </button>

          {/* Search bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const q = quickQuery.trim();
              navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
            }}
            className="flex items-center"
          >
            <input
              type="search"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search offline DB…"
              aria-label="Global offline DB search"
              className="w-32 sm:w-44 lg:w-56 px-2.5 py-1 text-xs rounded-lg border border-gray-300 bg-gray-50 text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </form>

          {/* After search bar: Users icon, Visitors (eye) + count, Notifications + count, Chats + count */}
          <Link
            to="/users"
            title="Users, Faves & Watch"
            aria-label="Users, Faves & Watch"
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors shrink-0 ${
              ['/users', '/faves', '/watch'].some((p) => location.pathname.startsWith(p))
                ? 'border-blue-300 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </Link>

          <Link
            to="/visitors"
            title={`Visitors (${newVisitorsCount} new)`}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium transition-colors shrink-0 ${
              location.pathname === '/visitors'
                ? 'border-purple-300 bg-purple-50 text-purple-700'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className={`px-1.5 py-0.2 rounded-full text-[11px] font-semibold ${
              newVisitorsCount > 0 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {newVisitorsCount}
            </span>
          </Link>

          <Link
            to="/notifications"
            title={`Notifications (${notificationsUnreadCount} unread)`}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium transition-colors shrink-0 ${
              location.pathname === '/notifications'
                ? 'border-red-300 bg-red-50 text-red-700'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className={`px-1.5 py-0.2 rounded-full text-[11px] font-semibold ${
              notificationsUnreadCount > 0 ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {notificationsUnreadCount}
            </span>
          </Link>

          <Link
            to="/chats"
            title={`Chats (${chatUnreadCount} unread)`}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium transition-colors shrink-0 ${
              location.pathname.startsWith('/chats')
                ? 'border-blue-300 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className={`px-1.5 py-0.2 rounded-full text-[11px] font-semibold ${
              chatUnreadCount > 0 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              {chatUnreadCount}
            </span>
          </Link>

          {/* User image ONLY + click submenu (Username, Connect/Disconnect, Accounts, Settings, Export) */}
          <div className="relative" ref={userMenuRef}>
            <button
              type="button"
              onClick={() => setUserMenuOpen((prev) => !prev)}
              title={currentAccount?.name ? `${currentAccount.name} — account menu` : 'Account menu'}
              aria-haspopup="menu"
              aria-expanded={userMenuOpen}
              className="flex items-center rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
            >
              <Avatar
                src={currentAccount?.avatar_url || ''}
                name={currentAccount?.name || 'Account'}
                size="sm"
                previewable={false}
                className="ring-1 ring-gray-200 hover:ring-blue-400 transition-all"
              />
            </button>

            {userMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-52 rounded-xl bg-white shadow-lg border border-gray-200 py-1.5 z-50"
              >
                <div className="px-3.5 py-2 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {currentAccount?.name || 'Account'}
                  </p>
                  {stats?.sync_paused && (
                    <p className="text-[11px] text-amber-700 mt-0.5">⏸ Sync paused</p>
                  )}
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleConnectToggle}
                  className={`w-full text-left px-3.5 py-2 text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    connected
                      ? 'text-red-600 hover:bg-red-50'
                      : 'text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <span>{connected ? 'Disconnect' : 'Connect'}</span>
                  <span className={`h-2 w-2 rounded-full ${connected ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                </button>

                <Link
                  to="/users"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="block px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Users
                </Link>
                <Link
                  to="/scheduled"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="block px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Scheduled
                </Link>
                <Link
                  to="/clubs"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="block px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Clubs
                </Link>
                <Link
                  to="/search"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="block px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Search
                </Link>
                <Link
                  to="/accounts"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="block px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Accounts
                </Link>
                <Link
                  to="/settings"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="block px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Settings
                </Link>
                <Link
                  to="/export"
                  role="menuitem"
                  onClick={() => setUserMenuOpen(false)}
                  className="block px-3.5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Export
                </Link>
              </div>
            )}
          </div>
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
              {item.path === '/chats' && chatUnreadCount > 0 && (
                <span className="ml-1.5 text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full">
                  {chatUnreadCount}
                </span>
              )}
              {item.path === '/visitors' && stats.new_visitors_count > 0 && (
                <span className="ml-1.5 text-xs bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-full">
                  {stats.new_visitors_count}
                </span>
              )}
              {item.path === '/notifications' && notificationsUnreadCount > 0 && (
                <span className="ml-1.5 text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full">
                  {notificationsUnreadCount}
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
