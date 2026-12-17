import React from 'react';
import { Avatar, Badge, FavoriteStarButton, WatchEyeButton, CopyButton } from '../ui';

const fmtDateTime = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? String(dateStr) : d.toLocaleString();
};

const formatLanguages = (langs) => {
  if (!Array.isArray(langs) || langs.length === 0) return '';
  return langs
    .map((l) => l.title_en || l.title || l.code)
    .filter(Boolean)
    .slice(0, 4)
    .join(', ');
};

export function UserCard({ user, onClick, onFavoriteChange, onWatchChange }) {
  const langsText = formatLanguages(user.languages);
  const pStats = user.profile_stats && typeof user.profile_stats === 'object' ? user.profile_stats : null;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start gap-3">
        <div className="flex flex-col items-center gap-1 shrink-0">
          <Avatar
            src={user.avatar_url}
            name={user.name}
            size="lg"
          />
          <div className="flex items-center gap-1">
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
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-gray-900 truncate">
              {user.name}
            </span>
            <CopyButton
              value={user.name}
              title={`Copy username: ${user.name}`}
              className="shrink-0"
            />
            <CopyButton
              value={`https://wakie.com/user/${user.user_id}`}
              title={`Copy profile link (https://wakie.com/user/${user.user_id})`}
              className="shrink-0"
            />
            {user.gender && <Badge variant="default" size="sm">{user.gender}</Badge>}
            {user.age && user.age !== 'N/A' && <Badge variant="info" size="sm">{user.age} yrs</Badge>}
            {user.status && (
              <Badge variant={user.status === 'online' ? 'success' : 'default'} size="sm">
                {user.status}
              </Badge>
            )}
            {user.in_faves === 'yes' && <Badge variant="primary" size="sm">In faves</Badge>}
            {Number(user.username_changes || 0) > 0 && (
              <span
                className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-indigo-50 text-indigo-700 border border-indigo-200"
                title={`Previously known as: ${(user.previous_names || []).join(', ')}`}
              >
                {user.username_changes + 1} names
              </span>
            )}
            {Number(user.avatar_versions || 0) > 1 && (
              <Badge variant="default" size="sm">{user.avatar_versions} pics</Badge>
            )}
            {Number(user.bio_changes || 0) > 0 && (
              <Badge variant="info" size="sm">{user.bio_changes + 1} bios</Badge>
            )}
          </div>

          {Array.isArray(user.previous_names) && user.previous_names.length > 0 && (
            <div className="text-[11px] text-indigo-600 truncate mt-0.5">
              Previously: {user.previous_names.join(', ')}
            </div>
          )}

          {user.bio && (
            <p className="text-xs text-gray-700 mt-1 line-clamp-2 whitespace-pre-wrap">
              {user.bio}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600 mt-1.5">
            {user.country && user.country !== 'Unknown' && <span>{user.country}</span>}
            {Number(user.rating_count) > 0 && (
              <span>★ {Number(user.rating_value || 0).toFixed(1)} ({user.rating_count})</span>
            )}
            {langsText && <span>Languages: {langsText}</span>}
            {user.timezone && <span>TZ: {user.timezone}</span>}
            <span className="flex items-center gap-1">
              {user.topics_found || 0} stored topics
            </span>
            {pStats && (
              <span className="text-gray-500">
                Profile stats: {pStats.topics ?? 0} topics · {pStats.faves ?? 0} faves · {pStats.faved ?? 0} faved · {pStats.talks ?? 0} talks
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mt-1.5">
            {user.wakie_last_seen && (
              <span
                className="text-emerald-700 font-medium"
                title="Last seen reported by Wakie"
              >
                Last seen (Wakie): {fmtDateTime(user.wakie_last_seen)}
              </span>
            )}
            {user.last_seen && (
              <span
                className="text-amber-700"
                title="Last time the app database observed this user"
              >
                App last seen: {fmtDateTime(user.last_seen)}
              </span>
            )}
            {user.first_seen && (
              <span className="text-gray-400">
                First seen: {fmtDateTime(user.first_seen)}
              </span>
            )}
          </div>

          <div className="text-[11px] text-gray-400 font-mono mt-1 truncate flex items-center gap-1">
            <span className="truncate">ID: {user.user_id}</span>
            <CopyButton
              value={user.user_id}
              title={`Copy user ID: ${user.user_id}`}
              className="shrink-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserCard;
