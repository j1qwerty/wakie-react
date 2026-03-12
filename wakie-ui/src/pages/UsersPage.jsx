// pages/UsersPage.jsx
import { useState, useEffect, useCallback } from "react";
import { Users, X } from "lucide-react";
import { api } from "../api";
import { UserCard } from "../components/UserCard";
import { SearchBar } from "../components/SearchBar";
import { usePolling } from "../hooks/usePolling";

export function UsersPage({ connected, onUserSelect }) {
  const [users,  setUsers]  = useState([]);
  const [search, setSearch] = useState("");
  const [total,  setTotal]  = useState(0);
  const [viewOpen, setViewOpen] = useState(false);
  const [viewLoading, setViewLoading] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [viewAvatars, setViewAvatars] = useState([]);

  const fetchUsers = useCallback(async () => {
    try {
      const data = await api.users({ search: search || undefined });
      setUsers(data.users);
      setTotal(data.total);
    } catch (_) {}
  }, [search]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  // Refresh every 5 s while connected
  usePolling(fetchUsers, 5000, connected);

  async function handleViewUser(userId) {
    setViewOpen(true);
    setViewLoading(true);
    try {
      const res = await api.getUserDetail(userId);
      setViewUser(res.user);
      setViewAvatars(res.avatars || []);
    } catch (_) {
      setViewUser(null);
      setViewAvatars([]);
    } finally {
      setViewLoading(false);
    }
  }

  return (
    <div className="flex flex-col px-4 pt-5 pb-28">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-white">Users</h1>
        <span className="
          text-xs font-semibold px-2.5 py-1 rounded-full
          bg-brand-500/15 text-brand-400 border border-brand-500/30
        ">
          {total} captured
        </span>
      </div>

      {/* Search */}
      <div className="mb-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by name or ID…"
        />
      </div>

      {/* Empty state */}
      {users.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
          <div className="w-14 h-14 rounded-2xl bg-surface-700 flex items-center justify-center">
            <Users size={24} className="text-muted" />
          </div>
          <p className="text-sm text-muted">No users captured yet.</p>
          {!connected && (
            <p className="text-xs text-muted/70">
              Connect from the Home tab to start capturing users from the live feed.
            </p>
          )}
        </div>
      )}

      {/* Users list */}
      <div className="flex flex-col gap-2">
        {users.map((u) => (
          <UserCard
            key={u.user_id}
            user={u}
            onClick={(uid) => onUserSelect?.(uid)}
            onView={handleViewUser}
          />
        ))}
      </div>

      {users.length > 0 && (
        <p className="text-center text-xs text-muted/50 mt-4">
          {total} user{total !== 1 ? "s" : ""} found across all feeds
        </p>
      )}

      {viewOpen && (
        <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center px-5">
          <div className="w-full max-w-[420px] bg-surface-800 border border-surface-600 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-white">User Details</h2>
              <button
                onClick={() => setViewOpen(false)}
                className="p-2 rounded-lg text-muted hover:text-white hover:bg-surface-700"
              >
                <X size={16} />
              </button>
            </div>

            {viewLoading ? (
              <div className="py-10 text-center text-sm text-muted">Loading…</div>
            ) : !viewUser ? (
              <div className="py-10 text-center text-sm text-muted">No data found.</div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={viewUser.avatar_url}
                    alt=""
                    className="w-16 h-16 rounded-xl object-cover border border-surface-600"
                  />
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-white truncate">{viewUser.name || "Unknown"}</p>
                    <p className="text-xs text-muted truncate">{viewUser.user_id}</p>
                    <p className="text-xs text-muted">
                      {viewUser.country || "Unknown"} • {viewUser.age || "N/A"}y
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Stat label="Topics Found" value={viewUser.topics_found ?? 0} />
                  <Stat label="First Seen" value={viewUser.first_seen || "N/A"} />
                  <Stat label="Last Seen" value={viewUser.last_seen || "N/A"} />
                  <Stat label="User ID" value={viewUser.user_id} />
                </div>

                <div>
                  <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-2">
                    Avatar History
                  </h3>
                  {viewAvatars.length === 0 ? (
                    <p className="text-xs text-muted">No avatar history stored yet.</p>
                  ) : (
                    <div className="flex flex-col gap-2 max-h-56 overflow-y-auto">
                      {viewAvatars.map((a) => (
                        <div
                          key={`${a.avatar_url}-${a.last_seen}`}
                          className="flex items-center gap-3 bg-surface-700/60 border border-surface-600 rounded-xl p-2"
                        >
                          <img
                            src={a.avatar_url}
                            alt=""
                            className="w-12 h-12 rounded-lg object-cover border border-surface-600"
                          />
                          <div className="min-w-0">
                            <p className="text-xs text-muted">First seen</p>
                            <p className="text-xs text-white truncate">{a.first_seen}</p>
                            <p className="text-xs text-muted mt-1">Last seen</p>
                            <p className="text-xs text-white truncate">{a.last_seen}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-surface-700/60 border border-surface-600 rounded-xl p-3">
      <p className="text-[10px] text-muted uppercase font-semibold">{label}</p>
      <p className="text-xs text-white break-words">{value}</p>
    </div>
  );
}
