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

function handleCommentsResponse(tracker, data) {
    const accountToken = tracker.getActiveAccount();
    if (!accountToken) return;

    const rawItems = extractCommentItems(data.content);
    console.log('[Comments] Handling', rawItems.length, 'comments');

    for (const item of rawItems) {
        if (!item || typeof item !== 'object') continue;

        // The actual comment data might be in item.content or directly in item
        const comment = item.content && typeof item.content === 'object' ? item.content : item;

        if (!comment.id || !comment.topic_id || !comment.author) continue;

        const authorId = comment.author.id;
        const authorName = comment.author.name || "Unknown";

        let avatarUrl = '';
        if (typeof comment.author.avatar === 'string') {
            avatarUrl = comment.author.avatar.replace('{size}', '304');
        } else if (comment.author.avatar && typeof comment.author.avatar === 'object') {
            avatarUrl = (comment.author.avatar.url || '').replace('{size}', '304');
        }

        let likesCount = 0;
        let reactionsData = { counters: {}, avatars: {} };
        if (typeof comment.likes === 'object' && comment.likes) {
            likesCount = comment.likes.count || 0;
            if (comment.likes.counters) reactionsData.counters = comment.likes.counters;
            if (comment.likes.avatars) reactionsData.avatars = comment.likes.avatars;
        } else if (typeof comment.likes === 'number') {
            likesCount = comment.likes;
        }

        const text = comment.text || "";
        const createdAt = comment.created || new Date().toISOString();

        if (authorId && avatarUrl) {
            tracker.db.upsertUser(accountToken, authorId, authorName, "N/A", "Unknown", avatarUrl);
        }

        tracker.db.upsertComment(
            accountToken,
            comment.id,
            comment.topic_id,
            authorId,
            authorName,
            avatarUrl,
            text,
            likesCount,
            reactionsData,
            createdAt
        );
    }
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
    handleRepliesResponse,
    extractCommentItems
};
