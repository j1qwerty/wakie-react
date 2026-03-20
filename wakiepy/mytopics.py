# mytopics.py
import json
import time

def fetch_my_topics(tracker, ws, last_id=None, limit=1000):
    """Fetch own topics list."""
    if not tracker.self_user_id:
        return
        
    payload = {
        "action": "feed.get_user_cards",
        "content": {
            "user_id": tracker.self_user_id,
            "direction": "desc",
            "limit": limit
        },
        "request_id": f"feed.get_user_cards_{int(time.time())}",
        "type": "request"
    }
    if last_id:
        payload["content"]["last_id"] = last_id
        
    if tracker.is_connected and ws:
        ws.send(json.dumps(payload))
        tracker.log_traffic("Sent", payload)

def handle_my_topics_response(tracker, data):
    raw_items = tracker._extract_items_safely(data.get("content"))
    for i in raw_items:
        if not isinstance(i, dict): continue
        t = i.get("content") if "content" in i else i
        parsed = tracker._parse_single_topic(t, feed_type="my")
        if parsed:
            with tracker.lock:
                tracker.my_feed[parsed["topic_id"]] = parsed
