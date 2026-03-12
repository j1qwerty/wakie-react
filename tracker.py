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

import requests
from config import WSS_URL
from database import WakieDB
from userstat import parse_profile

# Import feature modules
import chat
import feed
import myfeed
import mytopics
import users
import user_profile
import home

class WakieTracker:
    def __init__(self):
        self.ws_app = None
        self.is_connected = False
        self.traffic_log = []
        self.log_counter = 1
        self.lock = threading.Lock()
        
        self.current_token = ""
        self.current_udid = ""
        self.self_user_id = ""

        self.user_basic_info = {}
        self.user_important_stats = {}
        self.profile_visitor_count = 0 

        # In-memory mirrors
        self.live_feed = {}
        self.personal_feed = {}
        self.my_feed = {}

        # SQLite persistent storage
        self.db = WakieDB()

        self.login_event = threading.Event()
        self.last_login_error = ""

        self._load_db_into_memory()

    def _load_db_into_memory(self):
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
        if not isinstance(topic, dict): return None
        tid = topic.get("id")
        author = topic.get("author", {})
        if not tid or not isinstance(author, dict): return None
        
        aid = author.get("id")
        aname = author.get("name", "Unknown")
        avatar_raw = author.get("avatar")
        aurl = avatar_raw.replace("{size}", "150") if isinstance(avatar_raw, str) else ""
        title = topic.get("title", "")
        likes = topic.get("likes", {}).get("count", 0) if isinstance(topic.get("likes"), dict) else 0
        comments = topic.get("comments", 0)
        created = topic.get("created")
        
        if aid:
            self.db.upsert_user(aid, aname, aurl, author.get("country", {}).get("title", ""))
        
        self.db.upsert_topic(tid, aid, aname, aurl, title, likes, comments, feed_type, created)
        
        return {
            "Topic ID": tid,
            "Author ID": aid,
            "Author": aname,
            "Avatar URL": aurl,
            "Title": title,
            "Likes": likes,
            "Comments": comments,
            "Type": feed_type,
            "Created": created
        }

    def process_message(self, ws, message):
        try:
            # Verbose logging for debugging fast disconnections
            print(f"[Tracker] RECV: {message}")
            
            data = json.loads(message)
            msg_type = data.get("type", "")
            action = data.get("action", "")
            req_id = data.get("request_id") or ""
            
            # 1. Handle Bulk (Wakie uses 'bulk_request')
            if msg_type in ["bulk", "bulk_request"]:
                # The bulk list can be in 'items' or 'bulk' key
                bulk_items = data.get("items") or data.get("bulk") or []
                bulk_responses = []
                for item in bulk_items:
                    it_action = item.get("action")
                    it_content = item.get("content", {})
                    
                    if it_action == "topic.created":
                        parsed = self._parse_and_store_topic(it_content, feed_type="live")
                        if parsed:
                            with self.lock:
                                self.live_feed[parsed["Topic ID"]] = parsed
                    elif it_action == "visitor.counter.updated":
                        user_profile.handle_visitor_update(self, item, ws)
                    
                    # Always append a response for each item in bulk, even if request_id is missing, as per the old working protocol
                    bulk_responses.append({
                        "content": {}, "ok": True,
                        "request_id": item.get("request_id"),
                        "type": "response"
                    })
                
                # Send the bulk_response regardless of req_id presence
                ws.send(json.dumps({
                    "bulk": bulk_responses,
                    "request_id": req_id,
                    "type": "bulk_response"
                }))
                return

            # Generic response to server-initiated requests
            if msg_type == "request" and req_id:
                ws.send(json.dumps({
                    "content": {},
                    "ok": True,
                    "request_id": req_id,
                    "type": "response"
                }))
                # Continue processing for specific actions below if needed


            # 2. Key Action Routing
            if req_id.startswith("auth.login"):
                user_profile.handle_login_response(self, data, ws)
            
            elif req_id in ["feed.get_live", "feed.get_history"]:
                feed.handle_feed_response(self, data, feed_type="live")
            
            elif req_id in ["feed.personal.get_personal", "feed.personal.get_history"]:
                feed.handle_feed_response(self, data, feed_type="personal")
                
            elif req_id.startswith("feed.get_user_cards") or req_id.startswith("topic.get_list"):
                mytopics.handle_my_topics_response(self, data)
                
            elif req_id.startswith("chat.get_list"):
                chat.handle_chat_response(self, data)
                
            elif req_id.startswith("visitor.get_list"):
                user_profile.handle_visitor_list(self, data)

            # 3. Message Type Routing (Push notifications)
            if msg_type == "visitor.counter.updated":
                user_profile.handle_visitor_update(self, data, ws)

        except Exception as e:
            self.log_traffic("Error", {"error": str(e), "message_preview": str(message)[:200]})

    def start_background_polling(self, ws):
        def poll():
            while self.is_connected:
                time.sleep(2)
                if not self.is_connected: break
                try:
                    feed.fetch_live_feed(self, ws)
                    myfeed.fetch_personal_feed(self, ws)
                except Exception: pass
        threading.Thread(target=poll, daemon=True).start()

    # Delegate API methods
    def get_topics_for_api(self, **kwargs):
        return home.get_topics_for_api(self, **kwargs)

    def get_users_for_api(self):
        return users.get_users_for_api(self)

    def get_db_stats(self):
        return home.get_db_stats(self)

    def fetch_history(self, feed_type="live"):
        feed.fetch_history(self, feed_type)

    def fetch_my_topics(self, ws, last_id=None):
        mytopics.fetch_my_topics(self, ws, last_id)

    def fetch_chats(self, ws, last_id=None, topic_id=None):
        chat.fetch_chats(self, ws, last_id, topic_id)

    def fetch_visitors(self, ws):
        user_profile.fetch_visitors(self, ws)

    def export_topics_csv(self):
        import csv
        try:
            topics = self.db.get_topics(limit=100000)
            if not topics: return False
            os.makedirs("exports", exist_ok=True)
            target = "exports/topics_export.csv"
            with open(target, 'w', newline='', encoding='utf-8') as f:
                writer = csv.DictWriter(f, fieldnames=topics[0].keys())
                writer.writeheader()
                writer.writerows(topics)
            return True
        except: return False

    def export_images(self, target_folder="exports/avatars"):
        try:
            os.makedirs(target_folder, exist_ok=True)
            users_list = self.db.get_all_users()
            count = 0
            for u in users_list:
                url = u.get("avatar_url")
                if not url: continue
                url = url.replace("{size}", "150")
                path = os.path.join(target_folder, f"{u.get('user_id')}.jpg")
                if not os.path.exists(path):
                    r = requests.get(url, timeout=5)
                    if r.status_code == 200:
                        with open(path, 'wb') as f: f.write(r.content)
                        count += 1
            return count
        except: return 0

    def connect(self, token, udid, payload_str):
        if self.is_connected and self.ws_app:
            self.ws_app.close()
        try:
            payload = json.loads(payload_str)
            if isinstance(payload, dict) and "content" in payload:
                payload["content"]["auth_token"] = token
                payload["content"]["now"] = datetime.datetime.now().strftime("%Y-%m-%dT%H:%M:%S")

            headers = [
                f"X-AUTH-TOKEN: {token}",
                f"X-UDID: {udid}",
                "User-Agent: Wizdom/6.32.4; Android 11; sdk_gphone_x86",
                "Accept-Encoding: gzip",
                "Accept-Language: en-US",
                "Sec-WebSocket-Extensions: permessage-deflate; client_max_window_bits"
            ]
            self.current_token = token
            self.current_udid = udid
            self.login_event.clear()
            self.last_login_error = ""
            self.is_connected = False
            self.traffic_log.clear()

            def on_open(ws):
                ws.send(json.dumps(payload))
                self.log_traffic("Sent", payload)

            def on_close(ws, *args):
                self.is_connected = False
                # Handle different websocket-client versions
                code = args[0] if len(args) > 0 else "N/A"
                msg = args[1] if len(args) > 1 else "N/A"
                print(f"[Tracker] Disconnected. Code: {code}, Msg: {msg}")
                self.log_traffic("System", {"status": "Disconnected", "code": code, "msg": msg})

            def on_error(ws, err):
                print(f"[Tracker] WebSocket Error: {err}")
                self.log_traffic("System", {"error": str(err)})

            self.ws_app = websocket.WebSocketApp(
                WSS_URL, header=headers,
                on_open=on_open,
                on_message=self.process_message,
                on_close=on_close,
                on_error=on_error
            )
            threading.Thread(target=self.ws_app.run_forever, daemon=True).start()

            if self.login_event.wait(timeout=10.0):
                return "connected" if self.is_connected else f"error:{self.last_login_error}"
            return "timeout"
        except Exception as e:
            return f"error:{e}"