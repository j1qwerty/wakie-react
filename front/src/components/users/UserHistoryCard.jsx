import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Badge, Button, FavoriteStarButton, WatchEyeButton, CopyButton } from '../ui';
import { usersApi } from '../../services/api';

const fmtDateTime = (s) => {
  if (!s) return '—';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? String(s) : d.toLocaleString();
};

const formatLanguages = (langs) => {
  if (!Array.isArray(langs) || langs.length === 0) return '—';
  return langs.map((l) => l.title_en || l.title || l.code).filter(Boolean).join(', ') || '—';
};

export function UserHistoryCard({
  user,
  connected = false,
  refreshing = false,
  refreshError = '',
  onRefresh,
  onFavoriteChange,
  onWatchChange,
  onPreviewImage,
  onNoteUpdated,
}) {
  const [expanded, setExpanded] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(user.private_note || '');
  const [tagsDraft, setTagsDraft] = useState(Array.isArray(user.private_tags) ? user.private_tags.join(', ') : '');
  const [savingNote, setSavingNote] = useState(false);
  const [noteError, setNoteError] = useState('');

  useEffect(() => {
    setNoteDraft(user.private_note || '');
    setTagsDraft(Array.isArray(user.private_tags) ? user.private_tags.join(', ') : '');
  }, [user.private_note, user.private_tags]);

  const handleSaveNote = async (e) => {
    e?.preventDefault();
    if (savingNote) return;
    setSavingNote(true);
    setNoteError('');
    try {
      const res = await usersApi.saveNote(user.user_id, noteDraft, tagsDraft);
      onNoteUpdated?.(user.user_id, {
        private_note: res.note || '',
        private_tags: res.tags || [],
        note_updated_at: res.updated_at || null,
      });
      setEditingNote(false);
    } catch (err) {
      setNoteError(err.message || 'Failed to save note');
    } finally {
      setSavingNote(false);
    }
  };

  const wakieLastSeen = user.wakie_last_seen || null;
  const appLastSeen = user.last_seen || null;
  const nameHistory = Array.isArray(user.username_history) ? user.username_history : [];
  const avatarHistory = Array.isArray(user.avatar_history) ? user.avatar_history : [];
  const bioHistory = Array.isArray(user.bio_history) ? user.bio_history : [];
  const pStats = user.profile_stats && typeof user.profile_stats === 'object' ? user.profile_stats : null;
  const customInfo = Array.isArray(user.custom_info) ? user.custom_info : [];

  return (
    <div
      onClick={() => setExpanded((v) => !v)}
      className={`bg-white rounded-xl border transition-all cursor-pointer ${
        expanded ? 'border-blue-300 shadow-md' : 'border-gray-200 shadow-sm hover:shadow-md'
      }`}
    >
      {/* Collapsed Header: ONLY current DP, username, last seen (date + time), and Refresh */}
      <div className="p-5 flex items-center gap-4">
        <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
          <Avatar src={user.avatar_url} name={user.name} size="xl" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 truncate">
            {user.name || 'Unknown'}
          </h3>
          <div className="mt-1 text-sm">
            {wakieLastSeen ? (
              <span
                className="text-emerald-700 font-medium"
                title="Last seen from Wakie"
              >
                Last seen (Wakie): {fmtDateTime(wakieLastSeen)}
              </span>
            ) : (
              <span
                className="text-amber-700 font-medium"
                title="Last seen from app database"
              >
                Last seen (app DB): {fmtDateTime(appLastSeen)}
              </span>
            )}
          </div>
          {refreshError && (
            <div className="text-xs text-red-600 mt-1">{refreshError}</div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
          <Button
            size="sm"
            variant="outline"
            loading={refreshing}
            disabled={!connected || refreshing}
            title={connected ? 'Visit this user on Wakie and update all stored info' : 'Connect to Wakie to refresh live'}
            onClick={() => onRefresh?.(user.user_id)}
          >
            ↻ Refresh
          </Button>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? 'Collapse user info' : 'Expand user info'}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800"
          >
            <svg
              className={`w-5 h-5 transition-transform ${expanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Expanded Details: all stored info & histories without visiting Wakie */}
      {expanded && (
        <div
          className="px-5 pb-5 pt-4 border-t border-gray-100 space-y-5 cursor-default"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Quick Actions & Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <FavoriteStarButton
                userId={user.user_id}
                isFavorite={Boolean(user.is_favorite)}
                userName={user.name}
                avatarUrl={user.avatar_url}
                onChange={onFavoriteChange}
              />
              <WatchEyeButton
                userId={user.user_id}
                isWatching={Boolean(user.is_watching)}
                userName={user.name}
                avatarUrl={user.avatar_url}
                onChange={onWatchChange}
              />
              {user.status && (
                <Badge variant={user.status === 'online' ? 'success' : 'default'} size="sm">
                  {user.status}
                </Badge>
              )}
              {user.in_faves === 'yes' && <Badge variant="primary" size="sm">In my faves</Badge>}
              {(user.fave_directions || []).includes('received') && (
                <Badge variant="success" size="sm">Faved me</Badge>
              )}
              {(user.fave_directions || []).includes('sent') && (
                <Badge variant="info" size="sm">I faved</Badge>
              )}
              {user.profile_cached ? (
                <Badge variant="info" size="sm">
                  Profile cached {fmtDateTime(user.profile_fetched_at)}
                </Badge>
              ) : (
                <Badge variant="default" size="sm">Passive DB data only</Badge>
              )}
            </div>

            <Link
              to={`/users/${user.user_id}`}
              className="text-xs font-medium text-blue-600 hover:text-blue-800 hover:underline"
            >
              Open Full Profile Page →
            </Link>
          </div>

          {/* Private Local Notes & Tags (#21) */}
          <div className="bg-violet-50/60 border border-violet-200 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold text-violet-900">
                Private Notes &amp; Tags (Local only)
              </div>
              <button
                type="button"
                onClick={() => setEditingNote((v) => !v)}
                className="text-xs font-medium text-violet-700 hover:text-violet-900 underline cursor-pointer"
              >
                {editingNote ? 'Cancel' : (user.private_note || (user.private_tags || []).length > 0 ? 'Edit note / tags' : '+ Add note or tag')}
              </button>
            </div>

            {editingNote ? (
              <form onSubmit={handleSaveNote} className="space-y-2">
                <input
                  type="text"
                  value={tagsDraft}
                  onChange={(e) => setTagsDraft(e.target.value)}
                  placeholder="Comma-separated tags (e.g., alt account, met in X club)"
                  className="w-full px-2.5 py-1.5 text-xs border border-violet-300 rounded-lg bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-400"
                />
                <textarea
                  rows={2}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Private local note about this user (never sent to Wakie)..."
                  className="w-full px-2.5 py-1.5 text-xs border border-violet-300 rounded-lg bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-400"
                />
                {noteError && <p className="text-xs text-red-600">{noteError}</p>}
                <div className="flex items-center justify-end gap-2">
                  <Button type="submit" size="sm" variant="primary" loading={savingNote}>
                    Save Local Note
                  </Button>
                </div>
              </form>
            ) : (
              <div className="space-y-1.5">
                {Array.isArray(user.private_tags) && user.private_tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {user.private_tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-violet-100 text-violet-800 border border-violet-200"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
                {user.private_note ? (
                  <p className="text-xs text-gray-800 whitespace-pre-wrap">{user.private_note}</p>
                ) : (!Array.isArray(user.private_tags) || user.private_tags.length === 0) ? (
                  <p className="text-xs text-gray-400 italic">No private notes or tags added yet.</p>
                ) : null}
              </div>
            )}
          </div>

          {/* Stored Profile Info & Local DB Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 text-xs">
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">User ID</div>
              <div className="font-mono text-gray-800 truncate flex items-center gap-1" title={user.user_id}>
                <span className="truncate">{user.user_id}</span>
                <CopyButton value={user.user_id} title={`Copy user ID: ${user.user_id}`} className="shrink-0" />
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">Age / Gender</div>
              <div className="font-medium text-gray-800">
                {user.age && user.age !== 'N/A' ? `${user.age} yrs` : '—'}
                {user.gender ? ` · ${user.gender}` : ''}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">Country / Timezone</div>
              <div className="font-medium text-gray-800 truncate">
                {user.country && user.country !== 'Unknown' ? user.country : '—'}
                {user.timezone ? ` (${user.timezone})` : ''}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">Rating</div>
              <div className="font-medium text-gray-800">
                {Number(user.rating_count) > 0
                  ? `★ ${Number(user.rating_value || 0).toFixed(1)} (${user.rating_count})`
                  : '—'}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">App DB Last Seen</div>
              <div className="font-medium text-amber-700">{fmtDateTime(appLastSeen)}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">Wakie Last Seen</div>
              <div className="font-medium text-emerald-700">{fmtDateTime(wakieLastSeen)}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">First Seen</div>
              <div className="font-medium text-gray-800">{fmtDateTime(user.first_seen)}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">Languages</div>
              <div className="font-medium text-gray-800 truncate" title={formatLanguages(user.languages)}>
                {formatLanguages(user.languages)}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">Stored Topics / Likes</div>
              <div className="font-medium text-gray-800">
                {user.topics_found || 0} topics ({user.topics_likes_sum || 0} likes)
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">Comments / Messages</div>
              <div className="font-medium text-gray-800">
                {user.comments_count || 0} comments · {user.messages_count || 0} msgs
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2.5">
              <div className="text-gray-400">Profile Visits</div>
              <div className="font-medium text-gray-800">
                {user.visitor_visits || 0} visits
                {user.last_visit ? ` (${fmtDateTime(user.last_visit)})` : ''}
              </div>
            </div>
            {user.birthday && (
              <div className="bg-gray-50 rounded-lg p-2.5">
                <div className="text-gray-400">Birthday</div>
                <div className="font-medium text-gray-800">{user.birthday}</div>
              </div>
            )}
          </div>

          {pStats && Object.keys(pStats).length > 0 && (
            <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-3">
              <div className="text-xs font-semibold text-blue-900 mb-1.5">Cached Wakie Profile Stats</div>
              <div className="flex flex-wrap gap-3 text-xs text-blue-800">
                {pStats.topics !== undefined && <span>Topics: <strong>{pStats.topics}</strong></span>}
                {pStats.faves !== undefined && <span>Faves: <strong>{pStats.faves}</strong></span>}
                {pStats.faved !== undefined && <span>Faved by: <strong>{pStats.faved}</strong></span>}
                {pStats.talks !== undefined && <span>Talks: <strong>{pStats.talks}</strong></span>}
                {pStats.clubs !== undefined && <span>Clubs: <strong>{pStats.clubs}</strong></span>}
                {pStats.topics_answered !== undefined && <span>Answered: <strong>{pStats.topics_answered}</strong></span>}
                {pStats.topics_requested !== undefined && <span>Requested: <strong>{pStats.topics_requested}</strong></span>}
              </div>
            </div>
          )}

          {customInfo.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Custom Info</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs">
                {customInfo.map((item, idx) => (
                  <div key={`${item.t}-${idx}`} className="flex justify-between gap-2 border-b border-gray-100 py-1">
                    <span className="text-gray-500">{item.t}</span>
                    <span className="font-medium text-gray-800 text-right">
                      {typeof item.v === 'object' ? JSON.stringify(item.v) : String(item.v)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bio & Bio History */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Bio History ({bioHistory.length})
              </h4>
              {user.bio_changes > 0 && (
                <Badge variant="info" size="sm">{user.bio_changes} change{user.bio_changes === 1 ? '' : 's'}</Badge>
              )}
            </div>
            {bioHistory.length === 0 ? (
              <p className="text-xs text-gray-400">
                {user.bio ? user.bio : 'No bio recorded yet in local database.'}
              </p>
            ) : (
              <div className="border border-gray-200 rounded-lg divide-y divide-gray-100 max-h-48 overflow-y-auto">
                {bioHistory.map((b) => (
                  <div key={b.id || b.bio} className={`px-3 py-2 text-xs ${b.is_current ? 'bg-blue-50/40' : 'bg-white'}`}>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      {b.is_current ? <Badge variant="primary" size="sm">Current</Badge> : <Badge variant="default" size="sm">Past</Badge>}
                      <span className="text-[11px] text-gray-400">
                        First: {fmtDateTime(b.first_seen)} · Last: {fmtDateTime(b.last_seen)}
                      </span>
                    </div>
                    <p className="text-gray-800 whitespace-pre-wrap">{b.bio}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Username History */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Username History ({nameHistory.length})
              </h4>
              {user.username_changes > 0 && (
                <Badge variant="info" size="sm">{user.username_changes} change{user.username_changes === 1 ? '' : 's'}</Badge>
              )}
            </div>
            {nameHistory.length === 0 ? (
              <p className="text-xs text-gray-400">No username history recorded yet.</p>
            ) : (
              <div className="border border-gray-200 rounded-lg divide-y divide-gray-100 max-h-48 overflow-y-auto">
                {nameHistory.map((n) => (
                  <div key={n.id || n.name} className={`px-3 py-2 flex items-center justify-between gap-2 text-xs ${n.is_current ? 'bg-blue-50/40' : 'bg-white'}`}>
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-medium text-gray-800 truncate">{n.name}</span>
                      {n.is_current && <Badge variant="primary" size="sm">Current</Badge>}
                    </div>
                    <span className="text-[11px] text-gray-400 shrink-0">
                      First: {fmtDateTime(n.first_seen)} · Last: {fmtDateTime(n.last_seen)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Image / Picture History */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Image History ({avatarHistory.length})
              </h4>
              {user.avatar_changes > 0 && (
                <Badge variant="info" size="sm">{user.avatar_changes} change{user.avatar_changes === 1 ? '' : 's'}</Badge>
              )}
            </div>
            {avatarHistory.length === 0 ? (
              <p className="text-xs text-gray-400">No saved image history yet.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                {avatarHistory.map((item) => (
                  <div
                    key={item.id || item.avatar_key}
                    className={`rounded-lg border p-1.5 text-[11px] ${item.is_current ? 'border-blue-300 bg-blue-50/40' : 'border-gray-200 bg-white'}`}
                  >
                    <button
                      type="button"
                      onClick={() => onPreviewImage?.({
                        src: item.display_url || item.avatar_url,
                        title: `${user.name} — ${item.is_current ? 'Current picture' : 'Old picture'}`,
                        subtitle: `First: ${fmtDateTime(item.first_seen)} · Last: ${fmtDateTime(item.last_seen)}`,
                      })}
                      className="block w-full aspect-square rounded overflow-hidden bg-gray-100"
                    >
                      <img
                        src={item.display_url || item.avatar_url}
                        alt={`${user.name} picture`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => {
                          if (item.avatar_url && e.currentTarget.src !== item.avatar_url) {
                            e.currentTarget.src = item.avatar_url;
                          }
                        }}
                      />
                    </button>
                    <div className="mt-1 flex items-center gap-1 flex-wrap">
                      {item.is_current && <Badge variant="primary" size="sm">Current</Badge>}
                      <Badge
                        variant={item.status === 'downloaded' ? 'success' : item.status === 'failed' ? 'danger' : 'warning'}
                        size="sm"
                      >
                        {item.status === 'downloaded' ? 'Cached' : item.status === 'failed' ? 'Failed' : 'Pending'}
                      </Badge>
                    </div>
                    <div className="text-[10px] text-gray-500 mt-1 space-y-0.5">
                      <div className="truncate">1st: {fmtDateTime(item.first_seen)}</div>
                      <div className="truncate">Last: {fmtDateTime(item.last_seen)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default UserHistoryCard;
