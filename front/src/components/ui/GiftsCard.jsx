import React, { useEffect, useState } from 'react';
import { giftsApi, resolveWakieImageUrl } from '../../services/api';

/** Gifts a user has received on Wakie (#18) — live-only, from paidfeatures.gifts.get_user_list. */
export function GiftsCard({ userId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open || data || loading) return;
    setLoading(true);
    giftsApi.list(userId)
      .then((res) => setData(res))
      .catch((e) => setError(e.message || 'Failed to load gifts'))
      .finally(() => setLoading(false));
  }, [open, userId, data, loading]);

  const entries = Array.isArray(data?.gifts) ? data.gifts : (Array.isArray(data?.gifts?.gifts) ? data.gifts.gifts : []);
  const wishlist = Array.isArray(data?.wishlist) ? data.wishlist : (Array.isArray(data?.wishlist?.gifts) ? data.wishlist.gifts : []);

  return (
    <div className="mt-2 text-xs">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-amber-700 font-medium hover:text-amber-900 cursor-pointer"
      >
        🎁 Gifts {open ? '▲' : '▼'}
      </button>
      {open && (
        <div className="mt-1.5 bg-amber-50/60 border border-amber-200 rounded-lg p-2.5">
          {loading && <p className="text-gray-500">Loading gifts from Wakie (can take up to 40s)…</p>}
          {error && <p className="text-red-600">{error}</p>}
          {!loading && !error && entries.length === 0 && (
            <p className="text-gray-500">No gifts received.</p>
          )}
          <div className="flex flex-wrap gap-2">
            {entries.map((g, i) => (
              <div key={i} className="flex items-center gap-1.5 bg-white border border-amber-200 rounded-lg px-2 py-1.5" title={g.gift?.caption || ''}>
                <img
                  src={resolveWakieImageUrl(g.gift?.url || '')}
                  alt={g.gift?.type || 'gift'}
                  className="w-7 h-7 object-contain"
                  loading="lazy"
                />
                <span className="text-[11px] text-gray-700">
                  ×{g.count || 1}
                </span>
              </div>
            ))}
          </div>
          {wishlist.length > 0 && (
            <p className="text-[11px] text-gray-500 mt-1.5">
              Wishlist: {wishlist.length} item{wishlist.length === 1 ? '' : 's'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default GiftsCard;
