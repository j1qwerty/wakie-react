/**
 * Likes Module - Handles all like/reaction-related operations
 * 
 * API Actions:
 * - like.get_reactions - Get list of users who liked content
 * - like.set - Set a like/reaction on content
 * - like.remove - Remove a like/reaction
 * - topic.participants.updated - Topic participants update (includes like info)
 */

function fetchLikesList(tracker, ws, contentId, contentType = "topic", reactionType = null, direction = "desc", limit = 50) {
    if (!tracker.isConnected || !ws) return;

    const reqId = `like.get_reactions_${Date.now()}`;

    const payload = {
        action: "like.get_reactions",
        content: {
            content_id: contentId,
            content_type: contentType,
            direction: direction,
            limit: limit
        },
        request_id: reqId,
        type: "request"
    };

    if (reactionType) {
        payload.content.reaction_type = reactionType;
    }

    ws.send(JSON.stringify(payload));
    tracker.logTraffic("Sent", payload);
}

function setLike(tracker, ws, contentId, contentType = "topic", reactionType = "thumbs_up") {
    if (!tracker.isConnected || !ws) return;

    const reqId = `like.set_${Date.now()}`;

    const payload = {
        action: "like.set",
        content: {
            content_id: contentId,
            content_type: contentType,
            reaction_type: reactionType
        },
        request_id: reqId,
        type: "request"
    };

    ws.send(JSON.stringify(payload));
    tracker.logTraffic("Sent", payload);
}

function removeLike(tracker, ws, contentId, contentType = "topic") {
    if (!tracker.isConnected || !ws) return;

    const reqId = `like.remove_${Date.now()}`;

    const payload = {
        action: "like.remove",
        content: {
            content_id: contentId,
            content_type: contentType
        },
        request_id: reqId,
        type: "request"
    };

    ws.send(JSON.stringify(payload));
    tracker.logTraffic("Sent", payload);
}

/**
 * Handle topic.participants.updated event
 * This contains participant info including likes
 */
function handleTopicParticipantsUpdated(tracker, data) {
    const accountToken = tracker.getActiveAccount();
    if (!accountToken) return;

    const content = data.content;
    if (!content || !content.topic_id) return;

    const topicId = content.topic_id;
    const participants = content.content || [];
    const count = content.count || participants.length;

    console.log('[Likes] Topic participants updated:', topicId, 'count:', count);

    // Store topic participants info
    tracker.db.saveTopicParticipants(accountToken, topicId, participants, count);
}

/**
 * Handle like.updated event
 * This is a real-time update when someone likes/unlikes content
 */
function handleLikeUpdated(tracker, data) {
    const accountToken = tracker.getActiveAccount();
    if (!accountToken) return;

    const content = data.content;
    if (!content || !content.content_id) return;

    const contentId = content.content_id;
    const contentType = content.content_type; // topic, topic_comment, etc.
    const count = content.count || 0;
    const counters = content.counters || {};
    const avatars = content.avatars || {};
    const isSet = content.is_set !== undefined ? Boolean(content.is_set) : undefined;
    const myReaction = content.is_set !== undefined
        ? (content.is_set ? (content.reaction_type || 'thumbs_up') : null)
        : undefined;

    console.log('[Likes] Like updated:', contentType, contentId, 'count:', count);

    // Store like info in database
    tracker.db.saveLikeInfo(accountToken, contentId, contentType, count, counters, avatars, myReaction, isSet);
    if (contentType === 'topic_comment') {
        tracker.db.updateCommentFromPush(accountToken, contentId, {
            likes: {
                count,
                counters,
                avatars,
                ...(isSet !== undefined ? { is_set: isSet, reaction_type: myReaction } : {}),
            },
        });
    }
}

/**
 * Handle like.get_reactions response
 * This contains the list of users who liked content
 */
function handleLikesListResponse(tracker, data, { contentId: fallbackContentId = null, contentType: fallbackContentType = null } = {}) {
    const accountToken = tracker.getActiveAccount();
    if (!accountToken) return;

    const content = data?.content || {};
    const contentId = content.content_id || fallbackContentId;
    const contentType = content.content_type || fallbackContentType || 'topic';
    const items = Array.isArray(content.content)
        ? content.content
        : (Array.isArray(content.items) ? content.items : (Array.isArray(content) ? content : []));
    const count = content.count || items.length;

    if (!contentId) return;
    console.log('[Likes] Got', items.length, 'likes for', contentType, contentId);

    const computedCounters = {};
    const computedAvatars = {};

    tracker.db.runBatch(() => {
        for (const item of items) {
            if (!item || typeof item !== 'object') continue;
            const user = (item.user && typeof item.user === 'object') ? item.user : item;
            if (!user || !user.id) continue;

            const userId = user.id;
            const userName = user.name || 'Unknown';
            const reactionType = item.reaction_type || user.reaction_type || 'thumbs_up';

            computedCounters[reactionType] = (computedCounters[reactionType] || 0) + 1;

            let rawAvatar = '';
            let avatarUrl = '';
            if (typeof user.avatar === 'string') {
                rawAvatar = user.avatar;
                avatarUrl = user.avatar.replace('{size}', '304');
            } else if (user.avatar && typeof user.avatar === 'object') {
                rawAvatar = user.avatar.url || '';
                avatarUrl = rawAvatar.replace('{size}', '304');
            }

            if (!computedAvatars[reactionType]) computedAvatars[reactionType] = [];
            computedAvatars[reactionType].push({
                user_id: userId,
                url: rawAvatar || avatarUrl,
                gender: user.gender || null,
            });

            if (avatarUrl || userName !== 'Unknown') {
                const age = user.age || 'N/A';
                const country = (user.country && user.country.title) || 'Unknown';
                tracker.db.upsertUser(accountToken, userId, userName, age, country, avatarUrl, { userObj: user });
            }

            tracker.db.saveLikeUser(accountToken, contentId, contentType, userId, userName, reactionType);
        }

        const counters = content.counters && Object.keys(content.counters).length > 0
            ? content.counters
            : computedCounters;
        const avatars = content.avatars && Object.keys(content.avatars).length > 0
            ? content.avatars
            : computedAvatars;
        const isSet = content.is_set !== undefined ? Boolean(content.is_set) : undefined;
        const myReaction = content.is_set !== undefined
            ? (content.is_set ? (content.reaction_type || 'thumbs_up') : null)
            : undefined;
        tracker.db.saveLikeInfo(accountToken, contentId, contentType, count, counters, avatars, myReaction, isSet);
    });
}

/**
 * Get likes for a topic from database
 */
function getTopicLikesFromDb(tracker, topicId) {
    const accountToken = tracker.getActiveAccount();
    if (!accountToken) return { count: 0, users: [], counters: {} };

    return tracker.db.getTopicLikes(accountToken, topicId);
}

/**
 * Get likes for a comment from database
 */
function getCommentLikesFromDb(tracker, commentId) {
    const accountToken = tracker.getActiveAccount();
    if (!accountToken) return { count: 0, users: [], counters: {} };

    return tracker.db.getCommentLikes(accountToken, commentId);
}

module.exports = {
    fetchLikesList,
    setLike,
    removeLike,
    handleTopicParticipantsUpdated,
    handleLikeUpdated,
    handleLikesListResponse,
    getTopicLikesFromDb,
    getCommentLikesFromDb
};
