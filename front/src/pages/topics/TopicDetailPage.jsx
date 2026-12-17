import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { topicsApi } from '../../services/api';
import { TopicCard } from '../../components/feed';
import { Avatar, Badge, Button, Card, CopyButton, EmptyState, PageLoader, RichText, FetchFromWakieIcon } from '../../components/ui';
import { useDraft } from '../../hooks/useDraft';

const formatDate = (s) => {
  if (!s) return '—';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? String(s) : d.toLocaleString();
};

export function TopicDetailPage() {
  const { topicId } = useParams();
  const [searchParams] = useSearchParams();
  const highlightCommentId = searchParams.get('comment') || '';
  const navigate = useNavigate();
  const { connected, stats, refreshKey } = useApp();

  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState(null);
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentText, setCommentText] = useDraft(`comment:topic:${topicId}`);
  const [replyingTo, setReplyingTo] = useState(null);
  const [postingComment, setPostingComment] = useState(false);
  const [error, setError] = useState('');
  const commentRefs = useRef({});
  const ownUserId = stats?.self_user_id || '';

  const loadTopic = useCallback(async (forceFetch = false) => {
    if (!topicId) return;
    setLoading(true);
    setError('');
    try {
      const res = await topicsApi.getDetail(topicId, forceFetch || connected);
      setDetail(res);
      setComments(res.comments || []);
    } catch (err) {
      setError(err.message || 'Failed to load topic');
    } finally {
      setLoading(false);
    }
  }, [topicId, connected]);

  useEffect(() => {
    loadTopic();
  }, [loadTopic, refreshKey]);

  const handleLoadLiveComments = useCallback(async () => {
    if (!topicId || !connected || loadingComments) return;
    setLoadingComments(true);
    try {
      await topicsApi.loadComments(topicId, null, 50, true);
      const cResp = await topicsApi.getComments(topicId);
      setComments(cResp.comments || []);
    } catch (err) {
      console.error('Failed to load live comments:', err);
    } finally {
      setLoadingComments(false);
    }
  }, [topicId, connected, loadingComments]);

  useEffect(() => {
    if (!loading && connected && detail && (!comments || comments.length === 0)) {
      handleLoadLiveComments();
    }
  }, [loading, connected, detail, comments?.length, handleLoadLiveComments]);

  useEffect(() => {
    if (!highlightCommentId || loading) return;
    const el = commentRefs.current[highlightCommentId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightCommentId, comments, loading]);

  const handlePostComment = async (e) => {
    e.preventDefault();
    const txt = commentText.trim();
    if (!txt || !connected || postingComment) return;
    setPostingComment(true);
    try {
      const res = await topicsApi.createComment(topicId, txt, replyingTo?.comment_id || null);
      if (Array.isArray(res.comments)) {
        setComments(res.comments);
      } else {
        const cResp = await topicsApi.getComments(topicId);
        setComments(cResp.comments || []);
      }
      setCommentText('');
      setReplyingTo(null);
    } catch (err) {
      setError(err.message || 'Could not post comment');
    } finally {
      setPostingComment(false);
    }
  };

  if (loading) return <PageLoader />;

  const topic = detail?.topic || null;
  const topicUrl = detail?.topic_url || `https://wakie.com/topic/${topicId}`;
  const mentionedUsers = detail?.mentioned_users || {};

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          ← Back
        </Button>
        <div className="flex items-center gap-2 flex-wrap">
          <CopyButton
            value={topic?.title || topicUrl}
            title="Copy topic text"
            label="Copy text"
            size="sm"
          />
          <CopyButton
            value={topicUrl}
            title={`Copy topic link (${topicUrl})`}
            label="Copy link"
            size="sm"
          />
          {connected && (
            <Button size="sm" variant="outline" onClick={() => loadTopic(true)}>
              Refresh Topic
            </Button>
          )}
          <a
            href={topicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 rounded-lg border border-blue-200 bg-blue-50 text-xs font-medium text-blue-700 hover:bg-blue-100"
          >
            Open on Wakie ↗
          </a>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {topic ? (
        <TopicCard topic={topic} onClick={() => {}} />
      ) : (
        <Card>
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="default">Topic ID: {topicId}</Badge>
              <span className="text-xs text-gray-500 font-mono">{topicUrl}</span>
            </div>
            <p className="text-sm text-gray-600">
              {detail?.fetch_error
                ? `Could not load this topic from Wakie (${detail.fetch_error}). Only its stored comments & link can be inspected directly.`
                : connected
                  ? 'This topic is not stored in your local feed database yet, so only its comments & link can be inspected directly.'
                  : 'This topic is not stored in your local feed database yet (and Wakie is currently disconnected).'}
            </p>
            {connected && (
              <div>
                <Button size="sm" variant="primary" onClick={() => loadTopic(true)} title="Fetch this topic from Wakie (cloud)">
                  <FetchFromWakieIcon className="w-4 h-4" />
                  Fetch Topic
                </Button>
              </div>
            )}
          </div>
        </Card>
      )}

      <Card
        title={`Comments (${comments.length})`}
        actions={connected && (
          <Button size="sm" variant="outline" onClick={handleLoadLiveComments} loading={loadingComments} title="Fetch comments from Wakie (cloud)">
            <FetchFromWakieIcon className="w-4 h-4" />
            Fetch Comments
          </Button>
        )}
      >
        {detail?.from_snapshot && (
          <div className="mb-3 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800">
            🔖 Viewing archived comment snapshot saved with this bookmark.
          </div>
        )}

        <form onSubmit={handlePostComment} className="mb-4 space-y-2">
          {replyingTo && (
            <div className="flex items-center justify-between text-xs bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg">
              <span>Replying to <strong>{replyingTo.author_name}</strong>: {replyingTo.text?.slice(0, 60)}</span>
              <button type="button" onClick={() => setReplyingTo(null)} className="text-blue-700 underline cursor-pointer">
                Cancel
              </button>
            </div>
          )}
          <div className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              disabled={!connected || postingComment}
              placeholder={connected ? 'Write a comment...' : 'Connect to post a comment'}
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-50"
            />
            {commentText.trim() && (
              <button
                type="button"
                onClick={() => setCommentText('')}
                className="text-[11px] text-gray-500 hover:text-red-600 underline px-1 shrink-0"
                title="Discard comment draft"
              >
                Discard
              </button>
            )}
            <Button type="submit" size="sm" variant="primary" disabled={!connected} loading={postingComment}>
              Post
            </Button>
          </div>
          {commentText.trim() && (
            <p className="text-[11px] text-emerald-700 flex items-center gap-1" title="Auto-saved locally and restored if you leave or reload">
              <span aria-hidden="true">✎</span> Draft auto-saved
            </p>
          )}
        </form>

        {comments.length === 0 ? (
          <EmptyState
            title="No comments loaded"
            description={connected ? 'Click Fetch Comments above to fetch comments from Wakie (☁).' : 'No comments cached for this topic.'}
          />
        ) : (
          <div className="space-y-3">
            {comments.map((c) => {
              const isHighlighted = highlightCommentId && c.comment_id === highlightCommentId;
              const isSelf = ownUserId && c.author_id === ownUserId;
              return (
                <div
                  key={c.comment_id}
                  ref={(el) => { if (el) commentRefs.current[c.comment_id] = el; }}
                  className={`flex gap-2.5 p-3 rounded-lg border ${
                    isHighlighted
                      ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-300'
                      : (c.deleted ? 'bg-red-50/40 border-red-200' : 'bg-gray-50 border-gray-100')
                  }`}
                >
                  <Link to={c.author_id ? `/users/${c.author_id}` : '#'} className="shrink-0">
                    <Avatar src={c.avatar_url} name={c.author_name} size="sm" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {c.author_id ? (
                          <Link to={`/users/${c.author_id}`} className="font-semibold text-xs text-gray-900 hover:text-blue-600">
                            {c.author_name}
                          </Link>
                        ) : (
                          <span className="font-semibold text-xs text-gray-900">{c.author_name}</span>
                        )}
                        {isSelf && <Badge variant="primary" size="sm">You</Badge>}
                        {c.deleted && <Badge variant="danger" size="sm">deleted</Badge>}
                        {c.edited && <Badge variant="warning" size="sm">edited</Badge>}
                        {isHighlighted && <Badge variant="info" size="sm">Linked comment</Badge>}
                      </div>
                      <span className="text-[11px] text-gray-400">{formatDate(c.created_at)}</span>
                    </div>
                    {c.quote && (
                      <div className="mt-1 mb-1.5 pl-2 border-l-2 border-blue-400 text-xs text-gray-600">
                        ↩ Reply to <strong>{c.quote.author?.name || 'comment'}</strong>: {c.quote.text}
                      </div>
                    )}
                    <div className="text-sm text-gray-800 mt-1">
                      <RichText text={c.text || c.original_text || ''} mentionedUsers={mentionedUsers} />
                    </div>
                    {connected && (
                      <button
                        type="button"
                        onClick={() => setReplyingTo(c)}
                        className="mt-1.5 text-xs text-blue-600 hover:underline cursor-pointer"
                      >
                        ↩ Reply
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

export default TopicDetailPage;
