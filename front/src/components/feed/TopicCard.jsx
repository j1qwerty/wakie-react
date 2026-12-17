import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Badge, ImageModal, FavoriteStarButton, WatchEyeButton, RichText, CopyButton } from '../ui';
import { useApp } from '../../context/AppContext';
import { topicsApi, resolveWakieImageUrl } from '../../services/api';
import { ReactionSummaryBar } from './ReactionSummaryBar';
import { TopicCommentsModal } from './TopicCommentsModal';

function TopicCardInner({ topic, onClick, onFavoriteChange, onWatchChange, onDeleted, onBookmarkChange, onHideUserChange }) {
  const { connected, stats } = useApp();
  const [locallyDeleted, setLocallyDeleted] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [locallyBookmarked, setLocallyBookmarked] = useState(null);
  const [bookmarkBusy, setBookmarkBusy] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [reporting, setReporting] = useState(false);
  const [hidingUser, setHidingUser] = useState(false);
  const [likesData, setLikesData] = useState({
    count: topic.likes || 0,
    users: [],
    counters: topic.reaction_counters || {},
    avatars: topic.reaction_avatars || {},
    my_reaction: topic.my_reaction || null,
  });
  const [participantsData, setParticipantsData] = useState({ count: 0, participants: [] });
  const [reactingTopic, setReactingTopic] = useState(false);
  const [commentCountOverride, setCommentCountOverride] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const attachments = Array.isArray(topic.attachments)
    ? topic.attachments.map(resolveWakieImageUrl).filter(Boolean)
    : [];
  const isDeleted = Boolean(topic.deleted) || locallyDeleted;
  const isBookmarked = locallyBookmarked !== null ? locallyBookmarked : Boolean(topic.is_bookmarked);
  const matchedKeywords = Array.isArray(topic.matched_keywords) ? topic.matched_keywords : [];
  const primaryColor = matchedKeywords[0]?.highlight_color || 'amber';
  const alertBorderMap = {
    amber: 'bg-amber-50/40 border-amber-300 ring-1 ring-amber-200',
    blue: 'bg-blue-50/40 border-blue-300 ring-1 ring-blue-200',
    pink: 'bg-pink-50/40 border-pink-300 ring-1 ring-pink-200',
    green: 'bg-emerald-50/40 border-emerald-300 ring-1 ring-emerald-200',
    purple: 'bg-purple-50/40 border-purple-300 ring-1 ring-purple-200',
  };
  const ownUserId = stats?.self_user_id || '';
  const isOwnTopic = topic.feed_type === 'my' || Boolean(ownUserId && topic.author_id === ownUserId);

  // ---- Boosted topic visuals -------------------------------------------------
  // Wakie renders boosted topics with the author's custom background (Wakie Plus
  // background_image pattern or background_color tint). We mirror that:
  //  - custom image → image layer + soft white overlay for readability
  //  - custom color → tinted card bg + matching border + swatch on the badge
  //  - default boost → indigo gradient tint + 🚀 badge
  const isBoosted = Boolean(topic.is_boosted);
  const boostColorInt = Number(topic.background_color) || 0;
  const hasBoostImage = isBoosted && Boolean(topic.background_image);
  const hasBoostColor = isBoosted && !hasBoostImage && boostColorInt > 0;
  const boostColorHex = boostColorInt > 0
    ? `#${boostColorInt.toString(16).padStart(6, '0')}`
    : null;
  const isDefaultBoost = isBoosted && !hasBoostImage && !hasBoostColor;

  const activeCounters = Object.keys(likesData.counters || {}).length > 0
    ? likesData.counters
    : (topic.reaction_counters || {});
  const activeAvatars = Object.keys(likesData.avatars || {}).length > 0
    ? likesData.avatars
    : (topic.reaction_avatars || {});
  const activeMyReaction = likesData.my_reaction !== undefined ? likesData.my_reaction : (topic.my_reaction || null);
  const activeLikesCount = likesData.count > 0 ? likesData.count : (topic.likes || 0);
  const displayCommentCount = commentCountOverride !== null
    ? Math.max(commentCountOverride, Number(topic.comments) || 0)
    : (topic.comments || 0);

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

  const loadLikes = async (live = false) => {
    try {
      const [likesResp, participantsResp] = await Promise.all([
        topicsApi.getLikes(topic.topic_id, live),
        topicsApi.getParticipants(topic.topic_id),
      ]);
      if (likesResp?.likes) setLikesData(likesResp.likes);
      setParticipantsData(participantsResp?.participants || { count: 0, participants: [] });
    } catch (err) {
      console.error('Failed to load likes', err);
    }
  };

  const handleReactTopic = async (reactionType) => {
    if (!connected || reactingTopic) return;
    setReactingTopic(true);
    try {
      const res = await topicsApi.setReaction(topic.topic_id, 'topic', reactionType);
      if (res?.likes) {
        setLikesData(res.likes);
      } else {
        setLikesData((prev) => ({ ...prev, my_reaction: res?.my_reaction ?? null }));
      }
    } catch (err) {
      console.error('Failed to set topic reaction:', err);
    } finally {
      setReactingTopic(false);
    }
  };

  const handleBookmark = async (e) => {
    e.stopPropagation();
    if (bookmarkBusy || !topic.topic_id) return;
    setBookmarkBusy(true);
    const nextState = !isBookmarked;
    try {
      const res = await topicsApi.setBookmark(topic.topic_id, nextState);
      const savedBool = Boolean(res?.bookmark?.bookmarked ?? nextState);
      setLocallyBookmarked(savedBool);
      if (onBookmarkChange) onBookmarkChange(topic.topic_id, savedBool, res?.bookmark || null);
    } catch (err) {
      console.error('Failed to update topic bookmark:', err);
    } finally {
      setBookmarkBusy(false);
    }
  };

  // #17: report this topic to Wakie moderators (topic.complaint, reason=other).
  const handleReport = async (e) => {
    e.stopPropagation();
    if (reporting) return;
    if (!connected) {
      alert('Connect to Wakie first to report a topic.');
      return;
    }
    if (!window.confirm('Report this topic to Wakie moderators?')) return;
    setReporting(true);
    try {
      await topicsApi.reportTopic(topic.topic_id, 'other', 'Reported from WakeUp app');
      alert('Topic reported to Wakie.');
    } catch (err) {
      alert(err.message || 'Report failed.');
    } finally {
      setReporting(false);
    }
  };

  // #17: local filter — hide all of this author's topics from local feeds.
  const handleHideUser = async (e) => {
    e.stopPropagation();
    if (hidingUser) return;
    if (!topic.author_id || topic.author_id === ownUserId) return;
    if (!window.confirm(`Hide all topics by ${topic.author_name || 'this user'} from your feeds? (local only — Wakie is not notified)`)) return;
    setHidingUser(true);
    try {
      await topicsApi.toggleHiddenUser(topic.author_id, true, topic.author_name, topic.avatar_url);
      alert(`${topic.author_name || 'User'} hidden. Their topics will disappear from feeds after reload. Manage in Settings → Privacy.`);
      if (onHideUserChange) onHideUserChange(topic.author_id);
    } catch (err) {
      alert(err.message || 'Hide failed.');
    } finally {
      setHidingUser(false);
    }
  };

  const toggleComments = (e) => {
    if (e) e.stopPropagation();
    if (!showComments) {
      setShowComments(true);
      loadLikes(connected);
    } else {
      setShowComments(false);
    }
  };

  return (
    <>
      <div
        onClick={onClick || toggleComments}
        className={`rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden ${
          isDeleted
            ? 'bg-gray-50 border-red-200 opacity-75'
            : (matchedKeywords.length > 0
                ? (alertBorderMap[primaryColor] || alertBorderMap.amber)
                : (hasBoostColor
                    ? 'border-gray-200'
                    : isDefaultBoost
                      ? 'bg-indigo-50/80 border-indigo-200'
                      : 'bg-white border-gray-200'))
        }`}
        style={hasBoostColor ? { backgroundColor: `${boostColorHex}1f`, borderColor: `${boostColorHex}66` } : undefined}
      >
        {hasBoostImage && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url(${topic.background_image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.35,
            }}
          />
        )}
        {hasBoostImage && (
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/85 via-white/75 to-white/60" />
        )}
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center gap-1 shrink-0">
            <Avatar src={topic.avatar_url} name={topic.author_name} size="lg" />
            {topic.author_id && (
              <div className="flex items-center gap-1">
                <FavoriteStarButton
                  userId={topic.author_id}
                  isFavorite={Boolean(topic.is_favorite)}
                  userName={topic.author_name}
                  avatarUrl={topic.avatar_url}
                  onChange={onFavoriteChange}
                />
                <WatchEyeButton
                  userId={topic.author_id}
                  isWatching={Boolean(topic.is_watching)}
                  userName={topic.author_name}
                  avatarUrl={topic.avatar_url}
                  onChange={onWatchChange}
                />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="flex items-center gap-2 flex-wrap min-w-0">
                {topic.author_id ? (
                  <Link
                    to={`/users/${topic.author_id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="font-medium text-gray-900 hover:text-blue-600 truncate"
                  >
                    {topic.author_name}
                  </Link>
                ) : (
                  <span className="font-medium text-gray-900 truncate">{topic.author_name}</span>
                )}
                <Badge className={feedTypeColors[topic.feed_type] || ''}>{topic.feed_type}</Badge>
                {isBoosted && (
                  <span
                    title={hasBoostImage
                      ? 'Boosted topic with custom background pattern'
                      : hasBoostColor
                        ? `Boosted topic with custom background color (${boostColorHex})`
                        : 'Boosted topic (default promotion)'}
                    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold border ${
                      hasBoostImage || hasBoostColor
                        ? 'bg-white/80 border-purple-300 text-purple-800'
                        : 'bg-indigo-100 border-indigo-300 text-indigo-800'
                    }`}
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M11.3 1.046a1 1 0 011.26-.29l6.15 3.05a1 1 0 01.28 1.6L15.2 9.2l-1.06 6.05a1 1 0 01-1.66.53l-4.36-4.36-4.15 4.15a.75.75 0 11-1.06-1.06l4.15-4.15L2.7 6.0a1 1 0 01.53-1.66l6.05-1.06 1.8-1.79.22-.04z" />
                    </svg>
                    Boosted
                    {hasBoostColor && (
                      <span
                        aria-hidden="true"
                        className="inline-block w-2.5 h-2.5 rounded-full border border-white shadow"
                        style={{ backgroundColor: boostColorHex }}
                      />
                    )}
                  </span>
                )}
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
                  <span className="text-xs text-gray-500">{topic.author_topics} posts</span>
                )}
                {isBookmarked && Number(topic.snapshot_comments_count) > 0 && (
                  <span className="text-[11px] bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded">
                    🔖 Snapshot: {topic.snapshot_comments_count} comments
                  </span>
                )}
                {matchedKeywords.map((mk) => (
                  <span
                    key={mk.keyword}
                    className="text-[11px] bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded font-medium"
                    title={`Keyword alert match: "${mk.keyword}"`}
                  >
                    🔔 {mk.keyword}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {isOwnTopic && !isDeleted && (
                  <button
                    type="button"
                    disabled={deleting || !connected}
                    onClick={handleDelete}
                    title={connected ? 'Delete topic from Wakie' : 'Connect to delete'}
                    aria-label="Delete topic"
                    className="flex items-center justify-center w-7 h-7 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition-colors border border-red-100 disabled:opacity-50 shrink-0"
                  >
                    {deleting ? (
                      <span className="inline-block w-3.5 h-3.5 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M4 7h16" />
                      </svg>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  disabled={bookmarkBusy}
                  onClick={handleBookmark}
                  title={isBookmarked ? 'Remove from Saved topics' : 'Bookmark topic & snapshot comments locally'}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors border text-xs font-medium cursor-pointer disabled:opacity-50 ${
                    isBookmarked
                      ? 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span aria-hidden="true">{isBookmarked ? '🔖' : '📑'}</span>
                  <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                </button>
                {!isOwnTopic && !isDeleted && (
                  <>
                    <button
                      type="button"
                      disabled={reporting || !connected}
                      onClick={handleReport}
                      title={connected ? 'Report topic to Wakie moderators (topic.complaint)' : 'Connect to report'}
                      aria-label="Report topic"
                      className="flex items-center justify-center w-7 h-7 rounded-full bg-orange-50 hover:bg-orange-100 text-orange-600 transition-colors border border-orange-100 disabled:opacity-50 shrink-0"
                    >
                      {reporting ? (
                        <span className="inline-block w-3.5 h-3.5 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                        </svg>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={hidingUser || !topic.author_id || topic.author_id === ownUserId}
                      onClick={handleHideUser}
                      title="Hide this user's topics from my feeds (local filter)"
                      aria-label="Hide user's topics"
                      className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-50 hover:bg-gray-200 text-gray-500 transition-colors border border-gray-200 disabled:opacity-50 shrink-0"
                    >
                      {hidingUser ? (
                        <span className="inline-block w-3.5 h-3.5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      )}
                    </button>
                  </>
                )}
                <CopyButton
                  value={topic.topic_url || `https://wakie.com/topic/${topic.topic_id}`}
                  title={`Copy topic link (${topic.topic_url || `https://wakie.com/topic/${topic.topic_id}`})`}
                  className="shrink-0"
                />
              </div>
            </div>

            <div className="text-gray-700 text-sm mb-2">
              <RichText text={topic.title} mentionedUsers={topic.mentioned_users || {}} />
            </div>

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
                        subtitle: topic.title?.slice(0, 80) || '',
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

            <div className="flex items-center justify-between gap-2 flex-wrap text-xs text-gray-500 mt-2">
              <span>{formatDate(topic.created_at)}</span>
              <div className="flex items-center gap-2 flex-wrap">
                <ReactionSummaryBar
                  counters={activeCounters}
                  totalLikes={activeLikesCount}
                  myReaction={activeMyReaction}
                  avatars={activeAvatars}
                  connected={connected}
                  busy={reactingTopic}
                  compact
                  showAvatars
                  onPreviewAvatar={setPreviewImage}
                  onInspectReactors={() => {
                    setShowComments(true);
                    loadLikes(connected);
                  }}
                  onReact={handleReactTopic}
                />

                <CopyButton
                  value={topic.title}
                  title="Copy topic text"
                  className="shrink-0"
                />

                <button
                  type="button"
                  className="flex items-center gap-1.5 px-3 py-1 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors border border-gray-200"
                  onClick={toggleComments}
                >
                  <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium text-gray-700">{displayCommentCount}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TopicCommentsModal
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        topic={topic}
        attachments={attachments}
        connected={connected}
        isOwnTopic={isOwnTopic}
        ownUserId={ownUserId}
        likesData={likesData}
        participantsData={participantsData}
        onReactTopic={handleReactTopic}
        reactingTopic={reactingTopic}
        onPreviewImage={setPreviewImage}
        onRefreshLikes={() => loadLikes(true)}
        onCommentsUpdated={(n) => setCommentCountOverride(n)}
      />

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

// Memoized: feed pages render 50+ cards and re-render on every poll — memo
// skips cards whose topic row + callbacks didn't change.
function propsEqual(prev, next) {
  return prev.topic === next.topic
    && prev.onClick === next.onClick
    && prev.onFavoriteChange === next.onFavoriteChange
    && prev.onWatchChange === next.onWatchChange
    && prev.onDeleted === next.onDeleted
    && prev.onBookmarkChange === next.onBookmarkChange
    && prev.onHideUserChange === next.onHideUserChange;
}

export const TopicCard = React.memo(TopicCardInner, propsEqual);
export default TopicCard;
