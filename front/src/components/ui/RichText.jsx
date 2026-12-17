import React from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from './Avatar';

const TOPIC_URL_RX = /^https?:\/\/(?:www\.)?(?:wakie\.com|wak\.ie)\/topic\/([a-f0-9]{16,32})(?:\/([a-f0-9]{16,32}))?(?:[/?#].*)?$/i;
const USER_URL_RX = /^https?:\/\/(?:www\.)?(?:wakie\.com|wak\.ie)\/(?:user|profile|u)\/([a-f0-9]{16,32})(?:[/?#].*)?$/i;
const CLUB_URL_RX = /^https?:\/\/(?:www\.)?(?:wakie\.com|wak\.ie)\/club\/([a-f0-9]{16,32})(?:[/?#].*)?$/i;
const ANY_HTTP_RX = /^https?:\/\//i;

// Matches:
// 1) [label](url) OR inverted [https://...](label)
// 2) [24hex@Display Name] Wakie native user mention
// 3) bare https://... URLs
const TOKEN_RX = /\[([^\]]+)\]\(([^)]+)\)|\[([a-f0-9]{24})@([^\]]+)\]|(https?:\/\/[^\s<>\]]+)/gi;

function classifyWakieUrl(rawUrl) {
  const url = String(rawUrl || '').trim();
  const tm = url.match(TOPIC_URL_RX);
  if (tm) {
    return { kind: 'topic', topicId: tm[1], commentId: tm[2] || null, url };
  }
  const um = url.match(USER_URL_RX);
  if (um) {
    return { kind: 'user', userId: um[1], url };
  }
  const cm = url.match(CLUB_URL_RX);
  if (cm) {
    return { kind: 'club', clubId: cm[1], url };
  }
  if (ANY_HTTP_RX.test(url)) {
    return { kind: 'external', url };
  }
  return null;
}

export function extractMentionedUsersList(text, mentionedUsersMap = {}) {
  if (!text || typeof text !== 'string') return [];
  const seen = new Map();
  const rx = new RegExp(TOKEN_RX.source, 'gi');
  let m;
  while ((m = rx.exec(text)) !== null) {
    if (m[3]) {
      const uid = m[3];
      const mentionName = (m[4] || '').trim();
      const dbUser = mentionedUsersMap?.[uid] || null;
      if (!seen.has(uid)) {
        seen.set(uid, { user_id: uid, mention_name: mentionName, db_user: dbUser });
      }
    } else {
      const rawUrl = m[1] !== undefined
        ? (ANY_HTTP_RX.test(m[1].trim()) && !ANY_HTTP_RX.test(m[2].trim()) ? m[1].trim() : m[2].trim())
        : m[5];
      const info = classifyWakieUrl(rawUrl);
      if (info && info.kind === 'user') {
        const uid = info.userId;
        const dbUser = mentionedUsersMap?.[uid] || null;
        if (!seen.has(uid)) {
          seen.set(uid, { user_id: uid, mention_name: m[1] || dbUser?.name || '', db_user: dbUser });
        }
      }
    }
  }
  return Array.from(seen.values());
}

export function RichText({
  text,
  mentionedUsers = {},
  className = '',
  linkClassName = '',
  onOwnBubble = false,
  stopPropagation = true,
}) {
  if (!text || typeof text !== 'string') return null;

  const stop = (e) => {
    if (stopPropagation) e.stopPropagation();
  };

  const parts = [];
  let lastIndex = 0;
  const rx = new RegExp(TOKEN_RX.source, 'gi');
  let m;
  let keyIdx = 0;

  while ((m = rx.exec(text)) !== null) {
    if (m.index > lastIndex) {
      parts.push(<React.Fragment key={`t-${keyIdx++}`}>{text.slice(lastIndex, m.index)}</React.Fragment>);
    }

    if (m[3]) {
      // [userId@Display Name]
      const userId = m[3];
      const mentionName = m[4] || 'User';
      const dbUser = mentionedUsers?.[userId] || null;
      const displayLabel = dbUser?.name || mentionName;
      parts.push(
        <Link
          key={`u-${keyIdx++}`}
          to={`/users/${userId}`}
          onClick={stop}
          title={dbUser ? `${dbUser.name} (${dbUser.country || 'Wakie user'}) — view profile` : `Open user ${userId}`}
          className={`inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 rounded-full text-xs font-medium align-baseline transition-colors ${
            onOwnBubble
              ? 'bg-blue-600/70 text-white hover:bg-blue-700 border border-blue-300/60'
              : 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100 border border-indigo-200'
          } ${linkClassName}`}
        >
          {dbUser?.avatar_url ? (
            <img
              src={dbUser.avatar_url}
              alt={displayLabel}
              className="w-3.5 h-3.5 rounded-full object-cover shrink-0"
              loading="lazy"
            />
          ) : (
            <span aria-hidden="true">@</span>
          )}
          <span>{displayLabel}</span>
        </Link>
      );
    } else if (m[1] !== undefined && m[2] !== undefined) {
      // [left](right) - supports normal [label](url) and inverted [url](label)
      const left = m[1].trim();
      const right = m[2].trim();
      const inverted = ANY_HTTP_RX.test(left) && !ANY_HTTP_RX.test(right);
      const url = inverted ? left : right;
      const label = inverted ? right : left;
      const info = classifyWakieUrl(url);

      if (info && info.kind === 'topic') {
        const to = info.commentId ? `/topic/${info.topicId}?comment=${info.commentId}` : `/topic/${info.topicId}`;
        parts.push(
          <Link
            key={`tp-${keyIdx++}`}
            to={to}
            onClick={stop}
            title={`Open topic (${url})`}
            className={`inline-flex items-center gap-1 px-2 py-0.5 mx-0.5 rounded-md text-xs font-medium underline decoration-blue-400/70 transition-colors ${
              onOwnBubble
                ? 'bg-blue-600/60 text-white hover:bg-blue-700'
                : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
            }`}
          >
            <span aria-hidden="true">🔗</span>
            <span>{label}</span>
          </Link>
        );
      } else if (info && info.kind === 'user') {
        const dbUser = mentionedUsers?.[info.userId] || null;
        parts.push(
          <Link
            key={`up-${keyIdx++}`}
            to={`/users/${info.userId}`}
            onClick={stop}
            title={`Open user profile (${url})`}
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 rounded-full text-xs font-medium transition-colors ${
              onOwnBubble
                ? 'bg-blue-600/70 text-white hover:bg-blue-700'
                : 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100 border border-indigo-200'
            }`}
          >
            {dbUser?.avatar_url && (
              <img
                src={dbUser.avatar_url}
                alt={dbUser.name || label}
                className="w-3.5 h-3.5 rounded-full object-cover shrink-0"
                loading="lazy"
              />
            )}
            <span>{dbUser?.name || label}</span>
          </Link>
        );
      } else if (info && (info.kind === 'external' || info.kind === 'club')) {
        parts.push(
          <a
            key={`ex-${keyIdx++}`}
            href={info.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={stop}
            className={`underline font-medium break-all ${onOwnBubble ? 'text-blue-100 hover:text-white' : 'text-blue-600 hover:text-blue-800'}`}
          >
            {label}
          </a>
        );
      } else {
        parts.push(<React.Fragment key={`raw-${keyIdx++}`}>{m[0]}</React.Fragment>);
      }
    } else if (m[5]) {
      // Bare URL
      const info = classifyWakieUrl(m[5]);
      if (info && info.kind === 'topic') {
        const to = info.commentId ? `/topic/${info.topicId}?comment=${info.commentId}` : `/topic/${info.topicId}`;
        parts.push(
          <Link
            key={`btp-${keyIdx++}`}
            to={to}
            onClick={stop}
            title={`Open topic (${info.url})`}
            className={`inline-flex items-center gap-1 px-2 py-0.5 mx-0.5 rounded-md text-xs font-medium transition-colors break-all ${
              onOwnBubble
                ? 'bg-blue-600/60 text-white hover:bg-blue-700'
                : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
            }`}
          >
            <span aria-hidden="true">🔗</span>
            <span>Topic {info.topicId.slice(-6)}{info.commentId ? ` #${info.commentId.slice(-5)}` : ''}</span>
          </Link>
        );
      } else if (info && info.kind === 'user') {
        const dbUser = mentionedUsers?.[info.userId] || null;
        parts.push(
          <Link
            key={`bup-${keyIdx++}`}
            to={`/users/${info.userId}`}
            onClick={stop}
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 rounded-full text-xs font-medium transition-colors ${
              onOwnBubble
                ? 'bg-blue-600/70 text-white hover:bg-blue-700'
                : 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100 border border-indigo-200'
            }`}
          >
            {dbUser?.avatar_url && (
              <img
                src={dbUser.avatar_url}
                alt={dbUser.name || 'User'}
                className="w-3.5 h-3.5 rounded-full object-cover shrink-0"
                loading="lazy"
              />
            )}
            <span>{dbUser?.name || `User ${info.userId.slice(-6)}`}</span>
          </Link>
        );
      } else {
        parts.push(
          <a
            key={`bex-${keyIdx++}`}
            href={m[5]}
            target="_blank"
            rel="noopener noreferrer"
            onClick={stop}
            className={`underline break-all ${onOwnBubble ? 'text-blue-100 hover:text-white' : 'text-blue-600 hover:text-blue-800'}`}
          >
            {m[5]}
          </a>
        );
      }
    }

    lastIndex = rx.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(<React.Fragment key={`end-${keyIdx++}`}>{text.slice(lastIndex)}</React.Fragment>);
  }

  return <span className={`whitespace-pre-wrap break-words ${className}`}>{parts}</span>;
}

export function MentionedUsersStrip({ text, mentionedUsers = {} }) {
  const list = extractMentionedUsersList(text, mentionedUsers);
  if (list.length === 0) return null;

  return (
    <div
      className="mt-2 pt-2 border-t border-gray-100 flex flex-wrap items-center gap-2"
      onClick={(e) => e.stopPropagation()}
    >
      <span className="text-[11px] font-medium text-gray-500">Mentioned:</span>
      {list.map(({ user_id, mention_name, db_user }) => {
        const displayName = db_user?.name || mention_name || user_id;
        return (
          <Link
            key={user_id}
            to={`/users/${user_id}`}
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-indigo-50/80 hover:bg-indigo-100 border border-indigo-200 text-xs transition-colors"
            title={db_user ? `View ${db_user.name} (${db_user.country || 'Local DB'})` : `View user ${user_id}`}
          >
            <Avatar src={db_user?.avatar_url || ''} name={displayName} size="xs" />
            <span className="font-medium text-indigo-900">{displayName}</span>
            {db_user?.name && mention_name && db_user.name !== mention_name && (
              <span className="text-[10px] text-indigo-600">(@{mention_name})</span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export default RichText;
