// App.jsx
import { useState, useCallback, useEffect, useRef } from "react";
import { NavBar }    from "./components/NavBar";
import { HomePage }  from "./pages/HomePage";
import { FeedPage }  from "./pages/FeedPage";
import { UsersPage } from "./pages/UsersPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ChatsPage } from "./pages/ChatsPage";
import { usePolling } from "./hooks/usePolling";
import { api } from "./api";

export default function App() {
  const [page,    setPage]   = useState("home");
  const [status,  setStatus] = useState(null);
  const [filterUid, setFilterUid] = useState(null);
  const [mode, setMode] = useState(() => localStorage.getItem("wakie_mode") || null);
  const [showModePrompt, setShowModePrompt] = useState(!localStorage.getItem("wakie_mode"));
  const [showDisconnectPrompt, setShowDisconnectPrompt] = useState(false);
  const [activeAccount, setActiveAccount] = useState(null);
  const prevConnected = useRef(false);

  const refreshStatus = useCallback(async () => {
    try {
      const s = await api.status();
      setStatus(s);
    } catch (_) {
      setStatus((prev) => prev ? { ...prev, connected: false } : { connected: false });
    }
  }, []);

  const refreshActiveAccount = useCallback(async () => {
    try {
      const res = await api.activeAccount();
      setActiveAccount(res.active_token || null);
    } catch (_) {
      try {
        const res = await api.getAccounts();
        setActiveAccount(res.active_token || null);
      } catch (_) {}
    }
  }, []);

  const connected = status?.connected ?? false;
  const canFetchRemote = mode === "online" && connected;

  useEffect(() => {
    prevConnected.current = connected;
  }, []);

  useEffect(() => {
    refreshActiveAccount();
  }, [refreshActiveAccount]);

  useEffect(() => {
    if (mode) {
      localStorage.setItem("wakie_mode", mode);
    }
  }, [mode]);

  useEffect(() => {
    const wasConnected = prevConnected.current;
    if (wasConnected && !connected && mode === "online") {
      setShowDisconnectPrompt(true);
    }
    prevConnected.current = connected;
  }, [connected, mode]);

  // Poll status every 3 s when connected, 10 s when disconnected
  usePolling(refreshStatus, connected ? 3000 : 10000, true);

  // When a user is clicked from Users page, go to Feed filtered by that user
  function handleUserSelect(uid) {
    setFilterUid(uid);
    setPage("feed");
  }

  // Clear filter when leaving feed page manually (optional) or when X is clicked
  const clearFilter = () => setFilterUid(null);

  return (
    <div className="relative flex flex-col min-h-dvh bg-surface-900 overflow-hidden">
      {/* Global Status Bar at the very top */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-[60] px-4 py-2 pointer-events-none">
        <div className="flex justify-end">
           <div className={`
             w-3 h-3 rounded-full border-2 border-surface-900 shadow-lg
             ${connected ? 'bg-green-500 shadow-green-500/50' : 'bg-red-500 shadow-red-500/50'}
           `} />
        </div>
      </div>

      <main className="flex-1 overflow-y-auto">
        {page === "home"  && (
          <HomePage
            status={status}
            onConnected={refreshStatus}
            mode={mode}
            onModeChange={setMode}
            onAccountChange={setActiveAccount}
          />
        )}
        {page === "feed"  && (
          <FeedPage 
            key={`feed-${activeAccount || "none"}`}
            connected={connected}
            canFetchRemote={canFetchRemote}
            initialFilterUserId={filterUid} 
            onClearFilter={clearFilter}
          />
        )}
        {page === "chats" && (
          <ChatsPage key={`chats-${activeAccount || "none"}`} connected={connected} canFetchRemote={canFetchRemote} />
        )}
        {page === "users" && (
          <UsersPage key={`users-${activeAccount || "none"}`} connected={connected} onUserSelect={handleUserSelect} />
        )}
        {page === "profile" && (
          <ProfilePage key={`profile-${activeAccount || "none"}`} connected={connected} />
        )}
      </main>

      <NavBar active={page} onNavigate={(p) => { 
        if (p !== page) {
          setFilterUid(null); 
        }
        setPage(p); 
      }} />

      {showModePrompt && (
        <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center px-5">
          <div className="w-full max-w-[380px] bg-surface-800 border border-surface-600 rounded-2xl p-5 shadow-2xl">
            <h2 className="text-lg font-bold text-white mb-2">Choose a startup mode</h2>
            <p className="text-xs text-muted mb-4">
              You can switch modes anytime from Home. Online connects to live WebSocket updates,
              offline uses your local database.
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setMode("online");
                  setShowModePrompt(false);
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-500 to-teal-500 text-white text-sm font-semibold"
              >
                Connect Online
              </button>
              <button
                onClick={() => {
                  setMode("offline");
                  setShowModePrompt(false);
                }}
                className="w-full py-3 rounded-xl border border-surface-500 text-muted text-sm font-semibold"
              >
                Use Offline Mode
              </button>
            </div>
          </div>
        </div>
      )}

      {showDisconnectPrompt && (
        <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center px-5">
          <div className="w-full max-w-[380px] bg-surface-800 border border-surface-600 rounded-2xl p-5 shadow-2xl">
            <h2 className="text-lg font-bold text-white mb-2">Connection lost</h2>
            <p className="text-xs text-muted mb-4">
              The WebSocket disconnected. Switch to offline mode or keep viewing the data already loaded.
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setMode("offline");
                  setShowDisconnectPrompt(false);
                }}
                className="w-full py-3 rounded-xl bg-surface-700 text-white text-sm font-semibold"
              >
                Switch to Offline
              </button>
              <button
                onClick={() => setShowDisconnectPrompt(false)}
                className="w-full py-3 rounded-xl border border-surface-500 text-muted text-sm font-semibold"
              >
                Continue with Loaded Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
