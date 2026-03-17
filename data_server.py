# data_server.py
# Background HTTP server exposing all tracker data as JSON API for the React UI

import json
import threading
import sys
import os
import datetime

# Ensure the current directory is in the search path for local imports
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
from tracker import WakieTracker
from config import DEFAULT_AUTH_TOKEN, DEFAULT_UDID, get_default_payload

# Fix Unicode for Windows
if sys.platform == "win32":
    import codecs
    sys.stdout = codecs.getwriter('utf-8')(sys.stdout.buffer, 'strict')
    sys.stderr = codecs.getwriter('utf-8')(sys.stderr.buffer, 'strict')


class DataHandler(BaseHTTPRequestHandler):
    tracker: WakieTracker = None

    def _send_json(self, data, status=200):
        body = json.dumps(data, ensure_ascii=False, default=str).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path   = parsed.path
        qs     = parse_qs(parsed.query)

        if not DataHandler.tracker:
            return self._send_json({"error": "Tracker not initialized"}, 503)

        t = DataHandler.tracker

        # ── /status ─────────────────────────────────────────────
        if path == "/status":
            stats = t.get_db_stats()
            return self._send_json({
                "connected": t.is_connected,
                "timestamp": datetime.datetime.utcnow().isoformat(),
                **stats
            })

        # ── /health ──────────────────────────────────────────────
        if path == "/health":
            self.send_response(200)
            self.end_headers()
            self.wfile.write(b"OK")
            return

        # ── /topics ──────────────────────────────────────────────
        # Query params: feed_type, limit, offset, user_id, search
        if path == "/topics":
            feed_type = qs.get("feed_type", [None])[0]
            limit     = int(qs.get("limit",  [50])[0])
            offset    = int(qs.get("offset", [0])[0])
            user_id   = qs.get("user_id",  [None])[0]
            search    = qs.get("search",   [None])[0]
            before_id = qs.get("before_id", [None])[0]

            if before_id:
                topics = t.db.get_topics_before(
                    account_token=t.get_active_account(),
                    before_id=before_id,
                    feed_type=feed_type,
                    limit=limit,
                    user_id=user_id,
                    search=search
                )
            else:
                topics = t.get_topics_for_api(
                    feed_type=feed_type, limit=limit,
                    offset=offset, user_id=user_id, search=search
                )
            total = t.db.get_topics_count(
                account_token=t.get_active_account(),
                feed_type=feed_type,
                user_id=user_id,
                search=search
            )
            return self._send_json({
                "topics":    topics,
                "total":     total,
                "offset":    offset,
                "limit":     limit,
                "has_more":  offset + len(topics) < total
            })

        # ── /users ───────────────────────────────────────────────
        if path == "/users":
            search = qs.get("search", [None])[0]
            users  = t.get_users_for_api()
            if search:
                s = search.lower()
                users = [u for u in users
                         if s in (u.get("name") or "").lower()
                         or s in (u.get("user_id") or "").lower()]
            for u in users:
                if u.get("avatar_path"):
                    u["avatar_url"] = u["avatar_path"]
            return self._send_json({"users": users, "total": len(users)})

        # â”€â”€ /user_detail â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
        if path == "/user_detail":
            user_id = qs.get("user_id", [None])[0]
            if not user_id:
                return self._send_json({"error": "user_id required"}, 400)
            user = t.db.get_user_by_id(t.get_active_account(), user_id)
            avatars = t.db.get_user_avatar_history(t.get_active_account(), user_id)
            if user and user.get("avatar_path"):
                user["avatar_url"] = user["avatar_path"]
            for a in avatars:
                if a.get("avatar_path"):
                    a["avatar_url"] = a["avatar_path"]
            return self._send_json({"user": user, "avatars": avatars})

        # ── /profile ─────────────────────────────────────────────
        if path == "/profile":
            with t.lock:
                if not t.user_basic_info or t.user_basic_info_token != t.get_active_account():
                    db_prof = t.db.get_self_profile(t.get_active_account())
                    if db_prof:
                        t.user_basic_info = {
                            "Name": db_prof["name"],
                            "Avatar URL": db_prof["avatar_url"],
                            "About": db_prof["about"],
                            "Age": db_prof["age"],
                            "Gender": db_prof["gender"],
                            "Country": db_prof["country"]
                        }
                        t.user_important_stats = db_prof["stats"]
                        t.user_basic_info_token = t.get_active_account()
                        t.profile_visitor_count = t.user_important_stats.get("visitor_count", 0)
                
                return self._send_json({
                    "basic_info": t.user_basic_info,
                    "important_stats": t.user_important_stats,
                    "visitor_count": t.profile_visitor_count
                })

        # ── /visitors ────────────────────────────────────────────
        if path == "/visitors":
            visitors = t.db.get_visitors(t.get_active_account(), limit=100)
            return self._send_json({"visitors": visitors})

        # ── /accounts ────────────────────────────────────────────
        if path == "/accounts":
            accounts = t.db.get_app_accounts()
            return self._send_json({"accounts": accounts, "active_token": t.get_active_account()})

        # â”€â”€ /active_account â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
        if path == "/active_account":
            token = t.get_active_account()
            account = None
            if token:
                for acc in t.db.get_app_accounts():
                    if acc.get("token") == token:
                        account = acc
                        break
            return self._send_json({"active_token": token, "account": account})

        # ── /chats ───────────────────────────────────────────────
        if path == "/chats":
            limit = int(qs.get("limit", [100])[0])
            offset = int(qs.get("offset", [0])[0])
            chats = t.db.get_chats(t.get_active_account(), limit=limit, offset=offset)
            total = t.db.get_chats_count(t.get_active_account())
            return self._send_json({"chats": chats, "total": total})

        # ── /chat_messages ───────────────────────────────────────
        if path == "/chat_messages":
            topic_id = qs.get("topic_id", [""])[0]
            if not topic_id:
                return self._send_json({"error": "topic_id required"}, 400)
            limit = int(qs.get("limit", [50])[0])
            offset = int(qs.get("offset", [0])[0])
            messages = t.db.get_chat_messages(t.get_active_account(), topic_id, limit=limit, offset=offset)
            return self._send_json({"messages": messages})

        # ── /settings ────────────────────────────────────────────
        if path == "/settings":
            return self._send_json(t.db.get_all_settings())

        # ── /config ──────────────────────────────────────────────
        if path == "/config":
            return self._send_json({
                "token":   DEFAULT_AUTH_TOKEN,
                "udid":    DEFAULT_UDID,
                "payload": get_default_payload()
            })

        # ── /traffic ─────────────────────────────────────────────
        if path == "/traffic":
            filt = qs.get("type", ["All"])[0]
            with t.lock:
                logs = t.traffic_log if filt == "All" else [
                    l for l in t.traffic_log if l["type"] == filt
                ]
            return self._send_json({"logs": logs[:100]})

        self._send_json({"error": "Not found"}, 404)

    def do_POST(self):
        parsed = urlparse(self.path)
        path   = parsed.path

        if not DataHandler.tracker:
            return self._send_json({"error": "Tracker not initialized"}, 503)

        t = DataHandler.tracker

        length  = int(self.headers.get("Content-Length", 0))
        body    = self.rfile.read(length) if length else b"{}"
        try:
            payload = json.loads(body)
        except Exception:
            payload = {}

        # ── /connect ─────────────────────────────────────────────
        if path == "/connect":
            token       = payload.get("token", DEFAULT_AUTH_TOKEN)
            udid        = payload.get("udid",  DEFAULT_UDID)
            auth_payload = payload.get("payload", get_default_payload())
            result = t.connect(token, udid, json.dumps(auth_payload))
            return self._send_json({"result": result, "connected": t.is_connected})

        # ── /disconnect ──────────────────────────────────────────
        if path == "/disconnect":
            if t.ws_app:
                t.ws_app.close()
            t.is_connected = False
            return self._send_json({"result": "disconnected"})

        # ── /load_older ──────────────────────────────────────────
        if path == "/load_older":
            feed_type = payload.get("feed_type", "live")
            if feed_type == "my":
                t.fetch_my_topics(t.ws_app, last_id=payload.get("last_id"), limit=50)
            else:
                t.fetch_history(feed_type, payload.get("last_id"))
            return self._send_json({"result": "pagination_requested", "feed_type": feed_type})

        # ── /load_chats ──────────────────────────────────────────
        if path == "/load_chats":
            req_topic_id = payload.get("topic_id")
            req_last_id = payload.get("last_id")
            req_limit = payload.get("limit", 50)
            t.fetch_chats(t.ws_app, last_id=req_last_id, topic_id=req_topic_id, limit=req_limit)
            return self._send_json({"result": "chat_load_requested"})

        # ── /settings ────────────────────────────────────────────
        if path == "/settings":
            for k, v in payload.items():
                t.db.set_setting(k, str(v))
            return self._send_json({"result": "saved"})

        # â”€â”€ /clear_topics â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
        if path == "/clear_topics":
            feed_type = payload.get("feed_type")
            if feed_type not in ["live", "personal", "my"]:
                return self._send_json({"error": "feed_type required"}, 400)
            deleted = t.db.delete_topics(t.get_active_account(), feed_type)
            return self._send_json({"result": "cleared", "feed_type": feed_type, "deleted": deleted})

        # â”€â”€ /active_account â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
        if path == "/active_account":
            token = payload.get("token")
            t.set_active_account(token)
            return self._send_json({"result": "active_account_set", "active_token": t.get_active_account()})

        # â”€â”€ /accounts/delete â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
        if path == "/accounts/delete":
            token = payload.get("token")
            if not token:
                return self._send_json({"error": "token required"}, 400)
            if t.get_active_account() == token:
                t.set_active_account(None)
            t.db.delete_account_data(token)
            return self._send_json({"result": "deleted", "token": token})

        # ── /export/topics ───────────────────────────────────────
        if path == "/export/topics":
            feed_type = payload.get("feed_type")
            success, path = t.export_topics_csv(feed_type=feed_type)
            return self._send_json({"result": "exported" if success else "failed", "path": path})

        # ── /export/images ───────────────────────────────────────
        if path == "/export/images":
            target = t.db.get_setting("image_folder", "exports/avatars")
            count = t.export_images(target)
            return self._send_json({"result": f"exported {count} images", "path": target})

        self._send_json({"error": "Not found"}, 404)

    def log_message(self, format, *args):
        pass  # suppress server access logs


from socketserver import ThreadingMixIn

class ThreadedHTTPServer(ThreadingMixIn, HTTPServer):
    """Handle requests in a separate thread."""
    daemon_threads = True

class DataServer:
    def __init__(self, tracker, port=8765):
        self.tracker = tracker
        self.port    = port
        self.running = False
        self.server  = None

    def start(self):
        self.running = True
        DataHandler.tracker = self.tracker

        server_thread = threading.Thread(target=self._run_server, daemon=True)
        server_thread.start()
        print(f"[DataServer] API running on http://localhost:{self.port}")
        sys.stdout.flush()

    def _run_server(self):
        self.server = ThreadedHTTPServer(("localhost", self.port), DataHandler)
        self.server.serve_forever()

    def stop(self):
        self.running = False
        if self.server:
            self.server.shutdown()
        print("[DataServer] Stopped")


def start_data_server(tracker, port=8765):
    server = DataServer(tracker, port)
    server.start()
    return server
