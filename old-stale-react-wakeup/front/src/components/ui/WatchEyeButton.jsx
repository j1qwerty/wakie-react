import React, { useState, useEffect } from 'react';
import { watchApi } from '../../services/api';

export function WatchEyeButton({
  userId,
  isWatching = false,
  userName = '',
  avatarUrl = '',
  onChange,
  className = '',
}) {
  const [watching, setWatching] = useState(Boolean(isWatching));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setWatching(Boolean(isWatching));
  }, [isWatching]);

  if (!userId) return null;

  const handleToggle = async (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (saving) return;

    const next = !watching;
    setWatching(next);
    setSaving(true);
    try {
      await watchApi.set(userId, next, {
        name: userName,
        avatar_url: avatarUrl,
      });
      onChange?.(userId, next);
    } catch (err) {
      console.error('Failed to update watch status:', err);
      setWatching(!next);
    } finally {
      setSaving(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={saving}
      title={watching ? 'Watching — click to stop watching' : 'Click to watch user activity'}
      aria-label={watching ? 'Stop watching user' : 'Watch user'}
      aria-pressed={watching}
      className={`inline-flex items-center justify-center p-0.5 rounded-full transition-colors focus:outline-none focus:ring-1 focus:ring-cyan-500 ${
        watching
          ? 'text-cyan-600 hover:text-cyan-700'
          : 'text-gray-400 hover:text-cyan-600'
      } ${saving ? 'opacity-60' : ''} ${className}`}
    >
      <svg
        className="w-3.5 h-3.5"
        viewBox="0 0 24 24"
        fill={watching ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={watching ? 1.5 : 1.9}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
        <circle
          cx="12"
          cy="12"
          r="3"
          fill={watching ? '#ffffff' : 'none'}
          stroke={watching ? 'currentColor' : 'currentColor'}
          strokeWidth={1.8}
        />
      </svg>
    </button>
  );
}

export default WatchEyeButton;
