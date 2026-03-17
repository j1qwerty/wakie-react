# database.py
# SQLite database layer for Wakie Tracker
# Stores topics, users, and raw events with timestamps

import sqlite3
import threading
import datetime
import json
import os
import re
import requests

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "wakie_tracker.db")
PUBLIC_AVATAR_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "wakie-ui", "public", "avatars")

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

                CREATE TABLE IF NOT EXISTS users (
                    user_id     TEXT,
                    account_token TEXT NOT NULL,
                    name        TEXT,
                    age         TEXT,
                    country     TEXT,
                    avatar_url  TEXT,
                    avatar_path TEXT,
                    avatar_source_url TEXT,
                    topics_found INTEGER DEFAULT 0,
                    first_seen  TEXT,
                    last_seen   TEXT,
                    PRIMARY KEY (user_id, account_token)
                );

                CREATE TABLE IF NOT EXISTS topics (
                    topic_id    TEXT,
                    account_token TEXT NOT NULL,
                    author_id   TEXT,
                    author_name TEXT,
                    avatar_url  TEXT,
                    title       TEXT,
                    likes       INTEGER DEFAULT 0,
                    comments    INTEGER DEFAULT 0,
                    feed_type   TEXT DEFAULT 'live',
                    created_at  TEXT,
                    fetched_at  TEXT,
                    date_day    TEXT,
                    PRIMARY KEY (topic_id, account_token)
                );

                CREATE TABLE IF NOT EXISTS self_profile (
                    user_id     TEXT,
                    account_token TEXT NOT NULL,
                    name        TEXT,
                    age         TEXT,
                    gender      TEXT,
                    country     TEXT,
                    about       TEXT,
                    avatar_url  TEXT,
                    stats       TEXT, -- JSON blob
                    last_updated TEXT,
                    PRIMARY KEY (user_id, account_token)
                );

                CREATE TABLE IF NOT EXISTS visitors (
                    user_id     TEXT,
                    account_token TEXT NOT NULL,
                    name        TEXT,
                    avatar_url  TEXT,
                    country     TEXT,
                    last_seen   TEXT,
                    PRIMARY KEY (user_id, account_token)
                );

                CREATE TABLE IF NOT EXISTS user_avatars (
                    user_id      TEXT,
                    account_token TEXT NOT NULL,
                    avatar_path  TEXT,
                    first_seen   TEXT,
                    last_seen    TEXT,
                    PRIMARY KEY (user_id, account_token, avatar_path)
                );

                CREATE TABLE IF NOT EXISTS chats (
                    topic_id      TEXT,
                    account_token TEXT NOT NULL,
                    other_user_id TEXT,
                    other_name    TEXT,
                    avatar_url    TEXT,
                    last_message  TEXT,
                    unread_count  INTEGER DEFAULT 0,
                    updated_at    TEXT,
                    PRIMARY KEY (topic_id, account_token)
                );

                CREATE TABLE IF NOT EXISTS chat_messages (
                    message_id    TEXT,
                    account_token TEXT NOT NULL,
                    topic_id      TEXT,
                    author_id     TEXT,
                    text          TEXT,
                    created_at    TEXT,
                    created_ts    INTEGER,
                    PRIMARY KEY (message_id, account_token)
                );
            """)

            default_account_token = self._resolve_default_account_token(conn)
            self._migrate_legacy_tables(conn, default_account_token)

            conn.executescript("""
                CREATE INDEX IF NOT EXISTS idx_topics_created ON topics(account_token, created_at DESC);
                CREATE INDEX IF NOT EXISTS idx_topics_feed    ON topics(account_token, feed_type);
                CREATE INDEX IF NOT EXISTS idx_topics_author  ON topics(account_token, author_id);
                CREATE INDEX IF NOT EXISTS idx_topics_day     ON topics(account_token, date_day);
                CREATE INDEX IF NOT EXISTS idx_users_seen     ON users(account_token, last_seen DESC);
                CREATE INDEX IF NOT EXISTS idx_visitors_seen  ON visitors(account_token, last_seen DESC);
                CREATE INDEX IF NOT EXISTS idx_user_avatars_seen ON user_avatars(account_token, user_id, last_seen DESC);
                CREATE INDEX IF NOT EXISTS idx_accounts_used  ON app_accounts(last_used DESC);
                CREATE INDEX IF NOT EXISTS idx_chats_updated  ON chats(account_token, updated_at DESC);
                CREATE INDEX IF NOT EXISTS idx_messages_topic ON chat_messages(account_token, topic_id, created_ts DESC);
            """)
            
            # Seed initial users
            conn.execute("""
                INSERT OR IGNORE INTO app_accounts (token, udid, name, avatar_url, last_used)
                VALUES 
                ('04b068019bef049f57a86ddd766ca523efa06243b48cc2f69df23c29dd4a1f3f', '062123a9-a0f2-3874-89a8-61ed044b7921', 'User 1 (Primary)', '', strftime('%Y-%m-%dT%H:%M:%S', 'now')),
                ('fb472cb0e639d204edba115f7781ee42130c4f19416724be9aec1ecfbdc2428f', '32d84b6d96fa6822-32d84b6d96fa6822-32d84b6d96fa6822', 'User 2 (HAR Capture)', '', strftime('%Y-%m-%dT%H:%M:%S', 'now'))
            """)

    def _table_has_column(self, conn, table, column):
        rows = conn.execute(f"PRAGMA table_info({table})").fetchall()
        return any(r["name"] == column for r in rows)

    def _table_exists(self, conn, table):
        row = conn.execute(
            "SELECT name FROM sqlite_master WHERE type='table' AND name=?",
            (table,)
        ).fetchone()
        return row is not None

    def _resolve_default_account_token(self, conn):
        token = None
        if self._table_exists(conn, "settings"):
            row = conn.execute(
                "SELECT value FROM settings WHERE key='active_account_token'"
            ).fetchone()
            token = row["value"] if row else None
            if token == "":
                token = None
        if not token and self._table_exists(conn, "app_accounts"):
            row = conn.execute(
                "SELECT token FROM app_accounts ORDER BY last_used DESC LIMIT 1"
            ).fetchone()
            token = row["token"] if row else None
        return token or "legacy"

    def _migrate_legacy_tables(self, conn, default_account_token):
        if self._table_exists(conn, "users"):
            if not self._table_has_column(conn, "users", "avatar_path"):
                conn.execute("ALTER TABLE users ADD COLUMN avatar_path TEXT")
            if not self._table_has_column(conn, "users", "avatar_source_url"):
                conn.execute("ALTER TABLE users ADD COLUMN avatar_source_url TEXT")

        if self._table_exists(conn, "user_avatars") and self._table_has_column(conn, "user_avatars", "avatar_url") and not self._table_has_column(conn, "user_avatars", "avatar_path"):
            conn.execute("ALTER TABLE user_avatars ADD COLUMN avatar_path TEXT")
            conn.execute("UPDATE user_avatars SET avatar_path=avatar_url WHERE avatar_path IS NULL")

        if self._table_exists(conn, "topics") and not self._table_has_column(conn, "topics", "account_token"):
            conn.executescript("""
                CREATE TABLE topics_new (
                    topic_id    TEXT,
                    account_token TEXT NOT NULL,
                    author_id   TEXT,
                    author_name TEXT,
                    avatar_url  TEXT,
                    title       TEXT,
                    likes       INTEGER DEFAULT 0,
                    comments    INTEGER DEFAULT 0,
                    feed_type   TEXT DEFAULT 'live',
                    created_at  TEXT,
                    fetched_at  TEXT,
                    date_day    TEXT,
                    PRIMARY KEY (topic_id, account_token)
                );
            """)
            conn.execute("""
                INSERT INTO topics_new
                (topic_id, account_token, author_id, author_name, avatar_url, title, likes, comments, feed_type, created_at, fetched_at, date_day)
                SELECT topic_id, ?, author_id, author_name, avatar_url, title, likes, comments, feed_type, created_at, fetched_at, date_day
                FROM topics
            """, (default_account_token,))
            conn.executescript("""
                DROP TABLE topics;
                ALTER TABLE topics_new RENAME TO topics;
            """)

        if self._table_exists(conn, "users") and not self._table_has_column(conn, "users", "account_token"):
            conn.executescript("""
                CREATE TABLE users_new (
                    user_id     TEXT,
                    account_token TEXT NOT NULL,
                    name        TEXT,
                    age         TEXT,
                    country     TEXT,
                    avatar_url  TEXT,
                    topics_found INTEGER DEFAULT 0,
                    first_seen  TEXT,
                    last_seen   TEXT,
                    PRIMARY KEY (user_id, account_token)
                );
            """)
            conn.execute("""
                INSERT INTO users_new
                (user_id, account_token, name, age, country, avatar_url, topics_found, first_seen, last_seen)
                SELECT user_id, ?, name, age, country, avatar_url, topics_found, first_seen, last_seen
                FROM users
            """, (default_account_token,))
            conn.executescript("""
                DROP TABLE users;
                ALTER TABLE users_new RENAME TO users;
            """)

        if self._table_exists(conn, "self_profile") and not self._table_has_column(conn, "self_profile", "account_token"):
            conn.executescript("""
                CREATE TABLE self_profile_new (
                    user_id     TEXT,
                    account_token TEXT NOT NULL,
                    name        TEXT,
                    age         TEXT,
                    gender      TEXT,
                    country     TEXT,
                    about       TEXT,
                    avatar_url  TEXT,
                    stats       TEXT,
                    last_updated TEXT,
                    PRIMARY KEY (user_id, account_token)
                );
            """)
            conn.execute("""
                INSERT INTO self_profile_new
                (user_id, account_token, name, age, gender, country, about, avatar_url, stats, last_updated)
                SELECT user_id, ?, name, age, gender, country, about, avatar_url, stats, last_updated
                FROM self_profile
            """, (default_account_token,))
            conn.executescript("""
                DROP TABLE self_profile;
                ALTER TABLE self_profile_new RENAME TO self_profile;
            """)

        if self._table_exists(conn, "visitors") and not self._table_has_column(conn, "visitors", "account_token"):
            conn.executescript("""
                CREATE TABLE visitors_new (
                    user_id     TEXT,
                    account_token TEXT NOT NULL,
                    name        TEXT,
                    avatar_url  TEXT,
                    country     TEXT,
                    last_seen   TEXT,
                    PRIMARY KEY (user_id, account_token)
                );
            """)
            conn.execute("""
                INSERT INTO visitors_new
                (user_id, account_token, name, avatar_url, country, last_seen)
                SELECT user_id, ?, name, avatar_url, country, last_seen
                FROM visitors
            """, (default_account_token,))
            conn.executescript("""
                DROP TABLE visitors;
                ALTER TABLE visitors_new RENAME TO visitors;
            """)

        if self._table_exists(conn, "chats") and not self._table_has_column(conn, "chats", "account_token"):
            conn.executescript("""
                CREATE TABLE chats_new (
                    topic_id      TEXT,
                    account_token TEXT NOT NULL,
                    other_user_id TEXT,
                    other_name    TEXT,
                    avatar_url    TEXT,
                    last_message  TEXT,
                    unread_count  INTEGER DEFAULT 0,
                    updated_at    TEXT,
                    PRIMARY KEY (topic_id, account_token)
                );
            """)
            conn.execute("""
                INSERT INTO chats_new
                (topic_id, account_token, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at)
                SELECT topic_id, ?, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at
                FROM chats
            """, (default_account_token,))
            conn.executescript("""
                DROP TABLE chats;
                ALTER TABLE chats_new RENAME TO chats;
            """)

        if self._table_exists(conn, "chat_messages") and not self._table_has_column(conn, "chat_messages", "account_token"):
            conn.executescript("""
                CREATE TABLE chat_messages_new (
                    message_id    TEXT,
                    account_token TEXT NOT NULL,
                    topic_id      TEXT,
                    author_id     TEXT,
                    text          TEXT,
                    created_at    TEXT,
                    created_ts    INTEGER,
                    PRIMARY KEY (message_id, account_token)
                );
            """)
            conn.execute("""
                INSERT INTO chat_messages_new
                (message_id, account_token, topic_id, author_id, text, created_at, created_ts)
                SELECT message_id, ?, topic_id, author_id, text, created_at, created_ts
                FROM chat_messages
            """, (default_account_token,))
            conn.executescript("""
                DROP TABLE chat_messages;
                ALTER TABLE chat_messages_new RENAME TO chat_messages;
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

    def upsert_user(self, account_token, user_id, name, age, country, avatar_url):
        now = datetime.datetime.utcnow().isoformat()
        if not account_token or not user_id:
            return 0
        avatar_path = None
        avatar_source_url = None
        if avatar_url:
            if avatar_url.startswith("/avatars/"):
                avatar_path = avatar_url
            elif avatar_url.startswith("http"):
                avatar_source_url = avatar_url
        with self.lock:
            with self._get_conn() as conn:
                existing = conn.execute(
                    "SELECT topics_found, avatar_url, avatar_path, avatar_source_url FROM users WHERE user_id=? AND account_token=?",
                    (user_id, account_token)
                ).fetchone()
                
                if existing:
                    new_count = existing["topics_found"] + 1
                    resolved_path = existing["avatar_path"]
                    resolved_source = existing["avatar_source_url"]
                    if avatar_source_url and avatar_source_url != resolved_source:
                        resolved_path = self._download_avatar(account_token, user_id, name, avatar_source_url)
                        resolved_source = avatar_source_url
                        self._record_user_avatar(conn, account_token, user_id, resolved_path, now)
                    elif avatar_path and avatar_path != resolved_path:
                        resolved_path = avatar_path
                        resolved_source = resolved_source
                        self._record_user_avatar(conn, account_token, user_id, resolved_path, now)
                    conn.execute(
                        "UPDATE users SET name=?, age=?, country=?, avatar_url=?, avatar_path=?, avatar_source_url=?, last_seen=?, topics_found=? WHERE user_id=? AND account_token=?",
                        (name, age, country, resolved_path or existing["avatar_url"], resolved_path, resolved_source, now, new_count, user_id, account_token)
                    )
                    return new_count
                else:
                    resolved_path = None
                    resolved_source = None
                    if avatar_source_url:
                        resolved_path = self._download_avatar(account_token, user_id, name, avatar_source_url)
                        resolved_source = avatar_source_url
                    elif avatar_path:
                        resolved_path = avatar_path
                    conn.execute(
                        "INSERT INTO users(user_id, account_token, name, age, country, avatar_url, avatar_path, avatar_source_url, topics_found, first_seen, last_seen) VALUES(?,?,?,?,?,?,?,?,1,?,?)",
                        (user_id, account_token, name, age, country, resolved_path or avatar_url, resolved_path, resolved_source, now, now)
                    )
                    if resolved_path:
                        self._record_user_avatar(conn, account_token, user_id, resolved_path, now)
                    return 1

    def _record_user_avatar(self, conn, account_token, user_id, avatar_path, ts):
        if not avatar_path:
            return
        conn.execute("""
            INSERT INTO user_avatars(user_id, account_token, avatar_path, first_seen, last_seen)
            VALUES(?,?,?,?,?)
            ON CONFLICT(user_id, account_token, avatar_path) DO UPDATE SET
                last_seen=excluded.last_seen
        """, (user_id, account_token, avatar_path, ts, ts))

    def _safe_name(self, name):
        base = re.sub(r"[^a-zA-Z0-9_-]+", "_", (name or "user")).strip("_")
        return base[:40] if base else "user"

    def _download_avatar(self, account_token, user_id, name, source_url):
        if not source_url:
            return None
        try:
            os.makedirs(PUBLIC_AVATAR_DIR, exist_ok=True)
            size_url = source_url.replace("{size}", "304")
            ts = datetime.datetime.utcnow().strftime("%Y%m%dT%H%M%S")
            safe_name = self._safe_name(name)
            filename = f"{safe_name}_{user_id}_{ts}.jpg"
            filepath = os.path.join(PUBLIC_AVATAR_DIR, filename)
            r = requests.get(size_url, timeout=6)
            if r.status_code == 200:
                with open(filepath, "wb") as f:
                    f.write(r.content)
                return f"/avatars/{filename}"
        except Exception:
            return None
        return None

    def increment_user_topics(self, account_token, user_id):
        with self.lock:
            with self._get_conn() as conn:
                conn.execute(
                    "UPDATE users SET topics_found = topics_found + 1 WHERE user_id=? AND account_token=?",
                    (user_id, account_token)
                )
                row = conn.execute(
                    "SELECT topics_found FROM users WHERE user_id=? AND account_token=?",
                    (user_id, account_token)
                ).fetchone()
                return row["topics_found"] if row else 1

    def get_all_users(self, account_token):
        if not account_token:
            return []
        with self._get_conn() as conn:
            rows = conn.execute(
                "SELECT * FROM users WHERE account_token=? ORDER BY last_seen DESC",
                (account_token,)
            ).fetchall()
        return [dict(r) for r in rows]

    def get_users_count(self, account_token):
        if not account_token:
            return 0
        with self._get_conn() as conn:
            return conn.execute("SELECT COUNT(*) FROM users WHERE account_token=?", (account_token,)).fetchone()[0]

    def get_user_by_id(self, account_token, user_id):
        if not account_token or not user_id:
            return None
        with self._get_conn() as conn:
            row = conn.execute(
                "SELECT * FROM users WHERE account_token=? AND user_id=?",
                (account_token, user_id)
            ).fetchone()
        return dict(row) if row else None

    def get_user_avatar_history(self, account_token, user_id):
        if not account_token or not user_id:
            return []
        with self._get_conn() as conn:
            rows = conn.execute(
                """
                SELECT avatar_path, first_seen, last_seen
                FROM user_avatars
                WHERE account_token=? AND user_id=?
                ORDER BY last_seen DESC
                """,
                (account_token, user_id)
            ).fetchall()
        return [dict(r) for r in rows]

    # ─────────────────────────── TOPICS ───────────────────────────

    def upsert_topic(self, account_token, topic_id, author_id, author_name, avatar_url,
                     title, likes, comments, feed_type, created_at):
        now = datetime.datetime.utcnow().isoformat()
        if not account_token or not topic_id:
            return
        day = str(created_at or now)[:10]  # YYYY-MM-DD
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO topics(topic_id, account_token, author_id, author_name, avatar_url,
                                       title, likes, comments, feed_type, created_at, fetched_at, date_day)
                    VALUES(?,?,?,?,?,?,?,?,?,?,?,?)
                    ON CONFLICT(topic_id, account_token) DO UPDATE SET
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
                """, (topic_id, account_token, author_id, author_name, avatar_url,
                      title, likes, comments, feed_type, created_at, now, day))

    def get_topics(self, account_token, feed_type=None, limit=100, offset=0, user_id=None, search=None):
        """Fetch topics with optional filters. Returns newest-first."""
        if not account_token:
            return []
        conditions = []
        params = []

        conditions.append("topics.account_token=?")
        params.append(account_token)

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
                LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
                {where}
                ORDER BY COALESCE(created_at, fetched_at) DESC
                LIMIT ? OFFSET ?
                """,
                params
            ).fetchall()
        return [dict(r) for r in rows]

    def get_topics_before(self, account_token, before_id, feed_type=None, limit=100, user_id=None, search=None):
        if not account_token or not before_id:
            return []
        conditions = ["topics.account_token=?"]
        params = [account_token]

        if feed_type and feed_type != "all":
            conditions.append("feed_type=?")
            params.append(feed_type)

        if user_id:
            conditions.append("author_id=?")
            params.append(user_id)

        if search:
            conditions.append("(author_name LIKE ? OR title LIKE ?)")
            params.extend([f"%{search}%", f"%{search}%"])

        params.extend([before_id, account_token, limit])
        where = ("WHERE " + " AND ".join(conditions)) if conditions else ""

        with self._get_conn() as conn:
            rows = conn.execute(
                f"""
                SELECT topics.*, users.topics_found as author_topics
                FROM topics
                LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
                {where}
                  AND COALESCE(created_at, fetched_at) < (
                      SELECT COALESCE(created_at, fetched_at)
                      FROM topics
                      WHERE topic_id=? AND account_token=?
                  )
                ORDER BY COALESCE(created_at, fetched_at) DESC
                LIMIT ?
                """,
                params
            ).fetchall()
        return [dict(r) for r in rows]

    def get_topics_count(self, account_token, feed_type=None, user_id=None, search=None):
        if not account_token:
            return 0
        conditions = ["account_token=?"]
        params = [account_token]
        if feed_type and feed_type != "all":
            conditions.append("feed_type=?")
            params.append(feed_type)
        if user_id:
            conditions.append("author_id=?")
            params.append(user_id)
        if search:
            conditions.append("(author_name LIKE ? OR title LIKE ?)")
            params.extend([f"%{search}%", f"%{search}%"])
        cond = "WHERE " + " AND ".join(conditions) if conditions else ""
        with self._get_conn() as conn:
            return conn.execute(f"SELECT COUNT(*) FROM topics {cond}", params).fetchone()[0]

    def get_oldest_topic_id(self, account_token, feed_type="live"):
        if not account_token:
            return None
        with self._get_conn() as conn:
            row = conn.execute(
                "SELECT topic_id FROM topics WHERE account_token=? AND feed_type=? ORDER BY created_at ASC LIMIT 1",
                (account_token, feed_type)
            ).fetchone()
        return row["topic_id"] if row else None

    def get_newest_topic_id(self, account_token, feed_type="live"):
        if not account_token:
            return None
        with self._get_conn() as conn:
            row = conn.execute(
                "SELECT topic_id FROM topics WHERE account_token=? AND feed_type=? ORDER BY created_at DESC LIMIT 1",
                (account_token, feed_type)
            ).fetchone()
        return row["topic_id"] if row else None

    # ─────────────────────────── CHATS & MESSAGES ───────────────────────────

    def upsert_chat(self, account_token, topic_id, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at):
        if not account_token or not topic_id:
            return
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO chats(topic_id, account_token, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at)
                    VALUES(?,?,?,?,?,?,?,?)
                    ON CONFLICT(topic_id, account_token) DO UPDATE SET
                        other_user_id=excluded.other_user_id,
                        other_name=excluded.other_name,
                        avatar_url=excluded.avatar_url,
                        last_message=excluded.last_message,
                        unread_count=excluded.unread_count,
                        updated_at=excluded.updated_at
                """, (topic_id, account_token, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at))

    def get_chats(self, account_token, limit=100, offset=0):
        if not account_token:
            return []
        with self._get_conn() as conn:
            rows = conn.execute(
                """
                SELECT chats.*,
                       COALESCE(chats.other_name, users.name) as other_name,
                       COALESCE(chats.avatar_url, users.avatar_url) as avatar_url
                FROM chats
                LEFT JOIN users
                  ON chats.other_user_id = users.user_id
                 AND chats.account_token = users.account_token
                WHERE chats.account_token=?
                ORDER BY updated_at DESC
                LIMIT ? OFFSET ?
                """,
                (account_token, limit, offset)
            ).fetchall()
        return [dict(r) for r in rows]

    def get_chats_count(self, account_token):
        if not account_token:
            return 0
        with self._get_conn() as conn:
            return conn.execute("SELECT COUNT(*) FROM chats WHERE account_token=?", (account_token,)).fetchone()[0]

    def upsert_chat_message(self, account_token, message_id, topic_id, author_id, text, created_at, created_ts):
        if not account_token or not message_id:
            return
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO chat_messages(message_id, account_token, topic_id, author_id, text, created_at, created_ts)
                    VALUES(?,?,?,?,?,?,?)
                    ON CONFLICT(message_id, account_token) DO UPDATE SET
                        text=excluded.text,
                        updated_at=excluded.created_at
                        -- Ignore if already there
                """, (message_id, account_token, topic_id, author_id, text, created_at, created_ts))

    def get_chat_messages(self, account_token, topic_id, limit=50, offset=0):
        if not account_token:
            return []
        with self._get_conn() as conn:
            rows = conn.execute("""
                SELECT * FROM chat_messages 
                WHERE account_token = ? AND topic_id = ? 
                ORDER BY created_ts DESC 
                LIMIT ? OFFSET ?
            """, (account_token, topic_id, limit, offset)).fetchall()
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

    def upsert_self_profile(self, account_token, user_id, name, age, gender, country, about, avatar_url, stats_dict):
        now = datetime.datetime.utcnow().isoformat()
        stats_json = json.dumps(stats_dict)
        if not account_token or not user_id:
            return
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO self_profile(user_id, account_token, name, age, gender, country, about, avatar_url, stats, last_updated)
                    VALUES(?,?,?,?,?,?,?,?,?,?)
                    ON CONFLICT(user_id, account_token) DO UPDATE SET
                        name=excluded.name, age=excluded.age, gender=excluded.gender,
                        country=excluded.country, about=excluded.about, avatar_url=excluded.avatar_url,
                        stats=excluded.stats, last_updated=excluded.last_updated
                """, (user_id, account_token, name, age, gender, country, about, avatar_url, stats_json, now))

    def get_self_profile(self, account_token):
        if not account_token:
            return None
        with self._get_conn() as conn:
            row = conn.execute(
                "SELECT * FROM self_profile WHERE account_token=? ORDER BY last_updated DESC LIMIT 1",
                (account_token,)
            ).fetchone()
            if row:
                d = dict(row)
                d["stats"] = json.loads(d["stats"])
                return d
        return None

    # ─────────────────────────── VISITORS ───────────────────────────

    def upsert_visitor(self, account_token, user_id, name, avatar_url, country, last_seen):
        if not account_token or not user_id:
            return
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("""
                    INSERT INTO visitors(user_id, account_token, name, avatar_url, country, last_seen)
                    VALUES(?,?,?,?,?,?)
                    ON CONFLICT(user_id, account_token) DO UPDATE SET
                        name=excluded.name, avatar_url=excluded.avatar_url,
                        country=excluded.country, last_seen=excluded.last_seen
                """, (user_id, account_token, name, avatar_url, country, last_seen))

    def get_visitors(self, account_token, limit=50):
        if not account_token:
            return []
        with self._get_conn() as conn:
            rows = conn.execute(
                "SELECT * FROM visitors WHERE account_token=? ORDER BY last_seen DESC LIMIT ?",
                (account_token, limit)
            ).fetchall()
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

    def get_stats(self, account_token):
        if not account_token:
            return {
                "total_topics": 0,
                "live_topics": 0,
                "personal_topics": 0,
                "my_topics": 0,
                "users_count": 0,
                "stored_visitors": 0
            }
        with self._get_conn() as conn:
            total_topics = conn.execute("SELECT COUNT(*) FROM topics WHERE account_token=?", (account_token,)).fetchone()[0]
            live_count   = conn.execute("SELECT COUNT(*) FROM topics WHERE account_token=? AND feed_type='live'", (account_token,)).fetchone()[0]
            pers_count   = conn.execute("SELECT COUNT(*) FROM topics WHERE account_token=? AND feed_type='personal'", (account_token,)).fetchone()[0]
            my_count     = conn.execute("SELECT COUNT(*) FROM topics WHERE account_token=? AND feed_type='my'", (account_token,)).fetchone()[0]
            users_count  = conn.execute("SELECT COUNT(*) FROM users WHERE account_token=?", (account_token,)).fetchone()[0]
            visitor_count = conn.execute("SELECT COUNT(*) FROM visitors WHERE account_token=?", (account_token,)).fetchone()[0]
        return {
            "total_topics": total_topics,
            "live_topics":  live_count,
            "personal_topics": pers_count,
            "my_topics": my_count,
            "users_count": users_count,
            "stored_visitors": visitor_count
        }

    def delete_topics(self, account_token, feed_type):
        if not account_token or not feed_type:
            return 0
        with self.lock:
            with self._get_conn() as conn:
                res = conn.execute(
                    "DELETE FROM topics WHERE account_token=? AND feed_type=?",
                    (account_token, feed_type)
                )
        return res.rowcount if res else 0

    def get_most_recent_account_token(self):
        with self._get_conn() as conn:
            row = conn.execute(
                "SELECT token FROM app_accounts ORDER BY last_used DESC LIMIT 1"
            ).fetchone()
        return row["token"] if row else None

    def delete_account_data(self, account_token):
        if not account_token:
            return
        with self.lock:
            with self._get_conn() as conn:
                conn.execute("DELETE FROM topics WHERE account_token=?", (account_token,))
                conn.execute("DELETE FROM users WHERE account_token=?", (account_token,))
                conn.execute("DELETE FROM self_profile WHERE account_token=?", (account_token,))
                conn.execute("DELETE FROM visitors WHERE account_token=?", (account_token,))
                conn.execute("DELETE FROM chats WHERE account_token=?", (account_token,))
                conn.execute("DELETE FROM chat_messages WHERE account_token=?", (account_token,))
                conn.execute("DELETE FROM app_accounts WHERE token=?", (account_token,))
