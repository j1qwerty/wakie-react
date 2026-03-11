// pages/UsersPage.jsx
import { useState, useEffect, useCallback } from "react";
import { Users, ChevronRight } from "lucide-react";
import { api } from "../api";
import { UserCard } from "../components/UserCard";
import { SearchBar } from "../components/SearchBar";
import { usePolling } from "../hooks/usePolling";

export function UsersPage({ connected, onUserSelect }) {
  const [users,  setUsers]  = useState([]);
  const [search, setSearch] = useState("");
  const [total,  setTotal]  = useState(0);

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
          />
        ))}
      </div>

      {users.length > 0 && (
        <p className="text-center text-xs text-muted/50 mt-4">
          {total} user{total !== 1 ? "s" : ""} found across all feeds
        </p>
      )}
    </div>
  );
}
