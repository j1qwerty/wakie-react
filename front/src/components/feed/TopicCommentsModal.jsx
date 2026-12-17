import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Badge, Button, Modal, PageLoader, RichText } from '../ui';
import { topicsApi } from '../../services/api';
import { getReactionMeta } from '../../utils/reactions';
import { ReactionSummaryBar } from './ReactionSummaryBar';
import { useDraft } from '../../hooks/useDraft';

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return String(dateStr);
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
};

export function TopicCommentsModal({
  isOpen,
  onClose,
  topic,
  attachments = [],
  connected = false,
  isOwnTopic = false,
  ownUserId = '',
  likesData,
  participantsData,
  onReactTopic,
  reactingTopic = false,
  onPreviewImage,
  onRefreshLikes,
  onCommentsUpdated,
}) {
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentsList, setCommentsList] = useState([]);
  const [commentText, setCommentText] = useDraft(`comment:topic:${topic?.topic_id || 'unknown'}`);
  const [posting, setPosting] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);
  const [actionMsg, setActionMsg] = useState(null); // { type: 'ok'|'err', text }
  const [fromSnapshot, setFromSnapshot] = useState(false);
  const [mentionedUsers, setMentionedUsers] = useState(topic?.mentioned_users || {});
  const [reactingCommentId, setReactingCommentId] = useState(null);
  const [reactorsModal, setReactorsModal] = useState(null); // { title, users }
  const [moderationReasons, setModerationReasons] = useState([]);
  const [reportingCommentId, setReportingCommentId] = useState(null);
  const [reportReason, setReportReason] = useState('spam');
  const [reportNote, setReportNote] = useState('');
  const [modBusyId, setModBusyId] = useState(null);
  const [expandedEditIds, setExpandedEditIds] = useState({});
  const [highlightedCommentId, setHighlightedCommentId] = useState(null);

  const composerRef = useRef(null);
  const commentRefs = useRef({});

  const loadComments = useCallback(async () => {
    if (!topic?.topic_id) return;
    setLoadingComments(true);
    try {
      const dbResp = await topicsApi.getComments(topic.topic_id);
      setCommentsList(dbResp.comments || []);
      setFromSnapshot(Boolean(dbResp.from_snapshot));
      if (dbResp.mentioned_users) {
        setMentionedUsers((prev) => ({ ...(topic?.mentioned_users || {}), ...prev, ...dbResp.mentioned_users }));
      }

      if (connected) {
        const liveResp = await topicsApi.loadComments(topic.topic_id, null, 50, true);
        if (Array.isArray(liveResp.comments)) {
          setCommentsList(liveResp.comments);
          if (onCommentsUpdated) onCommentsUpdated(liveResp.comments.length);
        }
      }
    } catch (err) {
      console.error('Failed to load comments:', err);
    } finally {
      setLoadingComments(false);
    }
  }, [topic?.topic_id, connected, onCommentsUpdated]);

  useEffect(() => {
    if (!isOpen) return;
    setActionMsg(null);
    setReplyingTo(null);
    setReportingCommentId(null);
    loadComments();
    if (isOwnTopic) {
      topicsApi.getModerationReasons()
        .then((res) => {
          const list = res?.reasons?.comment?.violate || [];
          if (list.length) {
            setModerationReasons(list);
            setReportReason(list[0].reason || 'spam');
          }
        })
        .catch(() => {});
    }
  }, [isOpen, isOwnTopic, loadComments]);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    const text = commentText.trim();
    if (!text || posting) return;
    if (!connected) {
      setActionMsg({ type: 'err', text: 'Connect to Wakie before posting a comment.' });
      return;
    }
    setPosting(true);
    setActionMsg(null);
    try {
      const res = await topicsApi.createComment(topic.topic_id, text, replyingTo?.comment_id || null);
      if (Array.isArray(res.comments)) {
        setCommentsList(res.comments);
        if (onCommentsUpdated) onCommentsUpdated(res.comments.length);
      }
      setCommentText('');
      setReplyingTo(null);
      setActionMsg({ type: 'ok', text: replyingTo ? 'Reply posted.' : 'Comment posted.' });
    } catch (err) {
      setActionMsg({ type: 'err', text: err.message || 'Could not post comment.' });
    } finally {
      setPosting(false);
    }
  };

  const handleReactComment = async (comment, reactionType) => {
    if (!connected || !comment?.comment_id) return;
    setReactingCommentId(comment.comment_id);
    setActionMsg(null);
    try {
      const res = await topicsApi.setReaction(comment.comment_id, 'topic_comment', reactionType);
      setCommentsList((prev) => prev.map((c) => {
        if (c.comment_id !== comment.comment_id) return c;
        const likes = res.likes || {};
        return {
          ...c,
          likes: likes.count ?? c.likes,
          my_reaction: res.my_reaction ?? null,
          reactions: {
            counters: likes.counters || c.reactions?.counters || {},
            avatars: likes.avatars || c.reactions?.avatars || {},
          },
        };
      }));
    } catch (err) {
      setActionMsg({ type: 'err', text: err.message || 'Failed to update comment reaction.' });
    } finally {
      setReactingCommentId(null);
    }
  };

  const handleInspectCommentReactors = async (comment) => {
    try {
      const res = await topicsApi.getCommentLikes(comment.comment_id, connected);
      setReactorsModal({
        title: `Reactions on ${comment.author_name}'s comment`,
        users: res?.likes?.users || [],
        counters: res?.likes?.counters || comment.reactions?.counters || {},
      });
    } catch (err) {
      setActionMsg({ type: 'err', text: err.message || 'Could not load comment reactors.' });
    }
  };

  const handleInspectTopicReactors = async () => {
    try {
      const res = await topicsApi.getLikes(topic.topic_id, connected);
      setReactorsModal({
        title: `Reactions on topic`,
        users: res?.likes?.users || likesData?.users || [],
        counters: res?.likes?.counters || likesData?.counters || {},
      });
    } catch (err) {
      setReactorsModal({
        title: `Reactions on topic`,
        users: likesData?.users || [],
        counters: likesData?.counters || {},
      });
    }
  };

  const handleReportSubmit = async (comment) => {
    if (!connected || !comment?.comment_id) return;
    setModBusyId(comment.comment_id);
    setActionMsg(null);
    try {
      const res = await topicsApi.reportComment(comment.comment_id, reportReason, reportNote, topic.topic_id);
      if (Array.isArray(res.comments)) setCommentsList(res.comments);
      setReportingCommentId(null);
      setReportNote('');
      setActionMsg({ type: 'ok', text: `Reported comment by ${comment.author_name}.` });
    } catch (err) {
      setActionMsg({ type: 'err', text: err.message || 'Failed to report comment.' });
    } finally {
      setModBusyId(null);
    }
  };

  const handleHideToggle = async (comment) => {
    if (!connected || !comment?.comment_id) return;
    const nextHide = !Boolean(comment.is_hidden_by_owner || comment.is_hidden);
    setModBusyId(comment.comment_id);
    setActionMsg(null);
    try {
      const res = await topicsApi.hideComment(comment.comment_id, nextHide, topic.topic_id);
      if (Array.isArray(res.comments)) setCommentsList(res.comments);
      setActionMsg({ type: 'ok', text: nextHide ? 'Comment hidden.' : 'Comment unhidden.' });
    } catch (err) {
      setActionMsg({ type: 'err', text: err.message || 'Failed to update comment visibility.' });
    } finally {
      setModBusyId(null);
    }
  };

  const handleKickUser = async (comment) => {
    if (!connected || !comment?.author_id) return;
    if (!window.confirm(`Kick ${comment.author_name} from this topic?`)) return;
    setModBusyId(comment.comment_id);
    setActionMsg(null);
    try {
      await topicsApi.kickUser(topic.topic_id, comment.author_id, comment.comment_id);
      setActionMsg({ type: 'ok', text: `Kicked ${comment.author_name} from topic.` });
    } catch (err) {
      setActionMsg({ type: 'err', text: err.message || 'Failed to kick user.' });
    } finally {
      setModBusyId(null);
    }
  };

  const jumpToComment = (targetId) => {
    const el = commentRefs.current[targetId];
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setHighlightedCommentId(targetId);
    setTimeout(() => setHighlightedCommentId(null), 1600);
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Topic Comments & Reactions" size="lg">
        <div className="flex items-start gap-3 pb-4 mb-4 border-b border-gray-100">
          <Avatar src={topic.avatar_url} name={topic.author_name} size="md" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-semibold text-gray-900 truncate">{topic.author_name}</span>
                {isOwnTopic && <Badge variant="success" size="sm">My Topic</Badge>}
              </div>
              <div className="flex items-center gap-1.5">
                <Link
                  to={`/topic/${topic.topic_id}`}
                  onClick={onClose}
                  className="text-xs font-medium text-blue-600 hover:underline px-2 py-1"
                >
                  Open Topic Page →
                </Link>
                <a
                  href={topic.topic_url || `https://wakie.com/topic/${topic.topic_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-500 hover:text-gray-800 px-1.5 py-1"
                  title="Open on wakie.com"
                >
                  ↗
                </a>
                <Button size="sm" variant="ghost" onClick={loadComments} loading={loadingComments}>
                  Refresh
                </Button>
              </div>
            </div>
            <div className="text-gray-700 text-sm mt-1 mb-2">
              <RichText text={topic.title} mentionedUsers={mentionedUsers} stopPropagation={false} />
            </div>

            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {attachments.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-modal-${idx}`}
                    type="button"
                    onClick={() => onPreviewImage && onPreviewImage({
                      src: imgUrl,
                      title: `${topic.author_name || 'Topic'} — Image ${idx + 1}`,
                      subtitle: topic.title?.slice(0, 80) || '',
                    })}
                    className="rounded-lg overflow-hidden border border-gray-200 hover:ring-2 hover:ring-blue-400"
                  >
                    <img src={imgUrl} alt={`Attachment ${idx + 1}`} className="w-28 h-28 object-cover" />
                  </button>
                ))}
              </div>
            )}

            <ReactionSummaryBar
              counters={likesData?.counters || topic.reaction_counters || {}}
              totalLikes={likesData?.count > 0 ? likesData.count : (topic.likes || 0)}
              myReaction={likesData?.my_reaction !== undefined ? likesData.my_reaction : (topic.my_reaction || null)}
              avatars={likesData?.avatars || topic.reaction_avatars || {}}
              connected={connected}
              busy={reactingTopic}
              onReact={onReactTopic}
              onPreviewAvatar={onPreviewImage}
              onInspectReactors={handleInspectTopicReactors}
            />

            <div className="flex gap-4 text-xs text-gray-400 flex-wrap mt-2">
              {likesData?.users && likesData.users.length > 0 && (
                <span className="text-gray-500">
                  Reacted by {likesData.users.slice(0, 3).map((u) => u.user_name).join(', ')}
                  {likesData.users.length > 3 && ` +${likesData.users.length - 3} more`}
                </span>
              )}
              <span>comments: {Math.max(Number(topic.comments) || 0, commentsList.length)}</span>
              {participantsData?.count > 0 && (
                <span className="text-green-600">{participantsData.count} participants</span>
              )}
              {onRefreshLikes && connected && (
                <button type="button" onClick={onRefreshLikes} className="text-blue-600 hover:underline">
                  Sync reactions
                </button>
              )}
            </div>
          </div>
        </div>

        {fromSnapshot && (
          <div className="mb-2 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800">
            🔖 Viewing archived comment snapshot stored in this bookmark.
          </div>
        )}

        {actionMsg && (
          <div className={`mb-3 text-xs rounded-lg px-3 py-2 border flex items-center justify-between gap-2 ${
            actionMsg.type === 'err'
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-green-50 border-green-200 text-green-700'
          }`}>
            <span>{actionMsg.text}</span>
            <button type="button" className="underline" onClick={() => setActionMsg(null)}>Dismiss</button>
          </div>
        )}

        <form onSubmit={handleSubmitComment} className="mb-4 bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2">
          {replyingTo && (
            <div className="flex items-center justify-between gap-2 bg-blue-50 border border-blue-200 rounded px-2.5 py-1.5 text-xs text-blue-800">
              <div className="min-w-0 truncate">
                <span className="font-semibold">Replying to {replyingTo.author_name}:</span>{' '}
                <span className="text-blue-700">{replyingTo.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setReplyingTo(null)}
                className="text-blue-700 hover:text-blue-900 font-medium shrink-0"
              >
                Cancel
              </button>
            </div>
          )}
          <textarea
            ref={composerRef}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder={
              !connected
                ? 'Connect to Wakie to write a comment...'
                : replyingTo
                  ? `Write a reply to ${replyingTo.author_name}...`
                  : 'Write a comment...'
            }
            rows={2}
            disabled={!connected || posting}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          />
          <div className="flex justify-between items-center gap-2">
            {commentText.trim() ? (
              <span className="text-[11px] text-emerald-700 flex items-center gap-1" title="Auto-saved locally and restored if you leave or reload">
                <span aria-hidden="true">✎</span> Draft auto-saved
              </span>
            ) : <span />}
            {commentText.trim() && (
              <button
                type="button"
                onClick={() => setCommentText('')}
                className="text-[11px] text-gray-500 hover:text-red-600 underline"
                title="Discard comment draft"
              >
                Discard draft
              </button>
            )}
            <Button type="submit" size="sm" variant="primary" disabled={!connected || !commentText.trim()} loading={posting}>
              {replyingTo ? 'Post Reply' : 'Post Comment'}
            </Button>
          </div>
        </form>

        {loadingComments && commentsList.length === 0 ? (
          <div className="flex justify-center p-6"><PageLoader /></div>
        ) : commentsList.length === 0 ? (
          <div className="py-8 text-center text-gray-500 italic">No comments to display.</div>
        ) : (
          <div className="space-y-3">
            {commentsList.map((comment) => {
              const isSelfComment = Boolean(ownUserId && comment.author_id === ownUserId);
              const isHidden = Boolean(comment.is_hidden || comment.is_hidden_by_owner);
              const isHighlighted = highlightedCommentId === comment.comment_id;
              const isReporting = reportingCommentId === comment.comment_id;
              const isModBusy = modBusyId === comment.comment_id;

              return (
                <div
                  key={comment.comment_id}
                  ref={(el) => { if (el) commentRefs.current[comment.comment_id] = el; }}
                  className={`flex gap-2 rounded-lg transition-colors ${isHighlighted ? 'ring-2 ring-blue-400 bg-blue-50/40 p-1' : ''}`}
                >
                  <Link to={comment.author_id ? `/users/${comment.author_id}` : '#'} className="shrink-0 mt-1">
                    <Avatar src={comment.avatar_url} name={comment.author_name} size="sm" />
                  </Link>
                  <div className={`rounded-lg p-3 flex-1 border ${comment.deleted ? 'bg-red-50/40 border-red-200' : (isHidden ? 'bg-amber-50/60 border-amber-200' : 'bg-gray-50 border-gray-100')}`}>
                    <div className="flex justify-between items-center gap-2 mb-1 flex-wrap">
                      <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                        {comment.author_id ? (
                          <Link
                            to={`/users/${comment.author_id}`}
                            className="font-semibold text-xs text-gray-900 hover:text-blue-600 truncate"
                          >
                            {comment.author_name}
                          </Link>
                        ) : (
                          <span className="font-semibold text-xs text-gray-900">{comment.author_name}</span>
                        )}
                        {isSelfComment && <Badge variant="primary" size="sm">You</Badge>}
                        {comment.is_hidden_by_owner && <Badge variant="warning" size="sm">Hidden by owner</Badge>}
                        {comment.is_deleted_by_moder && <Badge variant="danger" size="sm">Removed by mod</Badge>}
                        {comment.deleted && !comment.is_deleted_by_moder && (
                          <span
                            className="px-1.5 py-0.5 rounded bg-red-100 text-red-700 border border-red-200 text-[10px] font-semibold"
                            title={comment.deleted_at ? `Deleted (${new Date(comment.deleted_at).toLocaleString()}) — kept in local DB` : 'Deleted on Wakie — kept in local DB'}
                          >
                            deleted
                          </span>
                        )}
                        {comment.edited && (
                          <button
                            type="button"
                            onClick={() => setExpandedEditIds((prev) => ({ ...prev, [comment.comment_id]: !prev[comment.comment_id] }))}
                            className="px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 text-[10px] font-semibold hover:bg-red-100 cursor-pointer"
                            title="Click to inspect original saved comment text"
                          >
                            edited{comment.original_text ? (expandedEditIds[comment.comment_id] ? ' ▲' : ' ▼') : ''}
                          </button>
                        )}
                      </div>
                      <span className="text-xs text-gray-400">{formatDate(comment.created_at)}</span>
                    </div>

                    {comment.quote && (
                      <button
                        type="button"
                        onClick={() => jumpToComment(comment.quote.id)}
                        className="w-full text-left mb-2 pl-2.5 py-1 pr-2 border-l-2 border-blue-400 bg-white/80 rounded-r text-xs hover:bg-white transition-colors"
                        title="Jump to replied comment"
                      >
                        <div className="font-medium text-blue-700">
                          ↩ Replied to {comment.quote.author?.name || 'comment'}
                        </div>
                        <div className="text-gray-600 truncate">
                          {comment.quote.is_available === false ? '[Original comment unavailable]' : comment.quote.text}
                        </div>
                      </button>
                    )}

                    <div className="text-sm text-gray-800">
                      <RichText text={comment.text || comment.original_text} mentionedUsers={mentionedUsers} stopPropagation={false} />
                    </div>

                    {expandedEditIds[comment.comment_id] && (comment.original_text || (comment.edit_history || []).length > 0) && (
                      <div className="mt-2 p-2 rounded bg-white border border-red-200 text-xs text-gray-600 space-y-1">
                        <div className="font-semibold text-red-700">Original saved comment:</div>
                        <div className="whitespace-pre-wrap break-words">{comment.original_text || comment.edit_history?.[0]?.text}</div>
                      </div>
                    )}

                    <div className="mt-2.5 pt-2 border-t border-gray-200/70 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <ReactionSummaryBar
                          counters={comment.reactions?.counters || {}}
                          totalLikes={comment.likes || 0}
                          myReaction={comment.my_reaction || null}
                          avatars={comment.reactions?.avatars || {}}
                          connected={connected}
                          busy={reactingCommentId === comment.comment_id}
                          compact
                          onReact={(rType) => handleReactComment(comment, rType)}
                          onPreviewAvatar={onPreviewImage}
                          onInspectReactors={() => handleInspectCommentReactors(comment)}
                        />

                        <div className="flex items-center gap-1.5 flex-wrap">
                          <button
                            type="button"
                            disabled={!connected}
                            onClick={() => {
                              setReplyingTo(comment);
                              setTimeout(() => composerRef.current?.focus(), 50);
                            }}
                            className="px-2 py-0.5 text-xs font-medium text-blue-700 bg-white border border-blue-200 rounded hover:bg-blue-50 disabled:opacity-50"
                          >
                            ↩ Reply
                          </button>

                          {isOwnTopic && !isSelfComment && (
                            <>
                              <button
                                type="button"
                                disabled={!connected || isModBusy}
                                onClick={() => setReportingCommentId(isReporting ? null : comment.comment_id)}
                                className="px-2 py-0.5 text-xs font-medium text-amber-700 bg-white border border-amber-200 rounded hover:bg-amber-50 disabled:opacity-50"
                              >
                                Report
                              </button>
                              <button
                                type="button"
                                disabled={!connected || isModBusy}
                                onClick={() => handleHideToggle(comment)}
                                className="px-2 py-0.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50"
                              >
                                {isHidden ? 'Unhide' : 'Hide'}
                              </button>
                              <button
                                type="button"
                                disabled={!connected || isModBusy}
                                onClick={() => handleKickUser(comment)}
                                className="px-2 py-0.5 text-xs font-medium text-red-700 bg-white border border-red-200 rounded hover:bg-red-50 disabled:opacity-50"
                              >
                                Kick
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {comment.reactions?.avatars && Object.keys(comment.reactions.avatars).length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {Object.entries(comment.reactions.avatars).map(([rType, users]) => {
                            if (!Array.isArray(users) || users.length === 0) return null;
                            const meta = getReactionMeta(rType);
                            return (
                              <div key={rType} className="flex items-center">
                                <span className="text-[11px] mr-1">{meta.emoji}</span>
                                <div className="flex -space-x-1.5">
                                  {users.slice(0, 5).map((u, idx) => (
                                    <img
                                      key={idx}
                                      src={u.url ? u.url.replace('{size}', '80') : 'https://ui-avatars.com/api/?name=U'}
                                      onClick={(e) => {
                                        if (!u.url || !onPreviewImage) return;
                                        e.stopPropagation();
                                        onPreviewImage({
                                          src: u.url.replace('{size}', '660'),
                                          title: `${meta.emoji} ${meta.label} reaction`,
                                          subtitle: '',
                                        });
                                      }}
                                      className="w-4 h-4 rounded-full ring-1 ring-white object-cover cursor-zoom-in"
                                      alt="User"
                                    />
                                  ))}
                                  {users.length > 5 && (
                                    <span className="w-4 h-4 rounded-full ring-1 ring-white bg-gray-100 flex items-center justify-center text-[8px] text-gray-500 font-medium">
                                      +{users.length - 5}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {isReporting && (
                        <div className="bg-white border border-amber-200 rounded p-2.5 space-y-2">
                          <div className="text-xs font-semibold text-amber-800">
                            Report comment by {comment.author_name}
                          </div>
                          <select
                            value={reportReason}
                            onChange={(e) => setReportReason(e.target.value)}
                            className="w-full text-xs border border-gray-300 rounded px-2 py-1.5 bg-white"
                          >
                            {(moderationReasons.length > 0 ? moderationReasons : [
                              { reason: 'spam', text: 'Spam or advertising' },
                              { reason: 'harassment', text: 'Bullying or direct hate' },
                              { reason: 'porno', text: 'Pornography or highly sexual' },
                              { reason: 'sexually_suggestive', text: 'Sexually Suggestive' },
                              { reason: 'provocative_content', text: 'Provocative content' },
                              { reason: 'privacy', text: 'Invasion of Privacy' },
                              { reason: 'illegal', text: 'Promoting illegal acts' },
                              { reason: 'wrong_language', text: 'Language Mismatch' },
                            ]).map((r) => (
                              <option key={r.reason} value={r.reason}>{r.text}</option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={reportNote}
                            onChange={(e) => setReportNote(e.target.value)}
                            placeholder="Optional note..."
                            className="w-full text-xs border border-gray-300 rounded px-2 py-1.5"
                          />
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="ghost" onClick={() => setReportingCommentId(null)}>
                              Cancel
                            </Button>
                            <Button
                              size="sm"
                              variant="danger"
                              loading={isModBusy}
                              onClick={() => handleReportSubmit(comment)}
                            >
                              Submit Report
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(reactorsModal)}
        onClose={() => setReactorsModal(null)}
        title={reactorsModal?.title || 'Reactions'}
        size="md"
      >
        <div className="space-y-3">
          {reactorsModal?.counters && Object.keys(reactorsModal.counters).length > 0 && (
            <div className="flex flex-wrap gap-2">
              {Object.entries(reactorsModal.counters).map(([k, count]) => {
                const meta = getReactionMeta(k);
                return (
                  <Badge key={k} variant="default" size="sm">
                    {meta.emoji} {meta.label}: {count}
                  </Badge>
                );
              })}
            </div>
          )}
          {!reactorsModal?.users || reactorsModal.users.length === 0 ? (
            <p className="text-sm text-gray-500 py-4 text-center">
              No individual user list cached yet. Connect to Wakie and click Who reacted to fetch live users.
            </p>
          ) : (
            <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
              {reactorsModal.users.map((u) => {
                const meta = getReactionMeta(u.reaction_type);
                return (
                  <div key={`${u.user_id}-${u.reaction_type}`} className="py-2 flex items-center justify-between gap-2">
                    <Link
                      to={`/users/${u.user_id}`}
                      onClick={() => setReactorsModal(null)}
                      className="text-sm font-medium text-gray-800 hover:text-blue-600 truncate"
                    >
                      {u.user_name || u.user_id}
                    </Link>
                    <span className="text-sm shrink-0" title={meta.label}>
                      {meta.emoji} <span className="text-xs text-gray-500">{meta.label}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}

export default TopicCommentsModal;
