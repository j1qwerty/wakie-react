# tracker.py
import json
import threading
import datetime
import time
import pandas as pd
import websocket
from config import WSS_URL
from avatar import UserDatabase
from userstat import parse_profile

class WakieTracker:
    def __init__(self):
        self.ws_app = None
        self.is_connected = False
        self.traffic_log = []
        self.log_counter = 1  # For sequential tracking
        self.lock = threading.Lock()
        
        self.user_basic_info = {}
        self.user_important_stats = {}
        self.live_feed = {} 
        self.personal_feed = {}
        self.user_db = UserDatabase() 
        
        self.login_event = threading.Event()
        self.last_login_error = ""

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
            if len(self.traffic_log) > 200: # Keep more logs for tracking
                self.traffic_log.pop()

    def _extract_items_safely(self, content):
        if not content: return []
        if isinstance(content, list): return content
        if isinstance(content, dict):
            for key in ["items", "data", "topics"]:
                if key in content and isinstance(content[key], list): return content[key]
            return [content] 
        return []

    def _parse_single_topic(self, topic, include_avatar=True):
        if not isinstance(topic, dict): return None
            
        author = topic.get("author") or {}
        topic_id = topic.get("id", "Unknown")
        
        # Add to database and get updated topic count
        user_record = self.user_db.add_user_and_increment_topic(author)
        
        # HTML formatting for UI: Small Avatar + Name + Topic Count
        avatar_url = user_record.get("Avatar URL", "") if user_record else ""
        name = user_record.get("Name", "Unknown") if user_record else "Unknown"
        topic_count = user_record.get("Topics Found", 1) if user_record else 1
        
        if include_avatar and avatar_url:
            img_tag = f'<img src="{avatar_url}" width="24" height="24" style="display:inline; vertical-align:middle; margin-right:5px;"/>'
        elif avatar_url:
            img_tag = f'<img src="{avatar_url}" width="20" height="20" style="display:inline; vertical-align:middle; margin-right:5px;"/>'
        else:
            img_tag = '👤'
        author_html = f'{img_tag} <b>{name}</b> <span style="color:gray; font-size:12px;">[{topic_count} topics]</span>'

        likes = topic.get("likes") or 0
        if isinstance(likes, dict): likes = likes.get("count", 0)

        title = topic.get("title") or topic.get("text") or ""

        return {
            "Topic ID": topic_id,
            "Author Info": author_html,
            "Title": title,
            "Likes": likes,
            "Comments": topic.get("comments", 0),
            "Created": topic.get("created", ""),
            "Link": f'<a href="https://wakie.com/topic/{topic_id}" target="_blank">🔗 Link</a>' if topic_id != "Unknown" else "",
            "_raw_created": topic.get("created", ""), # Hidden column for accurate sorting
            "Avatar URL": avatar_url # Hidden column for avatar display
        }

    def process_message(self, ws, message):
        try:
            data = json.loads(message)
            self.log_traffic("Received", data)
            req_id = data.get("request_id", "")
            msg_type = data.get("type", "")

            # 1. Bulk Requests (Live Streaming Topics)
            if msg_type == "bulk_request":
                bulk_responses = []
                for item in data.get("bulk", []):
                    if item.get("action") == "topic.created":
                        parsed = self._parse_single_topic(item.get("content", {}), include_avatar=False)
                        if parsed:
                            with self.lock:
                                self.live_feed[parsed["Topic ID"]] = parsed
                                
                    bulk_responses.append({"content": {}, "ok": True, "request_id": item.get("request_id"), "type": "response"})
                ws.send(json.dumps({"bulk": bulk_responses, "request_id": req_id, "type": "bulk_response"}))
                return

            # 2. Auth Login
            if req_id.startswith("auth.login"):
                if data.get("ok"):
                    self.is_connected = True
                    basic, stats = parse_profile(data.get("content", {}).get("profile", {}))
                    with self.lock:
                        self.user_basic_info = basic
                        self.user_important_stats = stats
                    
                    self.fetch_feeds(ws)
                    self.start_background_polling(ws)
                    self.login_event.set()
                else:
                    self.is_connected = False
                    self.last_login_error = data.get('content', {}).get('error', 'Unknown Error')
                    self.login_event.set()
                return

            # 3. Pagination & Feed Responses
            if req_id in ["feed.get_live", "feed.personal.get_personal", "feed.get_history", "feed.personal.get_history"]:
                raw_items = self._extract_items_safely(data.get("content"))
                with self.lock:
                    for i in raw_items:
                        if not isinstance(i, dict): continue
                        t = i.get("content") if ("content" in i and isinstance(i.get("content"), dict)) else i
                        parsed = self._parse_single_topic(t, include_avatar=False)
                        if parsed:
                            if "personal" in req_id:
                                self.personal_feed[parsed["Topic ID"]] = parsed
                            else:
                                self.live_feed[parsed["Topic ID"]] = parsed

        except Exception as e:
            self.log_traffic("Error", {"error": str(e), "raw": message})

    def start_background_polling(self, ws):
        def poll():
            save_counter = 0
            while self.is_connected:
                time.sleep(5)  # Poll every 5 seconds for faster updates
                if not self.is_connected: break
                try: 
                    self.fetch_feeds(ws)
                    save_counter += 1
                    # Save data every 60 seconds (12 iterations x 5 seconds)
                    if save_counter >= 12:
                        self.save_data_to_file()
                        save_counter = 0
                except: pass
        threading.Thread(target=poll, daemon=True).start()

    def fetch_history(self, feed_type="live"):
        with self.lock:
            target_feed = self.live_feed if feed_type == "live" else self.personal_feed
            if not target_feed: return
            
            # Sort by actual date to find the absolute oldest topic in memory
            sorted_topics = sorted(target_feed.values(), key=lambda x: x["_raw_created"])
            oldest_id = sorted_topics[0]["Topic ID"]
            
        action = "feed.get" if feed_type == "live" else "feed.personal.get"
        req_id = "feed.get_history" if feed_type == "live" else "feed.personal.get_history"
        
        payload = {
            "action": action,
            "content": {"is_history": True, "direction": "desc", "limit": 20, "last_id": oldest_id},
            "request_id": req_id,
            "type": "request"
        }
        
        if self.ws_app and self.is_connected:
            self.ws_app.send(json.dumps(payload))
            self.log_traffic("Sent", payload)

    def fetch_feeds(self, ws):
        live_payload = {"action": "feed.get", "content": {"is_history": True, "direction": "desc", "limit": 20}, "request_id": "feed.get_live", "type": "request"}
        ws.send(json.dumps(live_payload))
        self.log_traffic("Sent", live_payload)

        personal_payload = {"action": "feed.personal.get", "content": {"direction": "desc", "limit": 20}, "request_id": "feed.personal.get_personal", "type": "request"}
        ws.send(json.dumps(personal_payload))
        self.log_traffic("Sent", personal_payload)

    def get_live_df(self):
        with self.lock:
            df = pd.DataFrame(sorted(self.live_feed.values(), key=lambda x: x["_raw_created"], reverse=True))
            if "_raw_created" in df.columns: df = df.drop(columns=["_raw_created", "Avatar URL"])
            return df

    def get_personal_df(self):
        with self.lock:
            df = pd.DataFrame(sorted(self.personal_feed.values(), key=lambda x: x["_raw_created"], reverse=True))
            if "_raw_created" in df.columns: df = df.drop(columns=["_raw_created", "Avatar URL"])
            return df

    def get_users_with_avatars(self):
        """Get captured users dataframe with avatar images for the Captured Users page"""
        users_df = self.user_db.get_df()
        if users_df.empty:
            return users_df
        
        # Add avatar HTML column for display
        def format_user_row(row):
            avatar_url = row.get("Avatar URL", "")
            name = row.get("Name", "Unknown")
            if avatar_url:
                img_tag = f'<img src="{avatar_url}" width="32" height="32" style="display:inline; vertical-align:middle; margin-right:8px;"/>'
                return f'{img_tag} <b>{name}</b>'
            return f'👤 <b>{name}</b>'
        
        users_df = users_df.copy()
        users_df["User"] = users_df.apply(format_user_row, axis=1)
        return users_df[["User", "User ID", "Age", "Country", "Topics Found"]]

    def save_data_to_file(self, filepath="wakie_data.json"):
        """Save current topics and users to a JSON file"""
        import os
        os.makedirs(os.path.dirname(filepath) if os.path.dirname(filepath) else ".", exist_ok=True)
        
        data = {
            "last_updated": datetime.datetime.now().isoformat(),
            "live_feed": list(self.live_feed.values()),
            "personal_feed": list(self.personal_feed.values()),
            "users": list(self.user_db.users.values())
        }
        with open(filepath, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        return filepath

    def load_data_from_file(self, filepath="wakie_data.json"):
        """Load topics and users from a JSON file"""
        import os
        if not os.path.exists(filepath):
            return False
        try:
            with open(filepath, "r", encoding="utf-8") as f:
                data = json.load(f)
            
            with self.lock:
                for topic in data.get("live_feed", []):
                    self.live_feed[topic["Topic ID"]] = topic
                for topic in data.get("personal_feed", []):
                    self.personal_feed[topic["Topic ID"]] = topic
                for user in data.get("users", []):
                    self.user_db.users[user["User ID"]] = user
            return True
        except Exception:
            return False

    def connect(self, token, udid, payload_str):
        if self.is_connected and self.ws_app: self.ws_app.close()
        try:
            payload = json.loads(payload_str)
            if "content" in payload:
                payload["content"]["auth_token"] = token
                payload["content"]["now"] = datetime.datetime.now().strftime("%Y-%m-%dT%H:%M:%S")
            
            headers = [
                f"X-AUTH-TOKEN: {token}", f"X-UDID: {udid}",
                "User-Agent: Wizdom/6.32.4; Android 11; sdk_gphone_x86",
                "Accept-Encoding: gzip", "Accept-Language: en-US", 
                "Sec-WebSocket-Extensions: permessage-deflate; client_max_window_bits"
            ]
            self.login_event.clear()
            self.last_login_error = ""
            self.is_connected = False
            self.log_counter = 1 # Reset sequence on new connection
            self.traffic_log.clear()
            
            def on_open(ws):
                ws.send(json.dumps(payload))
                self.log_traffic("Sent", payload)
                
            def on_close(ws, c, m):
                self.is_connected = False
                self.log_traffic("System", {"status": "Disconnected"})

            self.ws_app = websocket.WebSocketApp(WSS_URL, header=headers, on_open=on_open, on_message=self.process_message, on_close=on_close)
            threading.Thread(target=self.ws_app.run_forever, kwargs={"ping_interval": 30}, daemon=True).start()
            
            if self.login_event.wait(timeout=5.0):
                return "🟢 Connected & Authenticated!" if self.is_connected else f"❌ Auth Failed: {self.last_login_error}"
            return "⏳ Connecting... (Timed out)"
        except Exception as e: return f"❌ Error: {e}"