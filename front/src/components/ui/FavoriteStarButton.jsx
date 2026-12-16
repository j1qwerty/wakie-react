import React, { useState, useEffect } from 'react';
import { usersApi } from '../../services/api';

export function FavoriteStarButton({
  userId,
  isFavorite = false,
  userName = '',
  avatarUrl = '',
  onChange,
  className = '',
}) {
  const [starred, setStarred] = useState(Boolean(isFavorite));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setStarred(Boolean(isFavorite));
  }, [isFavorite]);

  if (!userId) return null;

  const handleToggle = async (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (saving) return;

    const next = !starred;
    setStarred(next);
    setSaving(true);
    try {
      await usersApi.setFavorite(userId, next, {
        name: userName,
        avatar_url: avatarUrl,
      });
      onChange?.(userId, next);
    } catch (err) {
      console.error('Failed to update favorite:', err);
      setStarred(!next);
    } finally {
      setSaving(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={saving}
      title={starred ? 'Favorited — click to unstar' : 'Click to add to favorites'}
      aria-label={starred ? 'Remove from favorites' : 'Add to favorites'}
      aria-pressed={starred}
      className={`inline-flex items-center justify-center p-0.5 rounded-full transition-colors focus:outline-none focus:ring-1 focus:ring-amber-400 ${
        starred
          ? 'text-amber-500 hover:text-amber-600'
          : 'text-gray-400 hover:text-amber-500'
      } ${saving ? 'opacity-60' : ''} ${className}`}
    >
      <svg
        className="w-3.5 h-3.5"
        viewBox="0 0 20 20"
        fill={starred ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={starred ? 0 : 1.7}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.171c.969 0 1.371 1.24.588 1.81l-3.375 2.452a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.375-2.452a1 1 0 00-1.175 0l-3.375 2.452c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.171a1 1 0 00.95-.69l1.291-3.967z"
        />
      </svg>
    </button>
  );
}

export default FavoriteStarButton;
