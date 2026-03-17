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
        self.user_basic_info_token = None

        # In-memory mirrors
        self.live_feed = {}
        self.personal_feed = {}
        self.my_feed = {}

        # SQLite persistent storage
        self.db = WakieDB()
        self.active_account_token = (
            self.db.get_setting("active_account_token")
            or self.db.get_most_recent_account_token()
        )

        self.login_event = threading.Event()
        self.last_login_error = ""

        self._load_db_into_memory()

    def _load_db_into_memory(self):
        try:
            if not self.active_account_token:
                return
            for t in self.db.get_topics(account_token=self.active_account_token, feed_type="live", limit=500):
                self.live_feed[t["topic_id"]] = self._db_row_to_mem(t)
            for t in self.db.get_topics(account_token=self.active_account_token, feed_type="personal", limit=500):
                self.personal_feed[t["topic_id"]] = self._db_row_to_mem(t)
            for t in self.db.get_topics(account_token=self.active_account_token, feed_type="my", limit=500):
                self.my_feed[t["topic_id"]] = self._db_row_to_mem(t)
        except Exception as e:
            print(f"[Tracker] Failed to load DB into memory: {e}")

    def set_active_account(self, token):
        with self.lock:
            self.active_account_token = token
            if token:
                self.db.set_setting("active_account_token", token)
            else:
                self.db.set_setting("active_account_token", "")
            self.live_feed = {}
            self.personal_feed = {}
            self.my_feed = {}
            self.user_basic_info = {}
            self.user_important_stats = {}
            self.profile_visitor_count = 0
            self.user_basic_info_token = None
            self._load_db_into_memory()

    def get_active_account(self):
        return self.active_account_token

    def _db_row_to_mem(self, row):
        return {
            "topic_id":   row["topic_id"],
            "author_id":  row["author_id"],
            "author_name": row["author_name"],
            "avatar_url": row["avatar_url"],
            "title":      row["title"],
            "likes":      row["likes"],
            "comments":   row["comments"],
            "created_at": row["created_at"],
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

    def _parse_single_topic(self, topic, feed_type="live"):
        if not isinstance(topic, dict): return None
        tid = topic.get("id")
        author = topic.get("author", {})
        if not tid or not isinstance(author, dict): return None
        
        aid = author.get("id")
        aname = author.get("name", "Unknown")
        
        # Consistent avatar handling as requested (referencing userstat.py logic)
        avatar_raw = author.get("avatar")
        if isinstance(avatar_raw, str):
            aurl = avatar_raw.replace("{size}", "304")
        elif isinstance(avatar_raw, dict):
            aurl = avatar_raw.get("url", "").replace("{size}", "304")
        else:
            aurl = ""

        title = topic.get("title") or topic.get("text") or ""
        # Handle likes which can be an int or a dict
        likes_data = topic.get("likes")
        likes = likes_data.get("count", 0) if isinstance(likes_data, dict) else (likes_data or 0)
        comments = topic.get("comments", 0)
        created = topic.get("created") or datetime.datetime.utcnow().isoformat()
        
        topics_count = 1
        account_token = self.active_account_token or self.current_token
        if aid and account_token:
            if aid == self.self_user_id:
                feed_type = "my"
            
            age = str(author.get("age") or "N/A")
            country_data = author.get("country") or {}
            country = country_data.get("title", "Unknown") if isinstance(country_data, dict) else "Unknown"
            # Upsert user and get their total topics found count
            topics_count = self.db.upsert_user(account_token, aid, aname, age, country, aurl)

            # Use stored avatar path for topics when available
            stored_user = self.db.get_user_by_id(account_token, aid)
            if stored_user and stored_user.get("avatar_path"):
                aurl = stored_user["avatar_path"]
        
        self.db.upsert_topic(
            account_token=account_token,
            topic_id=tid, 
            author_id=aid, 
            author_name=aname, 
            avatar_url=aurl, 
            title=title, 
            likes=likes, 
            comments=comments, 
            feed_type=feed_type, 
            created_at=created
        )
        
        return {
            "topic_id": tid,
            "author_id": aid,
            "author_name": aname,
            "author_topics": topics_count,
            "avatar_url": aurl,
            "title": title,
            "likes": likes,
            "comments": comments,
            "feed_type": feed_type,
            "created_at": created
        }

    def process_message(self, ws, message):
        try:
            # Verbose logging for debugging fast disconnections
            # print(f"[Tracker] RECV: {message}")
            
            data = json.loads(message)
            self.log_traffic("Received", data)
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
                    
                    if it_action == "topic.created":
                        it_content = item.get("content", {})
                        parsed = self._parse_single_topic(it_content, feed_type="live")
                        if parsed:
                            with self.lock:
                                self.live_feed[parsed["topic_id"]] = parsed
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
            
            elif req_id.startswith("feed.next"):
                feed.handle_feed_response(self, data, feed_type="live")
            
            elif req_id.startswith("feed.personal.next"):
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
            tick = 0
            while self.is_connected:
                time.sleep(2)
                if not self.is_connected: break
                try:
                    feed.fetch_live_feed(self, ws)
                    myfeed.fetch_personal_feed(self, ws)
                    
                    # Fetch "My Topics" every 60 seconds (30 ticks of 2s)
                    if tick % 30 == 0:
                        mytopics.fetch_my_topics(self, ws, limit=50)
                    tick += 1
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

    def fetch_my_topics(self, ws, last_id=None, limit=50):
        mytopics.fetch_my_topics(self, ws, last_id, limit)

    def fetch_chats(self, ws, last_id=None, topic_id=None, limit=50):
        chat.fetch_chats(self, ws, last_id, topic_id, limit)

    def fetch_visitors(self, ws):
        user_profile.fetch_visitors(self, ws)

    def export_topics_csv(self, feed_type=None):
        import csv
        try:
            topics = self.db.get_topics(
                account_token=self.active_account_token,
                feed_type=feed_type,
                limit=100000
            )
            if not topics:
                return False, None
            os.makedirs("exports", exist_ok=True)
            suffix = feed_type or "all"
            target = f"exports/topics_{suffix}_export.csv"
            with open(target, 'w', newline='', encoding='utf-8') as f:
                writer = csv.DictWriter(f, fieldnames=topics[0].keys())
                writer.writeheader()
                writer.writerows(topics)
            return True, target
        except:
            return False, None

    def export_images(self, target_folder="exports/avatars"):
        try:
            os.makedirs(target_folder, exist_ok=True)
            users_list = self.db.get_all_users(self.active_account_token)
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
            self.set_active_account(token)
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
            threading.Thread(
                target=lambda: self.ws_app.run_forever(ping_interval=30, ping_timeout=10),
                daemon=True
            ).start()

            if self.login_event.wait(timeout=10.0):
                return "connected" if self.is_connected else f"error:{self.last_login_error}"
            return "timeout"
        except Exception as e:
            return f"error:{e}"
