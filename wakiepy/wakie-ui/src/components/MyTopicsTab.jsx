import { useState, useEffect, useRef } from "react";
import { MessageSquare, RefreshCcw } from "lucide-react";
import { api } from "../api";
import { TopicCard } from "./TopicCard";

const LIMIT = 30;

export function MyTopicsTab({ connected, canFetchRemote }) {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);
  const [totalTopics, setTotalTopics] = useState(0);
  const loadingAllRef = useRef(false);
  const offsetRef = useRef(0);
  const knownIds = useRef(new Set());
  const lastIdRef = useRef(null);

  async function fetchPage(offset, replace = false) {
    const data = await api.topics({ feedType: "my", limit: LIMIT, offset });
    const incoming = data.topics || [];
    const deduped = incoming.filter((t) => !knownIds.current.has(t.topic_id));
    deduped.forEach((t) => knownIds.current.add(t.topic_id));
    setTotalTopics(data.total || 0);
    if (replace) {
      setTopics(deduped);
    } else {
      setTopics((prev) => [...prev, ...deduped]);
    }
    offsetRef.current = offset + incoming.length;
    if (incoming.length > 0) {
      lastIdRef.current = incoming[incoming.length - 1].topic_id;
    }
    return { added: deduped.length, total: data.total || 0, fetched: incoming.length };
  }

  async function loadTopics(append = false) {
    if (loading) return;
    setLoading(true);
    try {
      if (!append) {
        knownIds.current = new Set();
        offsetRef.current = 0;
      }

      const lastId = append ? lastIdRef.current : null;
      if (canFetchRemote) {
        await api.loadOlder("my", lastId || null);
        await new Promise(r => setTimeout(r, 1500));
      }

      return await fetchPage(offsetRef.current, !append);
    } catch (e) {
      console.error(e);
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function loadAllTopics() {
    if (loadingAll) return;
    setLoadingAll(true);
    loadingAllRef.current = true;

    try {
      const first = await loadTopics(false);
      const total = first?.total ?? totalTopics;
      const uiLastId = lastIdRef.current;

      if (canFetchRemote) {
        let lastWsTail = null;
        let stableTail = 0;

        while (loadingAllRef.current && stableTail < 2) {
          const dbTail = lastIdRef.current;
          await api.loadOlder("my", dbTail || null);
          await new Promise(r => setTimeout(r, 1500));
          const tailCheck = await api.topics({ feedType: "my", limit: 1 });
          const wsTailId = tailCheck?.topics?.[0]?.topic_id || null;
          if (wsTailId && wsTailId === lastWsTail) {
            stableTail += 1;
          } else {
            stableTail = 0;
            lastWsTail = wsTailId;
          }
        }
      }

      while (loadingAllRef.current) {
        const lastId = lastIdRef.current;
        if (!lastId) break;
        if (canFetchRemote) {
          await api.loadOlder("my", lastId || null);
          await new Promise(r => setTimeout(r, 1500));
        }
        const res = await api.topics({ feedType: "my", limit: LIMIT, beforeId: lastId });
        if (!res?.topics || res.topics.length === 0) break;
        lastIdRef.current = res.topics[res.topics.length - 1].topic_id;
        offsetRef.current += res.topics.length;
      }

      if (uiLastId) {
        const refresh = await api.topics({ feedType: "my", limit: LIMIT, beforeId: uiLastId });
        if (refresh?.total) setTotalTopics(refresh.total);
      }
    } catch (e) {
      console.error(e);
    }

    setLoadingAll(false);
    loadingAllRef.current = false;
  }

  function stopLoadingAll() {
    loadingAllRef.current = false;
    setLoadingAll(false);
  }

  useEffect(() => {
    loadTopics();
    if (!canFetchRemote) return;

    const interval = setInterval(() => {
      if (loadingAllRef.current) return;
      api.topics({ feedType: "my", limit: LIMIT, offset: 0 }).then(res => {
        if (res && res.topics) {
          setTopics(prevTopics => {
            const existingIds = new Set(prevTopics.map(t => t.topic_id));
            const newTopics = res.topics.filter(t => !existingIds.has(t.topic_id));
            newTopics.forEach((t) => knownIds.current.add(t.topic_id));
            return [...newTopics, ...prevTopics];
          });
          setTotalTopics(res.total || 0);
        }
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [canFetchRemote]);

  const allLoaded = topics.length >= totalTopics && totalTopics > 0;

  return (
    <div className="flex flex-col gap-4 animate-fade-in relative pb-10">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-bold text-muted uppercase tracking-wider">My Stored Topics</h3>
          {totalTopics > 0 && (
            <span className="text-xs text-muted">
              ({topics.length} / {totalTopics} loaded)
            </span>
          )}
          {!allLoaded && (
            <button
              onClick={loadingAll ? stopLoadingAll : loadAllTopics}
              disabled={loading}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all active:scale-[0.99] disabled:opacity-50 ${loadingAll
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-green-600 text-white hover:bg-green-700"
                }`}
            >
              {loadingAll ? "STOP" : "LOAD ALL"}
            </button>
          )}
          {allLoaded && (
            <span className="text-xs text-green-400 font-bold">
              ALL LOADED
            </span>
          )}
        </div>
        <button
          onClick={() => loadTopics()}
          className={`p-2 rounded-full hover:bg-surface-700 transition-colors ${loading ? 'animate-spin' : ''}`}
        >
          <RefreshCcw size={16} className="text-muted" />
        </button>
      </div>

      {topics.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-center px-10 bg-surface-800/50 border border-dashed border-surface-600 rounded-3xl">
          <div className="w-16 h-16 rounded-full bg-surface-700 flex items-center justify-center mb-4 text-muted">
            <MessageSquare size={32} />
          </div>
          <p className="text-sm font-medium text-white mb-1">No topics yet</p>
          <p className="text-xs text-muted">Create a topic on Wakie to see it here.</p>
        </div>
      ) : (
        topics.map((t) => (
          <TopicCard key={t.topic_id || Math.random()} topic={t} />
        ))
      )}

      {topics.length > 0 && !allLoaded && (
        <button
          onClick={() => loadTopics(true)}
          disabled={loading || loadingAll}
          className="w-full py-4 mt-2 bg-surface-800 border border-surface-700 rounded-2xl text-xs font-bold text-brand-400 hover:bg-surface-750 transition-all active:scale-[0.99] disabled:opacity-50"
        >
          {loading ? "FETCHING..." : "LOAD OLDER TOPICS"}
        </button>
      )}
    </div>
  );
}
