# chat.py
import json
import time

def fetch_chats(tracker, ws, last_id=None, topic_id=None):
    """Fetch chat inbox or messages for a specific chat."""
    payload = {
        "action": "chat.get_list",
        "content": {
            "limit": 20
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
        if "text" in c and "author_id" in c and "topic_id" in c:
            tracker.db.upsert_chat_message(
                message_id=c.get("id"),
                topic_id=c.get("topic_id"),
                author_id=c.get("author_id"),
                text=c.get("text", ""),
                created_at=c.get("created"),
                created_ts=int(time.time())
            )
        elif "last_message" in c or "chat_id" in c or "topic_id" in c:
            tid = c.get("id") or c.get("topic_id")
            lm = c.get("last_message", {})
            if not isinstance(lm, dict): lm = {}
            text = lm.get("text", "")
            oth = c.get("other_user", {})
            if not isinstance(oth, dict): oth = {}
            tracker.db.upsert_chat(
                topic_id=tid,
                other_user_id=oth.get("id"),
                other_name=oth.get("name", "Unknown"),
                avatar_url=oth.get("avatar", ""),
                last_message=text,
                unread_count=c.get("unread_count", 0),
                updated_at=c.get("updated", c.get("created"))
            )
