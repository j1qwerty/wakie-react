import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { searchApi } from '../../services/api';
import { Avatar, Badge, Button, Card, EmptyState, Input, PageLoader, ScrollTopButton} from '../../components/ui';

const fmtDateTime = (s, ts = null) => {
  const raw = s || (ts ? Number(ts) * 1000 : null);
  if (!raw) return '—';
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? String(s || '') : d.toLocaleString();
};

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'users', label: 'Users & Notes' },
  { id: 'usernames', label: 'Old Usernames' },
  { id: 'bios', label: 'Past Bios' },
  { id: 'topics', label: 'Topics (incl. Deleted)' },
  { id: 'comments', label: 'Comments' },
  { id: 'messages', label: 'Chat Messages' },
  { id: 'watch', label: 'Watch History' },
  { id: 'fave_events', label: 'Unfaves / Faves' },
  { id: 'notifications', label: 'Notifications' },
];

export function SearchPage() {
  const { refreshKey } = useApp();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';

  const [queryInput, setQueryInput] = useState(urlQuery);
  const [activeCat, setActiveCat] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState(null);

  useEffect(() => {
    setQueryInput(urlQuery);
  }, [urlQuery]);

  const runSearch = useCallback(async (q) => {
    const trimmed = (q || '').trim();
    if (!trimmed) {
      setData(null);
      setError('');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await searchApi.query(trimmed, 40);
      setData(res);
    } catch (err) {
      console.error('Global local search failed:', err);
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runSearch(urlQuery);
  }, [urlQuery, runSearch, refreshKey]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = queryInput.trim();
    setSearchParams(trimmed ? { q: trimmed } : {});
  };

  const counts = data?.counts || {};
  const results = data?.results || {};
  const totalMatches = data?.total_matches || 0;

  const visibleSections = useMemo(() => {
    if (!data) return [];
    const show = (id) => activeCat === 'all' || activeCat === id;
    return [
      { id: 'users', title: 'Users & Private Notes / Tags', items: results.users || [], visible: show('users') },
      { id: 'usernames', title: 'Username History (Past & Current)', items: results.usernames || [], visible: show('usernames') },
      { id: 'bios', title: 'Bio History', items: results.bios || [], visible: show('bios') },
      { id: 'topics', title: 'Topics (Live, Personal, My & Deleted)', items: results.topics || [], visible: show('topics') },
      { id: 'comments', title: 'Comments (incl. Deleted / Edited)', items: results.comments || [], visible: show('comments') },
      { id: 'messages', title: 'Archived Chat Messages (incl. Deleted / Edited)', items: results.messages || [], visible: show('messages') },
      { id: 'watch', title: 'Watch Feed History', items: results.watch || [], visible: show('watch') },
      { id: 'fave_events', title: 'Unfaves & Fave Events', items: results.fave_events || [], visible: show('fave_events') },
      { id: 'notifications', title: 'Notifications', items: results.notifications || [], visible: show('notifications') },
    ].filter((s) => s.visible && s.items.length > 0);
  }, [data, results, activeCat]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Global Local Search</h2>
          <p className="text-xs text-gray-500">
            Search across your entire offline SQLite DB — old usernames, past bios, notes/tags, archived chats, deleted topics, comments, watch history &amp; unfaves (zero network requests).
          </p>
        </div>
        {data && (
          <span className="text-sm font-medium text-gray-600">{totalMatches} matches</span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          placeholder="Search usernames, old names, bios, notes/tags, chat messages, deleted topics, watch events..."
          value={queryInput}
          onChange={(e) => setQueryInput(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" variant="primary" loading={loading}>
          Search DB
        </Button>
      </form>

      {data && (
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const c = cat.id === 'all' ? totalMatches : (counts[cat.id] || 0);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  activeCat === cat.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {cat.label} ({c})
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
          {error}
        </div>
      )}

      {!urlQuery.trim() ? (
        <Card>
          <EmptyState
            title="Search anything stored in your local database"
            description="Enter any word, phrase, past username, tag, or user ID above to search all tables offline without contacting Wakie."
          />
        </Card>
      ) : loading ? (
        <PageLoader />
      ) : visibleSections.length === 0 ? (
        <Card>
          <EmptyState
            title="No offline matches found"
            description={`Nothing matching "${urlQuery}" in the selected category.`}
          />
        </Card>
      ) : (
        <div className="space-y-4">
          {visibleSections.map((section) => (
            <Card key={section.id} title={`${section.title} (${section.items.length})`}>
              <div className="divide-y divide-gray-100">
                {section.id === 'users' && section.items.map((u) => (
                  <div
                    key={u.user_id}
                    onClick={() => navigate(`/users/${u.user_id}`)}
                    className="py-2.5 flex items-center gap-3 hover:bg-gray-50 px-2 rounded cursor-pointer"
                  >
                    <Avatar src={u.avatar_url} name={u.name} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm text-gray-900">{u.name}</span>
                        {u.is_favorite && <Badge variant="warning" size="sm">★ Favorite</Badge>}
                        {(u.private_tags || []).map((t) => (
                          <span key={t} className="px-2 py-0.5 rounded-full text-[11px] bg-violet-100 text-violet-800">#{t}</span>
                        ))}
                      </div>
                      {u.private_note && (
                        <p className="text-xs text-violet-900 mt-0.5 truncate">Note: {u.private_note}</p>
                      )}
                      {u.bio && <p className="text-xs text-gray-600 mt-0.5 truncate">{u.bio}</p>}
                      <div className="text-[11px] text-gray-400 mt-0.5">
                        Last seen: {fmtDateTime(u.wakie_last_seen || u.last_seen)} · ID: {u.user_id}
                      </div>
                    </div>
                  </div>
                ))}

                {section.id === 'usernames' && section.items.map((n) => (
                  <div
                    key={`un-${n.id}`}
                    onClick={() => navigate(`/users/${n.user_id}`)}
                    className="py-2.5 flex items-center gap-3 hover:bg-gray-50 px-2 rounded cursor-pointer"
                  >
                    <Avatar src={n.avatar_url} name={n.current_name || n.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm text-gray-900">{n.name}</span>
                        <Badge variant={n.is_current ? 'primary' : 'default'} size="sm">
                          {n.is_current ? 'Current name' : 'Past username'}
                        </Badge>
                        {!n.is_current && n.current_name && (
                          <span className="text-xs text-gray-500">now: <strong>{n.current_name}</strong></span>
                        )}
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Seen {fmtDateTime(n.first_seen)} → {fmtDateTime(n.last_seen)}
                      </div>
                    </div>
                  </div>
                ))}

                {section.id === 'bios' && section.items.map((b) => (
                  <div
                    key={`bio-${b.id}`}
                    onClick={() => navigate(`/users/${b.user_id}`)}
                    className="py-2.5 flex items-start gap-3 hover:bg-gray-50 px-2 rounded cursor-pointer"
                  >
                    <Avatar src={b.avatar_url} name={b.current_name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-xs text-gray-800">{b.current_name || b.user_id}</span>
                        <Badge variant={b.is_current ? 'primary' : 'default'} size="sm">
                          {b.is_current ? 'Current bio' : 'Past bio'}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-700 mt-1 whitespace-pre-wrap">{b.bio}</p>
                      <div className="text-[11px] text-gray-400 mt-0.5">
                        {fmtDateTime(b.first_seen)} → {fmtDateTime(b.last_seen)}
                      </div>
                    </div>
                  </div>
                ))}

                {section.id === 'topics' && section.items.map((t) => (
                  <div
                    key={`tp-${t.topic_id}`}
                    onClick={() => navigate(`/topic/${t.topic_id}`)}
                    className="py-2.5 flex items-start gap-3 hover:bg-gray-50 px-2 rounded cursor-pointer"
                  >
                    <Avatar src={t.avatar_url} name={t.author_name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-xs text-gray-800">{t.author_name}</span>
                        <Badge variant="default" size="sm">{t.feed_type}</Badge>
                        {t.deleted && <Badge variant="danger" size="sm">Deleted</Badge>}
                        <span className="text-[11px] text-gray-400">{fmtDateTime(t.created_at || t.fetched_at)}</span>
                        {t.topic_url && (
                          <a
                            href={t.topic_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-[11px] text-blue-600 hover:underline ml-auto"
                          >
                            wakie.com ↗
                          </a>
                        )}
                      </div>
                      <p className="text-sm text-gray-900 mt-0.5 whitespace-pre-wrap">{t.title}</p>
                    </div>
                  </div>
                ))}

                {section.id === 'comments' && section.items.map((c) => (
                  <div
                    key={`cm-${c.comment_id}`}
                    onClick={() => navigate(c.topic_id ? `/topic/${c.topic_id}?comment=${c.comment_id}` : (c.author_id ? `/users/${c.author_id}` : '/'))}
                    className="py-2.5 flex items-start gap-3 hover:bg-gray-50 px-2 rounded cursor-pointer"
                  >
                    <Avatar src={c.avatar_url} name={c.author_name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-xs text-gray-800">{c.author_name}</span>
                        {c.deleted && <Badge variant="danger" size="sm">deleted</Badge>}
                        {c.edited && <Badge variant="warning" size="sm">edited</Badge>}
                        <span className="text-[11px] text-gray-400">{fmtDateTime(c.created_at)}</span>
                      </div>
                      <p className="text-sm text-gray-800 mt-0.5 whitespace-pre-wrap">{c.text || c.original_text}</p>
                      {c.topic_title && (
                        <p className="text-[11px] text-gray-400 truncate mt-0.5">Topic: {c.topic_title}</p>
                      )}
                    </div>
                  </div>
                ))}

                {section.id === 'messages' && section.items.map((m) => (
                  <div
                    key={`msg-${m.message_id}`}
                    onClick={() => navigate(`/chats/${m.chat_id}`)}
                    className="py-2.5 flex items-start gap-3 hover:bg-gray-50 px-2 rounded cursor-pointer"
                  >
                    <Avatar src={m.chat_avatar_url} name={m.other_name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-xs text-blue-700">Chat with {m.other_name}</span>
                        {m.deleted && <Badge variant="danger" size="sm">deleted</Badge>}
                        {m.edited && <Badge variant="warning" size="sm">edited</Badge>}
                        <span className="text-[11px] text-gray-400">{fmtDateTime(m.created_at, m.created_ts)}</span>
                      </div>
                      <p className="text-sm text-gray-800 mt-0.5 whitespace-pre-wrap">{m.text || m.original_text || '[Attachment]'}</p>
                    </div>
                  </div>
                ))}

                {section.id === 'watch' && section.items.map((w) => (
                  <div
                    key={`wa-${w.id}`}
                    onClick={() => navigate(`/users/${w.user_id}`)}
                    className="py-2.5 flex items-start gap-3 hover:bg-gray-50 px-2 rounded cursor-pointer"
                  >
                    <Avatar src={w.user_avatar_url} name={w.user_name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-xs text-gray-800">{w.user_name}</span>
                        <Badge variant="info" size="sm">{w.activity_type}</Badge>
                        <span className="text-[11px] text-gray-400">{fmtDateTime(w.activity_at || w.detected_at)}</span>
                      </div>
                      <p className="text-xs text-gray-700 mt-0.5">{w.title}: {w.text}</p>
                    </div>
                  </div>
                ))}

                {section.id === 'fave_events' && section.items.map((fe) => (
                  <div
                    key={`fe-${fe.id}`}
                    onClick={() => navigate(`/users/${fe.user_id}`)}
                    className="py-2.5 flex items-center gap-3 hover:bg-gray-50 px-2 rounded cursor-pointer"
                  >
                    <Avatar src={fe.user_avatar_url} name={fe.user_name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm text-gray-800">{fe.user_name}</span>
                        <Badge variant={fe.event_type === 'unfaved' ? 'danger' : 'success'} size="sm">
                          {fe.direction} · {fe.event_type}
                        </Badge>
                      </div>
                      <div className="text-[11px] text-gray-400">{fmtDateTime(fe.detected_at)}</div>
                    </div>
                  </div>
                ))}

                {section.id === 'notifications' && section.items.map((n) => (
                  <div
                    key={`nt-${n.notification_id}`}
                    onClick={() => navigate(n.author_id ? `/users/${n.author_id}` : '/notifications')}
                    className="py-2.5 flex items-start gap-3 hover:bg-gray-50 px-2 rounded cursor-pointer"
                  >
                    <Avatar src={n.author_avatar} name={n.author_name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-xs text-gray-800">{n.author_name || 'System'}</span>
                        <Badge variant="default" size="sm">{n.content_type || 'notification'}</Badge>
                        <span className="text-[11px] text-gray-400">{fmtDateTime(n.created_at || n.fetched_at)}</span>
                      </div>
                      <p className="text-xs text-gray-700 mt-0.5">{n.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
      <ScrollTopButton />
    </div>
  );
}

export default SearchPage;
