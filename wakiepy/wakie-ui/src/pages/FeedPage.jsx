// pages/FeedPage.jsx
import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronDown, X } from "lucide-react";
import { api } from "../api";
import { TopicCard } from "../components/TopicCard";
import { SearchBar } from "../components/SearchBar";
import { usePolling } from "../hooks/usePolling";
import { MyTopicsTab } from "../components/MyTopicsTab";

const LIMIT = 30;

function FeedTab({ feedType, filterUserId, onClearUserFilter, connected, canFetchRemote }) {
  const [topics, setTopics] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [loadingOld, setLO] = useState(false);
  const [newIds, setNewIds] = useState(new Set());
  const knownIds = useRef(new Set());

  // Initial + search/filter changes
  const fetchInitial = useCallback(async () => {
    try {
      const data = await api.topics({
        feedType, limit: LIMIT, offset: 0,
        userId: filterUserId || undefined,
        search: search || undefined,
      });
      setTotal(data.total);
      knownIds.current = new Set(data.topics.map((t) => t.topic_id));
      setTopics(data.topics);
    } catch (_) { }
  }, [feedType, filterUserId, search]);

  useEffect(() => { fetchInitial(); }, [fetchInitial]);

  // 2-second live polling – prepend only genuinely new items
  usePolling(async () => {
    try {
      const data = await api.topics({
        feedType, limit: LIMIT, offset: 0,
        userId: filterUserId || undefined,
        search: search || undefined,
      });
      setTotal(data.total);
      const incoming = data.topics;
      const fresh = incoming.filter((t) => !knownIds.current.has(t.topic_id));
      if (fresh.length === 0) return;
      const freshIds = new Set(fresh.map((t) => t.topic_id));
      fresh.forEach((t) => knownIds.current.add(t.topic_id));
      setNewIds(freshIds);
      setTopics((prev) => [...fresh, ...prev]);
      // Clear "new" highlight after 3 s
      setTimeout(() => setNewIds(new Set()), 3000);
    } catch (_) { }
  }, 2000, canFetchRemote);

  // Load older (pagination)
  async function handleLoadOlder() {
    if (loadingOld) return;
    if (topics.length >= total) return;
    setLO(true);
    try {
      const lastId = topics.length > 0 ? topics[topics.length - 1].topic_id : null;
      const shouldFetchRemote = canFetchRemote && !filterUserId && !search;
      if (shouldFetchRemote) {
        await api.loadOlder(feedType, lastId);
        await new Promise((r) => setTimeout(r, 1600));
      }
      const data = await api.topics({
        feedType, limit: LIMIT, beforeId: lastId,
        userId: filterUserId || undefined,
        search: search || undefined,
      });
      if (data.topics.length === 0 && !filterUserId && !search) {
        const fallback = await api.topics({
          feedType, limit: LIMIT, offset: topics.length,
        });
        if (fallback?.topics?.length) {
          data.topics = fallback.topics;
          data.total = fallback.total;
        }
      }
      setTotal(data.total);
      const deduped = data.topics.filter((t) => !knownIds.current.has(t.topic_id));
      deduped.forEach((t) => knownIds.current.add(t.topic_id));
      setTopics((prev) => [...prev, ...deduped]);
    } catch (_) { }
    setLO(false);
  }

  const hasMore = topics.length < total;

  return (
    <div className="flex flex-col gap-3">
      {/* Toolbar */}
      <div className="flex flex-col gap-2">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search topics or filter by user…"
        />
        {filterUserId && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted">Filtered by:</span>
            <button
              onClick={onClearUserFilter}
              className="flex items-center gap-1.5 text-xs font-medium
                         text-brand-400 bg-brand-500/15 border border-brand-500/30
                         px-2.5 py-1 rounded-full hover:bg-brand-500/25 transition-all"
            >
              User #{filterUserId.slice(0, 8)}…
              <X size={11} />
            </button>
          </div>
        )}
      </div>

      {/* Count */}
      <p className="text-xs text-muted">
        Showing <span className="text-white font-semibold">{topics.length}</span> of{" "}
        <span className="text-white font-semibold">{total}</span> topics
      </p>

      {/* Empty state */}
      {topics.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
          <div className="w-14 h-14 rounded-2xl bg-surface-700 flex items-center justify-center">
            <ChevronDown size={24} className="text-muted" />
          </div>
          <p className="text-sm text-muted">No topics yet.</p>
          {!connected && (
            <p className="text-xs text-muted/70">Connect from the Home tab to start receiving topics.</p>
          )}
        </div>
      )}

      {/* Topics list */}
      <div>
        {topics.map((t) => (
          <TopicCard
            key={t.topic_id}
            topic={t}
            isNew={newIds.has(t.topic_id)}
          />
        ))}
      </div>

      {/* Load older */}
      {hasMore && (
        <button
          id={`btn-load-older-${feedType}`}
          onClick={handleLoadOlder}
          disabled={loadingOld}
          className="
            w-full flex items-center justify-center gap-2
            border border-surface-500 text-muted rounded-xl py-3 text-sm
            hover:border-brand-500/50 hover:text-brand-400
            transition-all active:scale-[0.98]
            disabled:opacity-40 disabled:cursor-not-allowed
          "
        >
          <ChevronDown size={16} />
          {loadingOld ? "Loading older…" : `Load older (${total - topics.length} more)`}
        </button>
      )}
    </div>
  );
}

export function FeedPage({ connected, canFetchRemote, initialFilterUserId, onClearFilter }) {
  const [activeTab, setActiveTab] = useState("live");

  // Use the prop directly for filtering if available, or fall back to internal clearance
  const currentFilter = initialFilterUserId;

  const tabs = [
    { id: "live", label: "🌐 Live Feed" },
    { id: "personal", label: "👤 My Feed" },
    { id: "my", label: "📝 My Topics" },
  ];

  return (
    <div className="flex flex-col px-4 pt-5 pb-28">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-white">Feed</h1>
        {currentFilter && (
          <button
            onClick={onClearFilter}
            className="text-xs text-muted hover:text-red-400 transition-colors"
          >
            Clear filter ✕
          </button>
        )}
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-surface-700 rounded-xl p-1 mb-4">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            id={`tab-${id}`}
            onClick={() => setActiveTab(id)}
            className={`
              flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200
              ${activeTab === id
                ? "bg-brand-500 text-white shadow-lg shadow-brand-500/30"
                : "text-muted hover:text-gray-300"}
            `}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab content – re-mounts on tab / filter change */}
      {activeTab === "my" ? (
        <MyTopicsTab connected={connected} canFetchRemote={canFetchRemote} />
      ) : (
        <FeedTab
          key={`${activeTab}-${currentFilter || "all"}`}
          feedType={activeTab}
          filterUserId={currentFilter}
          onClearUserFilter={onClearFilter}
          connected={connected}
          canFetchRemote={canFetchRemote}
        />
      )}
    </div>
  );
}
