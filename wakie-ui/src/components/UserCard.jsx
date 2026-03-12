// components/UserCard.jsx
import { Eye } from "lucide-react";
import { Avatar } from "./Avatar";

export function UserCard({ user, onClick, onView }) {
  return (
    <div
      className="
        flex items-center gap-3 bg-surface-800 border border-surface-600 rounded-xl p-3
        cursor-pointer hover:border-brand-500/40 hover:bg-surface-700
        transition-all duration-200 active:scale-[0.98]
      "
      onClick={() => onClick?.(user.user_id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick?.(user.user_id)}
    >
      <Avatar url={user.avatar_url} name={user.name} size={48} />

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-white truncate">{user.name || "Unknown"}</p>
        <p className="text-xs text-muted truncate mb-1.5">{user.user_id}</p>
        <div className="flex flex-wrap gap-1">
          {user.country && user.country !== "Unknown" && (
            <Badge>{user.country}</Badge>
          )}
          {user.age && user.age !== "N/A" && (
            <Badge>{user.age}y</Badge>
          )}
          <Badge accent>{user.topics_found ?? 0} posts</Badge>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onView?.(user.user_id);
        }}
        className="p-2 rounded-lg text-muted hover:text-white hover:bg-surface-700"
        title="View user details"
      >
        <Eye size={16} />
      </button>
    </div>
  );
}

function Badge({ children, accent }) {
  return (
    <span
      className={`
        text-[10px] font-medium px-1.5 py-0.5 rounded-md
        ${accent
          ? "bg-brand-500/20 text-brand-400 border border-brand-500/30"
          : "bg-surface-600 text-gray-400 border border-surface-500"}
      `}
    >
      {children}
    </span>
  );
}
