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

            topics = t.get_topics_for_api(
                feed_type=feed_type, limit=limit,
                offset=offset, user_id=user_id, search=search
            )
            total = t.db.get_topics_count(feed_type=feed_type)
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
            return self._send_json({"users": users, "total": len(users)})

        # ── /profile ─────────────────────────────────────────────
        if path == "/profile":
            with t.lock:
                return self._send_json({
                    "basic_info": t.user_basic_info,
                    "important_stats": t.user_important_stats
                })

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
            t.fetch_history(feed_type)
            return self._send_json({"result": "pagination_requested", "feed_type": feed_type})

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
