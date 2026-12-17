/**
 * Comments Module - Handles all comment-related operations
 * 
 * API Actions:
 * - topic.comment.get_list_v2 / comment.get_list - Get comments for a topic
 * - comment.reply.get_list - Get replies for a comment
 */

function fetchComments(tracker, ws, topicId, lastId = null, limit = 50) {
    if (!tracker.isConnected || !ws) return;

    // Use the correct action name for the API
    const action = "topic.comment.get_list_v2";
    const reqId = `${action}_${Date.now()}`;

    const payload = {
        action: action,
        content: {
            topic_id: topicId,
            direction: "desc",
            limit: limit
        },
        request_id: reqId,
        type: "request"
    };

    if (lastId) {
        payload.content.last_id = lastId;
    }

    ws.send(JSON.stringify(payload));
    tracker.logTraffic("Sent", payload);
}

function fetchReplies(tracker, ws, commentId, lastId = null, limit = 20) {
    if (!tracker.isConnected || !ws) return;

    const reqId = `comment.reply.get_list_${Date.now()}`;

    const payload = {
        action: "comment.reply.get_list",
        content: {
            comment_id: commentId,
            direction: "desc",
            limit: limit
        },
        request_id: reqId,
        type: "request"
    };

    if (lastId) {
        payload.content.last_id = lastId;
    }

    ws.send(JSON.stringify(payload));
    tracker.logTraffic("Sent", payload);
}

function extractCommentItems(content) {
    if (!content) return [];
    if (Array.isArray(content)) return content;
    if (typeof content === 'object') {
        // Check for items array (used by comments response)
        if (content.items && Array.isArray(content.items)) {
            return content.items;
        }
        // Check for data array
        if (content.data && Array.isArray(content.data)) {
            return content.data;
        }
        // If it's a single item object with id, return as array
        if (content.id) {
            return [content];
        }
        return [];
    }
    return [];
}

function normalizeAvatarUrl(avatar) {
    if (typeof avatar === 'string') return avatar.replace('{size}', '304');
    if (avatar && typeof avatar === 'object') return String(avatar.url || '').replace('{size}', '304');
    return '';
}

function normalizeQuote(quote) {
    if (!quote || typeof quote !== 'object' || !quote.id) return null;
    const qAuthor = quote.author && typeof quote.author === 'object' ? quote.author : {};
    return {
        id: quote.id,
        text: quote.text || '',
        is_available: quote.is_available !== false,
        author: {
            id: qAuthor.id || null,
            name: qAuthor.name || 'Unknown',
            avatar: normalizeAvatarUrl(qAuthor.avatar),
        },
    };
}

function upsertCommentItem(tracker, accountToken, item, fallbackTopicId = null) {
    if (!item || typeof item !== 'object') return null;
    const comment = item.content && typeof item.content === 'object' ? item.content : item;
    const topicId = comment.topic_id || fallbackTopicId;
    if (!comment.id || !topicId) return null;

    if (!comment.author && (comment.likes || comment.complaint || comment.text !== undefined || comment.is_available !== undefined || comment.deleted !== undefined || comment.is_deleted !== undefined)) {
        // Partial push update (e.g. topic.comment.updated)
        tracker.db.updateCommentFromPush(accountToken, comment.id, comment);
        return { id: comment.id, topicId, createdAt: comment.created || null };
    }

    if (!comment.author) return null;

    const authorId = comment.author.id;
    const authorName = comment.author.name || "Unknown";
    const avatarUrl = normalizeAvatarUrl(comment.author.avatar);

    let likesCount = 0;
    let reactionsData = { counters: {}, avatars: {} };
    let myReaction = null;
    if (typeof comment.likes === 'object' && comment.likes) {
        likesCount = comment.likes.count || 0;
        if (comment.likes.counters) reactionsData.counters = comment.likes.counters;
        if (comment.likes.avatars) reactionsData.avatars = comment.likes.avatars;
        if (comment.likes.is_set) {
            myReaction = comment.likes.reaction_type || 'thumbs_up';
        }
    } else if (typeof comment.likes === 'number') {
        likesCount = comment.likes;
    }

    const quote = normalizeQuote(comment.quote);
    const complaint = comment.complaint && typeof comment.complaint === 'object' ? comment.complaint : null;
    const text = comment.text || "";
    const createdAt = comment.created || new Date().toISOString();

    if (authorId) {
        const cAge = comment.author.age || "N/A";
        const cCountry = (comment.author.country && comment.author.country.title) || "Unknown";
        tracker.db.upsertUser(accountToken, authorId, authorName, cAge, cCountry, avatarUrl, { userObj: comment.author });
    }
    if (quote?.author?.id) {
        tracker.db.upsertUser(accountToken, quote.author.id, quote.author.name, "N/A", "Unknown", quote.author.avatar || '', { userObj: comment.quote?.author });
    }

    tracker.db.upsertComment(
        accountToken,
        comment.id,
        topicId,
        authorId,
        authorName,
        avatarUrl,
        text,
        likesCount,
        reactionsData,
        createdAt,
        {
            quote,
            quote_id: quote?.id || null,
            my_reaction: myReaction,
            complaint,
            is_hidden: Boolean(complaint?.is_hidden || comment.is_hidden),
            is_hidden_by_owner: Boolean(complaint?.is_hidden_by_owner || comment.is_hidden_by_owner),
            is_deleted_by_moder: Boolean(complaint?.is_deleted_by_moder || comment.is_deleted_by_moder),
            is_available: comment.is_available !== false,
            deleted: Boolean(comment.deleted || comment.is_deleted || comment.is_available === false),
            deleted_at: comment.deleted_at || null,
        }
    );

    if (comment.likes && typeof comment.likes === 'object') {
        tracker.db.saveLikeInfo(
            accountToken,
            comment.id,
            'topic_comment',
            likesCount,
            reactionsData.counters || {},
            reactionsData.avatars || {},
            myReaction,
            Boolean(comment.likes.is_set)
        );
    }

    if (tracker.recordWatchCommentActivity) {
        tracker.recordWatchCommentActivity(accountToken, {
            comment_id: comment.id,
            topic_id: topicId,
            author_id: authorId,
            text,
            created_at: createdAt,
        });
    }

    return { id: comment.id, topicId, createdAt };
}

function handleCommentsResponse(tracker, data, fallbackTopicId = null) {
    const accountToken = tracker.getActiveAccount();
    if (!accountToken) return { count: 0 };

    const rawItems = extractCommentItems(data.content);
    console.log('[Comments] Handling', rawItems.length, 'comments');

    const windowsByTopic = new Map();
    tracker.db.runBatch(() => {
        for (const item of rawItems) {
            const res = upsertCommentItem(tracker, accountToken, item, fallbackTopicId);
            if (res && res.topicId && res.id) {
                if (!windowsByTopic.has(res.topicId)) {
                    windowsByTopic.set(res.topicId, { ids: [], minCreated: res.createdAt, maxCreated: res.createdAt });
                }
                const win = windowsByTopic.get(res.topicId);
                win.ids.push(res.id);
                if (res.createdAt && (!win.minCreated || res.createdAt < win.minCreated)) win.minCreated = res.createdAt;
                if (res.createdAt && (!win.maxCreated || res.createdAt > win.maxCreated)) win.maxCreated = res.createdAt;
            }
        }
    });

    if (tracker.db && typeof tracker.db.markMissingCommentsDeleted === 'function' && (fallbackTopicId || (data.request_id || '').includes('get_list'))) {
        for (const [tid, win] of windowsByTopic.entries()) {
            if (win.ids.length >= 2 && win.minCreated && win.maxCreated) {
                tracker.db.markMissingCommentsDeleted(accountToken, tid, win.ids, win.minCreated, win.maxCreated);
            }
        }
    }

    const total = typeof data.content?.total === 'number' ? data.content.total : null;
    const next = data.content?.next ?? null;
    return { count: rawItems.length, total, next };
}

function handleCommentRemoved(tracker, raw) {
    const accountToken = tracker.getActiveAccount && tracker.getActiveAccount();
    if (!accountToken || !raw || typeof raw !== 'object') return false;
    const payload = raw.content && typeof raw.content === 'object' ? raw.content : raw;
    const commentId = payload.comment_id || payload.id;
    if (!commentId) return false;
    return tracker.db.markCommentDeleted(accountToken, String(commentId), payload.deleted_at || null);
}

function handleRepliesResponse(tracker, data) {
    const accountToken = tracker.getActiveAccount();
    if (!accountToken) return;

    const content = data.content || {};
    const rawItems = content.items || content.data || [];
    console.log('[Comments] Handling', rawItems.length, 'replies');

    // Replies are stored similarly to comments but with parent_comment_id
    for (const item of rawItems) {
        if (!item || typeof item !== 'object') continue;

        const reply = item.content && typeof item.content === 'object' ? item.content : item;

        if (!reply.id || !reply.comment_id || !reply.author) continue;

        const authorId = reply.author.id;
        const authorName = reply.author.name || "Unknown";

        let avatarUrl = '';
        if (typeof reply.author.avatar === 'string') {
            avatarUrl = reply.author.avatar.replace('{size}', '304');
        } else if (reply.author.avatar && typeof reply.author.avatar === 'object') {
            avatarUrl = (reply.author.avatar.url || '').replace('{size}', '304');
        }

        const text = reply.text || "";
        const createdAt = reply.created || new Date().toISOString();

        if (authorId && avatarUrl) {
            tracker.db.upsertUser(accountToken, authorId, authorName, "N/A", "Unknown", avatarUrl);
        }

        // Store reply - upsertComment can be reused or we could add a specific method
        tracker.db.upsertComment(
            accountToken,
            reply.id,
            reply.comment_id, // Using comment_id as topic_id for replies
            authorId,
            authorName,
            avatarUrl,
            text,
            0, // likes count
            { counters: {}, avatars: {} },
            createdAt
        );
    }
}

module.exports = {
    fetchComments,
    fetchReplies,
    handleCommentsResponse,
    handleCommentRemoved,
    handleRepliesResponse,
    extractCommentItems,
    upsertCommentItem
};
