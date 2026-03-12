# database.py
# SQLite database layer for Wakie Tracker
# Stores topics, users, and raw events with timestamps

import sqlite3
import threading
import datetime
import json
import os

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "wakie_tracker.db")

class WakieDB:
    def __init__(self, db_path=DB_PATH):
        self.db_path = db_path
        self.lock = threading.Lock()
        self._init_db()

    def _get_conn(self):
        conn = sqlite3.connect(self.db_path, check_same_thread=False)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA synchronous=NORMAL")
        return conn

    def _init_db(self):
        with self._get_conn() as conn:
            conn.executescript("""
                CREATE TABLE IF NOT EXISTS users (
                    user_id     TEXT PRIMARY KEY,
                    name        TEXT,
                    age         TEXT,
                    country     TEXT,
                    avatar_url  TEXT,
                    topics_found INTEGER DEFAULT 0,
                    first_seen  TEXT,
                    last_seen   TEXT
                );

                CREATE TABLE IF NOT EXISTS topics (
                    topic_id    TEXT PRIMARY KEY,
                    author_id   TEXT,
                    author_name TEXT,
                    avatar_url  TEXT,
                    title       TEXT,
                    likes       INTEGER DEFAULT 0,
                    comments    INTEGER DEFAULT 0,
                    feed_type   TEXT DEFAULT 'live',
                    created_at  TEXT,
                    fetched_at  TEXT,
                    date_day    TEXT
                );

                CREATE TABLE IF NOT EXISTS self_profile (
                    user_id     TEXT PRIMARY KEY,
                    name        TEXT,
                    age         TEXT,
                    gender      TEXT,
                    country     TEXT,
                    about       TEXT,
                    avatar_url  TEXT,
                    stats       TEXT, -- JSON blob
                    last_updated TEXT
                );

                CREATE TABLE IF NOT EXISTS visitors (
                    user_id     TEXT PRIMARY KEY,
                    name        TEXT,
                    avatar_url  TEXT,
                    country     TEXT,
                    last_seen   TEXT
                );

                CREATE TABLE IF NOT EXISTS app_accounts (
                    token       TEXT PRIMARY KEY,
                    udid        TEXT,
                    user_id     TEXT,
                    name        TEXT,
                    avatar_url  TEXT,
                    last_used   TEXT
                );

                CREATE TABLE IF NOT EXISTS settings (
                    key         TEXT PRIMARY KEY,
                    value       TEXT
                );

                CREATE TABLE IF NOT EXISTS events_raw (
                    id          INTEGER PRIMARY KEY AUTOINCREMENT,
                    direction   TEXT,
                    action      TEXT,
                    payload     TEXT,
                    ts          TEXT
                );

                CREATE TABLE IF NOT EXISTS chats (
                    topic_id      TEXT PRIMARY KEY,
                    other_user_id TEXT,
                    other_name    TEXT,
                    avatar_url    TEXT,
                    last_message  TEXT,
                    unread_count  INTEGER DEFAULT 0,
                    updated_at    TEXT
                );

                CREATE TABLE IF NOT EXISTS chat_messages (
                    message_id    TEXT PRIMARY KEY,
                    topic_id      TEXT,
                    author_id     TEXT,
                    text          TEXT,
                    created_at    TEXT,
                    created_ts    INTEGER
                );

                CREATE INDEX IF NOT EXISTS idx_topics_created ON topics(created_at DESC);
                CREATE INDEX IF NOT EXISTS idx_topics_feed    ON topics(feed_type);
                CREATE INDEX IF NOT EXISTS idx_topics_author  ON topics(author_id);
                CREATE INDEX IF NOT EXISTS idx_topics_day     ON topics(date_day);
                CREATE INDEX IF NOT EXISTS idx_users_seen     ON users(last_seen DESC);
                CREATE INDEX IF NOT EXISTS idx_visitors_seen  ON visitors(last_seen DESC);
                CREATE INDEX IF NOT EXISTS idx_visitors_seen  ON visitors(last_seen DESC);
                CREATE INDEX IF NOT EXISTS idx_accounts_used  ON app_accounts(last_used DESC);
                CREATE INDEX IF NOT EXISTS idx_chats_updated  ON chats(updated_at DESC);
                CREATE INDEX IF NOT EXISTS idx_messages_topic ON chat_messages(topic_id, created_ts DESC);
            """)
            
            # Seed initial users
            conn.execute("""
                INSERT OR IGNORE INTO app_accounts (token, udid, name, avatar_url, last_used)
                VALUES 
                ('04b068019bef049f57a86ddd766ca523efa06243b48cc2f69df23c29dd4a1f3f', '062123a9-a0f2-3874-89a8-61ed044b7921', 'User 1 (Primary)', '', strftime('%Y-%m-%dT%H:%M:%S', 'now')),
                ('fb472cb0e639d204edba115f7781ee42130c4f19416724be9aec1ecfbdc2428f', '32d84b6d96fa6822-32d84b6d96fa6822-32d84b6d96fa6822', 'User 2 (HAR Capture)', '', strftime('%Y-%m-%dT%H:%M:%S', 'now'))
            """)

    # ─────────────────────────── APP ACCOUNTS ───────────────────────────
    def upsert_app_account(self, token, udid, user_id, name, avatar_url):
        now = datetime.datetime.utcnow().isoformat()
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO app_accounts(token, udid, user_id, name, avatar_url, last_used)
                    VALUES(?,?,?,?,?,?)
                    ON CONFLICT(token) DO UPDATE SET
                        udid=excluded.udid, user_id=excluded.user_id,
                        name=excluded.name, avatar_url=excluded.avatar_url,
                        last_used=excluded.last_used
                """, (token, udid, user_id, name, avatar_url, now))

    def get_app_accounts(self):
        with self._get_conn() as conn:
            rows = conn.execute("SELECT * FROM app_accounts ORDER BY last_used DESC").fetchall()
        return [dict(r) for r in rows]

    # ─────────────────────────── USERS ───────────────────────────

    def upsert_user(self, user_id, name, age, country, avatar_url):
        now = datetime.datetime.utcnow().isoformat()
        with self.lock:
            with self._get_conn() as conn:
                existing = conn.execute(
                    "SELECT topics_found FROM users WHERE user_id=?", (user_id,)
                ).fetchone()
                
                if existing:
                    new_count = existing["topics_found"] + 1
                    conn.execute(
                        "UPDATE users SET name=?, age=?, country=?, avatar_url=?, last_seen=?, topics_found=? WHERE user_id=?",
                        (name, age, country, avatar_url, now, new_count, user_id)
                    )
                    return new_count
                else:
                    conn.execute(
                        "INSERT INTO users(user_id, name, age, country, avatar_url, topics_found, first_seen, last_seen) VALUES(?,?,?,?,?,1,?,?)",
                        (user_id, name, age, country, avatar_url, now, now)
                    )
                    return 1

    def increment_user_topics(self, user_id):
        with self.lock:
            with self._get_conn() as conn:
                conn.execute(
                    "UPDATE users SET topics_found = topics_found + 1 WHERE user_id=?",
                    (user_id,)
                )
                row = conn.execute(
                    "SELECT topics_found FROM users WHERE user_id=?", (user_id,)
                ).fetchone()
                return row["topics_found"] if row else 1

    def get_all_users(self):
        with self._get_conn() as conn:
            rows = conn.execute(
                "SELECT * FROM users ORDER BY last_seen DESC"
            ).fetchall()
        return [dict(r) for r in rows]

    def get_users_count(self):
        with self._get_conn() as conn:
            return conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]

    # ─────────────────────────── TOPICS ───────────────────────────

    def upsert_topic(self, topic_id, author_id, author_name, avatar_url,
                     title, likes, comments, feed_type, created_at):
        now = datetime.datetime.utcnow().isoformat()
        day = str(created_at or now)[:10]  # YYYY-MM-DD
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO topics(topic_id, author_id, author_name, avatar_url,
                                       title, likes, comments, feed_type, created_at, fetched_at, date_day)
                    VALUES(?,?,?,?,?,?,?,?,?,?,?)
                    ON CONFLICT(topic_id) DO UPDATE SET
                        author_name = excluded.author_name,
                        avatar_url = excluded.avatar_url,
                        title      = excluded.title,
                        likes      = excluded.likes,
                        comments   = excluded.comments,
                        fetched_at = excluded.fetched_at,
                        feed_type = CASE 
                            WHEN topics.feed_type = 'my' THEN 'my'
                            WHEN topics.feed_type = 'personal' AND excluded.feed_type != 'my' THEN 'personal'
                            ELSE excluded.feed_type 
                        END
                """, (topic_id, author_id, author_name, avatar_url,
                      title, likes, comments, feed_type, created_at, now, day))

    def get_topics(self, feed_type=None, limit=100, offset=0, user_id=None, search=None):
        """Fetch topics with optional filters. Returns newest-first."""
        conditions = []
        params = []

        if feed_type and feed_type != "all":
            conditions.append("feed_type=?")
            params.append(feed_type)

        if user_id:
            conditions.append("author_id=?")
            params.append(user_id)

        if search:
            conditions.append("(author_name LIKE ? OR title LIKE ?)")
            params.extend([f"%{search}%", f"%{search}%"])

        where = ("WHERE " + " AND ".join(conditions)) if conditions else ""
        params.extend([limit, offset])

        with self._get_conn() as conn:
            rows = conn.execute(
                f"""
                SELECT topics.*, users.topics_found as author_topics
                FROM topics
                LEFT JOIN users ON topics.author_id = users.user_id
                {where}
                ORDER BY created_at DESC
                LIMIT ? OFFSET ?
                """,
                params
            ).fetchall()
        return [dict(r) for r in rows]

    def get_topics_count(self, feed_type=None):
        cond = "WHERE feed_type=?" if feed_type else ""
        params = [feed_type] if feed_type else []
        with self._get_conn() as conn:
            return conn.execute(f"SELECT COUNT(*) FROM topics {cond}", params).fetchone()[0]

    def get_oldest_topic_id(self, feed_type="live"):
        with self._get_conn() as conn:
            row = conn.execute(
                "SELECT topic_id FROM topics WHERE feed_type=? ORDER BY created_at ASC LIMIT 1",
                (feed_type,)
            ).fetchone()
        return row["topic_id"] if row else None

    def get_newest_topic_id(self, feed_type="live"):
        with self._get_conn() as conn:
            row = conn.execute(
                "SELECT topic_id FROM topics WHERE feed_type=? ORDER BY created_at DESC LIMIT 1",
                (feed_type,)
            ).fetchone()
        return row["topic_id"] if row else None

    # ─────────────────────────── CHATS & MESSAGES ───────────────────────────

    def upsert_chat(self, topic_id, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at):
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO chats(topic_id, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at)
                    VALUES(?,?,?,?,?,?,?)
                    ON CONFLICT(topic_id) DO UPDATE SET
                        other_user_id=excluded.other_user_id,
                        other_name=excluded.other_name,
                        avatar_url=excluded.avatar_url,
                        last_message=excluded.last_message,
                        unread_count=excluded.unread_count,
                        updated_at=excluded.updated_at
                """, (topic_id, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at))

    def get_chats(self, limit=100, offset=0):
        with self._get_conn() as conn:
            rows = conn.execute("SELECT * FROM chats ORDER BY updated_at DESC LIMIT ? OFFSET ?", (limit, offset)).fetchall()
        return [dict(r) for r in rows]

    def get_chats_count(self):
        with self._get_conn() as conn:
            return conn.execute("SELECT COUNT(*) FROM chats").fetchone()[0]

    def upsert_chat_message(self, message_id, topic_id, author_id, text, created_at, created_ts):
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO chat_messages(message_id, topic_id, author_id, text, created_at, created_ts)
                    VALUES(?,?,?,?,?,?)
                    ON CONFLICT(message_id) DO UPDATE SET
                        text=excluded.text,
                        updated_at=excluded.created_at
                        -- Ignore if already there
                """, (message_id, topic_id, author_id, text, created_at, created_ts))

    def get_chat_messages(self, topic_id, limit=50, offset=0):
        with self._get_conn() as conn:
            rows = conn.execute("""
                SELECT * FROM chat_messages 
                WHERE topic_id = ? 
                ORDER BY created_ts DESC 
                LIMIT ? OFFSET ?
            """, (topic_id, limit, offset)).fetchall()
        return [dict(r) for r in rows]

    # ─────────────────────────── EVENTS ───────────────────────────

    def log_event(self, direction, action, payload_dict):
        ts = datetime.datetime.utcnow().isoformat()
        try:
            payload_str = json.dumps(payload_dict, ensure_ascii=False)
        except Exception:
            payload_str = str(payload_dict)
        with self.lock:
            with self._get_conn() as conn:
                conn.execute(
                    "INSERT INTO events_raw(direction, action, payload, ts) VALUES(?,?,?,?)",
                    (direction, action, payload_str, ts)
                )

    # ─────────────────────────── SELF PROFILE ───────────────────────────

    def upsert_self_profile(self, user_id, name, age, gender, country, about, avatar_url, stats_dict):
        now = datetime.datetime.utcnow().isoformat()
        stats_json = json.dumps(stats_dict)
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO self_profile(user_id, name, age, gender, country, about, avatar_url, stats, last_updated)
                    VALUES(?,?,?,?,?,?,?,?,?)
                    ON CONFLICT(user_id) DO UPDATE SET
                        name=excluded.name, age=excluded.age, gender=excluded.gender,
                        country=excluded.country, about=excluded.about, avatar_url=excluded.avatar_url,
                        stats=excluded.stats, last_updated=excluded.last_updated
                """, (user_id, name, age, gender, country, about, avatar_url, stats_json, now))

    def get_self_profile(self):
        with self._get_conn() as conn:
            row = conn.execute("SELECT * FROM self_profile ORDER BY last_updated DESC LIMIT 1").fetchone()
            if row:
                d = dict(row)
                d["stats"] = json.loads(d["stats"])
                return d
        return None

    # ─────────────────────────── VISITORS ───────────────────────────

    def upsert_visitor(self, user_id, name, avatar_url, country, last_seen):
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO visitors(user_id, name, avatar_url, country, last_seen)
                    VALUES(?,?,?,?,?)
                    ON CONFLICT(user_id) DO UPDATE SET
                        name=excluded.name, avatar_url=excluded.avatar_url,
                        country=excluded.country, last_seen=excluded.last_seen
                """, (user_id, name, avatar_url, country, last_seen))

    def get_visitors(self, limit=50):
        with self._get_conn() as conn:
            rows = conn.execute("SELECT * FROM visitors ORDER BY last_seen DESC LIMIT ?", (limit,)).fetchall()
        return [dict(r) for r in rows]

    # ─────────────────────────── SETTINGS ───────────────────────────

    def set_setting(self, key, value):
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("INSERT OR REPLACE INTO settings(key, value) VALUES(?,?)", (key, value))

    def get_setting(self, key, default=None):
        with self._get_conn() as conn:
            row = conn.execute("SELECT value FROM settings WHERE key=?", (key,)).fetchone()
            return row["value"] if row else default

    def get_all_settings(self):
        with self._get_conn() as conn:
            rows = conn.execute("SELECT * FROM settings").fetchall()
        return {r["key"]: r["value"] for r in rows}

    def get_stats(self):
        with self._get_conn() as conn:
            total_topics = conn.execute("SELECT COUNT(*) FROM topics").fetchone()[0]
            live_count   = conn.execute("SELECT COUNT(*) FROM topics WHERE feed_type='live'").fetchone()[0]
            pers_count   = conn.execute("SELECT COUNT(*) FROM topics WHERE feed_type='personal'").fetchone()[0]
            my_count     = conn.execute("SELECT COUNT(*) FROM topics WHERE feed_type='my'").fetchone()[0]
            users_count  = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
            visitor_count = conn.execute("SELECT COUNT(*) FROM visitors").fetchone()[0]
        return {
            "total_topics": total_topics,
            "live_topics":  live_count,
            "personal_topics": pers_count,
            "my_topics": my_count,
            "users_count": users_count,
            "stored_visitors": visitor_count
        }
