import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Badge, PageLoader, Modal, ImageModal, FavoriteStarButton } from '../ui';
import { useApp } from '../../context/AppContext';
import { topicsApi, resolveWakieImageUrl } from '../../services/api';

export function TopicCard({ topic, onClick, onFavoriteChange, onDeleted }) {
  const { connected, stats } = useApp();
  const [locallyDeleted, setLocallyDeleted] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentsList, setCommentsList] = useState([]);
  const [likesData, setLikesData] = useState({ count: 0, users: [], counters: {} });
  const [participantsData, setParticipantsData] = useState({ count: 0, participants: [] });
  const [loadingLikes, setLoadingLikes] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const attachments = Array.isArray(topic.attachments)
    ? topic.attachments.map(resolveWakieImageUrl).filter(Boolean)
    : [];
  const isDeleted = Boolean(topic.deleted) || locallyDeleted;
  const ownUserId = stats?.self_user_id || '';
  const isOwnTopic = topic.feed_type === 'my' || Boolean(ownUserId && topic.author_id === ownUserId);

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!isOwnTopic || isDeleted || deleting) return;
    if (!connected) {
      alert('Connect to Wakie before deleting a topic.');
      return;
    }
    if (!window.confirm('Delete this topic from Wakie? It will stay in your local database marked as deleted.')) return;
    setDeleting(true);
    try {
      await topicsApi.remove(topic.topic_id);
      setLocallyDeleted(true);
      if (onDeleted) onDeleted(topic.topic_id);
    } catch (err) {
      alert(err.message || 'Could not delete topic.');
    } finally {
      setDeleting(false);
    }
  };

  const feedTypeColors = {
    live: 'bg-blue-100 text-blue-800',
    personal: 'bg-purple-100 text-purple-800',
    my: 'bg-green-100 text-green-800',
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return date.toLocaleDateString();
  };

  const loadComments = async () => {
    try {
      setLoadingComments(true);
      const dbResp = await topicsApi.getComments(topic.topic_id);
      setCommentsList(dbResp.comments || []);

      if (connected) {
        await topicsApi.loadComments(topic.topic_id);
        setTimeout(async () => {
          try {
            const freshResp = await topicsApi.getComments(topic.topic_id);
            setCommentsList(freshResp.comments || []);
          } catch (e) {
            console.error('Failed to poll fresh comments', e);
          } finally {
            setLoadingComments(false);
          }
        }, 2000);
      } else {
        setLoadingComments(false);
      }
    } catch (err) {
      console.error('Failed to load comments', err);
      setLoadingComments(false);
    }
  };

  const loadLikes = async () => {
    try {
      setLoadingLikes(true);
      // Trigger fetching likes from server
      const likesResp = await topicsApi.getLikes(topic.topic_id);
      setLikesData(likesResp.likes || { count: 0, users: [], counters: {} });

      // Also get participants
      const participantsResp = await topicsApi.getParticipants(topic.topic_id);
      setParticipantsData(participantsResp.participants || { count: 0, participants: [] });
    } catch (err) {
      console.error('Failed to load likes', err);
    } finally {
      setLoadingLikes(false);
    }
  };

  const toggleComments = (e) => {
    if (e) e.stopPropagation();
    if (!showComments) {
      setShowComments(true);
      loadComments();
      loadLikes();
    } else {
      setShowComments(false);
    }
  };

  return (
    <>
      <div
        onClick={onClick || toggleComments}
        className={`rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow cursor-pointer ${
          isDeleted
            ? 'bg-gray-50 border-red-200 opacity-75'
            : 'bg-white border-gray-200'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center gap-1 shrink-0">
            <Avatar
              src={topic.avatar_url}
              name={topic.author_name}
              size="lg"
            />
            {topic.author_id && (
              <FavoriteStarButton
                userId={topic.author_id}
                isFavorite={Boolean(topic.is_favorite)}
                userName={topic.author_name}
                avatarUrl={topic.avatar_url}
                onChange={onFavoriteChange}
              />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {topic.author_id ? (
                <Link
                  to={`/users/${topic.author_id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="font-medium text-gray-900 hover:text-blue-600 truncate"
                >
                  {topic.author_name}
                </Link>
              ) : (
                <span className="font-medium text-gray-900 truncate">
                  {topic.author_name}
                </span>
              )}
              <Badge className={feedTypeColors[topic.feed_type] || ''}>
                {topic.feed_type}
              </Badge>
              {isDeleted && (
                <span
                  title={topic.deleted_at ? `Deleted from Wakie (${new Date(topic.deleted_at).toLocaleString()})` : 'Deleted from Wakie'}
                  className="inline-flex items-center text-red-600 shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M4 7h16" />
                  </svg>
                </span>
              )}
              {topic.author_topics > 0 && (
                <span className="text-xs text-gray-500">
                  {topic.author_topics} posts
                </span>
              )}
            </div>

            <p className="text-gray-700 text-sm line-clamp-3 mb-3">
              {topic.title}
            </p>

            {attachments.length > 0 && (
              <div className={`grid gap-2 mb-3 ${attachments.length === 1 ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3'}`}>
                {attachments.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewImage({
                        src: imgUrl,
                        title: `${topic.author_name || 'Topic'} — Image ${idx + 1}`,
                        subtitle: topic.title?.slice(0, 80) || ''
                      });
                    }}
                    className="group relative overflow-hidden rounded-lg border border-gray-200 bg-gray-100 text-left focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <img
                      src={imgUrl}
                      alt={`Topic attachment ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-44 object-cover group-hover:scale-[1.02] transition-transform"
                    />
                    <span className="absolute bottom-1.5 right-1.5 bg-black/60 text-white text-[11px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      View / Download
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
              <span>{formatDate(topic.created_at)}</span>
              <div className="flex items-center gap-3">
                {isOwnTopic && !isDeleted && (
                  <button
                    type="button"
                    disabled={deleting || !connected}
                    onClick={handleDelete}
                    title={connected ? 'Delete topic from Wakie' : 'Connect to delete'}
                    className="flex items-center gap-1 px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-full transition-colors border border-red-100 disabled:opacity-50"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M4 7h16" />
                    </svg>
                    <span className="font-medium">{deleting ? 'Deleting...' : 'Delete'}</span>
                  </button>
                )}
                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors border border-gray-100"
                  onClick={(e) => { e.stopPropagation(); }}
                >
                  <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                  </svg>
                  <span className="font-medium text-gray-700">{topic.likes || 0}</span>
                </button>

                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors border border-gray-100"
                  onClick={toggleComments}
                >
                  <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium text-gray-700">{topic.comments || 0}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={showComments} onClose={() => setShowComments(false)} title="Topic Comments" size="lg">
        <div className="flex items-start gap-3 pb-4 mb-4 border-b border-gray-100">
          <Avatar src={topic.avatar_url} name={topic.author_name} size="md" />
          <div className="flex-1 min-w-0">
            <span className="font-semibold text-gray-900 block">{topic.author_name}</span>
            <p className="text-gray-700 text-sm mt-1 mb-2">{topic.title}</p>
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {attachments.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-modal-${idx}`}
                    type="button"
                    onClick={() => setPreviewImage({
                      src: imgUrl,
                      title: `${topic.author_name || 'Topic'} — Image ${idx + 1}`,
                      subtitle: topic.title?.slice(0, 80) || ''
                    })}
                    className="rounded-lg overflow-hidden border border-gray-200 hover:ring-2 hover:ring-blue-400"
                  >
                    <img src={imgUrl} alt={`Attachment ${idx + 1}`} className="w-28 h-28 object-cover" />
                  </button>
                ))}
              </div>
            )}
            <div className="flex gap-4 text-xs text-gray-400 flex-wrap">
              <span className="flex items-center gap-1">
                likes: {likesData.count > 0 ? likesData.count : (topic.likes || 0)}
                {likesData.users && likesData.users.length > 0 && (
                  <span className="text-gray-500 ml-1">
                    ({likesData.users.slice(0, 3).map(u => u.user_name).join(', ')}
                    {likesData.users.length > 3 && ` +${likesData.users.length - 3} more`})
                  </span>
                )}
              </span>
              <span className="flex items-center gap-1">comments: {topic.comments || 0}</span>
              {participantsData.count > 0 && (
                <span className="flex items-center gap-1">
                  <span className="text-green-600">{participantsData.count} participants</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {loadingComments && commentsList.length === 0 ? (
          <div className="flex justify-center p-6"><PageLoader /></div>
        ) : commentsList.length === 0 ? (
          <div className="py-8 text-center text-gray-500 italic">No comments to display.</div>
        ) : (
          <div className="space-y-4">
            {commentsList.map(comment => (
              <div key={comment.comment_id} className="flex gap-2">
                <Avatar src={comment.avatar_url} name={comment.author_name} size="sm" className="mt-1 flex-shrink-0" />
                <div className="bg-gray-50 rounded-lg p-3 flex-1 pb-2">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-xs text-gray-900">{comment.author_name}</span>
                    <span className="text-xs text-gray-400">{formatDate(comment.created_at)}</span>
                  </div>
                  <p className="text-sm text-gray-800 whitespace-pre-wrap">{comment.text}</p>

                  {(comment.likes > 0 || (comment.reactions && Object.keys(comment.reactions.counters || {}).length > 0)) && (
                    <div className="mt-2.5 flex flex-col gap-1.5 pt-2 border-t border-gray-100">
                      <div className="flex flex-wrap gap-1.5 items-center">
                        {comment.likes > 0 && !comment.reactions?.counters?.thumbs_up && (
                          <span className="inline-flex items-center gap-1 bg-white border border-red-100 text-red-600 px-1.5 py-0.5 rounded text-xs shadow-sm">
                            <span className="font-semibold">like {comment.likes}</span>
                          </span>
                        )}

                        {comment.reactions?.counters && Object.entries(comment.reactions.counters).map(([reactionType, count]) => {
                          return (
                            <span key={reactionType} className="inline-flex items-center bg-white border border-gray-100 px-1.5 py-0.5 rounded text-xs gap-1 shadow-sm">
                              <span className="text-[10px] sm:text-xs">{reactionType}</span>
                              {count > 0 && <span className="text-gray-600 font-medium">{count}</span>}
                            </span>
                          );
                        })}
                      </div>

                      {comment.reactions?.avatars && Object.keys(comment.reactions.avatars).length > 0 && (
                        <div className="flex flex-wrap items-center mt-1">
                          {Object.entries(comment.reactions.avatars).map(([rType, users]) => (
                            <div key={rType} className="flex items-center mr-3 mt-1 cursor-pointer group relative">
                              <span className="text-[10px] mr-1 opacity-70">
                                {rType}
                              </span>
                              <div className="flex -space-x-1.5 hover:-space-x-1 transition-all">
                                {users.slice(0, 5).map((u, i) => (
                                  <img
                                    key={i}
                                    src={u.url ? u.url.replace('{size}', '80') : 'https://ui-avatars.com/api/?name=User'}
                                    onClick={(e) => {
                                      if (!u.url) return;
                                      e.stopPropagation();
                                      setPreviewImage({
                                        src: u.url.replace('{size}', '660'),
                                        title: `${rType} reaction`,
                                        subtitle: ''
                                      });
                                    }}
                                    className="w-4 h-4 rounded-full ring-1 ring-white object-cover shadow-sm cursor-zoom-in"
                                    alt="User"
                                    title="Click to view & download"
                                  />
                                ))}
                                {users.length > 5 && (
                                  <span className="w-4 h-4 rounded-full ring-1 ring-white bg-gray-100 flex items-center justify-center text-[8px] text-gray-500 font-medium">
                                    +{users.length - 5}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      <ImageModal
        isOpen={Boolean(previewImage)}
        onClose={() => setPreviewImage(null)}
        src={previewImage?.src}
        title={previewImage?.title}
        subtitle={previewImage?.subtitle}
      />
    </>
  );
}

export default TopicCard;
