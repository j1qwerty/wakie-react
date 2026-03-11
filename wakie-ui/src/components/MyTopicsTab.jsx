import { useState, useEffect } from "react";
import { MessageSquare, RefreshCcw } from "lucide-react";
import { api } from "../api";
import { TopicCard } from "./TopicCard";

export function MyTopicsTab() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(false);

  async function loadTopics(append = false) {
    if (loading) return;
    setLoading(true);
    try {
      const lastId = append && topics.length > 0 ? topics[topics.length - 1].topic_id : null;
      
      if (append && lastId) {
         await api.loadOlder("my", lastId);
         // After requesting, short delay then refresh from DB
         await new Promise(r => setTimeout(r, 1500));
         const data = await api.topics({ feedType: "my", limit: 50 });
         setTopics(data.topics || []);
      } else {
         const data = await api.topics({ feedType: "my", limit: 50 });
         setTopics(data.topics || []);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadTopics();
    const interval = setInterval(() => {
       api.topics({ feedType: "my", limit: 20 }).then(res => {
         if (res && res.topics) setTopics(res.topics);
       });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-4 animate-fade-in relative pb-10">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-bold text-muted uppercase tracking-wider">My Stored Topics</h3>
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

      {topics.length > 0 && (
        <button
          onClick={() => loadTopics(true)}
          disabled={loading}
          className="w-full py-4 mt-2 bg-surface-800 border border-surface-700 rounded-2xl text-xs font-bold text-brand-400 hover:bg-surface-750 transition-all active:scale-[0.99] disabled:opacity-50"
        >
          {loading ? "FETCHING..." : "LOAD OLDER TOPICS"}
        </button>
      )}
    </div>
  );
}
