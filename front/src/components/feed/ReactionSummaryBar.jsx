import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WAKIE_REACTIONS, getReactionMeta } from '../../utils/reactions';
import { resolveWakieImageUrl } from '../../services/api';

export function ReactionSummaryBar({
  counters = {},
  totalLikes = 0,
  myReaction = null,
  avatars = {},
  connected = false,
  busy = false,
  compact = false,
  showAvatars = !compact,
  onReact,
  onPreviewAvatar,
  onInspectReactors,
}) {
  const [pickerOpen, setPickerOpen] = useState(false);

  const counterEntries = Object.entries(counters || {}).filter(([, count]) => Number(count) > 0);
  const computedTotal = counterEntries.reduce((sum, [, count]) => sum + (Number(count) || 0), 0);
  const displayTotal = Math.max(Number(totalLikes) || 0, computedTotal);

  const handleToggle = (e, reactionKey) => {
    if (e) e.stopPropagation();
    if (!onReact || busy) return;
    const next = myReaction === reactionKey ? null : reactionKey;
    onReact(next);
    setPickerOpen(false);
  };

  const myMeta = myReaction ? getReactionMeta(myReaction) : null;

  return (
    <div className="relative flex flex-wrap items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        disabled={busy || !connected}
        onClick={(e) => handleToggle(e, myReaction || 'thumbs_up')}
        title={
          !connected
            ? 'Connect to Wakie to react'
            : myReaction
              ? `Remove ${myMeta.label} reaction`
              : 'React with Like'
        }
        className={`inline-flex items-center gap-1 rounded-full border transition-colors ${
          compact ? 'px-2.5 py-1 text-xs' : 'px-2.5 py-1 text-xs'
        } ${
          myReaction
            ? 'bg-blue-50 border-blue-300 text-blue-700 font-semibold'
            : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700'
        } disabled:opacity-60`}
      >
        <span>{myMeta ? myMeta.emoji : '👍'}</span>
        <span>{displayTotal}</span>
      </button>

      {counterEntries.map(([key, count]) => {
        const meta = getReactionMeta(key);
        const isMine = myReaction === key;
        return (
          <button
            key={key}
            type="button"
            disabled={busy || !connected}
            onClick={(e) => handleToggle(e, key)}
            title={
              !connected
                ? `${meta.label}: ${count}`
                : isMine
                  ? `Remove ${meta.label}`
                  : `React with ${meta.label}`
            }
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border transition-colors ${
              isMine
                ? 'bg-blue-50 border-blue-300 text-blue-700 font-semibold'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            } disabled:opacity-75`}
          >
            <span>{meta.emoji}</span>
            <span>{count}</span>
          </button>
        );
      })}

      <div className="relative">
        <button
          type="button"
          disabled={busy || !connected}
          onClick={(e) => {
            e.stopPropagation();
            setPickerOpen((v) => !v);
          }}
          title={connected ? 'Choose emoji reaction' : 'Connect to Wakie to react'}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border border-dashed border-gray-300 text-gray-500 hover:text-gray-800 hover:border-gray-400 bg-white disabled:opacity-50"
        >
          <span>😊+</span>
        </button>

        {pickerOpen && (
          <div className="absolute left-0 bottom-full mb-1.5 z-30 flex items-center gap-1 bg-white border border-gray-200 rounded-full shadow-lg px-2 py-1">
            {WAKIE_REACTIONS.map((r) => {
              const active = myReaction === r.key;
              return (
                <button
                  key={r.key}
                  type="button"
                  onClick={(e) => handleToggle(e, r.key)}
                  title={active ? `Remove ${r.label}` : r.label}
                  className={`w-7 h-7 flex items-center justify-center rounded-full text-base transition-transform hover:scale-125 ${
                    active ? 'bg-blue-100 ring-2 ring-blue-400' : 'hover:bg-gray-100'
                  }`}
                >
                  {r.emoji}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {onInspectReactors && displayTotal > 0 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onInspectReactors();
          }}
          className="text-[11px] text-blue-600 hover:underline ml-0.5"
        >
          Who reacted
        </button>
      )}

      {showAvatars && avatars && Object.keys(avatars).length > 0 && (() => {
        const flat = [];
        const seen = new Set();
        for (const [rType, users] of Object.entries(avatars)) {
          if (!Array.isArray(users) || users.length === 0) continue;
          const meta = getReactionMeta(rType);
          for (let idx = 0; idx < users.length; idx++) {
            const u = users[idx];
            const dedupKey = `${rType}:${u?.user_id || idx}`;
            if (seen.has(dedupKey)) continue;
            seen.add(dedupKey);
            flat.push({ rType, meta, u, idx });
          }
        }
        if (flat.length === 0) return null;
        const maxVisible = compact ? 8 : 16;
        const visible = flat.slice(0, maxVisible);
        const overflow = flat.length - visible.length;

        return (
          <div className="w-full flex flex-wrap items-center gap-1.5 mt-1.5">
            {visible.map(({ rType, meta, u, idx }) => {
              const rawUrl = u?.url || u?.avatar_url || '';
              const thumbUrl = rawUrl
                ? resolveWakieImageUrl(rawUrl).replace('/660.', '/80.')
                : '';
              const zoomUrl = rawUrl ? resolveWakieImageUrl(rawUrl) : '';
              const uid = u?.user_id || '';
              const displayName = u?.name || '';

              return (
                <div
                  key={`${rType}-${uid || idx}`}
                  className="inline-flex items-center gap-1 pl-1 pr-1.5 py-0.5 rounded-full bg-gray-50 border border-gray-200 text-[11px] text-gray-700"
                >
                  <span aria-hidden="true" title={meta.label}>{meta.emoji}</span>
                  {thumbUrl ? (
                    <img
                      src={thumbUrl}
                      alt={displayName || 'Reactor'}
                      onClick={(e) => {
                        if (!zoomUrl || !onPreviewAvatar) return;
                        e.preventDefault();
                        e.stopPropagation();
                        onPreviewAvatar({
                          src: zoomUrl,
                          title: displayName ? `${displayName} — ${meta.emoji} ${meta.label}` : `${meta.emoji} ${meta.label} reaction`,
                          subtitle: '',
                        });
                      }}
                      className={`w-5 h-5 rounded-full object-cover shrink-0 ${onPreviewAvatar ? 'cursor-zoom-in hover:ring-2 hover:ring-blue-400' : ''}`}
                      loading="lazy"
                    />
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-[9px] font-semibold shrink-0">
                      {(displayName || '?').slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  {uid ? (
                    <Link
                      to={`/users/${uid}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-medium text-gray-800 hover:text-blue-600 hover:underline truncate max-w-[110px]"
                      title={displayName || `View user ${uid}`}
                    >
                      {displayName || uid.slice(-6)}
                    </Link>
                  ) : displayName ? (
                    <span className="font-medium text-gray-800 truncate max-w-[110px]">{displayName}</span>
                  ) : null}
                </div>
              );
            })}
            {overflow > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onInspectReactors) onInspectReactors();
                }}
                className="px-2 py-0.5 rounded-full bg-gray-100 border border-gray-200 text-[10px] text-gray-600 font-medium hover:bg-gray-200"
              >
                +{overflow} more
              </button>
            )}
          </div>
        );
      })()}
    </div>
  );
}

export default ReactionSummaryBar;
