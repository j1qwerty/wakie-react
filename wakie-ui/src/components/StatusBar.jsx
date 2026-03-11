// components/StatusBar.jsx
export function StatusBar({ status }) {
  const connected = status?.connected;
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-700 border border-surface-500 w-fit">
      <span className={connected ? "live-dot" : "w-2 h-2 rounded-full bg-red-500 inline-block"} />
      <span className="text-xs text-gray-300 font-medium">
        {connected
          ? `Live · ${status.live_topics ?? 0} live · ${status.users_count ?? 0} users`
          : "Not connected"}
      </span>
    </div>
  );
}
