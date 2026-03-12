# feed.py
import json
import time

def fetch_live_feed(tracker, ws):
    """Fetch latest topics for live feed."""
    payload = {
        "action": "feed.get",
        "content": {"is_history": True, "direction": "desc", "limit": 20},
        "request_id": "feed.get_live",
        "type": "request"
    }
    if tracker.is_connected and ws:
        ws.send(json.dumps(payload))
        tracker.log_traffic("Sent", payload)


def fetch_history(tracker, feed_type="live"):
    """Paginate older topics using the oldest topic_id as cursor."""
    oldest_id = tracker.db.get_oldest_topic_id(feed_type)
    if not oldest_id:
        return

    action = "feed.get" if feed_type == "live" else "feed.personal.get"
    req_id = "feed.get_history" if feed_type == "live" else "feed.personal.get_history"

    payload = {
        "action": action,
        "content": {
            "is_history": True,
            "direction": "desc",
            "limit": 20,
            "last_id": oldest_id
        },
        "request_id": req_id,
        "type": "request"
    }

    if tracker.ws_app is not None and tracker.is_connected:
        tracker.ws_app.send(json.dumps(payload))
        tracker.log_traffic("Sent", payload)

def handle_feed_response(tracker, data, feed_type="live"):
    raw_items = tracker._extract_items_safely(data.get("content"))
    for i in raw_items:
        if not isinstance(i, dict): continue
        t = i.get("content") if (
            "content" in i and isinstance(i.get("content"), dict)
        ) else i
        parsed = tracker._parse_and_store_topic(t, feed_type=feed_type)
        if parsed:
            with tracker.lock:
                if feed_type == "personal":
                    tracker.personal_feed[parsed["Topic ID"]] = parsed
                else:
                    tracker.live_feed[parsed["Topic ID"]] = parsed
