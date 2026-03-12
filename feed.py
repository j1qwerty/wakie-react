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


def fetch_history(tracker, feed_type="live", last_id=None):
    """Paginate older topics using the oldest topic_id as cursor."""
    oldest_id = last_id or tracker.db.get_oldest_topic_id(tracker.get_active_account(), feed_type)
    if not oldest_id:
        return

    action = "feed.next" if feed_type == "live" else "feed.personal.next"
    req_id = f"{action}_{int(time.time())}"

    payload = {
        "action": action,
        "content": {
            "content_id": oldest_id,
            "content_type": "topic"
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
        parsed = tracker._parse_single_topic(t, feed_type=feed_type)
        if parsed:
            with tracker.lock:
                if feed_type == "personal":
                    tracker.personal_feed[parsed["topic_id"]] = parsed
                else:
                    tracker.live_feed[parsed["topic_id"]] = parsed
