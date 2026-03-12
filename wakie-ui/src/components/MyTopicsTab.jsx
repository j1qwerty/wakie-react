import { useState, useEffect, useRef } from "react";
import { MessageSquare, RefreshCcw, Download } from "lucide-react";
import { api } from "../api";
import { TopicCard } from "./TopicCard";

export function MyTopicsTab({ connected }) {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);
  const [totalTopics, setTotalTopics] = useState(0);
  const loadingAllRef = useRef(false);
  const lastIdRef = useRef(null);

  async function loadTopics(append = false) {
    if (loading) return;
    setLoading(true);
    try {
      const lastId = append && topics.length > 0 ? topics[topics.length - 1].topic_id : null;

      if (append && lastId) {
        await api.loadOlder("my", lastId);
      } else {
        await api.loadOlder("my");
        lastIdRef.current = null;
      }

      // After requesting (initial or older), short delay then refresh from DB
      await new Promise(r => setTimeout(r, 1500));

      const data = await api.topics({ feedType: "my", limit: 50 });

      if (append) {
        // Append new topics to existing ones
        setTopics(prevTopics => {
          const existingIds = new Set(prevTopics.map(t => t.topic_id));
          const newTopics = (data.topics || []).filter(t => !existingIds.has(t.topic_id));
          return [...prevTopics, ...newTopics];
        });
      } else {
        // Replace topics (initial load)
        setTopics(data.topics || []);
      }

      setTotalTopics(data.total || 0);

      // Update lastIdRef for next pagination
      if (data.topics && data.topics.length > 0) {
        lastIdRef.current = data.topics[data.topics.length - 1].topic_id;
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }

  async function loadAllTopics() {
    if (loadingAll) return;
    setLoadingAll(true);
    loadingAllRef.current = true;

    try {
      // Load initial batch
      await api.loadOlder("my");
      await new Promise(r => setTimeout(r, 1500));
      let data = await api.topics({ feedType: "my", limit: 50 });
      setTopics(data.topics || []);
      setTotalTopics(data.total || 0);

      if (data.topics && data.topics.length > 0) {
        lastIdRef.current = data.topics[data.topics.length - 1].topic_id;
      }

      // Keep loading until all topics are loaded
      while (loadingAllRef.current && lastIdRef.current) {
        await api.loadOlder("my", lastIdRef.current);
        await new Promise(r => setTimeout(r, 1500));

        data = await api.topics({ feedType: "my", limit: 50 });

        if (data.topics && data.topics.length > 0) {
          setTopics(prevTopics => {
            const existingIds = new Set(prevTopics.map(t => t.topic_id));
            const newTopics = data.topics.filter(t => !existingIds.has(t.topic_id));
            return [...prevTopics, ...newTopics];
          });
          setTotalTopics(data.total || 0);
          lastIdRef.current = data.topics[data.topics.length - 1].topic_id;
        } else {
          // No more topics to load
          break;
        }

        // Check if we've loaded all topics
        if (topics.length >= data.total) {
          break;
        }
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
    if (!connected) return;

    const interval = setInterval(() => {
      api.topics({ feedType: "my", limit: 50 }).then(res => {
        if (res && res.topics) {
          setTopics(prevTopics => {
            // Merge new topics with existing ones, avoiding duplicates
            const existingIds = new Set(prevTopics.map(t => t.topic_id));
            const newTopics = res.topics.filter(t => !existingIds.has(t.topic_id));
            // Keep existing topics and add new ones at the beginning
            return [...newTopics, ...prevTopics];
          });
          setTotalTopics(res.total || 0);
        }
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [connected]);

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
