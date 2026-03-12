# profile.py
import json
import datetime
import time
from userstat import parse_profile
import feed
import myfeed

def fetch_visitors(tracker, ws):
    """Fetch latest profile visitors."""
    if not ws: return
    payload = {
        "action": "visitor.get_list_v2",
        "content": {
            "is_reset_new_count": True,
            "limit": 50
        },
        "request_id": "visitor.get_list_init",
        "type": "request"
    }
    if tracker.is_connected:
        ws.send(json.dumps(payload))
        tracker.log_traffic("Sent", payload)

def handle_login_response(tracker, data, ws):
    if data.get("ok"):
        if tracker.current_token and tracker.get_active_account() != tracker.current_token:
            tracker.set_active_account(tracker.current_token)
        tracker.is_connected = True
        content = data.get("content", {})
        profile_raw = content.get("profile", {})
        basic, stats = parse_profile(profile_raw)
        
        with tracker.lock:
            tracker.user_basic_info = basic
            tracker.user_important_stats = stats
            tracker.profile_visitor_count = content.get("visitors_count", 0)
            tracker.user_basic_info_token = tracker.get_active_account()
        
        uid = profile_raw.get("id")
        if uid:
            tracker.self_user_id = uid
            tracker.db.upsert_self_profile(
                account_token=tracker.get_active_account(),
                user_id=uid,
                name=basic.get("Name"),
                age=str(basic.get("Age")),
                gender=basic.get("Gender"),
                country=basic.get("Country"),
                about=basic.get("About"),
                avatar_url=basic.get("Avatar URL"),
                stats_dict=stats
            )
            if tracker.current_token and tracker.current_udid:
                tracker.db.upsert_app_account(
                    token=tracker.current_token,
                    udid=tracker.current_udid,
                    user_id=uid,
                    name=basic.get("Name", "Unknown"),
                    avatar_url=basic.get("Avatar URL", "")
                )
        
        # Send navigation.update - required keepalive for some v2 API versions
        ws.send(json.dumps({
            "action": "navigation.update",
            "content": {"stack": ["home"]},
            "request_id": f"nav_{int(time.time())}",
            "type": "request"
        }))

        # Initial data fetch
        feed.fetch_live_feed(tracker, ws)
        myfeed.fetch_personal_feed(tracker, ws)
        fetch_visitors(tracker, ws)
        
        tracker.start_background_polling(ws)
        tracker.login_event.set()

    else:
        tracker.is_connected = False
        tracker.last_login_error = data.get("content", {}).get("error", "Unknown Error")
        tracker.login_event.set()

def handle_visitor_list(tracker, data):
    visitors = tracker._extract_items_safely(data.get("content"))
    for v in visitors:
        if not isinstance(v, dict): continue
        vid = v.get("id")
        if not vid: continue
        vname = v.get("name", "Unknown")
        vavatar = v.get("avatar", "").replace("{size}", "304")
        vcountry = v.get("country", {}).get("title", "Unknown") if isinstance(v.get("country"), dict) else "Unknown"
        vseen = v.get("last_seen") or datetime.datetime.utcnow().isoformat()
        tracker.db.upsert_visitor(tracker.get_active_account(), vid, vname, vavatar, vcountry, vseen)

def handle_visitor_update(tracker, data, ws):
    content = data.get("content", {})
    with tracker.lock:
        tracker.profile_visitor_count = content.get("total", tracker.profile_visitor_count)
    fetch_visitors(tracker, ws)
