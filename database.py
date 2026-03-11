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

                CREATE INDEX IF NOT EXISTS idx_topics_created ON topics(created_at DESC);
                CREATE INDEX IF NOT EXISTS idx_topics_feed    ON topics(feed_type);
                CREATE INDEX IF NOT EXISTS idx_topics_author  ON topics(author_id);
                CREATE INDEX IF NOT EXISTS idx_topics_day     ON topics(date_day);
                CREATE INDEX IF NOT EXISTS idx_users_seen     ON users(last_seen DESC);
                CREATE INDEX IF NOT EXISTS idx_visitors_seen  ON visitors(last_seen DESC);
            """)

    # ─────────────────────────── USERS ───────────────────────────

    def upsert_user(self, user_id, name, age, country, avatar_url):
        now = datetime.datetime.utcnow().isoformat()
        with self.lock:
            with self._get_conn() as conn:
                existing = conn.execute(
                    "SELECT topics_found, first_seen FROM users WHERE user_id=?", (user_id,)
                ).fetchone()
                if existing:
                    conn.execute(
                        "UPDATE users SET name=?, age=?, country=?, avatar_url=?, last_seen=? WHERE user_id=?",
                        (name, age, country, avatar_url, now, user_id)
                    )
                    return existing["topics_found"]
                else:
                    conn.execute(
                        "INSERT INTO users(user_id, name, age, country, avatar_url, topics_found, first_seen, last_seen) VALUES(?,?,?,?,?,0,?,?)",
                        (user_id, name, age, country, avatar_url, now, now)
                    )
                    return 0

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
        day = (str(created_at) if created_at else now)[:10]  # YYYY-MM-DD
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO topics(topic_id, author_id, author_name, avatar_url,
                                       title, likes, comments, feed_type, created_at, fetched_at, date_day)
                    VALUES(?,?,?,?,?,?,?,?,?,?,?)
                    ON CONFLICT(topic_id) DO UPDATE SET
                        likes      = excluded.likes,
                        comments   = excluded.comments,
                        fetched_at = excluded.fetched_at,
                        feed_type  = CASE WHEN topics.feed_type='personal' THEN 'personal' ELSE excluded.feed_type END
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
                f"SELECT * FROM topics {where} ORDER BY created_at DESC LIMIT ? OFFSET ?",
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
            users_count  = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
            visitor_count = conn.execute("SELECT COUNT(*) FROM visitors").fetchone()[0]
        return {
            "total_topics": total_topics,
            "live_topics":  live_count,
            "personal_topics": pers_count,
            "users_count": users_count,
            "stored_visitors": visitor_count
        }
