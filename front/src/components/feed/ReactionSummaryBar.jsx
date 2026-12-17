import React, { useState } from 'react';
import { WAKIE_REACTIONS, getReactionMeta } from '../../utils/reactions';

export function ReactionSummaryBar({
  counters = {},
  totalLikes = 0,
  myReaction = null,
  avatars = {},
  connected = false,
  busy = false,
  compact = false,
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

      {!compact && avatars && Object.keys(avatars).length > 0 && (
        <div className="w-full flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
          {Object.entries(avatars).map(([rType, users]) => {
            if (!Array.isArray(users) || users.length === 0) return null;
            const meta = getReactionMeta(rType);
            return (
              <div key={rType} className="flex items-center">
                <span className="text-[11px] mr-1">{meta.emoji}</span>
                <div className="flex -space-x-1.5">
                  {users.slice(0, 5).map((u, idx) => (
                    <img
                      key={`${rType}-${u.user_id || idx}`}
                      src={u.url ? u.url.replace('{size}', '80') : 'https://ui-avatars.com/api/?name=U'}
                      alt="Reactor"
                      onClick={(e) => {
                        if (!u.url || !onPreviewAvatar) return;
                        e.stopPropagation();
                        onPreviewAvatar({
                          src: u.url.replace('{size}', '660'),
                          title: `${meta.emoji} ${meta.label} reaction`,
                          subtitle: '',
                        });
                      }}
                      className="w-4 h-4 rounded-full ring-1 ring-white object-cover cursor-zoom-in"
                    />
                  ))}
                  {users.length > 5 && (
                    <span className="w-4 h-4 rounded-full ring-1 ring-white bg-gray-100 flex items-center justify-center text-[8px] text-gray-600 font-medium">
                      +{users.length - 5}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ReactionSummaryBar;
