# myfeed.py
import json

def fetch_personal_feed(tracker, ws):
    """Fetch latest topics for personal feed."""
    payload = {
        "action": "feed.personal.get",
        "content": {"direction": "desc", "limit": 20},
        "request_id": "feed.personal.get_personal",
        "type": "request"
    }
    if tracker.is_connected and ws:
        ws.send(json.dumps(payload))
        tracker.log_traffic("Sent", payload)
