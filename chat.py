# chat.py
import json
import time
import datetime

def _parse_epoch(created):
    if not created:
        return int(time.time())
    try:
        if isinstance(created, (int, float)):
            return int(created)
        if isinstance(created, str):
            ts = created.replace("Z", "+00:00")
            return int(datetime.datetime.fromisoformat(ts).timestamp())
    except Exception:
        return int(time.time())
    return int(time.time())

def fetch_chats(tracker, ws, last_id=None, topic_id=None, limit=50):
    """Fetch chat inbox or messages for a specific chat."""
    payload = {
        "action": "chat.get_list",
        "content": {
            "limit": limit,
            "direction": "desc"
        },
        "request_id": f"chat.get_list_{int(time.time())}",
        "type": "request"
    }
    if topic_id:
        payload["content"]["topic_id"] = topic_id
    if last_id:
        payload["content"]["last_id"] = last_id
        
    if tracker.is_connected and ws:
        ws.send(json.dumps(payload))
        tracker.log_traffic("Sent", payload)

def handle_chat_response(tracker, data):
    raw_items = tracker._extract_items_safely(data.get("content"))
    for i in raw_items:
        if not isinstance(i, dict): continue
        c = i.get("content", {}) if "content" in i else i
        if not isinstance(c, dict): continue
        
        # Check if it's a message or a chat thread
        if "text" in c and ("author_id" in c or "author" in c) and ("topic_id" in c or "topic" in c):
            author_id = c.get("author_id")
            if not author_id and isinstance(c.get("author"), dict):
                author_id = c.get("author", {}).get("id")
            topic_id = c.get("topic_id")
            if not topic_id and isinstance(c.get("topic"), dict):
                topic_id = c.get("topic", {}).get("id")
            tracker.db.upsert_chat_message(
                tracker.get_active_account(),
                message_id=c.get("id") or c.get("message_id"),
                topic_id=topic_id,
                author_id=author_id,
                text=c.get("text", ""),
                created_at=c.get("created"),
                created_ts=_parse_epoch(c.get("created"))
            )
        elif "last_message" in c or "chat_id" in c or "topic_id" in c:
            tid = c.get("id") or c.get("topic_id")
            lm = c.get("last_message", {})
            if not isinstance(lm, dict): lm = {}
            text = lm.get("text", "")
            oth = c.get("other_user") or c.get("user") or c.get("other") or {}
            if not isinstance(oth, dict): oth = {}
            avatar = oth.get("avatar", "")
            if isinstance(avatar, dict):
                avatar = avatar.get("url", "")
            if isinstance(avatar, str):
                avatar = avatar.replace("{size}", "304")
            if oth.get("id") and avatar:
                tracker.db.upsert_user(
                    tracker.get_active_account(),
                    oth.get("id"),
                    oth.get("name", "Unknown"),
                    str(oth.get("age") or "N/A"),
                    (oth.get("country") or {}).get("title", "Unknown") if isinstance(oth.get("country"), dict) else "Unknown",
                    avatar
                )
                stored = tracker.db.get_user_by_id(tracker.get_active_account(), oth.get("id"))
                if stored and stored.get("avatar_path"):
                    avatar = stored["avatar_path"]
            tracker.db.upsert_chat(
                tracker.get_active_account(),
                topic_id=tid,
                other_user_id=oth.get("id"),
                other_name=oth.get("name", "Unknown"),
                avatar_url=avatar,
                last_message=text,
                unread_count=c.get("unread_count", 0),
                updated_at=c.get("updated", c.get("created"))
            )
