import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { scheduledApi } from '../../services/api';
import { Badge, Button, Card, EmptyState, Input, PageLoader, Tabs, TextArea } from '../../components/ui';

const EXAMPLE = `[
  {
    "title": "Good morning everyone, how are you today?",
    "scheduled_at": "2026-12-18T09:00:00Z"
  },
  {
    "message": "Second scheduled post, timestamp in epoch seconds.",
    "timestamp": 1766106000
  }
]`;

const STATUS_VARIANTS = {
  pending: 'warning',
  posted: 'success',
  cancelled: 'default',
  failed: 'danger',
};

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime()) ? dateStr : d.toLocaleString();
};

const toLocalInputValue = (date) => {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

export function ScheduledPage({ embedded = false } = {}) {
  const { refreshKey, fetchStatus } = useApp();
  const fileRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [counts, setCounts] = useState({ total: 0, pending: 0, posted: 0, cancelled: 0, failed: 0 });
  const [tab, setTab] = useState('all');
  const [showSchedulePanel, setShowSchedulePanel] = useState(false);

  const [title, setTitle] = useState('');
  const [scheduledAt, setScheduledAt] = useState(
    toLocalInputValue(new Date(Date.now() + 10 * 60 * 1000))
  );
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');

  const [importText, setImportText] = useState('');
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState(null);

  const fetchPosts = useCallback(async () => {
    try {
      const data = await scheduledApi.get();
      setPosts(data.posts || []);
      setCounts(data.counts || {});
    } catch (err) {
      console.error('Failed to fetch scheduled posts:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts, refreshKey]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchPosts().catch(() => {});
    }, 15000);
    return () => clearInterval(interval);
  }, [fetchPosts]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreateError('');
    if (title.trim().length < 10) {
      setCreateError('Post must be at least 10 characters.');
      return;
    }
    if (!scheduledAt) {
      setCreateError('Choose a date and time.');
      return;
    }
    setCreating(true);
    try {
      await scheduledApi.create(title.trim(), new Date(scheduledAt).toISOString());
      setTitle('');
      await fetchPosts();
      await fetchStatus();
    } catch (err) {
      setCreateError(err.message || 'Could not schedule post.');
    } finally {
      setCreating(false);
    }
  };

  const handleImport = async () => {
    setImportResult(null);
    let parsed;
    try {
      parsed = JSON.parse(importText);
    } catch (err) {
      setImportResult({ ok: false, error: 'Invalid JSON: ' + err.message });
      return;
    }
    setImporting(true);
    try {
      const result = await scheduledApi.import(parsed);
      setImportResult({ ok: true, ...result });
      await fetchPosts();
      await fetchStatus();
    } catch (err) {
      setImportResult({ ok: false, error: err.message || 'Import failed.' });
    } finally {
      setImporting(false);
    }
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImportText(String(reader.result || ''));
    reader.readAsText(file);
  };

  const handleCancel = async (id) => {
    try {
      await scheduledApi.cancel(id);
      await fetchPosts();
      await fetchStatus();
    } catch (err) {
      console.error('Failed to cancel scheduled post:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await scheduledApi.remove(id);
      await fetchPosts();
      await fetchStatus();
    } catch (err) {
      console.error('Failed to delete scheduled post:', err);
    }
  };

  const visible = tab === 'all' ? posts : posts.filter((p) => p.status === tab);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-5">
      {!embedded && (
        <div>
          <h2 className="text-xl font-bold text-gray-800">Scheduled posts</h2>
          <p className="text-sm text-gray-500">
            Queued posts are sent automatically while connected. Due posts stay pending while offline.
          </p>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 flex-wrap border-b border-gray-200">
        <Tabs
          className="border-b-0 flex-1 min-w-0"
          activeTab={tab}
          onChange={setTab}
          tabs={[
            { id: 'all', label: 'All', count: counts.total || 0 },
            { id: 'pending', label: 'Pending', count: counts.pending || 0 },
            { id: 'posted', label: 'Posted', count: counts.posted || 0 },
            { id: 'cancelled', label: 'Cancelled', count: counts.cancelled || 0 },
            { id: 'failed', label: 'Failed', count: counts.failed || 0 },
          ]}
        />
        <Button
          size="sm"
          variant={showSchedulePanel ? 'secondary' : 'primary'}
          onClick={() => setShowSchedulePanel((v) => !v)}
          className="mb-1 shrink-0"
        >
          {showSchedulePanel ? '✕ Close' : '+ Schedule Post'}
        </Button>
      </div>

      {showSchedulePanel && (
        <>
          <Card>
            <form onSubmit={handleCreate} className="space-y-3">
              <h3 className="font-semibold text-gray-800">Schedule a post</h3>
              <TextArea
                label="Post text"
                rows={3}
                placeholder="What do you want to post? (10 characters minimum)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <div className="flex flex-wrap items-end gap-3">
                <Input
                  label="Scheduled time"
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="sm:w-64"
                />
                <Button type="submit" variant="primary" loading={creating}>
                  Schedule post
                </Button>
              </div>
              {createError && <p className="text-sm text-red-600">{createError}</p>}
            </form>
          </Card>

          <Card>
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-800">Import posts from JSON</h3>
              <p className="text-xs text-gray-500">
                Paste an array of posts or <code>{'{ "posts": [...] }'}</code>. Title can be given as{' '}
                <code>title</code>, <code>message</code> or <code>text</code>. Time can be{' '}
                <code>scheduled_at</code>, <code>timestamp</code>, <code>time</code>,{' '}
                <code>schedule_at</code> or <code>at</code>, as an ISO string or epoch seconds/ms.
                Each post needs at least 10 characters.
              </p>
              <TextArea
                rows={7}
                placeholder={EXAMPLE}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                className="font-mono text-xs"
              />
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="secondary" onClick={() => fileRef.current?.click()}>
                  Choose JSON file
                </Button>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".json,application/json,text/plain"
                  className="hidden"
                  onChange={handleFile}
                />
                <Button variant="primary" onClick={handleImport} loading={importing}>
                  Import
                </Button>
                <Button variant="ghost" onClick={() => setImportText(EXAMPLE)}>
                  Use example
                </Button>
              </div>
              {importResult && (
                <div
                  className={`text-sm rounded-lg px-4 py-2 border ${
                    importResult.ok
                      ? 'text-green-800 bg-green-50 border-green-200'
                      : 'text-red-800 bg-red-50 border-red-200'
                  }`}
                >
                  {importResult.ok ? (
                    <div>
                      Imported {importResult.imported || 0} post(s).
                      {Array.isArray(importResult.errors) && importResult.errors.length > 0 && (
                        <ul className="mt-1 list-disc list-inside text-xs">
                          {importResult.errors.map((err, i) => (
                            <li key={i}>
                              {err.index !== undefined ? `#${err.index}: ` : ''}
                              {err.error || err}
                              {err.message ? ` — ${err.message}` : ''}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    importResult.error
                  )}
                </div>
              )}
            </div>
          </Card>
        </>
      )}

      {visible.length === 0 ? (
        <Card>
          <EmptyState title="No posts" description="Click + Schedule Post above to schedule a post or import a JSON list." />
        </Card>
      ) : (
        <div className="space-y-2">
          {visible.map((post) => (
            <Card key={post.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={STATUS_VARIANTS[post.status] || 'default'}>{post.status}</Badge>
                    <span className="text-xs text-gray-500">Scheduled: {formatDate(post.scheduled_at)}</span>
                    {post.posted_at && (
                      <span className="text-xs text-gray-400">Posted: {formatDate(post.posted_at)}</span>
                    )}
                    {post.source && <span className="text-xs text-gray-400">({post.source})</span>}
                  </div>
                  <p className="text-sm text-gray-800 mt-2 whitespace-pre-wrap break-words">{post.title}</p>
                  {post.topic_id && (
                    <p className="text-xs text-gray-400 mt-1 font-mono">Topic: {post.topic_id}</p>
                  )}
                  {post.error && <p className="text-xs text-red-600 mt-1">{post.error}</p>}
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  {post.status === 'pending' && (
                    <Button size="sm" variant="outline" onClick={() => handleCancel(post.id)}>
                      Cancel
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => handleDelete(post.id)}>
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default ScheduledPage;
