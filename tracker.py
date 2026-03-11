# tracker.py
import json
import threading
import datetime
import time
import os
import sys
import websocket

# Ensure the current directory is in the search path for local imports
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from config import WSS_URL
from database import WakieDB
from userstat import parse_profile

class WakieTracker:
    def __init__(self):
        self.ws_app = None
        self.is_connected = False
        self.traffic_log = []
        self.log_counter = 1
        self.lock = threading.Lock()

        self.user_basic_info = {}
        self.user_important_stats = {}
        self.profile_visitor_count = 0  # Global total from server

        # In-memory mirrors for fast UI access (keyed by topic_id)
        self.live_feed = {}
        self.personal_feed = {}
        self.my_feed = {}

        # SQLite persistent storage
        self.db = WakieDB()

        self.login_event = threading.Event()
        self.last_login_error = ""

        # Load any previously persisted topics into memory
        self._load_db_into_memory()

    def _load_db_into_memory(self):
        """Seed in-memory dicts from DB on startup."""
        try:
            for t in self.db.get_topics(feed_type="live", limit=500):
                self.live_feed[t["topic_id"]] = self._db_row_to_mem(t)
            for t in self.db.get_topics(feed_type="personal", limit=500):
                self.personal_feed[t["topic_id"]] = self._db_row_to_mem(t)
            for t in self.db.get_topics(feed_type="my", limit=500):
                self.my_feed[t["topic_id"]] = self._db_row_to_mem(t)
        except Exception as e:
            print(f"[Tracker] Failed to load DB into memory: {e}")

    def _db_row_to_mem(self, row):
        return {
            "Topic ID":   row["topic_id"],
            "Author ID":  row["author_id"],
            "Author":     row["author_name"],
            "Avatar URL": row["avatar_url"],
            "Title":      row["title"],
            "Likes":      row["likes"],
            "Comments":   row["comments"],
            "_raw_created": row["created_at"],
        }

    def log_traffic(self, direction, data):
        with self.lock:
            timestamp = datetime.datetime.now().strftime("%H:%M:%S")
            self.traffic_log.insert(0, {
                "sequence": self.log_counter,
                "time": timestamp,
                "type": direction,
                "data": data
            })
            self.log_counter += 1
            if len(self.traffic_log) > 200:
                self.traffic_log.pop()

    def _extract_items_safely(self, content):
        if not content: return []
        if isinstance(content, list): return content
        if isinstance(content, dict):
            for key in ["items", "data", "topics"]:
                if key in content and isinstance(content[key], list):
                    return content[key]
            return [content]
        return []

    def _parse_and_store_topic(self, topic, feed_type="live"):
        """Parse a raw topic dict, upsert user+topic in DB, update memory."""
        if not isinstance(topic, dict):
            return None

        author = topic.get("author") or {}
        topic_id = topic.get("id", "")
        if not topic_id:
            return None

        uid = author.get("id", "")
        name = author.get("name") or "Unknown"
        age  = str(author.get("age") or "N/A")
        country_data = author.get("country")
        country = country_data.get("title", "Unknown") if isinstance(country_data, dict) else "Unknown"
        avatar_url = author.get("avatar") or ""
        if isinstance(avatar_url, str) and "{size}" in avatar_url:
            avatar_url = avatar_url.replace("{size}", "80")

        # Persist / update user
        if uid:
            self.db.upsert_user(uid, name, age, country, avatar_url)
            topic_count = self.db.increment_user_topics(uid)
        else:
            topic_count = 0

        likes = topic.get("likes") or 0
        if isinstance(likes, dict):
            likes = likes.get("count", 0)

        title    = topic.get("title") or topic.get("text") or ""
        comments = topic.get("comments") or 0
        created  = topic.get("created") or datetime.datetime.utcnow().isoformat()

        # Persist topic
        self.db.upsert_topic(
            topic_id=topic_id,
            author_id=uid,
            author_name=name,
            avatar_url=avatar_url,
            title=title,
            likes=likes,
            comments=comments,
            feed_type=feed_type,
            created_at=created
        )

        mem_record = {
            "Topic ID":     topic_id,
            "Author ID":    uid,
            "Author":       name,
            "Avatar URL":   avatar_url,
            "Title":        title,
            "Likes":        likes,
            "Comments":     comments,
            "_raw_created": created,
        }
        return mem_record

    def process_message(self, ws, message):
        try:
            data = json.loads(message)
            self.log_traffic("Received", data)
            req_id   = data.get("request_id", "")
            msg_type = data.get("type", "")

            # 1. Bulk real-time stream (live topics pushed by server)
            if msg_type == "bulk_request":
                bulk_responses = []
                for item in data.get("bulk", []):
                    action = item.get("action")
                    content = item.get("content", {})
                    
                    if action == "topic.created":
                        parsed = self._parse_and_store_topic(content, feed_type="live")
                        if parsed:
                            with self.lock:
                                self.live_feed[parsed["Topic ID"]] = parsed
                    
                    elif action == "visitor.counter.updated":
                        # Update global count from "total" field
                        with self.lock:
                            self.profile_visitor_count = content.get("total", self.profile_visitor_count)
                        self.fetch_visitors(ws)

                    bulk_responses.append({
                        "content": {}, "ok": True,
                        "request_id": item.get("request_id"),
                        "type": "response"
                    })
                ws.send(json.dumps({
                    "bulk": bulk_responses,
                    "request_id": req_id,
                    "type": "bulk_response"
                }))
                return

            # 2. Auth Login response
            if req_id.startswith("auth.login"):
                if data.get("ok"):
                    self.is_connected = True
                    profile_raw = data.get("content", {}).get("profile", {})
                    basic, stats = parse_profile(profile_raw)
                    with self.lock:
                        self.user_basic_info  = basic
                        self.user_important_stats = stats
                        self.profile_visitor_count = data.get("content", {}).get("visitors_count", 0)
                    
                    # Persist self profile
                    uid = profile_raw.get("id")
                    if uid:
                        self.db.upsert_self_profile(
                            user_id=uid,
                            name=basic.get("Name"),
                            age=str(basic.get("Age")),
                            gender=basic.get("Gender"),
                            country=basic.get("Country"),
                            about=basic.get("About"),
                            avatar_url=basic.get("Avatar URL"),
                            stats_dict=stats
                        )

                    self.fetch_feeds(ws)
                    self.fetch_visitors(ws) # Get initial visitors
                    self.start_background_polling(ws)
                    self.login_event.set()
                else:
                    self.is_connected = False
                    self.last_login_error = data.get("content", {}).get("error", "Unknown Error")
                    self.login_event.set()
                return

            # 3. Feed / history responses
            feed_map = {
                "feed.get_live":                  "live",
                "feed.personal.get_personal":     "personal",
                "feed.get_history":               "live",
                "feed.personal.get_history":      "personal",
            }
            if req_id in feed_map:
                ft = feed_map[req_id]
                raw_items = self._extract_items_safely(data.get("content"))
                for i in raw_items:
                    if not isinstance(i, dict):
                        continue
                    t = i.get("content") if (
                        "content" in i and isinstance(i.get("content"), dict)
                    ) else i
                    parsed = self._parse_and_store_topic(t, feed_type=ft)
                    if parsed:
                        with self.lock:
                            if ft == "personal":
                                self.personal_feed[parsed["Topic ID"]] = parsed
                            else:
                                self.live_feed[parsed["Topic ID"]] = parsed

            # 3b. My Topics response
            if req_id.startswith("topic.get_list"):
                raw_items = self._extract_items_safely(data.get("content"))
                for i in raw_items:
                    if not isinstance(i, dict): continue
                    t = i.get("content") if "content" in i else i
                    parsed = self._parse_and_store_topic(t, feed_type="my")
                    if parsed:
                        with self.lock:
                            self.my_feed[parsed["Topic ID"]] = parsed

            # 4. Visitor updates
            if msg_type == "visitor.counter.updated":
                with self.lock:
                    self.profile_visitor_count = data.get("content", {}).get("total", self.profile_visitor_count)
                self.fetch_visitors(ws)

            if req_id.startswith("visitor.get_list"):
                visitors = self._extract_items_safely(data.get("content"))
                for v in visitors:
                    if not isinstance(v, dict): continue
                    vid = v.get("id")
                    if not vid: continue
                    vname = v.get("name", "Unknown")
                    vavatar = v.get("avatar", "").replace("{size}", "80")
                    vcountry = v.get("country", {}).get("title", "Unknown") if isinstance(v.get("country"), dict) else "Unknown"
                    vseen = v.get("last_seen") or datetime.datetime.utcnow().isoformat()
                    self.db.upsert_visitor(vid, vname, vavatar, vcountry, vseen)

        except Exception as e:
            raw_msg = str(message)
            self.log_traffic("Error", {"error": str(e), "raw": raw_msg[:500]})

    def start_background_polling(self, ws):
        """Poll for new topics every 2 seconds."""
        def poll():
            while self.is_connected:
                time.sleep(2)
                if not self.is_connected:
                    break
                try:
                    self.fetch_feeds(ws)
                except Exception:
                    pass
        threading.Thread(target=poll, daemon=True).start()

    def fetch_feeds(self, ws):
        """Fetch latest topics for live and personal feeds."""
        live_payload = {
            "action": "feed.get",
            "content": {"is_history": True, "direction": "desc", "limit": 20},
            "request_id": "feed.get_live",
            "type": "request"
        }
        ws.send(json.dumps(live_payload))
        self.log_traffic("Sent", live_payload)

        personal_payload = {
            "action": "feed.personal.get",
            "content": {"direction": "desc", "limit": 20},
            "request_id": "feed.personal.get_personal",
            "type": "request"
        }
        ws.send(json.dumps(personal_payload))
        self.log_traffic("Sent", personal_payload)

    def fetch_visitors(self, ws):
        """Fetch latest profile visitors."""
        payload = {
            "action": "visitor.get_list_v2",
            "content": {"is_reset_new_counter": True, "direction": "desc", "limit": 40},
            "request_id": f"visitor.get_list_{int(time.time())}",
            "type": "request"
        }
        if self.is_connected:
            ws.send(json.dumps(payload))
            self.log_traffic("Sent", payload)

    def fetch_my_topics(self, ws, last_id=None):
        """Fetch own topics list."""
        payload = {
            "action": "topic.get_list",
            "content": {
                "limit": 20,
                "is_history": True,
                "direction": "desc"
            },
            "request_id": f"topic.get_list_{int(time.time())}",
            "type": "request"
        }
        if last_id:
            payload["content"]["last_id"] = last_id
            
        if self.is_connected:
            ws.send(json.dumps(payload))
            self.log_traffic("Sent", payload)

    def fetch_history(self, feed_type="live"):
        """Paginate older topics using the oldest topic_id as cursor."""
        oldest_id = self.db.get_oldest_topic_id(feed_type)
        if not oldest_id:
            print(f"[Tracker] No topics yet for feed_type={feed_type}, cannot paginate.")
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

        if self.ws_app is not None and self.is_connected:
            self.ws_app.send(json.dumps(payload))
            self.log_traffic("Sent", payload)
        else:
            print(f"[Tracker] Cannot paginate: not connected.")

    def get_topics_for_api(self, feed_type=None, limit=50, offset=0,
                           user_id=None, search=None):
        """Return topics from DB as list of dicts for the API."""
        return self.db.get_topics(
            feed_type=feed_type, limit=limit, offset=offset,
            user_id=user_id, search=search
        )

    def get_users_for_api(self):
        return self.db.get_all_users()

    def get_db_stats(self):
        return self.db.get_stats()

    def connect(self, token, udid, payload_str):
        if self.is_connected and self.ws_app:
            self.ws_app.close()
        try:
            payload = json.loads(payload_str)
            if isinstance(payload, dict) and "content" in payload:
                content = payload["content"]
                if isinstance(content, dict):
                    content["auth_token"] = token
                    payload["content"]["now"] = datetime.datetime.now().strftime("%Y-%m-%dT%H:%M:%S")

            headers = [
                f"X-AUTH-TOKEN: {token}",
                f"X-UDID: {udid}",
                "User-Agent: Wizdom/6.32.4; Android 11; sdk_gphone_x86",
                "Accept-Encoding: gzip",
                "Accept-Language: en-US",
                "Sec-WebSocket-Extensions: permessage-deflate; client_max_window_bits"
            ]
            self.login_event.clear()
            self.last_login_error = ""
            self.is_connected = False
            self.log_counter = 1
            self.traffic_log.clear()

            def on_open(ws):
                ws.send(json.dumps(payload))
                self.log_traffic("Sent", payload)

            def on_close(ws, c, m):
                self.is_connected = False
                self.log_traffic("System", {"status": "Disconnected"})

            self.ws_app = websocket.WebSocketApp(
                WSS_URL, header=headers,
                on_open=on_open,
                on_message=self.process_message,
                on_close=on_close
            )
            threading.Thread(
                target=self.ws_app.run_forever,
                kwargs={"ping_interval": 30},
                daemon=True
            ).start()

            if self.login_event.wait(timeout=8.0):
                return "connected" if self.is_connected else f"error:{self.last_login_error}"
            return "timeout"
        except Exception as e:
            return f"error:{e}"