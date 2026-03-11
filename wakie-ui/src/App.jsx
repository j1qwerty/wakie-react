// App.jsx
import { useState, useCallback } from "react";
import { NavBar }    from "./components/NavBar";
import { HomePage }  from "./pages/HomePage";
import { FeedPage }  from "./pages/FeedPage";
import { UsersPage } from "./pages/UsersPage";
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

  return (
    <div className="relative flex flex-col min-h-dvh bg-surface-900">
      <main className="flex-1 overflow-y-auto">
        {page === "home"  && (
          <HomePage status={status} onConnected={refreshStatus} />
        )}
        {page === "feed"  && (
          <FeedPage connected={connected} initialFilterUserId={filterUid} />
        )}
        {page === "users" && (
          <UsersPage connected={connected} onUserSelect={handleUserSelect} />
        )}
      </main>

      <NavBar active={page} onNavigate={(p) => { setPage(p); }} />
    </div>
  );
}
