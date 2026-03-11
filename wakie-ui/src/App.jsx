// App.jsx
import { useState, useCallback, useEffect } from "react";
import { NavBar }    from "./components/NavBar";
import { HomePage }  from "./pages/HomePage";
import { FeedPage }  from "./pages/FeedPage";
import { UsersPage } from "./pages/UsersPage";
import { ProfilePage } from "./pages/ProfilePage";
import { usePolling } from "./hooks/usePolling";
import { api } from "./api";

export default function App() {
  const [page,    setPage]   = useState("home");
  const [status,  setStatus] = useState(null);
  const [filterUid, setFilterUid] = useState(null);

  const refreshStatus = useCallback(async () => {
    try {
      const s = await api.status();
      setStatus(s);
    } catch (_) {
      setStatus((prev) => prev ? { ...prev, connected: false } : { connected: false });
    }
  }, []);

  // Poll status every 3 s
  usePolling(refreshStatus, 3000, true);

  const connected = status?.connected ?? false;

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
          <HomePage status={status} onConnected={refreshStatus} />
        )}
        {page === "feed"  && (
          <FeedPage 
            connected={connected} 
            initialFilterUserId={filterUid} 
            onClearFilter={clearFilter}
          />
        )}
        {page === "users" && (
          <UsersPage connected={connected} onUserSelect={handleUserSelect} />
        )}
        {page === "profile" && (
          <ProfilePage connected={connected} />
        )}
      </main>

      <NavBar active={page} onNavigate={(p) => { 
        setPage(p); 
        // If navigating to something other than feed, we might want to keep or clear filter
        // The user says "gets stuck", so clearing it when switching pages might be better
        if (p !== "feed" && p !== "users") {
           // setFilterUid(null); 
        }
      }} />
    </div>
  );
}
