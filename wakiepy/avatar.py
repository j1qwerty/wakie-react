# avatar.py
import threading
import pandas as pd

class UserDatabase:
    def __init__(self):
        self.users = {}
        self.lock = threading.Lock()

    def add_user_and_increment_topic(self, author_data):
        if not author_data or not isinstance(author_data, dict): return
        uid = author_data.get("id")
        if not uid: return
            
        with self.lock:
            if uid not in self.users:
                avatar_url = author_data.get("avatar") or ""
                if isinstance(avatar_url, str) and "{size}" in avatar_url:
                    avatar_url = avatar_url.replace("{size}", "80") # Small optimized avatar
                elif not isinstance(avatar_url, str):
                    avatar_url = ""
                
                country_data = author_data.get("country")
                country = country_data.get("title", "Unknown") if isinstance(country_data, dict) else "Unknown"
                    
                self.users[uid] = {
                    "User ID": uid,
                    "Name": author_data.get("name") or "Unknown",
                    "Age": author_data.get("age") or "N/A",
                    "Country": country,
                    "Avatar URL": avatar_url,
                    "Topics Found": 0
                }
            
            # Increment their topic count
            self.users[uid]["Topics Found"] += 1
            
            return self.users[uid]

    def get_user(self, uid):
        with self.lock:
            return self.users.get(uid, {})

    def get_df(self):
        with self.lock:
            if not self.users:
                return pd.DataFrame(columns=["User ID", "Name", "Age", "Country", "Topics Found", "Avatar URL"])
            return pd.DataFrame(list(self.users.values()))