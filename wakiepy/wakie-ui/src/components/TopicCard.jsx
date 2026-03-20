// components/TopicCard.jsx
import { Avatar } from "./Avatar";
import { Heart, MessageCircle, ExternalLink } from "lucide-react";

function timeAgo(iso) {
  if (!iso) return "";
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60)    return `${diff}s ago`;
  if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function TopicCard({ topic, onUserClick, isNew }) {
  return (
    <div
      className={`
        bg-surface-800 border border-surface-600 rounded-xl p-3.5 mb-2.5
        transition-all duration-200 hover:border-brand-500/40 hover:bg-surface-700
        ${isNew ? "topic-card-new" : "animate-fade-in"}
      `}
    >
      {/* Header: avatar + author + time */}
      <div className="flex items-center gap-2.5 mb-2">
        <button
          className="flex items-center gap-2.5 flex-1 text-left group cursor-pointer"
          onClick={() => onUserClick?.(topic.author_id)}
          title="View topics of this user"
        >
          <Avatar url={topic.avatar_url} name={topic.author_name} size={38} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-white truncate
                            group-hover:text-brand-400 transition-colors">
                {topic.author_name || "Unknown"}
              </p>
              {topic.author_topics > 0 && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md
                               bg-surface-600 text-muted border border-surface-500">
                  {topic.author_topics}
                </span>
              )}
            </div>
            <p className="text-xs text-muted truncate">
              #{(topic.author_id || "").slice(0, 10)}
            </p>
          </div>
        </button>
        <span className="text-xs text-muted flex-shrink-0">
          {timeAgo(topic.created_at)}
        </span>
      </div>

      {/* Topic title */}
      {topic.title && (
        <p className="text-sm text-gray-200 leading-relaxed mb-3 line-clamp-3">
          {topic.title}
        </p>
      )}

      {/* Footer: likes, comments, link */}
      <div className="flex items-center gap-4 pt-2 border-t border-surface-600">
        <StatChip icon={<Heart size={13} />} count={topic.likes ?? 0} color="text-rose-400" />
        <StatChip icon={<MessageCircle size={13} />} count={topic.comments ?? 0} color="text-blue-400" />
        <a
          href={`https://wakie.com/topic/${topic.topic_id}`}
          target="_blank"
          rel="noreferrer"
          className="ml-auto flex items-center gap-1 text-xs text-brand-400
                     hover:text-brand-300 transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          Open <ExternalLink size={11} />
        </a>
      </div>
    </div>
  );
}

function StatChip({ icon, count, color }) {
  return (
    <span className={`flex items-center gap-1 text-xs font-medium ${color}`}>
      {icon}
      {count}
    </span>
  );
}
