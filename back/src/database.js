
const initSqlJs = require('sql.js');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const DB_PATH = path.join(__dirname, '..', 'wakie_tracker.db');
const AVATAR_DIR = process.env.WAKIE_AVATAR_DIR
  ? path.resolve(process.env.WAKIE_AVATAR_DIR)
  : path.join(__dirname, '..', 'avatars');

class WakieDB {
  constructor(dbPath = DB_PATH) {
    this.dbPath = dbPath;
    this.db = null;
    this.ready = false;
    this._batchDepth = 0;
    this.initPromise = this._initDb();
  }

  async _initDb() {
    const SQL = await initSqlJs();

    if (fs.existsSync(this.dbPath)) {
      const fileBuffer = fs.readFileSync(this.dbPath);
      this.db = new SQL.Database(fileBuffer);
    } else {
      this.db = new SQL.Database();
    }

    this._createTables();
    this._seedDefaultAccounts();
    this.ready = true;
  }

  _createTables() {
    this.db.run(`
      CREATE TABLE IF NOT EXISTS app_accounts (
        token TEXT PRIMARY KEY,
        udid TEXT,
        user_id TEXT,
        name TEXT,
        avatar_url TEXT,
        last_used TEXT
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS events_raw (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        direction TEXT,
        action TEXT,
        payload TEXT,
        ts TEXT
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS users (
        user_id TEXT,
        account_token TEXT NOT NULL,
        name TEXT,
        age TEXT,
        country TEXT,
        avatar_url TEXT,
        avatar_path TEXT,
        topics_found INTEGER DEFAULT 0,
        is_favorite INTEGER DEFAULT 0,
        favorite_manual INTEGER DEFAULT 0,
        first_seen TEXT,
        last_seen TEXT,
        PRIMARY KEY (user_id, account_token)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS topics (
        topic_id TEXT,
        account_token TEXT NOT NULL,
        author_id TEXT,
        author_name TEXT,
        avatar_url TEXT,
        title TEXT,
        likes INTEGER DEFAULT 0,
        comments INTEGER DEFAULT 0,
        feed_type TEXT DEFAULT 'live',
        attachments TEXT,
        is_boosted INTEGER DEFAULT 0,
        background_color INTEGER DEFAULT 0,
        background_image TEXT,
        deleted INTEGER DEFAULT 0,
        deleted_at TEXT,
        created_at TEXT,
        fetched_at TEXT,
        fetched_date TEXT,
        PRIMARY KEY (topic_id, account_token)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS self_profile (
        user_id TEXT,
        account_token TEXT NOT NULL,
        name TEXT,
        age TEXT,
        gender TEXT,
        country TEXT,
        about TEXT,
        avatar_url TEXT,
        stats TEXT,
        last_updated TEXT,
        PRIMARY KEY (user_id, account_token)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS visitors (
        user_id TEXT,
        account_token TEXT NOT NULL,
        matched_user_id TEXT,
        name TEXT,
        avatar_url TEXT,
        country TEXT,
        last_seen TEXT,
        visit_count INTEGER DEFAULT 1,
        is_new INTEGER DEFAULT 0,
        is_locked INTEGER DEFAULT 1,
        raw_user TEXT,
        PRIMARY KEY (user_id, account_token)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS chats (
        chat_id TEXT,
        account_token TEXT NOT NULL,
        other_user_id TEXT,
        other_name TEXT,
        avatar_url TEXT,
        last_message TEXT,
        unread_count INTEGER DEFAULT 0,
        updated_at TEXT,
        fetched_date TEXT,
        PRIMARY KEY (chat_id, account_token)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS messages (
        message_id TEXT,
        account_token TEXT NOT NULL,
        chat_id TEXT,
        sender_id TEXT,
        text TEXT,
        attachments TEXT,
        created_at TEXT,
        created_ts INTEGER,
        fetched_date TEXT,
        PRIMARY KEY (message_id, account_token)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS comments (
        comment_id TEXT,
        account_token TEXT NOT NULL,
        topic_id TEXT,
        author_id TEXT,
        author_name TEXT,
        avatar_url TEXT,
        text TEXT,
        likes INTEGER DEFAULT 0,
        reactions TEXT,
        created_at TEXT,
        PRIMARY KEY (comment_id, account_token)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS topic_likes (
        content_id TEXT,
        account_token TEXT NOT NULL,
        content_type TEXT DEFAULT 'topic',
        count INTEGER DEFAULT 0,
        counters TEXT,
        avatars TEXT,
        updated_at TEXT,
        PRIMARY KEY (content_id, account_token)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS like_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        content_id TEXT,
        account_token TEXT NOT NULL,
        content_type TEXT DEFAULT 'topic',
        user_id TEXT,
        user_name TEXT,
        reaction_type TEXT DEFAULT 'thumbs_up',
        UNIQUE(content_id, account_token, user_id)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS topic_participants (
        topic_id TEXT,
        account_token TEXT NOT NULL,
        count INTEGER DEFAULT 0,
        participants TEXT,
        updated_at TEXT,
        PRIMARY KEY (topic_id, account_token)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS user_profiles (
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        name TEXT,
        avatar_url TEXT,
        about TEXT,
        age TEXT,
        gender TEXT,
        country TEXT,
        birthday TEXT,
        status TEXT,
        is_private INTEGER DEFAULT 0,
        show_list TEXT,
        stats TEXT,
        profile_json TEXT,
        fetched_at TEXT,
        fetched_date TEXT,
        PRIMARY KEY (account_token, user_id)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS faves (
        account_token TEXT NOT NULL,
        direction TEXT NOT NULL,
        user_id TEXT NOT NULL,
        fave_id TEXT,
        name TEXT,
        avatar_url TEXT,
        gender TEXT,
        age TEXT,
        country TEXT,
        status TEXT,
        timezone TEXT,
        languages TEXT,
        rating_value REAL DEFAULT 0,
        rating_count INTEGER DEFAULT 0,
        in_faves TEXT DEFAULT 'no',
        fave_created_at TEXT,
        confirmed_at TEXT,
        raw TEXT,
        fetched_at TEXT,
        fetched_date TEXT,
        PRIMARY KEY (account_token, direction, user_id)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS sync_state (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT,
        ref_id TEXT,
        last_id TEXT,
        updated_at TEXT,
        UNIQUE(type, ref_id)
      )
    `);

    // Relationship / unfave event log (ADDON #19)
    this.db.run(`
      CREATE TABLE IF NOT EXISTS fave_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_token TEXT NOT NULL,
        direction TEXT NOT NULL,
        event_type TEXT NOT NULL,
        user_id TEXT NOT NULL,
        name TEXT,
        avatar_url TEXT,
        fave_id TEXT,
        event_at TEXT NOT NULL,
        fave_created_at TEXT,
        detected_at TEXT NOT NULL,
        details_json TEXT
      )
    `);

    // Private local-only user notes & tags (ADDON #21)
    this.db.run(`
      CREATE TABLE IF NOT EXISTS user_notes (
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        note TEXT DEFAULT '',
        tags TEXT DEFAULT '[]',
        updated_at TEXT,
        PRIMARY KEY (account_token, user_id)
      )
    `);

    // Topic bookmarks + comment snapshots (ADDON #34)
    this.db.run(`
      CREATE TABLE IF NOT EXISTS topic_bookmarks (
        account_token TEXT NOT NULL,
        topic_id TEXT NOT NULL,
        note TEXT DEFAULT '',
        topic_snapshot TEXT,
        comments_snapshot TEXT,
        comments_count INTEGER DEFAULT 0,
        bookmarked_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (account_token, topic_id)
      )
    `);

    // Keyword & Topic Alerts (ADDON #23)
    this.db.run(`
      CREATE TABLE IF NOT EXISTS keyword_alerts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_token TEXT NOT NULL,
        keyword TEXT NOT NULL,
        notify INTEGER DEFAULT 1,
        highlight_color TEXT DEFAULT 'amber',
        is_active INTEGER DEFAULT 1,
        created_at TEXT NOT NULL,
        UNIQUE(account_token, keyword)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS keyword_alert_hits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_token TEXT NOT NULL,
        alert_id INTEGER,
        keyword TEXT NOT NULL,
        topic_id TEXT NOT NULL,
        author_id TEXT,
        author_name TEXT,
        topic_title TEXT,
        created_at TEXT,
        detected_at TEXT NOT NULL,
        is_read INTEGER DEFAULT 0,
        UNIQUE(account_token, keyword, topic_id)
      )
    `);

    // ==================== Avatar / user picture history ====================
    // One row per distinct picture version a user has been seen with.
    // Files are downloaded asynchronously to back/avatars and served via /avatar_files.
    this.db.run(`
      CREATE TABLE IF NOT EXISTS avatar_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        avatar_key TEXT NOT NULL,
        avatar_url TEXT,
        local_url TEXT,
        file_path TEXT,
        content_type TEXT,
        file_size INTEGER DEFAULT 0,
        status TEXT DEFAULT 'pending',
        attempts INTEGER DEFAULT 0,
        last_error TEXT,
        last_attempt_at TEXT,
        first_seen TEXT,
        last_seen TEXT,
        downloaded_at TEXT,
        is_current INTEGER DEFAULT 0,
        UNIQUE(account_token, user_id, avatar_key)
      )
    `);

    // One row per distinct username a user has been seen with (ADDON 4.2).
    this.db.run(`
      CREATE TABLE IF NOT EXISTS username_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        name TEXT NOT NULL,
        first_seen TEXT,
        last_seen TEXT,
        is_current INTEGER DEFAULT 0,
        UNIQUE(account_token, user_id, name)
      )
    `);

    // One row per distinct bio/about text a user has been seen with.
    this.db.run(`
      CREATE TABLE IF NOT EXISTS bio_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        bio TEXT NOT NULL,
        first_seen TEXT,
        last_seen TEXT,
        is_current INTEGER DEFAULT 0,
        UNIQUE(account_token, user_id, bio)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS avatar_keep_users (
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        name TEXT,
        avatar_url TEXT,
        note TEXT,
        added_at TEXT,
        updated_at TEXT,
        PRIMARY KEY (account_token, user_id)
      )
    `);

    // Remembers the picture a user had when their image data was cleared so the
    // same picture is not immediately re-recorded/re-downloaded on the next feed poll.
    // A genuinely new avatar key removes this row and resumes tracking.
    this.db.run(`
      CREATE TABLE IF NOT EXISTS avatar_clear_state (
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        suppressed_key TEXT,
        cleared_at TEXT,
        PRIMARY KEY (account_token, user_id)
      )
    `);

    // ==================== Notifications (activity.get) ====================
    this.db.run(`
      CREATE TABLE IF NOT EXISTS notifications (
        account_token TEXT NOT NULL,
        notification_id TEXT NOT NULL,
        content_type TEXT,
        text TEXT,
        status TEXT DEFAULT 'new',
        author_id TEXT,
        author_name TEXT,
        author_avatar TEXT,
        topic_id TEXT,
        comment_id TEXT,
        reaction_type TEXT,
        content_json TEXT,
        created_at TEXT,
        updated_at TEXT,
        fetched_at TEXT,
        raw_json TEXT,
        PRIMARY KEY (account_token, notification_id)
      )
    `);

    // ==================== Scheduled posts ====================
    this.db.run(`
      CREATE TABLE IF NOT EXISTS scheduled_posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_token TEXT NOT NULL,
        title TEXT,
        scheduled_at TEXT,
        status TEXT DEFAULT 'pending',
        topic_id TEXT,
        error TEXT,
        source TEXT,
        created_at TEXT,
        updated_at TEXT,
        posted_at TEXT
      )
    `);

      // ==================== Watch users & activity feed (ADDON) ====================
    this.db.run(`
      CREATE TABLE IF NOT EXISTS watch_users (
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        name TEXT,
        avatar_url TEXT,
        added_at TEXT,
        updated_at TEXT,
        last_synced_at TEXT,
        last_sync_error TEXT,
        PRIMARY KEY (account_token, user_id)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS watch_activities (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        activity_type TEXT NOT NULL,
        object_id TEXT NOT NULL,
        topic_id TEXT,
        title TEXT,
        text TEXT,
        url TEXT,
        metadata TEXT,
        activity_at TEXT,
        detected_at TEXT,
        UNIQUE(account_token, user_id, activity_type, object_id)
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS watch_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_token TEXT NOT NULL,
        user_id TEXT NOT NULL,
        started_at TEXT NOT NULL,
        ended_at TEXT
      )
    `);

    this._ensureMigrations();
    this._createIndices();
    this._backfillAvatarHistory();
    this._backfillUsernameHistory();
    this._backfillBioHistory();
    this._backfillUserMetaFromCache();
    this._backfillWatchSessions();
    this._save();
  }

  _ensureMigrations() {
    const ensureColumns = (table, cols) => {
      const info = this._queryAll(`PRAGMA table_info(${table})`);
      const existing = new Set(info.map(c => c.name));
      for (const [colName, colDef] of cols) {
        if (!existing.has(colName)) {
          this.db.run(`ALTER TABLE ${table} ADD COLUMN ${colName} ${colDef}`);
        }
      }
    };

    ensureColumns('users', [
      ['avatar_path', 'TEXT'],
      ['avatar_key', 'TEXT'],
      ['is_favorite', 'INTEGER DEFAULT 0'],
      ['favorite_manual', 'INTEGER DEFAULT 0'],
      ['gender', 'TEXT'],
      ['status', 'TEXT'],
      ['wakie_last_seen', 'TEXT'],
      ['rating_value', 'REAL DEFAULT 0'],
      ['rating_count', 'INTEGER DEFAULT 0'],
      ['languages', 'TEXT'],
      ['timezone', 'TEXT'],
      ['in_faves', 'TEXT'],
      ['bio', 'TEXT']
    ]);

    ensureColumns('topics', [
      ['attachments', 'TEXT'],
      ['deleted', 'INTEGER DEFAULT 0'],
      ['deleted_at', 'TEXT'],
      ['first_fetched_at', 'TEXT'],
      ['is_boosted', 'INTEGER DEFAULT 0'],
      ['background_color', 'INTEGER DEFAULT 0'],
      ['background_image', 'TEXT']
    ]);

    ensureColumns('messages', [
      ['attachments', 'TEXT'],
      ['deleted', 'INTEGER DEFAULT 0'],
      ['deleted_at', 'TEXT'],
      ['edited', 'INTEGER DEFAULT 0'],
      ['edited_at', 'TEXT'],
      ['original_text', 'TEXT'],
      ['edit_history', 'TEXT']
    ]);

    ensureColumns('visitors', [
      ['matched_user_id', 'TEXT'],
      ['visit_count', 'INTEGER DEFAULT 1'],
      ['is_new', 'INTEGER DEFAULT 0'],
      ['is_locked', 'INTEGER DEFAULT 1'],
      ['raw_user', 'TEXT'],
      ['first_seen_at', 'TEXT']
    ]);

    ensureColumns('comments', [
      ['quote', 'TEXT'],
      ['quote_id', 'TEXT'],
      ['my_reaction', 'TEXT'],
      ['complaint', 'TEXT'],
      ['is_hidden', 'INTEGER DEFAULT 0'],
      ['is_hidden_by_owner', 'INTEGER DEFAULT 0'],
      ['is_deleted_by_moder', 'INTEGER DEFAULT 0'],
      ['is_available', 'INTEGER DEFAULT 1'],
      ['deleted', 'INTEGER DEFAULT 0'],
      ['deleted_at', 'TEXT'],
      ['edited', 'INTEGER DEFAULT 0'],
      ['edited_at', 'TEXT'],
      ['original_text', 'TEXT'],
      ['edit_history', 'TEXT']
    ]);

    ensureColumns('notifications', [
      ['read_at', 'TEXT']
    ]);

    ensureColumns('keyword_alert_hits', [
      ['topic_url', 'TEXT']
    ]);

    ensureColumns('topic_bookmarks', [
      ['topic_url', 'TEXT']
    ]);

    ensureColumns('topic_likes', [
      ['my_reaction', 'TEXT'],
      ['is_set', 'INTEGER DEFAULT 0']
    ]);

    ensureColumns('chats', [
      ['status', 'TEXT'],
      ['is_request', 'INTEGER DEFAULT 0'],
      ['raw', 'TEXT']
    ]);

    ensureColumns('faves', [
      ['is_request', 'INTEGER DEFAULT 0']
    ]);

    ensureColumns('self_profile', [
      ['settings', 'TEXT'],
      ['is_private', 'INTEGER'],
      ['show', 'TEXT'],
      ['params', 'TEXT']
    ]);

    ensureColumns('watch_users', [
      ['is_active', 'INTEGER DEFAULT 1'],
      ['ended_at', 'TEXT']
    ]);

    ensureColumns('topics', [
      ['synced_comments_count', 'INTEGER'],
      ['synced_likes_count', 'INTEGER'],
      ['last_comments_sync_at', 'TEXT'],
      ['is_reported', 'INTEGER DEFAULT 0']
    ]);

    // #17 local feed filter: users whose topics are hidden from local feeds.
    this.db.run(`
      CREATE TABLE IF NOT EXISTS hidden_users (
        user_id TEXT,
        account_token TEXT NOT NULL,
        name TEXT,
        avatar_url TEXT,
        hidden_at TEXT,
        PRIMARY KEY (user_id, account_token)
      )
    `);
  }

  _createIndices() {
    this.db.run('CREATE INDEX IF NOT EXISTS idx_topics_created ON topics(account_token, created_at DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_topics_feed ON topics(account_token, feed_type)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_topics_author ON topics(account_token, author_id)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_topics_date ON topics(account_token, fetched_date)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_users_seen ON users(account_token, last_seen DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_chats_updated ON chats(account_token, updated_at DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_messages_chat ON messages(account_token, chat_id, created_ts DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_faves_direction ON faves(account_token, direction, fave_created_at DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_faves_name ON faves(account_token, name)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_fave_events_time ON fave_events(account_token, detected_at DESC, id DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_fave_events_type ON fave_events(account_token, direction, event_type)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_avatar_history_user ON avatar_history(account_token, user_id, is_current DESC, first_seen DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_username_history_user ON username_history(account_token, user_id, is_current DESC, last_seen DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_username_history_name ON username_history(account_token, name)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_bio_history_user ON bio_history(account_token, user_id, is_current DESC, last_seen DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_avatar_history_status ON avatar_history(account_token, status, attempts)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_avatar_keep_users ON avatar_keep_users(account_token, updated_at DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_notifications_created ON notifications(account_token, created_at DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_notifications_type ON notifications(account_token, content_type)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_scheduled_posts_due ON scheduled_posts(account_token, status, scheduled_at)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_watch_users ON watch_users(account_token, updated_at DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_watch_activities_feed ON watch_activities(account_token, activity_at DESC, id DESC)');
    this.db.run('CREATE INDEX IF NOT EXISTS idx_watch_activities_user ON watch_activities(account_token, user_id, activity_at DESC)');
  }

  _save() {
    if (!this.db) return;
    const data = this.db.export();
    const buffer = Buffer.from(data);
    const tmpPath = `${this.dbPath}.tmp.${process.pid}`;
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        fs.writeFileSync(tmpPath, buffer);
        fs.renameSync(tmpPath, this.dbPath);
        return;
      } catch (err) {
        try { if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath); } catch {}
        if (attempt < 4) {
          try {
            Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 40 * (attempt + 1));
          } catch {}
        } else {
          fs.writeFileSync(this.dbPath, buffer);
        }
      }
    }
  }

  close() {
    try {
      if (this.db) {
        this._save();
        this.db.close();
      }
    } catch {}
    this.db = null;
    this.ready = false;
  }

  _seedDefaultAccounts() {
    const now = new Date().toISOString();

    // Always upsert the confirmed-working primary account from captured HAR
    this.db.run(`
      INSERT INTO app_accounts (token, udid, name, avatar_url, last_used)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(token) DO UPDATE SET
        udid = excluded.udid,
        name = CASE WHEN name = '' OR name IS NULL THEN excluded.name ELSE name END,
        last_used = excluded.last_used
    `, ['9becefe6108c5c28026b1d770faddd741ddef4d8d49ea0d6156778b8fedc7036', '062123a9-a0f2-3874-89a8-61ed044b7921', 'Primary Account', '', now]);

    this.db.run(`
      INSERT OR IGNORE INTO app_accounts (token, udid, name, avatar_url, last_used)
      VALUES (?, ?, ?, ?, ?)
    `, ['04b068019bef049f57a86ddd766ca523efa06243b48cc2f69df23c29dd4a1f3f', '062123a9-a0f2-3874-89a8-61ed044b7921', 'Account 2', '', now]);

    // ✅ Force-set active account to the confirmed working token
    // This overrides any stale value left in the DB from previous runs
    // Seed a default active account only when none is stored yet. Do not overwrite
    // the user's selected active account on every restart (e.g. Account 2).
    const activeRow = this._queryOne("SELECT value FROM settings WHERE key = 'active_account_token'");
    if (!activeRow || !activeRow.value) {
      this.db.run(
        `INSERT OR REPLACE INTO settings(key, value) VALUES('active_account_token', ?)`,
        ['9becefe6108c5c28026b1d770faddd741ddef4d8d49ea0d6156778b8fedc7036']
      );
    }

    this._save();
  }

  _queryAll(sql, params = []) {
    if (!this.db) return [];
    const stmt = this.db.prepare(sql);
    if (params.length > 0) {
      stmt.bind(params);
    }
    const results = [];
    while (stmt.step()) {
      const row = stmt.getAsObject();
      results.push(row);
    }
    stmt.free();
    return results;
  }

  _queryOne(sql, params = []) {
    if (!this.db) return null;
    const stmt = this.db.prepare(sql);
    if (params.length > 0) {
      stmt.bind(params);
    }
    let result = null;
    if (stmt.step()) {
      result = stmt.getAsObject();
    }
    stmt.free();
    return result;
  }

  _run(sql, params = []) {
    if (!this.db) return;
    this.db.run(sql, params);
    if (!this._batchDepth) this._save();
  }

  // Group many writes into one DB export/save. Nested calls reuse the outer batch.
  runBatch(fn) {
    this._batchDepth++;
    try {
      return fn();
    } finally {
      this._batchDepth--;
      if (this._batchDepth === 0) this._save();
    }
  }

  getSetting(key, defaultValue = null) {
    const row = this._queryOne('SELECT value FROM settings WHERE key = ?', [key]);
    return row ? row.value : defaultValue;
  }

  setSetting(key, value) {
    this._run('INSERT OR REPLACE INTO settings(key, value) VALUES(?, ?)', [key, value]);
  }

  getOldestMessageId(accountToken, chatId) {
    const row = this._queryOne(`SELECT message_id FROM messages WHERE account_token = ? AND chat_id = ? ORDER BY created_ts ASC LIMIT 1`, [accountToken, chatId]);
    return row?.message_id || null;
  }

  getOldestChatId(accountToken) {
    const row = this._queryOne(`SELECT chat_id FROM chats WHERE account_token = ? ORDER BY updated_at ASC LIMIT 1`, [accountToken]);
    return row?.chat_id || null;
  }

  upsertAppAccount(token, udid, userId, name, avatarUrl) {
    const now = new Date().toISOString();
    this._run(`
      INSERT INTO app_accounts(token, udid, user_id, name, avatar_url, last_used)
      VALUES(?, ?, ?, ?, ?, ?)
      ON CONFLICT(token) DO UPDATE SET
        udid = excluded.udid,
        user_id = excluded.user_id,
        name = excluded.name,
        avatar_url = excluded.avatar_url,
        last_used = excluded.last_used
    `, [token, udid, userId, name, avatarUrl, now]);
  }

  getAppAccounts() {
    return this._queryAll('SELECT * FROM app_accounts ORDER BY last_used DESC');
  }

  // ==================== AVATAR / PICTURE HISTORY ====================
  _normalizeAvatarUrl(url) {
    if (!url || typeof url !== 'string') return '';
    const s = url.trim();
    if (!/^https?:\/\//i.test(s)) return '';
    return s.replace('{size}', '304');
  }

  _avatarKeyForUrl(url) {
    const normalized = this._normalizeAvatarUrl(url) || (typeof url === 'string' ? url.trim() : '');
    if (!normalized) return '';
    const hash = this._extractAvatarHash(normalized);
    if (hash) return hash;
    return crypto.createHash('sha256').update(normalized).digest('hex').slice(0, 40);
  }

  _avatarAbsPath(filePath) {
    if (!filePath) return '';
    const rel = String(filePath).replace(/\\/g, '/').replace(/^\/+/, '');
    const abs = path.resolve(AVATAR_DIR, rel);
    const root = path.resolve(AVATAR_DIR);
    if (abs !== root && !abs.startsWith(root + path.sep)) return '';
    return abs;
  }

  _avatarFileExists(filePath) {
    const abs = this._avatarAbsPath(filePath);
    try {
      return Boolean(abs && fs.existsSync(abs));
    } catch (e) {
      return false;
    }
  }

  _avatarLocalUrlFor(filePath) {
    const rel = String(filePath || '').replace(/\\/g, '/').replace(/^\/+/, '');
    if (!rel) return '';
    return `/api/avatar_files/${rel.split('/').map(encodeURIComponent).join('/')}`;
  }

  _avatarLocalPathFromUrl(localUrl) {
    if (!localUrl || typeof localUrl !== 'string') return '';
    const prefix = '/api/avatar_files/';
    if (!localUrl.startsWith(prefix)) return '';
    try {
      return localUrl.slice(prefix.length).split('/').map(decodeURIComponent).join('/');
    } catch (e) {
      return '';
    }
  }

  _validAvatarLocalUrl(localUrl) {
    if (!localUrl) return '';
    const fp = this._avatarLocalPathFromUrl(localUrl);
    return fp && this._avatarFileExists(fp) ? localUrl : '';
  }

  _formatAvatarHistoryRow(row) {
    if (!row) return null;
    const localUrl = this._validAvatarLocalUrl(row.local_url);
    return {
      id: row.id,
      user_id: row.user_id,
      avatar_key: row.avatar_key,
      avatar_url: row.avatar_url || '',
      local_url: localUrl,
      display_url: localUrl || row.avatar_url || '',
      file_path: row.file_path || '',
      content_type: row.content_type || '',
      file_size: row.file_size || 0,
      status: row.status || 'pending',
      attempts: row.attempts || 0,
      last_error: row.last_error || '',
      first_seen: row.first_seen || null,
      last_seen: row.last_seen || null,
      downloaded_at: row.downloaded_at || null,
      is_current: Boolean(row.is_current),
    };
  }

  // ==================== USERNAME HISTORY (ADDON 4.2) ====================
  _normalizeUsername(name) {
    if (typeof name !== 'string') return '';
    const trimmed = name.trim();
    if (!trimmed) return '';
    const lower = trimmed.toLowerCase();
    if (['unknown', 'unknown user', 'n/a', 'na', 'null', 'undefined'].includes(lower)) return '';
    return trimmed;
  }

// Passive author.updated push application (#WS push): update status,
  // wakie_last_seen, last_seen and name (with username history) without a profile visit.
  applyAuthorUpdate(accountToken, userId, author) {
    if (!accountToken || !userId || !author || typeof author !== 'object') return;
    const now = new Date().toISOString();
    const status = author.status && typeof author.status === 'string' ? author.status : null;
    const lastSeen = author.last_seen && typeof author.last_seen === 'string' ? author.last_seen : null;
    const name = author.name && typeof author.name === 'string' ? author.name.trim() : null;

    const prev = this._queryOne('SELECT name, status, wakie_last_seen FROM users WHERE user_id = ? AND account_token = ?', [userId, accountToken]);
    if (!prev) return; // only update known users (passive signal, no profile creation)

    this._run(`
      UPDATE users SET
        status = COALESCE(?, status),
        wakie_last_seen = COALESCE(?, wakie_last_seen),
        last_seen = ?,
        name = CASE WHEN ? IS NOT NULL AND ? != '' AND ? != 'Unknown' THEN ? ELSE name END
      WHERE user_id = ? AND account_token = ?
    `, [status, lastSeen, lastSeen || now, name, name, name, name, userId, accountToken]);

    if (name && name !== 'Unknown' && prev.name && prev.name !== 'Unknown' && prev.name !== name) {
      this._recordUsername(accountToken, userId, name, now);
    }
  }

  _recordUsername(accountToken, userId, rawName, now = null) {
    if (!accountToken || !userId) return { changed: false, name: '' };
    const name = this._normalizeUsername(rawName);
    if (!name) return { changed: false, name: '' };
    const ts = now || new Date().toISOString();
    const rows = this._queryAll(
      'SELECT id, name, is_current FROM username_history WHERE account_token = ? AND user_id = ? ORDER BY is_current DESC, last_seen DESC, id DESC',
      [accountToken, userId]
    );
    const current = rows.find((r) => r.is_current) || rows[0] || null;
    const previousName = current?.name || '';
    const changed = Boolean(previousName && previousName !== name);
    const existing = rows.find((r) => r.name === name);
    this.db.run(
      'UPDATE username_history SET is_current = 0 WHERE account_token = ? AND user_id = ? AND name != ?',
      [accountToken, userId, name]
    );
    if (existing) {
      this.db.run(
        'UPDATE username_history SET last_seen = ?, is_current = 1 WHERE id = ?',
        [ts, existing.id]
      );
    } else {
      this.db.run(`
        INSERT INTO username_history(account_token, user_id, name, first_seen, last_seen, is_current)
        VALUES(?, ?, ?, ?, ?, 1)
      `, [accountToken, userId, name, ts, ts]);
    }
    return { changed, name, previous_name: previousName };
  }

  _recordWatchedUsernameChange(accountToken, userId, name, previousName, now) {
    if (!accountToken || !userId || !name || !previousName || name === previousName) return;
    if (!this.isWatchingUser(accountToken, userId)) return;
    this.upsertWatchActivities(accountToken, userId, [{
      activity_type: 'username',
      object_id: `${previousName}->${name}:${now}`,
      title: `Changed username: ${previousName} → ${name}`,
      text: `Previous: ${previousName}`,
      activity_at: now,
      metadata: { previous_name: previousName, name },
    }]);
  }

  getUsernameChangesMap(accountToken) {
    if (!accountToken) return {};
    const rows = this._queryAll(`
      SELECT user_id, name, is_current, first_seen, last_seen
      FROM username_history
      WHERE account_token = ?
      ORDER BY is_current DESC, last_seen DESC, id DESC
    `, [accountToken]);
    const map = {};
    for (const r of rows) {
      if (!map[r.user_id]) {
        map[r.user_id] = { current_name: '', previous_names: [], total: 0 };
      }
      map[r.user_id].total += 1;
      if (r.is_current && !map[r.user_id].current_name) {
        map[r.user_id].current_name = r.name;
      } else {
        map[r.user_id].previous_names.push(r.name);
      }
    }
    return map;
  }

  _backfillUsernameHistory() {
    try {
      if (this.getSetting('username_history_backfilled_v1') === '1') return;
      const now = new Date().toISOString();
      const users = this._queryAll(`
        SELECT account_token, user_id, name, first_seen, last_seen
        FROM users
        WHERE account_token IS NOT NULL AND user_id IS NOT NULL
      `);
      let inserted = 0;
      for (const u of users) {
        const name = this._normalizeUsername(u.name);
        if (!name) continue;
        const existing = this._queryOne(
          'SELECT id FROM username_history WHERE account_token = ? AND user_id = ? AND name = ?',
          [u.account_token, u.user_id, name]
        );
        if (existing) continue;
        this.db.run(`
          INSERT INTO username_history(account_token, user_id, name, first_seen, last_seen, is_current)
          VALUES(?, ?, ?, ?, ?, 1)
        `, [
          u.account_token,
          u.user_id,
          name,
          u.first_seen || u.last_seen || now,
          u.last_seen || now,
        ]);
        inserted++;
      }
      this.setSetting('username_history_backfilled_v1', '1');
      console.log(`[DB] Username history backfilled: ${inserted} current usernames`);
    } catch (e) {
      console.log('[DB] Username history backfill failed:', e.message);
    }
  }

  getUsernameHistory(accountToken, userId) {
    if (!accountToken || !userId) return null;
    const user = this.getUserById(accountToken, userId);
    const rows = this._queryAll(`
      SELECT * FROM username_history
      WHERE account_token = ? AND user_id = ?
      ORDER BY is_current DESC, last_seen DESC, first_seen DESC, id DESC
    `, [accountToken, userId]);
    const history = rows.map((r) => ({
      id: r.id,
      user_id: r.user_id,
      name: r.name || '',
      first_seen: r.first_seen || null,
      last_seen: r.last_seen || null,
      is_current: Boolean(r.is_current),
    }));
    const current = history.find((h) => h.is_current) || history[0] || null;
    return {
      user_id: userId,
      name: current?.name || user?.name || 'Unknown',
      history,
      total: history.length,
      changes: Math.max(0, history.length - 1),
    };
  }

  getUsernameUsersSummary(accountToken, search = null) {
    if (!accountToken) return [];
    const conditions = ['h.account_token = ?'];
    const params = [accountToken];
    const term = typeof search === 'string' ? search.trim() : '';
    if (term) {
      conditions.push(`(
        COALESCE(u.name, '') LIKE ?
        OR h.user_id LIKE ?
        OR EXISTS(
          SELECT 1 FROM username_history h2
          WHERE h2.account_token = h.account_token
            AND h2.user_id = h.user_id
            AND h2.name LIKE ?
        )
      )`);
      const like = `%${term}%`;
      params.push(like, like, like);
    }
    const rows = this._queryAll(`
      SELECT h.account_token, h.user_id,
        COALESCE(u.name, MAX(h.name)) AS name,
        COUNT(*) AS history_count,
        SUM(CASE WHEN h.is_current = 1 THEN 1 ELSE 0 END) AS current_count,
        MAX(h.last_seen) AS last_username_seen,
        MIN(h.first_seen) AS first_username_seen
      FROM username_history h
      LEFT JOIN users u ON u.account_token = h.account_token AND u.user_id = h.user_id
      WHERE ${conditions.join(' AND ')}
      GROUP BY h.account_token, h.user_id
      ORDER BY (COUNT(*) > 1) DESC, COALESCE(last_username_seen, first_username_seen) DESC
    `, params);
    const changesMap = this.getUsernameChangesMap(accountToken);
    return rows.map((r) => ({
      user_id: r.user_id,
      name: r.name || 'Unknown',
      history_count: r.history_count || 0,
      changed: (r.history_count || 0) > 1,
      previous_names: changesMap[r.user_id]?.previous_names || [],
      first_username_seen: r.first_username_seen || null,
      last_username_seen: r.last_username_seen || null,
    }));
  }

  getUsernameDataStats(accountToken) {
    if (!accountToken) return { users_tracked: 0, total_versions: 0, users_changed: 0 };
    const users = this._queryOne(
      'SELECT COUNT(DISTINCT user_id) AS count FROM username_history WHERE account_token = ?',
      [accountToken]
    );
    const versions = this._queryOne(
      'SELECT COUNT(*) AS count FROM username_history WHERE account_token = ?',
      [accountToken]
    );
    const changed = this._queryOne(`
      SELECT COUNT(*) AS count FROM (
        SELECT user_id FROM username_history WHERE account_token = ? GROUP BY user_id HAVING COUNT(*) > 1
      )
    `, [accountToken]);
    return {
      users_tracked: users?.count || 0,
      total_versions: versions?.count || 0,
      users_changed: changed?.count || 0,
    };
  }

  // ==================== BIO HISTORY ====================

  _normalizeBio(bio) {
    if (typeof bio !== 'string') return '';
    return bio.trim();
  }

  _recordBio(accountToken, userId, rawBio, now = null) {
    if (!accountToken || !userId) return { changed: false, bio: '' };
    const bio = this._normalizeBio(rawBio);
    if (!bio) return { changed: false, bio: '' };
    const ts = now || new Date().toISOString();
    const rows = this._queryAll(
      'SELECT id, bio, is_current FROM bio_history WHERE account_token = ? AND user_id = ? ORDER BY is_current DESC, last_seen DESC, id DESC',
      [accountToken, userId]
    );
    const current = rows.find((r) => r.is_current) || rows[0] || null;
    const previousBio = current?.bio || '';
    const changed = Boolean(previousBio && previousBio !== bio);
    const existing = rows.find((r) => r.bio === bio);
    this.db.run(
      'UPDATE bio_history SET is_current = 0 WHERE account_token = ? AND user_id = ? AND bio != ?',
      [accountToken, userId, bio]
    );
    if (existing) {
      this.db.run(
        'UPDATE bio_history SET last_seen = ?, is_current = 1 WHERE id = ?',
        [ts, existing.id]
      );
    } else {
      this.db.run(`
        INSERT INTO bio_history(account_token, user_id, bio, first_seen, last_seen, is_current)
        VALUES(?, ?, ?, ?, ?, 1)
      `, [accountToken, userId, bio, ts, ts]);
    }
    return { changed, bio, previous_bio: previousBio };
  }

  _recordWatchedBioChange(accountToken, userId, bio, previousBio, now) {
    if (!accountToken || !userId || !bio || !previousBio || bio === previousBio) return;
    if (!this.isWatchingUser(accountToken, userId)) return;
    this.upsertWatchActivities(accountToken, userId, [{
      activity_type: 'bio',
      object_id: `${now}:${bio.slice(0, 60)}`,
      title: 'Updated bio',
      text: bio,
      activity_at: now,
      metadata: { previous_bio: previousBio, bio },
    }]);
  }

  _backfillBioHistory() {
    try {
      if (this.getSetting('bio_history_backfilled_v1') === '1') return;
      const now = new Date().toISOString();
      const profiles = this._queryAll(`
        SELECT account_token, user_id, about, fetched_at
        FROM user_profiles
        WHERE account_token IS NOT NULL AND user_id IS NOT NULL AND about IS NOT NULL AND about != ''
      `);
      let inserted = 0;
      for (const p of profiles) {
        const bio = this._normalizeBio(p.about);
        if (!bio) continue;
        const existing = this._queryOne(
          'SELECT id FROM bio_history WHERE account_token = ? AND user_id = ? AND bio = ?',
          [p.account_token, p.user_id, bio]
        );
        if (existing) continue;
        this.db.run(`
          INSERT INTO bio_history(account_token, user_id, bio, first_seen, last_seen, is_current)
          VALUES(?, ?, ?, ?, ?, 1)
        `, [p.account_token, p.user_id, bio, p.fetched_at || now, p.fetched_at || now]);
        inserted++;
      }
      this.setSetting('bio_history_backfilled_v1', '1');
      if (inserted > 0) console.log(`[DB] Bio history backfilled: ${inserted} bios`);
    } catch (e) {
      console.log('[DB] Bio history backfill failed:', e.message);
    }
  }

  _backfillUserMetaFromCache() {
    try {
      if (this.getSetting('user_meta_backfilled_v1') === '1') return;
      let updated = 0;
      const profiles = this._queryAll(`
        SELECT account_token, user_id, about, gender, status, profile_json
        FROM user_profiles
        WHERE account_token IS NOT NULL AND user_id IS NOT NULL
      `);
      for (const p of profiles) {
        let raw = null;
        try { raw = p.profile_json ? JSON.parse(p.profile_json) : null; } catch (e) { raw = null; }
        const langs = Array.isArray(raw?.user_languages) ? JSON.stringify(raw.user_languages) : null;
        const bio = this._normalizeBio(p.about || raw?.about || raw?.expertise || '');
        const wakieLastSeen = raw?.last_seen || null;
        const ratingVal = Number(raw?.rating?.value || 0);
        const ratingCnt = Number(raw?.rating?.count || 0);
        const tz = raw?.timezone || null;
        const inFaves = raw?.in_faves === 'yes' ? 'yes' : null;
        this.db.run(`
          UPDATE users SET
            gender = COALESCE(NULLIF(gender, ''), ?),
            status = COALESCE(NULLIF(status, ''), ?),
            wakie_last_seen = COALESCE(NULLIF(wakie_last_seen, ''), ?),
            rating_value = CASE WHEN COALESCE(rating_count, 0) = 0 AND ? > 0 THEN ? ELSE rating_value END,
            rating_count = CASE WHEN COALESCE(rating_count, 0) = 0 AND ? > 0 THEN ? ELSE rating_count END,
            languages = COALESCE(NULLIF(languages, ''), ?),
            timezone = COALESCE(NULLIF(timezone, ''), ?),
            in_faves = COALESCE(NULLIF(in_faves, ''), ?),
            bio = COALESCE(NULLIF(bio, ''), ?)
          WHERE account_token = ? AND user_id = ?
        `, [
          p.gender || raw?.gender || null,
          p.status || raw?.status || null,
          wakieLastSeen,
          ratingCnt, ratingVal,
          ratingCnt, ratingCnt,
          langs,
          tz,
          inFaves,
          bio || null,
          p.account_token,
          p.user_id,
        ]);
        updated++;
      }

      const faves = this._queryAll(`
        SELECT account_token, user_id, gender, status, timezone, languages, rating_value, rating_count, in_faves
        FROM faves
        WHERE account_token IS NOT NULL AND user_id IS NOT NULL
      `);
      for (const f of faves) {
        this.db.run(`
          UPDATE users SET
            gender = COALESCE(NULLIF(gender, ''), ?),
            status = COALESCE(NULLIF(status, ''), ?),
            rating_value = CASE WHEN COALESCE(rating_count, 0) = 0 AND ? > 0 THEN ? ELSE rating_value END,
            rating_count = CASE WHEN COALESCE(rating_count, 0) = 0 AND ? > 0 THEN ? ELSE rating_count END,
            languages = COALESCE(NULLIF(languages, ''), ?),
            timezone = COALESCE(NULLIF(timezone, ''), ?),
            in_faves = COALESCE(NULLIF(in_faves, ''), ?)
          WHERE account_token = ? AND user_id = ?
        `, [
          f.gender || null,
          f.status || null,
          Number(f.rating_count) || 0, Number(f.rating_value) || 0,
          Number(f.rating_count) || 0, Number(f.rating_count) || 0,
          f.languages || null,
          f.timezone || null,
          f.in_faves || null,
          f.account_token,
          f.user_id,
        ]);
      }

      const visitors = this._queryAll(`
        SELECT account_token, matched_user_id, user_id, raw_user
        FROM visitors
        WHERE raw_user IS NOT NULL AND raw_user != ''
      `);
      for (const v of visitors) {
        const uid = v.matched_user_id || v.user_id;
        if (!uid) continue;
        let raw = null;
        try { raw = JSON.parse(v.raw_user); } catch (e) { raw = null; }
        if (!raw || typeof raw !== 'object') continue;
        const langs = Array.isArray(raw.user_languages) ? JSON.stringify(raw.user_languages) : null;
        const bio = this._normalizeBio(raw.about || raw.expertise || '');
        const ratingVal = Number(raw.rating?.value || 0);
        const ratingCnt = Number(raw.rating?.count || 0);
        this.db.run(`
          UPDATE users SET
            gender = COALESCE(NULLIF(gender, ''), ?),
            status = COALESCE(NULLIF(status, ''), ?),
            wakie_last_seen = COALESCE(NULLIF(wakie_last_seen, ''), ?),
            rating_value = CASE WHEN COALESCE(rating_count, 0) = 0 AND ? > 0 THEN ? ELSE rating_value END,
            rating_count = CASE WHEN COALESCE(rating_count, 0) = 0 AND ? > 0 THEN ? ELSE rating_count END,
            languages = COALESCE(NULLIF(languages, ''), ?),
            timezone = COALESCE(NULLIF(timezone, ''), ?),
            in_faves = COALESCE(NULLIF(in_faves, ''), ?),
            bio = COALESCE(NULLIF(bio, ''), ?)
          WHERE account_token = ? AND user_id = ?
        `, [
          raw.gender || null,
          raw.status || null,
          raw.last_seen || null,
          ratingCnt, ratingVal,
          ratingCnt, ratingCnt,
          langs,
          raw.timezone || null,
          raw.in_faves === 'yes' ? 'yes' : null,
          bio || null,
          v.account_token,
          uid,
        ]);
      }

      this.setSetting('user_meta_backfilled_v1', '1');
      if (updated > 0) console.log(`[DB] User metadata backfilled from cache (${updated} profiles)`);
    } catch (e) {
      console.log('[DB] User metadata backfill failed:', e.message);
    }
  }

  getBioHistory(accountToken, userId) {
    if (!accountToken || !userId) return null;
    const user = this.getUserById(accountToken, userId);
    const rows = this._queryAll(`
      SELECT * FROM bio_history
      WHERE account_token = ? AND user_id = ?
      ORDER BY is_current DESC, last_seen DESC, first_seen DESC, id DESC
    `, [accountToken, userId]);
    const history = rows.map((r) => ({
      id: r.id,
      user_id: r.user_id,
      bio: r.bio || '',
      first_seen: r.first_seen || null,
      last_seen: r.last_seen || null,
      is_current: Boolean(r.is_current),
    }));
    const current = history.find((h) => h.is_current) || history[0] || null;
    return {
      user_id: userId,
      name: user?.name || 'Unknown',
      bio: current?.bio || user?.bio || '',
      history,
      total: history.length,
      changes: Math.max(0, history.length - 1),
    };
  }

  getBioChangesMap(accountToken) {
    if (!accountToken) return {};
    const rows = this._queryAll(`
      SELECT user_id, bio, is_current, first_seen, last_seen
      FROM bio_history
      WHERE account_token = ?
      ORDER BY is_current DESC, last_seen DESC, id DESC
    `, [accountToken]);
    const map = {};
    for (const r of rows) {
      if (!map[r.user_id]) {
        map[r.user_id] = { current_bio: '', previous_bios: [], total: 0 };
      }
      map[r.user_id].total += 1;
      if (r.is_current && !map[r.user_id].current_bio) {
        map[r.user_id].current_bio = r.bio;
      } else {
        map[r.user_id].previous_bios.push(r.bio);
      }
    }
    return map;
  }

  getUsersHistory(accountToken, { userId = null } = {}) {
    if (!accountToken) return [];
    const userFilter = userId ? 'AND user_id = ?' : '';
    const baseParams = userId ? [accountToken, userId] : [accountToken];

    const users = this._queryAll(
      `SELECT * FROM users WHERE account_token = ? ${userFilter} ORDER BY last_seen DESC`,
      baseParams
    ).map((u) => this._parseUserRow(u));

    if (!users.length) return [];

    const profilesByUser = new Map();
    for (const p of this._queryAll(
      `SELECT user_id, about, gender, status, birthday, is_private, show_list, stats, profile_json, fetched_at FROM user_profiles WHERE account_token = ? ${userFilter}`,
      baseParams
    )) {
      const parse = (s, fb) => { try { return s ? JSON.parse(s) : fb; } catch (e) { return fb; } };
      profilesByUser.set(p.user_id, {
        ...p,
        is_private: Boolean(p.is_private),
        show_list: parse(p.show_list, []),
        stats: parse(p.stats, {}),
        profile: parse(p.profile_json, null),
      });
    }

    const avatarsByUser = new Map();
    for (const a of this._queryAll(
      `SELECT * FROM avatar_history WHERE account_token = ? ${userFilter} ORDER BY is_current DESC, first_seen DESC, id DESC`,
      baseParams
    )) {
      if (!avatarsByUser.has(a.user_id)) avatarsByUser.set(a.user_id, []);
      avatarsByUser.get(a.user_id).push(this._formatAvatarHistoryRow(a));
    }

    const namesByUser = new Map();
    for (const n of this._queryAll(
      `SELECT id, user_id, name, first_seen, last_seen, is_current FROM username_history WHERE account_token = ? ${userFilter} ORDER BY is_current DESC, last_seen DESC, first_seen DESC, id DESC`,
      baseParams
    )) {
      if (!namesByUser.has(n.user_id)) namesByUser.set(n.user_id, []);
      namesByUser.get(n.user_id).push({
        id: n.id,
        name: n.name,
        first_seen: n.first_seen || null,
        last_seen: n.last_seen || null,
        is_current: Boolean(n.is_current),
      });
    }

    const biosByUser = new Map();
    for (const b of this._queryAll(
      `SELECT id, user_id, bio, first_seen, last_seen, is_current FROM bio_history WHERE account_token = ? ${userFilter} ORDER BY is_current DESC, last_seen DESC, first_seen DESC, id DESC`,
      baseParams
    )) {
      if (!biosByUser.has(b.user_id)) biosByUser.set(b.user_id, []);
      biosByUser.get(b.user_id).push({
        id: b.id,
        bio: b.bio,
        first_seen: b.first_seen || null,
        last_seen: b.last_seen || null,
        is_current: Boolean(b.is_current),
      });
    }

    const topicsMap = new Map();
    for (const r of this._queryAll(
      `SELECT author_id, COUNT(*) AS cnt, COALESCE(SUM(likes), 0) AS likes_sum FROM topics WHERE account_token = ? ${userId ? 'AND author_id = ?' : ''} GROUP BY author_id`,
      baseParams
    )) {
      topicsMap.set(r.author_id, { count: r.cnt || 0, likes_sum: r.likes_sum || 0 });
    }

    const commentsMap = new Map();
    for (const r of this._queryAll(
      `SELECT author_id, COUNT(*) AS cnt FROM comments WHERE account_token = ? ${userId ? 'AND author_id = ?' : ''} GROUP BY author_id`,
      baseParams
    )) {
      commentsMap.set(r.author_id, r.cnt || 0);
    }

    const chatsMap = new Map();
    for (const r of this._queryAll(
      `SELECT other_user_id, COUNT(*) AS cnt FROM chats WHERE account_token = ? ${userId ? 'AND other_user_id = ?' : ''} GROUP BY other_user_id`,
      baseParams
    )) {
      chatsMap.set(r.other_user_id, r.cnt || 0);
    }

    const messagesMap = new Map();
    for (const r of this._queryAll(
      `SELECT sender_id, COUNT(*) AS cnt FROM messages WHERE account_token = ? ${userId ? 'AND sender_id = ?' : ''} GROUP BY sender_id`,
      baseParams
    )) {
      messagesMap.set(r.sender_id, r.cnt || 0);
    }

    const visitorsMap = new Map();
    for (const r of this._queryAll(
      `SELECT COALESCE(matched_user_id, user_id) AS uid, MAX(visit_count) AS visits, MAX(last_seen) AS last_visit FROM visitors WHERE account_token = ? AND (matched_user_id IS NOT NULL OR is_locked = 0) ${userId ? 'AND COALESCE(matched_user_id, user_id) = ?' : ''} GROUP BY uid`,
      baseParams
    )) {
      visitorsMap.set(r.uid, { visits: r.visits || 0, last_visit: r.last_visit || null });
    }

    const favesMap = new Map();
    for (const r of this._queryAll(
      `SELECT user_id, GROUP_CONCAT(direction) AS dirs, MAX(fave_created_at) AS fave_at FROM faves WHERE account_token = ? ${userFilter} GROUP BY user_id`,
      baseParams
    )) {
      favesMap.set(r.user_id, {
        directions: r.dirs ? r.dirs.split(',').filter(Boolean) : [],
        fave_at: r.fave_at || null,
      });
    }

    const watchMap = new Map();
    for (const r of this._queryAll(
      `SELECT user_id, is_active, added_at, ended_at FROM watch_users WHERE account_token = ? ${userFilter}`,
      baseParams
    )) {
      watchMap.set(r.user_id, r);
    }

    const notesMap = this.getUserNotesMap(accountToken, userId);

    return users.map((u) => {
      const prof = profilesByUser.get(u.user_id) || null;
      const rawProf = prof?.profile || null;
      const avatarHist = avatarsByUser.get(u.user_id) || [];
      const nameHist = namesByUser.get(u.user_id) || [];
      const bioHist = biosByUser.get(u.user_id) || [];
      const tInfo = topicsMap.get(u.user_id) || { count: u.topics_found || 0, likes_sum: 0 };
      const cCount = commentsMap.get(u.user_id) || 0;
      const chCount = chatsMap.get(u.user_id) || 0;
      const mCount = messagesMap.get(u.user_id) || 0;
      const vInfo = visitorsMap.get(u.user_id) || { visits: 0, last_visit: null };
      const fInfo = favesMap.get(u.user_id) || { directions: [], fave_at: null };
      const wInfo = watchMap.get(u.user_id) || null;
      const nInfo = notesMap.get(u.user_id) || { note: '', tags: [], updated_at: null };

      const wakieLastSeen = rawProf?.last_seen || u.wakie_last_seen || null;
      const bio = u.bio || prof?.about || rawProf?.about || rawProf?.expertise || '';
      const languages = (Array.isArray(u.languages) && u.languages.length > 0)
        ? u.languages
        : (Array.isArray(rawProf?.user_languages) ? rawProf.user_languages : []);
      const customInfo = Array.isArray(rawProf?.custom_info)
        ? rawProf.custom_info.flat().filter((x) => x && x.t)
        : [];
      const previousNames = nameHist.filter((n) => !n.is_current).map((n) => n.name).filter(Boolean);

      const changeDates = [
        ...avatarHist.map((a) => a.first_seen || a.last_seen),
        ...nameHist.map((n) => n.first_seen || n.last_seen),
        ...bioHist.map((b) => b.first_seen || b.last_seen),
      ].filter(Boolean).sort();
      const lastChangeAt = changeDates.length > 0 ? changeDates[changeDates.length - 1] : null;

      return {
        user_id: u.user_id,
        name: u.name || 'Unknown',
        avatar_url: u.avatar_url || '',
        avatar_path: u.avatar_path || '',
        first_seen: u.first_seen || null,
        last_seen: u.last_seen || null,
        wakie_last_seen: wakieLastSeen,
        age: (u.age && u.age !== 'N/A') ? u.age : (rawProf?.age !== undefined && rawProf?.age !== null ? String(rawProf.age) : 'N/A'),
        gender: u.gender || prof?.gender || rawProf?.gender || '',
        country: (u.country && u.country !== 'Unknown') ? u.country : ((rawProf?.country?.title || rawProf?.country) || 'Unknown'),
        status: u.status || prof?.status || rawProf?.status || '',
        timezone: u.timezone || rawProf?.timezone || '',
        languages,
        rating_value: Number(u.rating_value || rawProf?.rating?.value || 0),
        rating_count: Number(u.rating_count || rawProf?.rating?.count || 0),
        in_faves: u.in_faves || rawProf?.in_faves || '',
        bio,
        birthday: prof?.birthday || rawProf?.birthday || '',
        is_favorite: Boolean(u.is_favorite),
        is_watching: Boolean(wInfo && wInfo.is_active !== 0),
        watch_started_at: wInfo?.added_at || null,
        watch_ended_at: wInfo?.ended_at || null,
        username_history: nameHist,
        username_changes: Math.max(0, nameHist.length - 1),
        previous_names: previousNames,
        avatar_history: avatarHist,
        avatar_versions: avatarHist.length,
        avatar_changes: Math.max(0, avatarHist.length - 1),
        bio_history: bioHist,
        bio_changes: Math.max(0, bioHist.length - 1),
        topics_found: Math.max(Number(u.topics_found || 0), tInfo.count),
        topics_likes_sum: tInfo.likes_sum,
        comments_count: cCount,
        chats_count: chCount,
        messages_count: mCount,
        visitor_visits: vInfo.visits,
        last_visit: vInfo.last_visit,
        fave_directions: fInfo.directions,
        profile_cached: Boolean(prof),
        profile_fetched_at: prof?.fetched_at || null,
        profile_stats: prof?.stats || null,
        custom_info: customInfo,
        is_private: Boolean(prof?.is_private),
        show_list: prof?.show_list || [],
        last_change_at: lastChangeAt,
        private_note: nInfo.note || '',
        private_tags: nInfo.tags || [],
        note_updated_at: nInfo.updated_at || null,
      };
    });
  }

  _recordAvatarVersion(accountToken, userId, avatarUrl, avatarKey, now) {
    // A genuinely new picture cancels any "cleared baseline" suppression for this user.
    this.db.run('DELETE FROM avatar_clear_state WHERE account_token = ? AND user_id = ?', [accountToken, userId]);
    const existing = this._queryOne(
      'SELECT * FROM avatar_history WHERE account_token = ? AND user_id = ? AND avatar_key = ?',
      [accountToken, userId, avatarKey]
    );
    let localUrl = '';
    if (existing) {
      const hasFile = existing.status === 'downloaded' && existing.file_path && this._avatarFileExists(existing.file_path);
      if (hasFile && existing.local_url) localUrl = existing.local_url;
      this.db.run('UPDATE avatar_history SET is_current = 0 WHERE account_token = ? AND user_id = ?', [accountToken, userId]);
      if (hasFile) {
        this.db.run(`
          UPDATE avatar_history
          SET avatar_url = ?, last_seen = ?, is_current = 1, local_url = ?, last_error = NULL
          WHERE id = ?
        `, [avatarUrl, now, localUrl, existing.id]);
      } else {
        this.db.run(`
          UPDATE avatar_history
          SET avatar_url = ?, last_seen = ?, is_current = 1, local_url = NULL, file_path = NULL,
              content_type = '', file_size = 0, status = 'pending', attempts = 0, last_error = NULL,
              last_attempt_at = NULL, downloaded_at = NULL
          WHERE id = ?
        `, [avatarUrl, now, existing.id]);
      }
      if (!existing.is_current && this.isWatchingUser(accountToken, userId)) {
        this.upsertWatchActivities(accountToken, userId, [{
          activity_type: 'avatar',
          object_id: `${avatarKey}:${now}`,
          title: 'Changed profile picture',
          url: localUrl || avatarUrl,
          activity_at: now,
          metadata: { avatar_url: avatarUrl },
        }]);
      }
      return { local_url: localUrl, suppressed: false, status: hasFile ? 'downloaded' : 'pending' };
    }

    this.db.run('UPDATE avatar_history SET is_current = 0 WHERE account_token = ? AND user_id = ?', [accountToken, userId]);
    this.db.run(`
      INSERT INTO avatar_history (
        account_token, user_id, avatar_key, avatar_url, status, attempts,
        first_seen, last_seen, is_current
      ) VALUES (?, ?, ?, ?, 'pending', 0, ?, ?, 1)
    `, [accountToken, userId, avatarKey, avatarUrl, now, now]);
    if (this.isWatchingUser(accountToken, userId)) {
      this.upsertWatchActivities(accountToken, userId, [{
        activity_type: 'avatar',
        object_id: avatarKey || avatarUrl,
        title: 'Changed profile picture',
        url: avatarUrl,
        activity_at: now,
        metadata: { avatar_url: avatarUrl },
      }]);
    }
    return { local_url: '', suppressed: false, status: 'pending' };
  }

  _touchAvatarVersion(accountToken, userId, avatarUrl, avatarKey, now) {
    const row = this._queryOne(
      'SELECT * FROM avatar_history WHERE account_token = ? AND user_id = ? AND avatar_key = ?',
      [accountToken, userId, avatarKey]
    );
    if (row) {
      const hasLocal = row.status === 'downloaded' && row.local_url && row.file_path && this._avatarFileExists(row.file_path);
      this.db.run(
        'UPDATE avatar_history SET is_current = 0 WHERE account_token = ? AND user_id = ? AND avatar_key != ?',
        [accountToken, userId, avatarKey]
      );
      this.db.run(
        'UPDATE avatar_history SET avatar_url = ?, last_seen = ?, is_current = 1 WHERE id = ?',
        [this._normalizeAvatarUrl(avatarUrl) || row.avatar_url || avatarUrl, now, row.id]
      );
      return { local_url: hasLocal ? row.local_url : '', suppressed: false, status: hasLocal ? 'downloaded' : row.status };
    }
    // No history row for this picture. If this is the picture explicitly cleared from
    // image data, leave it suppressed until the user actually changes picture.
    const cleared = this._queryOne(
      'SELECT suppressed_key FROM avatar_clear_state WHERE account_token = ? AND user_id = ?',
      [accountToken, userId]
    );
    if (cleared && cleared.suppressed_key === avatarKey) {
      return { local_url: '', suppressed: true, status: 'suppressed' };
    }
    return this._recordAvatarVersion(accountToken, userId, avatarUrl, avatarKey, now);
  }

  _resolveAvatarUpdate(accountToken, userId, incomingUrl, now, existingUser = null) {
    const existing = existingUser !== null ? existingUser : this._queryOne(
      'SELECT avatar_url, avatar_path, avatar_key FROM users WHERE user_id = ? AND account_token = ?',
      [userId, accountToken]
    );
    let nextUrl = existing?.avatar_url || '';
    let nextPath = existing?.avatar_path || '';
    let nextKey = existing?.avatar_key || (nextUrl ? this._avatarKeyForUrl(nextUrl) : '');
    const normalized = this._normalizeAvatarUrl(incomingUrl);
    if (normalized) {
      const incomingKey = this._avatarKeyForUrl(normalized);
      const existingKey = existing
        ? (existing.avatar_key || (nextUrl ? this._avatarKeyForUrl(nextUrl) : ''))
        : '';
      if (!existing || incomingKey !== existingKey) {
        const tracked = this._recordAvatarVersion(accountToken, userId, normalized, incomingKey, now);
        nextUrl = normalized;
        nextKey = incomingKey;
        nextPath = tracked.local_url || '';
      } else {
        const tracked = this._touchAvatarVersion(accountToken, userId, normalized, incomingKey, now);
        nextUrl = nextUrl || normalized;
        nextKey = incomingKey;
        const existingLocal = existing?.avatar_path ? this._validAvatarLocalUrl(existing.avatar_path) : '';
        nextPath = existingLocal || tracked.local_url || '';
      }
    }
    return { avatar_url: nextUrl, avatar_path: nextPath, avatar_key: nextKey };
  }

  _backfillAvatarHistory() {
    try {
      const users = this._queryAll("SELECT account_token, user_id, avatar_url, avatar_key FROM users WHERE avatar_url IS NOT NULL AND avatar_url != ''");
      if (!users.length) return;
      const now = new Date().toISOString();
      let dirty = false;
      for (const u of users) {
        if (!u.account_token || !u.user_id) continue;
        const normalized = this._normalizeAvatarUrl(u.avatar_url);
        if (!normalized) continue;
        const key = this._avatarKeyForUrl(normalized);
        if (!key) continue;
        if (u.avatar_key !== key) {
          this.db.run('UPDATE users SET avatar_key = ? WHERE user_id = ? AND account_token = ?', [key, u.user_id, u.account_token]);
          dirty = true;
        }
        const row = this._queryOne(
          'SELECT * FROM avatar_history WHERE account_token = ? AND user_id = ? AND avatar_key = ?',
          [u.account_token, u.user_id, key]
        );
        if (!row) {
          this._touchAvatarVersion(u.account_token, u.user_id, normalized, key, now);
          dirty = true;
        } else {
          // A download recorded as done whose file disappeared should be fetched again.
          if (row.status === 'downloaded' && row.file_path && !this._avatarFileExists(row.file_path)) {
            this.db.run(`
              UPDATE avatar_history
              SET status = 'pending', local_url = NULL, file_path = NULL, file_size = 0,
                  attempts = 0, last_error = NULL, last_attempt_at = NULL, downloaded_at = NULL
              WHERE id = ?
            `, [row.id]);
            dirty = true;
          }
          if (!row.is_current) {
            this.db.run('UPDATE avatar_history SET is_current = 0 WHERE account_token = ? AND user_id = ? AND avatar_key != ?', [u.account_token, u.user_id, key]);
            this.db.run('UPDATE avatar_history SET is_current = 1 WHERE id = ?', [row.id]);
            dirty = true;
          }
        }
      }
      if (dirty) this._save();
    } catch (e) {
      console.log('[DB] Avatar history backfill failed:', e.message);
    }
  }

  getPendingAvatarDownloads(accountToken, limit = 6) {
    if (!accountToken) return [];
    const cutoff = new Date(Date.now() - 30 * 1000).toISOString();
    const lim = Math.max(1, Math.min(Number(limit) || 6, 20));
    return this._queryAll(`
      SELECT * FROM avatar_history
      WHERE account_token = ?
        AND (
          status = 'pending'
          OR (status = 'failed' AND attempts < 3 AND (last_attempt_at IS NULL OR last_attempt_at <= ?))
        )
      ORDER BY id ASC
      LIMIT ?
    `, [accountToken, cutoff, lim]);
  }

  markAvatarDownloaded(id, info) {
    const row = this._queryOne('SELECT * FROM avatar_history WHERE id = ?', [id]);
    if (!row) return { removed: true };
    const now = info.downloaded_at || new Date().toISOString();
    this.db.run(`
      UPDATE avatar_history
      SET status = 'downloaded', local_url = ?, file_path = ?, content_type = ?, file_size = ?,
          downloaded_at = ?, last_error = NULL, last_attempt_at = ?
      WHERE id = ?
    `, [info.local_url, info.file_path, info.content_type || '', info.file_size || 0, now, now, id]);
    this.db.run(
      'UPDATE users SET avatar_path = ? WHERE account_token = ? AND user_id = ? AND avatar_key = ?',
      [info.local_url, row.account_token, row.user_id, row.avatar_key]
    );
    this._save();
    return { removed: false, row };
  }

  markAvatarDownloadFailed(id, errorMessage) {
    const row = this._queryOne('SELECT id FROM avatar_history WHERE id = ?', [id]);
    if (!row) return false;
    const now = new Date().toISOString();
    this.db.run(`
      UPDATE avatar_history
      SET status = 'failed', attempts = attempts + 1, last_error = ?, last_attempt_at = ?
      WHERE id = ?
    `, [String(errorMessage || 'download_failed').slice(0, 500), now, id]);
    this._save();
    return true;
  }

  getCurrentAvatarMap(accountToken) {
    if (!accountToken) return {};
    const rows = this._queryAll(
      'SELECT user_id, avatar_url, avatar_path FROM users WHERE account_token = ?',
      [accountToken]
    );
    const map = {};
    for (const r of rows) {
      const local = this._validAvatarLocalUrl(r.avatar_path);
      if (local) {
        map[r.user_id] = { url: local, avatar_url: r.avatar_url || '', avatar_path: local };
      } else if (r.avatar_url) {
        map[r.user_id] = { url: r.avatar_url, avatar_url: r.avatar_url, avatar_path: '' };
      }
    }
    return map;
  }

  getAvatarDataStats(accountToken) {
    const empty = {
      users_with_avatars: 0,
      users_with_history: 0,
      total_versions: 0,
      downloaded_files: 0,
      downloaded_bytes: 0,
      pending: 0,
      failed: 0,
      kept_users: 0,
      kept_versions: 0,
      kept_bytes: 0,
    };
    if (!accountToken) return empty;
    const usersWithAvatars = this._queryOne(
      "SELECT COUNT(*) as count FROM users WHERE account_token = ? AND avatar_url IS NOT NULL AND avatar_url != ''",
      [accountToken]
    );
    const usersWithHistory = this._queryOne(
      'SELECT COUNT(DISTINCT user_id) as count FROM avatar_history WHERE account_token = ?',
      [accountToken]
    );
    const versions = this._queryOne(
      'SELECT COUNT(*) as count FROM avatar_history WHERE account_token = ?',
      [accountToken]
    );
    const downloaded = this._queryOne(
      "SELECT COUNT(*) as count, COALESCE(SUM(file_size), 0) as bytes FROM avatar_history WHERE account_token = ? AND status = 'downloaded'",
      [accountToken]
    );
    const pending = this._queryOne(
      "SELECT COUNT(*) as count FROM avatar_history WHERE account_token = ? AND (status = 'pending' OR (status = 'failed' AND attempts < 3))",
      [accountToken]
    );
    const failed = this._queryOne(
      "SELECT COUNT(*) as count FROM avatar_history WHERE account_token = ? AND status = 'failed' AND attempts >= 3",
      [accountToken]
    );
    const kept = this._queryOne(
      'SELECT COUNT(*) as count FROM avatar_keep_users WHERE account_token = ?',
      [accountToken]
    );
    const keptHistory = this._queryOne(`
      SELECT COUNT(*) as count, COALESCE(SUM(h.file_size), 0) as bytes
      FROM avatar_history h
      INNER JOIN avatar_keep_users k ON k.account_token = h.account_token AND k.user_id = h.user_id
      WHERE h.account_token = ?
    `, [accountToken]);
    return {
      users_with_avatars: usersWithAvatars?.count || 0,
      users_with_history: usersWithHistory?.count || 0,
      total_versions: versions?.count || 0,
      downloaded_files: downloaded?.count || 0,
      downloaded_bytes: downloaded?.bytes || 0,
      pending: pending?.count || 0,
      failed: failed?.count || 0,
      kept_users: kept?.count || 0,
      kept_versions: keptHistory?.count || 0,
      kept_bytes: keptHistory?.bytes || 0,
    };
  }

  getAvatarHistory(accountToken, userId) {
    if (!accountToken || !userId) return null;
    const user = this.getUserById(accountToken, userId);
    const keep = this._queryOne(
      'SELECT * FROM avatar_keep_users WHERE account_token = ? AND user_id = ?',
      [accountToken, userId]
    );
    const rows = this._queryAll(
      'SELECT * FROM avatar_history WHERE account_token = ? AND user_id = ? ORDER BY is_current DESC, first_seen DESC, id DESC',
      [accountToken, userId]
    );
    const history = rows.map(r => this._formatAvatarHistoryRow(r));
    const current = history.find(h => h.is_current) || null;
    const localUrl = user?.avatar_path ? this._validAvatarLocalUrl(user.avatar_path) : '';
    return {
      user_id: userId,
      name: user?.name || keep?.name || 'Unknown',
      avatar_url: user?.avatar_url || '',
      local_url: localUrl,
      display_url: localUrl || user?.avatar_url || '',
      history,
      current,
      kept: Boolean(keep),
      keep: keep ? {
        user_id: keep.user_id,
        name: keep.name || '',
        avatar_url: keep.avatar_url || '',
        note: keep.note || '',
        added_at: keep.added_at,
        updated_at: keep.updated_at,
      } : null,
      total: history.length,
    };
  }

  getAvatarUsersSummary(accountToken, search = null) {
    if (!accountToken) return [];
    const params = [accountToken];
    let searchSql = '';
    const term = typeof search === 'string' ? search.trim() : '';
    if (term) {
      searchSql = 'AND (u.name LIKE ? OR u.user_id LIKE ?)';
      const like = `%${term}%`;
      params.push(like, like);
    }
    const rows = this._queryAll(`
      SELECT u.user_id, u.name, u.avatar_url, u.avatar_path, u.avatar_key, u.last_seen, u.topics_found,
        (SELECT COUNT(*) FROM avatar_history h
          WHERE h.account_token = u.account_token AND h.user_id = u.user_id) AS history_count,
        (SELECT MAX(h.last_seen) FROM avatar_history h
          WHERE h.account_token = u.account_token AND h.user_id = u.user_id) AS last_picture_seen,
        (SELECT h.status FROM avatar_history h
          WHERE h.account_token = u.account_token AND h.user_id = u.user_id AND h.is_current = 1 LIMIT 1) AS current_status,
        EXISTS(SELECT 1 FROM avatar_keep_users k
          WHERE k.account_token = u.account_token AND k.user_id = u.user_id) AS kept
      FROM users u
      WHERE u.account_token = ?
        AND (
          (u.avatar_url IS NOT NULL AND u.avatar_url != '')
          OR EXISTS(SELECT 1 FROM avatar_history h
            WHERE h.account_token = u.account_token AND h.user_id = u.user_id)
        )
        ${searchSql}
      ORDER BY COALESCE(last_picture_seen, u.last_seen) DESC, u.name ASC
    `, params);
    return rows.map(r => {
      const local = this._validAvatarLocalUrl(r.avatar_path);
      return {
        user_id: r.user_id,
        name: r.name || 'Unknown',
        avatar_url: r.avatar_url || '',
        local_url: local,
        display_url: local || r.avatar_url || '',
        history_count: r.history_count || 0,
        current_status: r.current_status || '',
        kept: Boolean(r.kept),
        last_seen: r.last_seen || null,
        last_picture_seen: r.last_picture_seen || null,
      };
    });
  }

  getAvatarKeepList(accountToken) {
    if (!accountToken) return [];
    const rows = this._queryAll(`
      SELECT k.user_id, k.name AS keep_name, k.avatar_url AS keep_avatar_url, k.note, k.added_at, k.updated_at,
        u.name AS user_name, u.avatar_url, u.avatar_path,
        (SELECT COUNT(*) FROM avatar_history h
          WHERE h.account_token = k.account_token AND h.user_id = k.user_id) AS history_count
      FROM avatar_keep_users k
      LEFT JOIN users u ON u.account_token = k.account_token AND u.user_id = k.user_id
      WHERE k.account_token = ?
      ORDER BY k.updated_at DESC, k.user_id ASC
    `, [accountToken]);
    return rows.map(r => {
      const local = this._validAvatarLocalUrl(r.avatar_path);
      return {
        user_id: r.user_id,
        name: r.keep_name || r.user_name || 'Unknown',
        avatar_url: local || r.avatar_url || r.keep_avatar_url || '',
        source_avatar_url: r.avatar_url || r.keep_avatar_url || '',
        note: r.note || '',
        history_count: r.history_count || 0,
        added_at: r.added_at,
        updated_at: r.updated_at,
      };
    });
  }

  setAvatarKeep(accountToken, userId, keep, meta = {}) {
    if (!accountToken || !userId) return false;
    const now = new Date().toISOString();
    if (!keep) {
      this.db.run('DELETE FROM avatar_keep_users WHERE account_token = ? AND user_id = ?', [accountToken, userId]);
      this._save();
      return true;
    }
    const user = this.getUserById(accountToken, userId);
    const existing = this._queryOne(
      'SELECT * FROM avatar_keep_users WHERE account_token = ? AND user_id = ?',
      [accountToken, userId]
    );
    const metaName = typeof meta.name === 'string' ? meta.name.trim() : '';
    const name = metaName || existing?.name || user?.name || 'Unknown';
    const avatarUrl = (typeof meta.avatar_url === 'string' && meta.avatar_url) || existing?.avatar_url || user?.avatar_url || '';
    const note = meta.note !== undefined ? String(meta.note || '') : (existing?.note || '');
    this.db.run(`
      INSERT INTO avatar_keep_users(account_token, user_id, name, avatar_url, note, added_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_token, user_id) DO UPDATE SET
        name = excluded.name,
        avatar_url = excluded.avatar_url,
        note = excluded.note,
        updated_at = excluded.updated_at
    `, [accountToken, userId, name, avatarUrl, note, existing?.added_at || now, now]);
    this._save();
    return true;
  }

  updateAvatarKeep(accountToken, userId, fields = {}) {
    if (!accountToken || !userId) return false;
    const existing = this._queryOne(
      'SELECT * FROM avatar_keep_users WHERE account_token = ? AND user_id = ?',
      [accountToken, userId]
    );
    if (!existing) return false;
    const now = new Date().toISOString();
    const name = fields.name !== undefined ? String(fields.name || '').trim() : existing.name;
    const note = fields.note !== undefined ? String(fields.note || '') : existing.note;
    this.db.run(
      'UPDATE avatar_keep_users SET name = ?, note = ?, updated_at = ? WHERE account_token = ? AND user_id = ?',
      [name || existing.name || 'Unknown', note || '', now, accountToken, userId]
    );
    this._save();
    return true;
  }

  clearAvatarImageData(accountToken) {
    if (!accountToken) {
      return {
        files: [], files_count: 0, histories_deleted: 0, kept_histories: 0,
        kept_users: 0, users_cleared: 0,
      };
    }
    const now = new Date().toISOString();
    const keepRows = this._queryAll('SELECT user_id FROM avatar_keep_users WHERE account_token = ?', [accountToken]);
    const keepIds = [...new Set(keepRows.map(r => r.user_id).filter(Boolean))];
    const keepSet = new Set(keepIds);
    const histories = this._queryAll('SELECT * FROM avatar_history WHERE account_token = ?', [accountToken]);
    const users = this._queryAll('SELECT user_id, avatar_url, avatar_key, avatar_path FROM users WHERE account_token = ?', [accountToken]);

    const files = new Map();
    let historiesDeleted = 0;
    let keptHistories = 0;
    for (const h of histories) {
      if (keepSet.has(h.user_id)) {
        keptHistories++;
        continue;
      }
      historiesDeleted++;
      if (h.file_path) files.set(h.file_path, h.file_size || 0);
    }

    // Suppress immediate re-creation of the exact picture that was just cleared.
    const keyByUser = new Map();
    for (const u of users) {
      if (keepSet.has(u.user_id)) continue;
      const key = u.avatar_key || (u.avatar_url ? this._avatarKeyForUrl(u.avatar_url) : '');
      if (key) keyByUser.set(u.user_id, key);
    }
    for (const h of histories) {
      if (keepSet.has(h.user_id) || keyByUser.has(h.user_id)) continue;
      if (h.is_current && h.avatar_key) keyByUser.set(h.user_id, h.avatar_key);
    }
    for (const [uid, key] of keyByUser.entries()) {
      this.db.run(`
        INSERT INTO avatar_clear_state(account_token, user_id, suppressed_key, cleared_at)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(account_token, user_id) DO UPDATE SET
          suppressed_key = excluded.suppressed_key,
          cleared_at = excluded.cleared_at
      `, [accountToken, uid, key, now]);
    }

    const placeholders = keepIds.map(() => '?').join(',');
    if (keepIds.length > 0) {
      this.db.run(`DELETE FROM avatar_clear_state WHERE account_token = ? AND user_id IN (${placeholders})`, [accountToken, ...keepIds]);
      this.db.run(`DELETE FROM avatar_history WHERE account_token = ? AND user_id NOT IN (${placeholders})`, [accountToken, ...keepIds]);
      this.db.run(`UPDATE users SET avatar_path = NULL WHERE account_token = ? AND user_id NOT IN (${placeholders})`, [accountToken, ...keepIds]);
    } else {
      this.db.run('DELETE FROM avatar_history WHERE account_token = ?', [accountToken]);
      this.db.run('UPDATE users SET avatar_path = NULL WHERE account_token = ?', [accountToken]);
    }

    const clearedUserSet = new Set();
    for (const u of users) {
      if (!keepSet.has(u.user_id) && (u.avatar_url || u.avatar_path)) clearedUserSet.add(u.user_id);
    }
    for (const h of histories) {
      if (!keepSet.has(h.user_id)) clearedUserSet.add(h.user_id);
    }

    this._save();
    return {
      files: Array.from(files.entries()).map(([file_path, file_size]) => ({ file_path, file_size })),
      files_count: files.size,
      histories_deleted: historiesDeleted,
      kept_histories: keptHistories,
      kept_users: keepIds.length,
      users_cleared: clearedUserSet.size,
    };
  }

  _extractUserMeta(options = {}) {
    const raw = options.userObj && typeof options.userObj === 'object' ? options.userObj : {};
    const gender = options.gender || raw.gender || '';
    const status = options.status || raw.status || '';
    const wakieLastSeen = options.wakieLastSeen || raw.last_seen || '';
    const ratingValue = options.ratingValue !== undefined
      ? Number(options.ratingValue || 0)
      : Number(raw.rating?.value || 0);
    const ratingCount = options.ratingCount !== undefined
      ? Number(options.ratingCount || 0)
      : Number(raw.rating?.count || 0);
    const langsArr = Array.isArray(options.languages)
      ? options.languages
      : (Array.isArray(raw.user_languages) ? raw.user_languages : null);
    const languages = langsArr && langsArr.length > 0 ? JSON.stringify(langsArr) : '';
    const timezone = options.timezone || raw.timezone || '';
    const inFaves = (options.inFaves === true || options.inFaves === 'yes' || raw.in_faves === 'yes')
      ? 'yes'
      : (options.inFaves === 'no' || raw.in_faves === 'no' ? 'no' : '');
    const bio = this._normalizeBio(
      options.bio !== undefined ? options.bio : (raw.about || raw.expertise || '')
    );
    return {
      gender,
      status,
      wakieLastSeen,
      ratingValue,
      ratingCount,
      languages,
      timezone,
      inFaves,
      bio,
    };
  }

  _parseUserRow(row) {
    if (!row) return row;
    let languages = [];
    if (Array.isArray(row.languages)) {
      languages = row.languages;
    } else if (typeof row.languages === 'string' && row.languages.trim()) {
      try {
        const parsed = JSON.parse(row.languages);
        if (Array.isArray(parsed)) languages = parsed;
      } catch (e) {
        languages = [];
      }
    }
    return {
      ...row,
      languages,
      rating_value: Number(row.rating_value || 0),
      rating_count: Number(row.rating_count || 0),
      bio: row.bio || '',
    };
  }

  upsertUser(accountToken, userId, name, age, country, avatarUrl, options = {}) {
    const now = new Date().toISOString();
    if (!accountToken || !userId) return 0;

    const existing = this._queryOne(
      'SELECT * FROM users WHERE user_id = ? AND account_token = ?',
      [userId, accountToken]
    );

    // Count actual unique topics by this user in the topics table
    const topicCountRow = this._queryOne(
      'SELECT COUNT(*) as cnt FROM topics WHERE author_id = ? AND account_token = ?',
      [userId, accountToken]
    );
    const actualTopicCount = topicCountRow ? topicCountRow.cnt : 0;
    const avatarState = this._resolveAvatarUpdate(accountToken, userId, avatarUrl, now, existing || null);
    const incomingName = this._normalizeUsername(name);
    const finalName = incomingName || this._normalizeUsername(existing?.name) || existing?.name || 'Unknown';
    const meta = this._extractUserMeta(options);

    // Keep username history in sync (ADDON 4.2). Placeholder names are ignored.
    const nameChange = this._recordUsername(accountToken, userId, incomingName, now);
    if (nameChange.changed) {
      this._recordWatchedUsernameChange(accountToken, userId, nameChange.name, nameChange.previous_name, now);
    }

    if (meta.bio) {
      const bioChange = this._recordBio(accountToken, userId, meta.bio, now);
      if (bioChange.changed) {
        this._recordWatchedBioChange(accountToken, userId, bioChange.bio, bioChange.previous_bio, now);
      }
    }

    const nextAge = (age && age !== 'N/A') ? String(age) : (existing?.age || 'N/A');
    const nextCountry = (country && country !== 'Unknown') ? country : (existing?.country || 'Unknown');
    const nextGender = meta.gender || existing?.gender || '';
    const nextStatus = meta.status || existing?.status || '';
    const nextWakieLastSeen = meta.wakieLastSeen || existing?.wakie_last_seen || '';
    const nextRatingVal = meta.ratingCount > 0 ? meta.ratingValue : Number(existing?.rating_value || 0);
    const nextRatingCnt = meta.ratingCount > 0 ? meta.ratingCount : Number(existing?.rating_count || 0);
    const nextLanguages = meta.languages || existing?.languages || '';
    const nextTimezone = meta.timezone || existing?.timezone || '';
    const nextInFaves = meta.inFaves || existing?.in_faves || '';
    const nextBio = meta.bio || existing?.bio || '';

    if (existing) {
      if (this.isWatchingUser(accountToken, userId)) {
        const watchEvs = [];
        if (nextStatus && existing.status && nextStatus !== existing.status) {
          watchEvs.push({
            activity_type: 'status',
            object_id: `${nextStatus}:${now}`,
            title: nextStatus === 'online' ? 'Came online' : `Status: ${nextStatus}`,
            text: '',
            activity_at: now,
            metadata: { status: nextStatus, previous_status: existing.status },
          });
        }
        if (nextWakieLastSeen && existing.wakie_last_seen && nextWakieLastSeen !== existing.wakie_last_seen) {
          watchEvs.push({
            activity_type: 'last_seen',
            object_id: nextWakieLastSeen,
            title: 'Last seen updated',
            text: `Wakie last seen: ${nextWakieLastSeen}`,
            activity_at: nextWakieLastSeen,
            metadata: { last_seen: nextWakieLastSeen },
          });
        }
        if (watchEvs.length) this.upsertWatchActivities(accountToken, userId, watchEvs);
      }

      // Favorites (★) are a manual addon — never auto-set from Wakie fave data.
      const nextFav = existing.is_favorite ? 1 : 0;
      this._run(`
        UPDATE users SET
          name = ?, age = ?, country = ?, avatar_url = ?, avatar_path = ?, avatar_key = ?,
          last_seen = ?, topics_found = ?, is_favorite = ?,
          gender = ?, status = ?, wakie_last_seen = ?, rating_value = ?, rating_count = ?,
          languages = ?, timezone = ?, in_faves = ?, bio = ?
        WHERE user_id = ? AND account_token = ?
      `, [
        finalName, nextAge, nextCountry, avatarState.avatar_url, avatarState.avatar_path, avatarState.avatar_key,
        now, actualTopicCount, nextFav,
        nextGender, nextStatus, nextWakieLastSeen, nextRatingVal, nextRatingCnt,
        nextLanguages, nextTimezone, nextInFaves, nextBio,
        userId, accountToken
      ]);
      return actualTopicCount;
    } else {
      this._run(`
        INSERT INTO users(
          user_id, account_token, name, age, country, avatar_url, avatar_path, avatar_key,
          topics_found, is_favorite, favorite_manual, first_seen, last_seen,
          gender, status, wakie_last_seen, rating_value, rating_count, languages, timezone, in_faves, bio
        )
        VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        userId, accountToken, finalName, nextAge, nextCountry, avatarState.avatar_url, avatarState.avatar_path,
        avatarState.avatar_key, actualTopicCount, now, now,
        nextGender, nextStatus, nextWakieLastSeen, nextRatingVal, nextRatingCnt, nextLanguages, nextTimezone, nextInFaves, nextBio
      ]);
      return actualTopicCount;
    }
  }

  setUserFavorite(accountToken, userId, isFavorite, fallbackUser = null) {
    if (!accountToken || !userId) return false;
    const now = new Date().toISOString();
    const favInt = isFavorite ? 1 : 0;
    const existing = this._queryOne(
      'SELECT user_id FROM users WHERE user_id = ? AND account_token = ?',
      [userId, accountToken]
    );

    if (existing) {
      this._recordUsername(accountToken, userId, fallbackUser?.name, now);
      this._run(
        'UPDATE users SET is_favorite = ?, favorite_manual = 1 WHERE user_id = ? AND account_token = ?',
        [favInt, userId, accountToken]
      );
    } else {
      const avatarState = this._resolveAvatarUpdate(accountToken, userId, fallbackUser?.avatar_url || '', now, null);
      const fallbackName = this._normalizeUsername(fallbackUser?.name) || 'Unknown';
      this._recordUsername(accountToken, userId, fallbackName, now);
      this._run(`
        INSERT INTO users(user_id, account_token, name, age, country, avatar_url, avatar_path, avatar_key, topics_found, is_favorite, favorite_manual, first_seen, last_seen)
        VALUES(?, ?, ?, 'N/A', 'Unknown', ?, ?, ?, 0, ?, 1, ?, ?)
      `, [
        userId, accountToken, fallbackName, avatarState.avatar_url,
        avatarState.avatar_path, avatarState.avatar_key, favInt, now, now
      ]);
    }
    return true;
  }

  _normalizeUserTags(tags) {
    const rawList = Array.isArray(tags)
      ? tags
      : (typeof tags === 'string' ? tags.split(',') : []);
    const seen = new Set();
    const out = [];
    for (const t of rawList) {
      const clean = String(t || '').trim().slice(0, 48);
      if (!clean) continue;
      const key = clean.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(clean);
      if (out.length >= 25) break;
    }
    return out;
  }

  _parseUserNoteRow(row) {
    if (!row) return { note: '', tags: [], updated_at: null };
    let tags = [];
    if (typeof row.tags === 'string' && row.tags.trim()) {
      try {
        const parsed = JSON.parse(row.tags);
        if (Array.isArray(parsed)) tags = this._normalizeUserTags(parsed);
      } catch {}
    } else if (Array.isArray(row.tags)) {
      tags = this._normalizeUserTags(row.tags);
    }
    return {
      user_id: row.user_id,
      note: row.note || '',
      tags,
      updated_at: row.updated_at || null,
    };
  }

  getUserNotesMap(accountToken, userId = null) {
    const map = new Map();
    if (!accountToken) return map;
    const rows = userId
      ? this._queryAll('SELECT * FROM user_notes WHERE account_token = ? AND user_id = ?', [accountToken, userId])
      : this._queryAll('SELECT * FROM user_notes WHERE account_token = ?', [accountToken]);
    for (const r of rows) {
      map.set(r.user_id, this._parseUserNoteRow(r));
    }
    return map;
  }

  getUserNote(accountToken, userId) {
    if (!accountToken || !userId) return { user_id: userId || '', note: '', tags: [], updated_at: null };
    const row = this._queryOne(
      'SELECT * FROM user_notes WHERE account_token = ? AND user_id = ?',
      [accountToken, userId]
    );
    return row ? this._parseUserNoteRow(row) : { user_id: userId, note: '', tags: [], updated_at: null };
  }

  setUserNote(accountToken, userId, { note = '', tags = [] } = {}) {
    if (!accountToken || !userId) return null;
    const cleanNote = typeof note === 'string' ? note.trim() : String(note || '').trim();
    const cleanTags = this._normalizeUserTags(tags);
    if (!cleanNote && cleanTags.length === 0) {
      this._run('DELETE FROM user_notes WHERE account_token = ? AND user_id = ?', [accountToken, userId]);
      return { user_id: userId, note: '', tags: [], updated_at: null };
    }
    const now = new Date().toISOString();
    this._run(`
      INSERT INTO user_notes(account_token, user_id, note, tags, updated_at)
      VALUES(?, ?, ?, ?, ?)
      ON CONFLICT(account_token, user_id) DO UPDATE SET
        note = excluded.note,
        tags = excluded.tags,
        updated_at = excluded.updated_at
    `, [accountToken, userId, cleanNote, JSON.stringify(cleanTags), now]);
    return { user_id: userId, note: cleanNote, tags: cleanTags, updated_at: now };
  }

  getUserById(accountToken, userId) {
    if (!accountToken || !userId) return null;
    const row = this._queryOne('SELECT * FROM users WHERE account_token = ? AND user_id = ?', [accountToken, userId]);
    if (!row) return null;
    const parsed = this._parseUserRow(row);
    const nInfo = this.getUserNote(accountToken, userId);
    return {
      ...parsed,
      private_note: nInfo.note || '',
      private_tags: nInfo.tags || [],
      note_updated_at: nInfo.updated_at || null,
    };
  }

  getAllUsers(accountToken) {
    if (!accountToken) return [];
    return this._queryAll('SELECT * FROM users WHERE account_token = ? ORDER BY last_seen DESC', [accountToken])
      .map(r => this._parseUserRow(r));
  }

  getUsersCount(accountToken) {
    if (!accountToken) return 0;
    const result = this._queryOne('SELECT COUNT(*) as count FROM users WHERE account_token = ?', [accountToken]);
    return result ? result.count : 0;
  }

  upsertTopic(accountToken, topicId, authorId, authorName, avatarUrl, title, likes, comments, feedType, createdAt, attachments = [], { isBoosted = false, backgroundColor = 0, backgroundImage = null } = {}) {
    const now = new Date().toISOString();
    if (!accountToken || !topicId) return { isNew: false };

    const day = createdAt ? createdAt.slice(0, 10) : now.slice(0, 10);
    const attachmentsJson = JSON.stringify(Array.isArray(attachments) ? attachments : []);
    const existing = this._queryOne(
      'SELECT topic_id, author_id, title, likes, comments, feed_type, synced_comments_count, synced_likes_count FROM topics WHERE topic_id = ? AND account_token = ?',
      [topicId, accountToken]
    );

    this._run(`
      INSERT INTO topics(topic_id, account_token, author_id, author_name, avatar_url, title, likes, comments, feed_type, attachments, created_at, fetched_at, fetched_date, first_fetched_at, is_boosted, background_color, background_image)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(topic_id, account_token) DO UPDATE SET
        author_name = excluded.author_name,
        avatar_url = excluded.avatar_url,
        title = excluded.title,
        likes = excluded.likes,
        comments = excluded.comments,
        attachments = CASE
          WHEN excluded.attachments IS NOT NULL AND excluded.attachments != '[]' THEN excluded.attachments
          ELSE topics.attachments
        END,
        fetched_at = excluded.fetched_at,
        first_fetched_at = COALESCE(topics.first_fetched_at, excluded.first_fetched_at),
        is_boosted = CASE WHEN excluded.is_boosted > 0 THEN 1 ELSE topics.is_boosted END,
        background_color = CASE WHEN excluded.background_color > 0 THEN excluded.background_color ELSE topics.background_color END,
        background_image = COALESCE(excluded.background_image, topics.background_image),
        feed_type = CASE 
          WHEN (SELECT feed_type FROM topics WHERE topic_id = excluded.topic_id AND account_token = excluded.account_token) = 'my' THEN 'my'
          WHEN (SELECT feed_type FROM topics WHERE topic_id = excluded.topic_id AND account_token = excluded.account_token) = 'personal' AND excluded.feed_type != 'my' THEN 'personal'
          ELSE excluded.feed_type 
        END
    `, [topicId, accountToken, authorId, authorName, avatarUrl, title, likes, comments, feedType, attachmentsJson, createdAt, now, day, now, isBoosted ? 1 : 0, Number(backgroundColor) || 0, backgroundImage || null]);
    const isNew = !existing;
    const nextLikes = Number(likes) || 0;
    const nextComments = Number(comments) || 0;
    const commentsChanged = nextComments > 0 && (
      existing?.synced_comments_count === null || existing?.synced_comments_count === undefined
        ? true
        : nextComments !== Number(existing.synced_comments_count)
    );
    const likesChanged = nextLikes > 0 && (
      existing?.synced_likes_count === null || existing?.synced_likes_count === undefined
        ? true
        : nextLikes !== Number(existing.synced_likes_count)
    );
    if (isNew || feedType === 'live') {
      this._matchKeywordAlertsForTopic(accountToken, {
        topic_id: topicId,
        author_id: authorId,
        author_name: authorName,
        title,
        created_at: createdAt || now,
        detected_at: now,
        is_read: isNew ? 0 : 1,
      });
    }
    return { isNew, previous: existing || null, commentsChanged, likesChanged };
  }

  markTopicCommentsSynced(accountToken, topicId) {
    if (!accountToken || !topicId) return;
    const now = new Date().toISOString();
    this._run(
      'UPDATE topics SET synced_comments_count = comments, last_comments_sync_at = ? WHERE topic_id = ? AND account_token = ?',
      [now, topicId, accountToken]
    );
  }

  markTopicLikesSynced(accountToken, topicId) {
    if (!accountToken || !topicId) return;
    this._run(
      'UPDATE topics SET synced_likes_count = likes WHERE topic_id = ? AND account_token = ?',
      [topicId, accountToken]
    );
  }

  getMyTopicsNeedingSync(accountToken, { forceAll = false } = {}) {
    if (!accountToken) return [];
    const rows = this._queryAll(`
      SELECT topic_id, comments, likes, synced_comments_count, synced_likes_count
      FROM topics
      WHERE account_token = ? AND feed_type = 'my'
      ORDER BY COALESCE(created_at, fetched_at) DESC
    `, [accountToken]);
    const list = [];
    for (const r of rows) {
      const c = Number(r.comments) || 0;
      const l = Number(r.likes) || 0;
      const needComments = forceAll
        ? c > 0
        : (c > 0 && (r.synced_comments_count === null || r.synced_comments_count === undefined || Number(r.synced_comments_count) !== c));
      const needLikes = forceAll
        ? l > 0
        : (l > 0 && (r.synced_likes_count === null || r.synced_likes_count === undefined || Number(r.synced_likes_count) !== l));
      if (needComments || needLikes) {
        list.push({ topic_id: r.topic_id, needComments, needLikes, comments: c, likes: l });
      }
    }
    return list;
  }

  enrichTopicsReactions(accountToken, topicsList, avatarMap = {}) {
    if (!accountToken || !Array.isArray(topicsList) || topicsList.length === 0) return topicsList;
    const topicIds = [...new Set(topicsList.map((t) => t?.topic_id).filter(Boolean))];
    if (topicIds.length === 0) return topicsList;

    // 1. Collect all reactor user IDs from like_users table + topic.reaction_avatars
    const placeholders = topicIds.map(() => '?').join(',');
    const likeUserRows = this._queryAll(`
      SELECT content_id, user_id, user_name, reaction_type
      FROM like_users
      WHERE account_token = ? AND content_type = 'topic' AND content_id IN (${placeholders})
    `, [accountToken, ...topicIds]);

    const userIds = new Set();
    const likeUsersByTopic = new Map();
    for (const r of likeUserRows) {
      if (!likeUsersByTopic.has(r.content_id)) likeUsersByTopic.set(r.content_id, []);
      likeUsersByTopic.get(r.content_id).push(r);
      if (r.user_id) userIds.add(r.user_id);
    }

    for (const t of topicsList) {
      const avMap = t?.reaction_avatars;
      if (avMap && typeof avMap === 'object') {
        for (const list of Object.values(avMap)) {
          if (!Array.isArray(list)) continue;
          for (const u of list) {
            if (u?.user_id) userIds.add(u.user_id);
          }
        }
      }
    }

    const userInfoById = new Map();
    if (userIds.size > 0) {
      const uidArr = [...userIds];
      for (let i = 0; i < uidArr.length; i += 400) {
        const chunk = uidArr.slice(i, i + 400);
        const uPlaceholders = chunk.map(() => '?').join(',');
        const uRows = this._queryAll(`
          SELECT user_id, name, avatar_url
          FROM users
          WHERE account_token = ? AND user_id IN (${uPlaceholders})
        `, [accountToken, ...chunk]);
        for (const u of uRows) {
          userInfoById.set(u.user_id, u);
        }
      }
    }

    for (const t of topicsList) {
      if (!t || !t.topic_id) continue;
      const rawAv = t.reaction_avatars && typeof t.reaction_avatars === 'object' ? t.reaction_avatars : {};
      const luRows = likeUsersByTopic.get(t.topic_id) || [];
      const luByUid = new Map(luRows.map((r) => [r.user_id, r]));
      const enriched = {};

      for (const [rType, list] of Object.entries(rawAv)) {
        if (!Array.isArray(list) || list.length === 0) continue;
        enriched[rType] = list.map((u) => {
          const uid = u?.user_id || '';
          const dbUser = uid ? userInfoById.get(uid) : null;
          const lu = uid ? luByUid.get(uid) : null;
          const cachedAv = uid && avatarMap?.[uid]
            ? (typeof avatarMap[uid] === 'string' ? avatarMap[uid] : (avatarMap[uid].url || avatarMap[uid].avatar_url || ''))
            : '';
          const fallbackUrl = typeof u?.url === 'string' ? u.url.replace('{size}', '304') : '';
          return {
            ...u,
            name: (dbUser?.name && dbUser.name !== 'Unknown' ? dbUser.name : '') || lu?.user_name || u?.name || '',
            url: cachedAv || fallbackUrl || dbUser?.avatar_url || '',
          };
        });
      }

      // Include reactors discovered via like_users even if topic_likes.avatars didn't include all
      for (const r of luRows) {
        const rType = r.reaction_type || 'thumbs_up';
        if (!enriched[rType]) enriched[rType] = [];
        const existingIdx = enriched[rType].findIndex((x) => x.user_id === r.user_id);
        const dbUser = userInfoById.get(r.user_id);
        const cachedAv = avatarMap?.[r.user_id]
          ? (typeof avatarMap[r.user_id] === 'string' ? avatarMap[r.user_id] : (avatarMap[r.user_id].url || avatarMap[r.user_id].avatar_url || ''))
          : '';
        const name = (dbUser?.name && dbUser.name !== 'Unknown' ? dbUser.name : '') || r.user_name || '';
        const url = cachedAv || dbUser?.avatar_url || '';
        if (existingIdx >= 0) {
          if (!enriched[rType][existingIdx].name && name) enriched[rType][existingIdx].name = name;
          if (!enriched[rType][existingIdx].url && url) enriched[rType][existingIdx].url = url;
        } else {
          enriched[rType].push({ user_id: r.user_id, name, url });
        }
      }

      t.reaction_avatars = enriched;
    }

    return topicsList;
  }

  _matchKeywordAlertsForTopic(accountToken, topic) {
    if (!accountToken || !topic?.topic_id || !topic?.title) return [];
    const alerts = this._queryAll(
      'SELECT * FROM keyword_alerts WHERE account_token = ? AND is_active = 1',
      [accountToken]
    );
    if (!alerts.length) return [];
    const lowerTitle = String(topic.title || '').toLowerCase();
    const matched = [];
    for (const al of alerts) {
      const kw = String(al.keyword || '').trim().toLowerCase();
      if (!kw || !lowerTitle.includes(kw)) continue;
      this.db.run(`
        INSERT OR IGNORE INTO keyword_alert_hits(
          account_token, alert_id, keyword, topic_id, topic_url, author_id, author_name, topic_title, created_at, detected_at, is_read
        ) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        accountToken,
        al.id,
        al.keyword,
        topic.topic_id,
        `https://wakie.com/topic/${topic.topic_id}`,
        topic.author_id || null,
        topic.author_name || null,
        topic.title || '',
        topic.created_at || topic.detected_at,
        topic.detected_at || new Date().toISOString(),
        topic.is_read ? 1 : (al.notify ? 0 : 1),
      ]);
      matched.push(al.keyword);
    }
    return matched;
  }

  getActiveAlertKeywords(accountToken) {
    if (!accountToken) return [];
    return this._queryAll(
      'SELECT id, keyword, highlight_color, notify FROM keyword_alerts WHERE account_token = ? AND is_active = 1 ORDER BY id DESC',
      [accountToken]
    );
  }

  getKeywordAlerts(accountToken) {
    if (!accountToken) return [];
    return this._queryAll(
      'SELECT * FROM keyword_alerts WHERE account_token = ? ORDER BY created_at DESC, id DESC',
      [accountToken]
    ).map((r) => ({ ...r, notify: Boolean(r.notify), is_active: Boolean(r.is_active) }));
  }

  addKeywordAlert(accountToken, keyword, { notify = true, highlight_color = 'amber' } = {}) {
    if (!accountToken) return null;
    const cleanKw = String(keyword || '').trim().slice(0, 120);
    if (!cleanKw) return null;
    const now = new Date().toISOString();
    const color = ['amber', 'blue', 'pink', 'green', 'purple'].includes(highlight_color) ? highlight_color : 'amber';
    this._run(`
      INSERT INTO keyword_alerts(account_token, keyword, notify, highlight_color, is_active, created_at)
      VALUES(?, ?, ?, ?, 1, ?)
      ON CONFLICT(account_token, keyword) DO UPDATE SET
        notify = excluded.notify,
        highlight_color = excluded.highlight_color,
        is_active = 1
    `, [accountToken, cleanKw, notify ? 1 : 0, color, now]);

    const alert = this._queryOne(
      'SELECT * FROM keyword_alerts WHERE account_token = ? AND keyword = ?',
      [accountToken, cleanKw]
    );
    // Match against already-stored topics cleanly marked as already-read (historical backfill)
    const recent = this._queryAll(
      'SELECT topic_id, author_id, author_name, title, created_at, fetched_at FROM topics WHERE account_token = ? ORDER BY COALESCE(created_at, fetched_at) DESC LIMIT 300',
      [accountToken]
    );
    const lowerKw = cleanKw.toLowerCase();
    for (const t of recent) {
      if (String(t.title || '').toLowerCase().includes(lowerKw)) {
        this.db.run(`
          INSERT OR IGNORE INTO keyword_alert_hits(
            account_token, alert_id, keyword, topic_id, topic_url, author_id, author_name, topic_title, created_at, detected_at, is_read
          ) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
        `, [
          accountToken,
          alert?.id || null,
          cleanKw,
          t.topic_id,
          `https://wakie.com/topic/${t.topic_id}`,
          t.author_id || null,
          t.author_name || null,
          t.title || '',
          t.created_at || t.fetched_at,
          now,
        ]);
      }
    }
    this._save();
    return alert ? { ...alert, notify: Boolean(alert.notify), is_active: Boolean(alert.is_active) } : null;
  }

  updateKeywordAlert(accountToken, id, fields = {}) {
    if (!accountToken || !id) return null;
    const existing = this._queryOne(
      'SELECT * FROM keyword_alerts WHERE account_token = ? AND id = ?',
      [accountToken, id]
    );
    if (!existing) return null;
    const nextActive = fields.is_active !== undefined ? (fields.is_active ? 1 : 0) : existing.is_active;
    const nextNotify = fields.notify !== undefined ? (fields.notify ? 1 : 0) : existing.notify;
    const nextColor = fields.highlight_color || existing.highlight_color || 'amber';
    this._run(
      'UPDATE keyword_alerts SET is_active = ?, notify = ?, highlight_color = ? WHERE account_token = ? AND id = ?',
      [nextActive, nextNotify, nextColor, accountToken, id]
    );
    const row = this._queryOne('SELECT * FROM keyword_alerts WHERE account_token = ? AND id = ?', [accountToken, id]);
    return row ? { ...row, notify: Boolean(row.notify), is_active: Boolean(row.is_active) } : null;
  }

  deleteKeywordAlert(accountToken, id) {
    if (!accountToken || !id) return false;
    this._run('DELETE FROM keyword_alerts WHERE account_token = ? AND id = ?', [accountToken, id]);
    return true;
  }

  getKeywordAlertHits(accountToken, { unreadOnly = false, keyword = null, limit = 100 } = {}) {
    if (!accountToken) return [];
    const conditions = ['h.account_token = ?'];
    const params = [accountToken];
    if (unreadOnly) conditions.push('h.is_read = 0');
    if (keyword) {
      conditions.push('h.keyword = ?');
      params.push(keyword);
    }
    const lim = Math.max(1, Math.min(Number(limit) || 100, 300));
    params.push(lim);
    return this._queryAll(`
      SELECT h.*, u.avatar_url AS author_avatar
      FROM keyword_alert_hits h
      LEFT JOIN users u ON u.account_token = h.account_token AND u.user_id = h.author_id
      WHERE ${conditions.join(' AND ')}
      ORDER BY h.is_read ASC, h.detected_at DESC, h.id DESC
      LIMIT ?
    `, params).map((r) => ({
      ...r,
      topic_url: r.topic_url || (r.topic_id ? `https://wakie.com/topic/${r.topic_id}` : ''),
      is_read: Boolean(r.is_read),
    }));
  }

  markKeywordAlertsRead(accountToken, hitIds = null) {
    if (!accountToken) return 0;
    if (Array.isArray(hitIds) && hitIds.length > 0) {
      const clean = hitIds.map((x) => Number(x)).filter((x) => Number.isFinite(x));
      if (!clean.length) return 0;
      const placeholders = clean.map(() => '?').join(',');
      this._run(
        `UPDATE keyword_alert_hits SET is_read = 1 WHERE account_token = ? AND id IN (${placeholders})`,
        [accountToken, ...clean]
      );
      return clean.length;
    }
    this._run('UPDATE keyword_alert_hits SET is_read = 1 WHERE account_token = ? AND is_read = 0', [accountToken]);
    return 1;
  }

  getKeywordAlertStats(accountToken) {
    if (!accountToken) return { alerts_count: 0, active_count: 0, total_hits: 0, unread_hits: 0 };
    const aRow = this._queryOne(
      'SELECT COUNT(*) AS total, SUM(CASE WHEN is_active = 1 THEN 1 ELSE 0 END) AS active FROM keyword_alerts WHERE account_token = ?',
      [accountToken]
    );
    const hRow = this._queryOne(
      'SELECT COUNT(*) AS total, SUM(CASE WHEN is_read = 0 THEN 1 ELSE 0 END) AS unread FROM keyword_alert_hits WHERE account_token = ?',
      [accountToken]
    );
    return {
      alerts_count: aRow ? (aRow.total || 0) : 0,
      active_count: aRow ? (aRow.active || 0) : 0,
      total_hits: hRow ? (hRow.total || 0) : 0,
      unread_hits: hRow ? (hRow.unread || 0) : 0,
    };
  }

  getTopicById(accountToken, topicId) {
    if (!accountToken || !topicId) return null;
    const row = this._queryOne(
      'SELECT * FROM topics WHERE account_token = ? AND topic_id = ?',
      [accountToken, topicId]
    );
    return this._parseTopicRow(row);
  }

  markTopicDeleted(accountToken, topicId, deletedAt = null) {
    if (!accountToken || !topicId) return 0;
    const now = deletedAt || new Date().toISOString();
    this._run(
      'UPDATE topics SET deleted = 1, deleted_at = COALESCE(deleted_at, ?) WHERE account_token = ? AND topic_id = ?',
      [now, accountToken, topicId]
    );
    return 1;
  }

  // #17: local "hide this user's topics" filter.
  getHiddenUsers(accountToken) {
    if (!accountToken) return [];
    return this._queryAll(
      'SELECT * FROM hidden_users WHERE account_token = ? ORDER BY hidden_at DESC',
      [accountToken]
    );
  }

  isUserHidden(accountToken, userId) {
    if (!accountToken || !userId) return false;
    const row = this._queryOne(
      'SELECT 1 AS found FROM hidden_users WHERE account_token = ? AND user_id = ?',
      [accountToken, userId]
    );
    return Boolean(row);
  }

  setHiddenUser(accountToken, userId, name = null, avatarUrl = null, hidden = true) {
    if (!accountToken || !userId) return { ok: false };
    if (hidden) {
      this._run(
        `INSERT INTO hidden_users (user_id, account_token, name, avatar_url, hidden_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(user_id, account_token) DO UPDATE SET
           name = COALESCE(excluded.name, hidden_users.name),
           avatar_url = COALESCE(excluded.avatar_url, hidden_users.avatar_url),
           hidden_at = excluded.hidden_at`,
        [userId, accountToken, name, avatarUrl, new Date().toISOString()]
      );
    } else {
      this._run(
        'DELETE FROM hidden_users WHERE account_token = ? AND user_id = ?',
        [accountToken, userId]
      );
    }
    return { ok: true, hidden: Boolean(hidden), hidden_count: this.getHiddenUsers(accountToken).length };
  }

  markTopicReported(accountToken, topicId, reported = true) {
    if (!accountToken || !topicId) return 0;
    this._run(
      'UPDATE topics SET is_reported = ? WHERE account_token = ? AND topic_id = ?',
      [reported ? 1 : 0, accountToken, topicId]
    );
    return 1;
  }

  _parseTopicRow(row) {
    if (!row) return row;
    let attachments = [];
    if (Array.isArray(row.attachments)) {
      attachments = row.attachments;
    } else if (typeof row.attachments === 'string' && row.attachments.trim()) {
      try {
        const parsed = JSON.parse(row.attachments);
        if (Array.isArray(parsed)) attachments = parsed;
      } catch (e) {
        attachments = [];
      }
    }
    let reactionCounters = {};
    if (typeof row.reaction_counters === 'string' && row.reaction_counters.trim()) {
      try {
        reactionCounters = JSON.parse(row.reaction_counters) || {};
      } catch (e) {
        reactionCounters = {};
      }
    } else if (row.reaction_counters && typeof row.reaction_counters === 'object') {
      reactionCounters = row.reaction_counters;
    }
    let reactionAvatars = {};
    if (typeof row.reaction_avatars === 'string' && row.reaction_avatars.trim()) {
      try {
        reactionAvatars = JSON.parse(row.reaction_avatars) || {};
      } catch (e) {
        reactionAvatars = {};
      }
    } else if (row.reaction_avatars && typeof row.reaction_avatars === 'object') {
      reactionAvatars = row.reaction_avatars;
    }
    return {
      ...row,
      is_reported: Boolean(row.is_reported),
      attachments,
      reaction_counters: reactionCounters,
      reaction_avatars: reactionAvatars,
      my_reaction: row.my_reaction || null,
      topic_url: row.topic_url || (row.topic_id ? `https://wakie.com/topic/${row.topic_id}` : ''),
    };
  }

  _extractMentionUserIdsFromTexts(texts = []) {
    const ids = new Set();
    const rxAt = /\[([a-f0-9]{24})@[^\]]+\]/gi;
    const rxUrl = /https?:\/\/(?:www\.)?(?:wakie\.com|wak\.ie)\/(?:user|profile|u)\/([a-f0-9]{16,32})/gi;
    for (const txt of (texts || [])) {
      if (!txt || typeof txt !== 'string') continue;
      let m;
      rxAt.lastIndex = 0;
      while ((m = rxAt.exec(txt)) !== null) ids.add(m[1]);
      rxUrl.lastIndex = 0;
      while ((m = rxUrl.exec(txt)) !== null) ids.add(m[1]);
    }
    return [...ids];
  }

  getMentionedUsersMap(accountToken, texts = []) {
    const map = {};
    if (!accountToken) return map;
    const ids = this._extractMentionUserIdsFromTexts(texts);
    if (!ids.length) return map;
    const placeholders = ids.map(() => '?').join(',');
    const rows = this._queryAll(
      `SELECT user_id, name, avatar_url, country, age, last_seen, wakie_last_seen FROM users WHERE account_token = ? AND user_id IN (${placeholders})`,
      [accountToken, ...ids]
    );
    for (const r of rows) {
      map[r.user_id] = {
        user_id: r.user_id,
        name: r.name || 'Unknown',
        avatar_url: r.avatar_url || '',
        country: r.country || '',
        age: r.age || '',
        last_seen: r.last_seen || null,
        wakie_last_seen: r.wakie_last_seen || null,
      };
    }
    return map;
  }

  getTopicByIdFull(accountToken, topicId) {
    if (!accountToken || !topicId) return null;
    const liveRow = this._queryOne(`
      SELECT topics.*, users.topics_found as author_topics, COALESCE(users.is_favorite, 0) as is_favorite,
        tl.counters as reaction_counters, tl.avatars as reaction_avatars, tl.my_reaction as my_reaction
      FROM topics
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      LEFT JOIN topic_likes tl ON topics.topic_id = tl.content_id AND topics.account_token = tl.account_token AND tl.content_type = 'topic'
      WHERE topics.account_token = ? AND topics.topic_id = ?
    `, [accountToken, topicId]);

    const snap = this.getTopicBookmarkSnapshot(accountToken, topicId);
    let topic = liveRow ? this._parseTopicRow(liveRow) : (snap?.topic_snapshot || null);
    let comments = this.getComments(accountToken, topicId);
    let fromSnapshot = false;
    if (comments.length === 0 && snap && Array.isArray(snap.comments_snapshot) && snap.comments_snapshot.length > 0) {
      comments = snap.comments_snapshot;
      fromSnapshot = true;
    }

    if (topic) {
      topic.topic_url = topic.topic_url || `https://wakie.com/topic/${topicId}`;
    }

    return {
      found: Boolean(topic),
      topic,
      comments,
      from_snapshot: fromSnapshot,
      bookmark: snap ? {
        bookmarked_at: snap.bookmarked_at,
        comments_count: snap.comments_count,
        note: snap.note || '',
        topic_url: snap.topic_url || `https://wakie.com/topic/${topicId}`,
      } : null,
      topic_url: `https://wakie.com/topic/${topicId}`,
    };
  }

  _parseTopicDateBound(dateStr, isEnd = false) {
    if (!dateStr || typeof dateStr !== 'string') return null;
    const trimmed = dateStr.trim();
    if (!trimmed) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      const localDt = new Date(`${trimmed}T${isEnd ? '23:59:59.999' : '00:00:00.000'}`);
      return Number.isNaN(localDt.getTime()) ? null : localDt.toISOString();
    }
    const d = new Date(trimmed);
    return Number.isNaN(d.getTime()) ? null : d.toISOString();
  }

  _buildTopicWhereClause(accountToken, {
    feedType = null,
    userId = null,
    search = null,
    fromDate = null,
    toDate = null,
    deletedOnly = false,
    hideHiddenUsers = false,
  } = {}) {
    const conditions = ['topics.account_token = ?'];
    const params = [accountToken];

    // #17: optionally exclude topics authored by locally hidden users.
    if (hideHiddenUsers) {
      conditions.push('topics.author_id NOT IN (SELECT user_id FROM hidden_users WHERE account_token = ?)');
      params.push(accountToken);
    }

    if (feedType === 'personal') {
      conditions.push("(topics.feed_type = 'personal' OR COALESCE(users.is_favorite, 0) = 1)");
    } else if (feedType && feedType !== 'all') {
      conditions.push('topics.feed_type = ?');
      params.push(feedType);
    }

    if (userId) {
      conditions.push('topics.author_id = ?');
      params.push(userId);
    }

    if (search) {
      conditions.push('(topics.author_name LIKE ? OR topics.title LIKE ?)');
      params.push(`%${search}%`, `%${search}%`);
    }

    const fromIso = this._parseTopicDateBound(fromDate, false);
    if (fromIso) {
      conditions.push("datetime(COALESCE(topics.created_at, topics.fetched_at)) >= datetime(?)");
      params.push(fromIso);
    }

    const toIso = this._parseTopicDateBound(toDate, true);
    if (toIso) {
      conditions.push("datetime(COALESCE(topics.created_at, topics.fetched_at)) <= datetime(?)");
      params.push(toIso);
    }

    if (deletedOnly) {
      conditions.push('COALESCE(topics.deleted, 0) = 1');
    }

    return {
      where: 'WHERE ' + conditions.join(' AND '),
      conditions,
      params,
    };
  }

  _topicOrderByClause(sort = 'date_desc') {
    switch (sort) {
      case 'date_asc':
        return 'ORDER BY COALESCE(topics.created_at, topics.fetched_at) ASC, topics.topic_id ASC';
      case 'likes_desc':
        return 'ORDER BY COALESCE(topics.likes, 0) DESC, COALESCE(topics.created_at, topics.fetched_at) DESC, topics.topic_id DESC';
      case 'comments_desc':
        return 'ORDER BY COALESCE(topics.comments, 0) DESC, COALESCE(topics.created_at, topics.fetched_at) DESC, topics.topic_id DESC';
      case 'date_desc':
      default:
        return 'ORDER BY COALESCE(topics.created_at, topics.fetched_at) DESC, topics.topic_id DESC';
    }
  }

  getTopics(accountToken, feedType = null, limit = 100, offset = 0, userId = null, search = null, options = {}) {
    if (!accountToken) return [];

    const { where, params } = this._buildTopicWhereClause(accountToken, {
      feedType,
      userId,
      search,
      fromDate: options?.fromDate || null,
      toDate: options?.toDate || null,
      deletedOnly: Boolean(options?.deletedOnly),
      hideHiddenUsers: options?.hideHiddenUsers !== false,
    });
    const orderBy = this._topicOrderByClause(options?.sort || 'date_desc');
    params.push(limit, offset);

    return this._queryAll(`
      SELECT topics.*, users.topics_found as author_topics, COALESCE(users.is_favorite, 0) as is_favorite,
        tl.counters as reaction_counters, tl.avatars as reaction_avatars, tl.my_reaction as my_reaction
      FROM topics
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      LEFT JOIN topic_likes tl ON topics.topic_id = tl.content_id AND topics.account_token = tl.account_token AND tl.content_type = 'topic'
      ${where}
      ${orderBy}
      LIMIT ? OFFSET ?
    `, params).map(row => this._parseTopicRow(row));
  }

  getTopicsBefore(accountToken, beforeId, feedType = null, limit = 100, userId = null, search = null, options = {}) {
    if (!accountToken || !beforeId) return [];

    const beforeTopic = this._queryOne(
      'SELECT COALESCE(created_at, fetched_at) as created_at, topic_id FROM topics WHERE topic_id = ? AND account_token = ?',
      [beforeId, accountToken]
    );

    if (!beforeTopic) return [];

    const { conditions, params } = this._buildTopicWhereClause(accountToken, {
      feedType,
      userId,
      search,
      fromDate: options?.fromDate || null,
      toDate: options?.toDate || null,
      deletedOnly: Boolean(options?.deletedOnly),
      hideHiddenUsers: options?.hideHiddenUsers !== false,
    });
    const sort = options?.sort || 'date_desc';
    if (sort === 'date_asc') {
      conditions.push('(COALESCE(topics.created_at, topics.fetched_at) > ? OR (COALESCE(topics.created_at, topics.fetched_at) = ? AND topics.topic_id > ?))');
    } else {
      conditions.push('(COALESCE(topics.created_at, topics.fetched_at) < ? OR (COALESCE(topics.created_at, topics.fetched_at) = ? AND topics.topic_id < ?))');
    }
    params.push(beforeTopic.created_at, beforeTopic.created_at, beforeTopic.topic_id);

    const where = 'WHERE ' + conditions.join(' AND ');
    const orderBy = this._topicOrderByClause(sort);
    params.push(limit);

    return this._queryAll(`
      SELECT topics.*, users.topics_found as author_topics, COALESCE(users.is_favorite, 0) as is_favorite,
        tl.counters as reaction_counters, tl.avatars as reaction_avatars, tl.my_reaction as my_reaction
      FROM topics
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      LEFT JOIN topic_likes tl ON topics.topic_id = tl.content_id AND topics.account_token = tl.account_token AND tl.content_type = 'topic'
      ${where}
      ${orderBy}
      LIMIT ?
    `, params).map(row => this._parseTopicRow(row));
  }

  getTopicsCount(accountToken, feedType = null, userId = null, search = null, options = {}) {
    if (!accountToken) return 0;

    const { where, params } = this._buildTopicWhereClause(accountToken, {
      feedType,
      userId,
      search,
      fromDate: options?.fromDate || null,
      toDate: options?.toDate || null,
      deletedOnly: Boolean(options?.deletedOnly),
      hideHiddenUsers: options?.hideHiddenUsers !== false,
    });

    const result = this._queryOne(`
      SELECT COUNT(*) as count
      FROM topics
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      ${where}
    `, params);
    return result ? result.count : 0;
  }

  getOldestTopicId(accountToken, feedType = 'live') {
    if (!accountToken) return null;
    const result = this._queryOne(
      'SELECT topic_id FROM topics WHERE account_token = ? AND feed_type = ? ORDER BY COALESCE(created_at, fetched_at) ASC, topic_id ASC LIMIT 1',
      [accountToken, feedType]
    );
    return result ? result.topic_id : null;
  }

  getNewestTopicId(accountToken, feedType = 'live') {
    if (!accountToken) return null;
    const result = this._queryOne(
      'SELECT topic_id FROM topics WHERE account_token = ? AND feed_type = ? ORDER BY created_at DESC LIMIT 1',
      [accountToken, feedType]
    );
    return result ? result.topic_id : null;
  }

  upsertChat(accountToken, chatId, otherUserId, otherName, avatarUrl, lastMessage, unreadCount, updatedAt, extra = {}) {
    if (!accountToken || !chatId) return;
    const now = new Date().toISOString();
    const day = now.slice(0, 10);

    const status = extra.status || null;
    const isRequest = status && String(status).toLowerCase().includes('request') ? 1 : 0;
    const rawJson = extra.raw ? JSON.stringify(extra.raw) : null;

    this._run(`
      INSERT INTO chats(chat_id, account_token, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at, fetched_date, status, is_request, raw)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(chat_id, account_token) DO UPDATE SET
        other_user_id = COALESCE(NULLIF(excluded.other_user_id, ''), chats.other_user_id),
        other_name = CASE WHEN excluded.other_name IS NOT NULL AND excluded.other_name != '' AND excluded.other_name != 'Unknown' THEN excluded.other_name ELSE chats.other_name END,
        avatar_url = COALESCE(NULLIF(excluded.avatar_url, ''), chats.avatar_url),
        last_message = CASE WHEN excluded.last_message IS NOT NULL AND excluded.last_message != '' THEN excluded.last_message ELSE chats.last_message END,
        unread_count = excluded.unread_count,
        updated_at = COALESCE(NULLIF(excluded.updated_at, ''), chats.updated_at),
        status = COALESCE(excluded.status, chats.status),
        is_request = CASE WHEN excluded.is_request > 0 THEN 1 ELSE chats.is_request END,
        raw = COALESCE(excluded.raw, chats.raw)
    `, [chatId, accountToken, otherUserId || null, otherName || null, avatarUrl || '', lastMessage || '', Number(unreadCount) || 0, updatedAt || now, day, status, isRequest, rawJson]);
  }

  getChatsUnreadStats(accountToken) {
    if (!accountToken) return { unread_messages: 0, unread_threads: 0 };
    const row = this._queryOne(`
      SELECT
        COALESCE(SUM(CASE WHEN COALESCE(unread_count, 0) > 0 THEN unread_count ELSE 0 END), 0) AS unread_messages,
        COALESCE(SUM(CASE WHEN COALESCE(unread_count, 0) > 0 THEN 1 ELSE 0 END), 0) AS unread_threads
      FROM chats
      WHERE account_token = ?
    `, [accountToken]);
    return {
      unread_messages: row ? Number(row.unread_messages) || 0 : 0,
      unread_threads: row ? Number(row.unread_threads) || 0 : 0,
    };
  }

  incrementChatUnread(accountToken, chatId, lastMessage = '', updatedAt = null) {
    if (!accountToken || !chatId) return;
    const now = updatedAt || new Date().toISOString();
    const day = now.slice(0, 10);
    const existing = this._queryOne(
      'SELECT chat_id FROM chats WHERE chat_id = ? AND account_token = ?',
      [chatId, accountToken]
    );
    if (existing) {
      this._run(`
        UPDATE chats
        SET unread_count = COALESCE(unread_count, 0) + 1,
            last_message = CASE WHEN ? != '' THEN ? ELSE last_message END,
            updated_at = ?
        WHERE chat_id = ? AND account_token = ?
      `, [lastMessage, lastMessage, now, chatId, accountToken]);
    } else {
      this._run(`
        INSERT INTO chats(chat_id, account_token, other_user_id, other_name, avatar_url, last_message, unread_count, updated_at, fetched_date)
        VALUES(?, ?, NULL, 'Unknown', '', ?, 1, ?, ?)
      `, [chatId, accountToken, lastMessage, now, day]);
    }
  }

  markChatRead(accountToken, chatId) {
    if (!accountToken || !chatId) return;
    this._run(
      'UPDATE chats SET unread_count = 0 WHERE account_token = ? AND chat_id = ?',
      [accountToken, chatId]
    );
  }

  clearAllChatsUnread(accountToken) {
    if (!accountToken) return;
    this._run(
      'UPDATE chats SET unread_count = 0 WHERE account_token = ? AND COALESCE(unread_count, 0) > 0',
      [accountToken]
    );
  }

  _buildChatsSearchClause(search) {
    const term = typeof search === 'string' ? search.trim() : '';
    if (!term) return { clause: '', params: [] };
    const like = `%${term}%`;
    return {
      clause: ` AND (
        COALESCE(chats.other_name, users.name, '') LIKE ?
        OR COALESCE(chats.last_message, '') LIKE ?
        OR EXISTS (
          SELECT 1 FROM messages m
          WHERE m.chat_id = chats.chat_id
            AND m.account_token = chats.account_token
            AND m.text LIKE ?
        )
      )`,
      params: [like, like, like]
    };
  }

  getChats(accountToken, limit = 100, offset = 0, search = null) {
    if (!accountToken) return [];
    const { clause, params } = this._buildChatsSearchClause(search);
    return this._queryAll(`
      SELECT chats.*, COALESCE(chats.other_name, users.name) as other_name, COALESCE(chats.avatar_url, users.avatar_url) as avatar_url
      FROM chats
      LEFT JOIN users ON chats.other_user_id = users.user_id AND chats.account_token = users.account_token
      WHERE chats.account_token = ?${clause}
      ORDER BY updated_at DESC
      LIMIT ? OFFSET ?
    `, [accountToken, ...params, limit, offset]);
  }

  getChatsCount(accountToken, search = null) {
    if (!accountToken) return 0;
    const { clause, params } = this._buildChatsSearchClause(search);
    const result = this._queryOne(`
      SELECT COUNT(*) as count
      FROM chats
      LEFT JOIN users ON chats.other_user_id = users.user_id AND chats.account_token = users.account_token
      WHERE chats.account_token = ?${clause}
    `, [accountToken, ...params]);
    return result ? result.count : 0;
  }

  _computeTextRetention({ existing = null, nextText = '', isDeleted = false, deletedAt = null, now = new Date().toISOString() }) {
    const incoming = typeof nextText === 'string' ? nextText : '';
    const prevText = typeof existing?.text === 'string' ? existing.text : '';
    let editHistory = [];
    if (existing?.edit_history) {
      if (Array.isArray(existing.edit_history)) {
        editHistory = [...existing.edit_history];
      } else if (typeof existing.edit_history === 'string') {
        try {
          const parsed = JSON.parse(existing.edit_history);
          if (Array.isArray(parsed)) editHistory = parsed;
        } catch {}
      }
    }

    if (isDeleted) {
      return {
        text: prevText || incoming,
        deleted: 1,
        deleted_at: existing?.deleted_at || deletedAt || now,
        edited: existing?.edited ? 1 : 0,
        edited_at: existing?.edited_at || null,
        original_text: existing?.original_text || prevText || incoming || null,
        edit_history: editHistory.length > 0 ? JSON.stringify(editHistory) : (existing?.edit_history || null),
      };
    }

    const existingTrimmed = prevText.trim();
    const incomingTrimmed = incoming.trim();
    const didEdit = Boolean(existing && existingTrimmed && incomingTrimmed && prevText !== incoming);
    if (didEdit) {
      const lastEntry = editHistory[editHistory.length - 1];
      if (!lastEntry || lastEntry.text !== prevText) {
        editHistory.push({ text: prevText, changed_at: now });
      }
    }

    return {
      text: incoming || prevText,
      deleted: existing?.deleted ? 1 : 0,
      deleted_at: existing?.deleted_at || null,
      edited: didEdit ? 1 : (existing?.edited ? 1 : 0),
      edited_at: didEdit ? now : (existing?.edited_at || null),
      original_text: didEdit ? (existing.original_text || prevText) : (existing?.original_text || null),
      edit_history: editHistory.length > 0 ? JSON.stringify(editHistory) : (existing?.edit_history || null),
    };
  }

  upsertMessage(accountToken, messageId, chatId, senderId, text, createdAt, createdTs, attachments = [], extra = {}) {
    if (!accountToken || !messageId) return;
    const now = new Date().toISOString();
    const day = now.slice(0, 10);
    const attachmentsJson = JSON.stringify(Array.isArray(attachments) ? attachments : []);
    const existing = this._queryOne(
      'SELECT * FROM messages WHERE message_id = ? AND account_token = ?',
      [messageId, accountToken]
    );
    const isDeleted = Boolean(extra?.deleted || extra?.is_deleted || extra?.is_available === false || extra?.deleted_at);
    const ret = this._computeTextRetention({
      existing,
      nextText: text,
      isDeleted,
      deletedAt: extra?.deleted_at || null,
      now,
    });

    this._run(`
      INSERT INTO messages(
        message_id, account_token, chat_id, sender_id, text, attachments, created_at, created_ts, fetched_date,
        deleted, deleted_at, edited, edited_at, original_text, edit_history
      )
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(message_id, account_token) DO UPDATE SET
        text = excluded.text,
        attachments = CASE
          WHEN excluded.attachments IS NOT NULL AND excluded.attachments != '[]' THEN excluded.attachments
          ELSE messages.attachments
        END,
        deleted = excluded.deleted,
        deleted_at = COALESCE(messages.deleted_at, excluded.deleted_at),
        edited = MAX(COALESCE(messages.edited, 0), excluded.edited),
        edited_at = COALESCE(excluded.edited_at, messages.edited_at),
        original_text = COALESCE(messages.original_text, excluded.original_text),
        edit_history = COALESCE(excluded.edit_history, messages.edit_history)
    `, [
      messageId, accountToken, chatId, senderId, ret.text, attachmentsJson, createdAt, createdTs, day,
      ret.deleted, ret.deleted_at, ret.edited, ret.edited_at, ret.original_text, ret.edit_history,
    ]);

    if (senderId && this.isWatchingUser(accountToken, senderId)) {
      this.upsertWatchActivities(accountToken, senderId, [{
        activity_type: 'message',
        object_id: messageId,
        title: isDeleted ? 'Deleted a chat message' : (ret.edited && !existing?.edited ? 'Edited a chat message' : 'Sent a chat message'),
        text: ret.text || (Array.isArray(attachments) && attachments.length ? '[Attachment]' : ''),
        activity_at: createdAt || now,
        metadata: { chat_id: chatId, deleted: Boolean(ret.deleted), edited: Boolean(ret.edited) },
      }]);
    }
  }

  markMessageDeleted(accountToken, messageId, deletedAt = null) {
    if (!accountToken || !messageId) return false;
    const now = deletedAt || new Date().toISOString();
    const existing = this._queryOne(
      'SELECT message_id, text, original_text, deleted FROM messages WHERE message_id = ? AND account_token = ?',
      [messageId, accountToken]
    );
    if (!existing) return false;
    this._run(`
      UPDATE messages
      SET deleted = 1,
          deleted_at = COALESCE(deleted_at, ?),
          original_text = COALESCE(original_text, text)
      WHERE message_id = ? AND account_token = ?
    `, [now, messageId, accountToken]);
    return true;
  }

  markMissingMessagesDeleted(accountToken, chatId, returnedIds = [], minTs = null, maxTs = null) {
    if (!accountToken || !chatId || !Number.isFinite(minTs) || !Number.isFinite(maxTs) || minTs >= maxTs) return 0;
    const idSet = new Set((returnedIds || []).map(String));
    const existingRows = this._queryAll(
      'SELECT message_id, deleted FROM messages WHERE account_token = ? AND chat_id = ? AND created_ts > ? AND created_ts < ?',
      [accountToken, chatId, minTs, maxTs]
    );
    const now = new Date().toISOString();
    let marked = 0;
    for (const r of existingRows) {
      if (!r.deleted && !idSet.has(String(r.message_id))) {
        if (this.markMessageDeleted(accountToken, r.message_id, now)) marked++;
      }
    }
    return marked;
  }

  _parseMessageRow(row) {
    if (!row) return row;
    let attachments = [];
    if (Array.isArray(row.attachments)) {
      attachments = row.attachments;
    } else if (typeof row.attachments === 'string' && row.attachments.trim()) {
      try {
        const parsed = JSON.parse(row.attachments);
        if (Array.isArray(parsed)) attachments = parsed;
      } catch (e) {
        attachments = [];
      }
    }
    let editHistory = [];
    if (typeof row.edit_history === 'string' && row.edit_history.trim()) {
      try {
        const parsed = JSON.parse(row.edit_history);
        if (Array.isArray(parsed)) editHistory = parsed;
      } catch {}
    }
    return {
      ...row,
      attachments,
      deleted: Boolean(row.deleted),
      deleted_at: row.deleted_at || null,
      edited: Boolean(row.edited),
      edited_at: row.edited_at || null,
      original_text: row.original_text || null,
      edit_history: editHistory,
    };
  }

  getMessages(accountToken, chatId, limit = 50, offset = 0, search = null, imagesOnly = false) {
    if (!accountToken) return [];
    const conditions = ['account_token = ?', 'chat_id = ?'];
    const params = [accountToken, chatId];

    const term = typeof search === 'string' ? search.trim() : '';
    if (term) {
      conditions.push('text LIKE ?');
      params.push(`%${term}%`);
    }
    if (imagesOnly) {
      conditions.push("attachments IS NOT NULL AND attachments != '' AND attachments != '[]'");
    }

    const rows = this._queryAll(`
      SELECT * FROM messages 
      WHERE ${conditions.join(' AND ')} 
      ORDER BY created_ts DESC 
      LIMIT ? OFFSET ?
    `, [...params, limit, offset]);
    return rows.map(row => this._parseMessageRow(row));
  }

  getMessagesCount(accountToken, chatId, search = null, imagesOnly = false) {
    if (!accountToken) return 0;
    const conditions = ['account_token = ?', 'chat_id = ?'];
    const params = [accountToken, chatId];

    const term = typeof search === 'string' ? search.trim() : '';
    if (term) {
      conditions.push('text LIKE ?');
      params.push(`%${term}%`);
    }
    if (imagesOnly) {
      conditions.push("attachments IS NOT NULL AND attachments != '' AND attachments != '[]'");
    }

    const result = this._queryOne(`SELECT COUNT(*) as count FROM messages WHERE ${conditions.join(' AND ')}`, params);
    return result ? result.count : 0;
  }

  _buildChatImagesClause(accountToken, search = null, chatId = null) {
    const conditions = [
      'm.account_token = ?',
      "m.attachments IS NOT NULL AND m.attachments != '' AND m.attachments != '[]'"
    ];
    const params = [accountToken];

    if (chatId) {
      conditions.push('m.chat_id = ?');
      params.push(chatId);
    }

    const term = typeof search === 'string' ? search.trim() : '';
    if (term) {
      const like = `%${term}%`;
      conditions.push("(COALESCE(c.other_name, u.name, '') LIKE ? OR COALESCE(m.text, '') LIKE ? OR m.attachments LIKE ?)");
      params.push(like, like, like);
    }

    return { where: conditions.join(' AND '), params };
  }

  getChatImages(accountToken, limit = 100, offset = 0, search = null, chatId = null) {
    if (!accountToken) return [];
    const { where, params } = this._buildChatImagesClause(accountToken, search, chatId);
    const rows = this._queryAll(`
      SELECT
        m.*,
        COALESCE(c.other_name, u.name, 'Unknown') as other_name,
        c.other_user_id as other_user_id,
        COALESCE(c.avatar_url, u.avatar_url, '') as avatar_url
      FROM messages m
      LEFT JOIN chats c ON m.chat_id = c.chat_id AND m.account_token = c.account_token
      LEFT JOIN users u ON c.other_user_id = u.user_id AND c.account_token = u.account_token
      WHERE ${where}
      ORDER BY m.created_ts DESC
      LIMIT ? OFFSET ?
    `, [...params, limit, offset]);

    const gallery = [];
    for (const row of rows) {
      const parsed = this._parseMessageRow(row);
      for (let i = 0; i < parsed.attachments.length; i++) {
        const raw = parsed.attachments[i];
        const att = typeof raw === 'string' ? { url: raw, type: 'image' } : raw;
        if (!att || !att.url) continue;
        gallery.push({
          id: `${parsed.message_id}_${i}`,
          message_id: parsed.message_id,
          chat_id: parsed.chat_id,
          sender_id: parsed.sender_id,
          other_name: parsed.other_name,
          other_user_id: parsed.other_user_id,
          avatar_url: parsed.avatar_url,
          created_at: parsed.created_at,
          created_ts: parsed.created_ts,
          text: parsed.text,
          url: att.url,
          type: att.type || 'image',
          caption: att.caption || '',
          width: att.width || null,
          height: att.height || null,
        });
      }
    }
    return gallery;
  }

  getChatImagesCount(accountToken, search = null, chatId = null) {
    if (!accountToken) return 0;
    const { where, params } = this._buildChatImagesClause(accountToken, search, chatId);
    const result = this._queryOne(`
      SELECT COUNT(*) as count
      FROM messages m
      LEFT JOIN chats c ON m.chat_id = c.chat_id AND m.account_token = c.account_token
      LEFT JOIN users u ON c.other_user_id = u.user_id AND c.account_token = u.account_token
      WHERE ${where}
    `, params);
    return result ? result.count : 0;
  }

  upsertSelfProfile(accountToken, userId, name, age, gender, country, about, avatarUrl, stats, extra = {}) {
    const now = new Date().toISOString();
    const statsJson = JSON.stringify(stats);

    if (!accountToken || !userId) return;

    this._recordUsername(accountToken, userId, name, now);
    this._recordBio(accountToken, userId, about, now);

    const settingsJson = extra.settings ? JSON.stringify(extra.settings) : null;
    const showJson = extra.show ? JSON.stringify(extra.show) : null;
    const paramsJson = extra.params ? JSON.stringify(extra.params) : null;
    const isPrivate = (extra.is_private === true || extra.is_private === 1) ? 1 : null;

    this._run(`
      INSERT INTO self_profile(user_id, account_token, name, age, gender, country, about, avatar_url, stats, settings, is_private, show, params, last_updated)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, account_token) DO UPDATE SET
        name = excluded.name,
        age = excluded.age,
        gender = excluded.gender,
        country = excluded.country,
        about = excluded.about,
        avatar_url = excluded.avatar_url,
        stats = excluded.stats,
        settings = COALESCE(excluded.settings, self_profile.settings),
        is_private = COALESCE(excluded.is_private, self_profile.is_private),
        show = COALESCE(excluded.show, self_profile.show),
        params = COALESCE(excluded.params, self_profile.params),
        last_updated = excluded.last_updated
    `, [userId, accountToken, name, age, gender, country, about, avatarUrl, statsJson, settingsJson, isPrivate, showJson, paramsJson, now]);
  }

  getSelfProfile(accountToken) {
    if (!accountToken) return null;
    const row = this._queryOne(
      'SELECT * FROM self_profile WHERE account_token = ? ORDER BY last_updated DESC LIMIT 1',
      [accountToken]
    );

    if (row && row.stats) {
      try {
        row.stats = JSON.parse(row.stats);
      } catch (e) {
        row.stats = {};
      }
    }
    if (row && row.settings) {
      try {
        row.settings = JSON.parse(row.settings);
      } catch (e) {
        row.settings = null;
      }
    }
    if (row && row.show) {
      try {
        row.show = JSON.parse(row.show);
      } catch (e) {
        row.show = null;
      }
    }
    if (row && row.params) {
      try {
        row.params = JSON.parse(row.params);
      } catch (e) {
        row.params = null;
      }
    }
    return row;
  }

  _extractAvatarHash(url) {
    if (!url || typeof url !== 'string') return '';
    const match = url.match(/avatars\.wak\.ie\/([^/]+)\//i);
    return match ? match[1] : '';
  }

  _findUserByAvatar(accountToken, avatarUrl) {
    const hash = this._extractAvatarHash(avatarUrl);
    if (!hash || !accountToken) return null;
    return this._queryOne(
      'SELECT * FROM users WHERE account_token = ? AND avatar_url LIKE ? ORDER BY last_seen DESC LIMIT 1',
      [accountToken, `%${hash}%`]
    );
  }

  upsertVisitor(accountToken, userId, name, avatarUrl, country, lastSeen, extra = {}) {
    if (!accountToken || !userId) return;

    const matchedUser = extra.matchedUserId
      ? this.getUserById(accountToken, extra.matchedUserId)
      : this._findUserByAvatar(accountToken, avatarUrl);

    const matchedUserId = extra.matchedUserId || (matchedUser ? matchedUser.user_id : null);
    const resolvedName = (name && name !== 'Unknown' && name !== 'Locked Visitor')
      ? name
      : (matchedUser?.name || name || 'Locked Visitor');
    const resolvedCountry = (country && country !== 'Unknown')
      ? country
      : (matchedUser?.country || country || 'Unknown');
    const visitCount = Number.isFinite(Number(extra.visitCount)) ? Number(extra.visitCount) : 1;
    const isNew = extra.isNew ? 1 : 0;
    const isLocked = extra.isLocked === false ? 0 : 1;
    const rawUserJson = extra.rawUser ? JSON.stringify(extra.rawUser) : null;

    const visitorNow = new Date().toISOString();
    this._run(`
      INSERT INTO visitors(user_id, account_token, matched_user_id, name, avatar_url, country, last_seen, visit_count, is_new, is_locked, raw_user, first_seen_at)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, account_token) DO UPDATE SET
        matched_user_id = COALESCE(excluded.matched_user_id, visitors.matched_user_id),
        name = CASE
          WHEN excluded.name IS NOT NULL AND excluded.name != '' AND excluded.name != 'Locked Visitor' AND excluded.name != 'Unknown' THEN excluded.name
          ELSE visitors.name
        END,
        avatar_url = COALESCE(NULLIF(excluded.avatar_url, ''), visitors.avatar_url),
        country = CASE
          WHEN excluded.country IS NOT NULL AND excluded.country != '' AND excluded.country != 'Unknown' THEN excluded.country
          ELSE visitors.country
        END,
        last_seen = excluded.last_seen,
        visit_count = CASE
          WHEN excluded.visit_count > visitors.visit_count THEN excluded.visit_count
          ELSE visitors.visit_count
        END,
        is_new = excluded.is_new,
        is_locked = CASE
          WHEN excluded.is_locked = 0 THEN 0
          ELSE visitors.is_locked
        END,
        raw_user = COALESCE(excluded.raw_user, visitors.raw_user),
        first_seen_at = COALESCE(visitors.first_seen_at, excluded.first_seen_at)
    `, [
      userId,
      accountToken,
      matchedUserId,
      resolvedName,
      avatarUrl || '',
      resolvedCountry,
      lastSeen || visitorNow,
      visitCount,
      isNew,
      isLocked,
      rawUserJson,
      visitorNow
    ]);
  }

  getVisitorsCount(accountToken) {
    if (!accountToken) return 0;
    const row = this._queryOne('SELECT COUNT(*) as count FROM visitors WHERE account_token = ?', [accountToken]);
    return row ? row.count : 0;
  }

  getVisitors(accountToken, limit = null) {
    if (!accountToken) return [];
    const safeLimit = Number.isFinite(Number(limit)) && Number(limit) > 0 ? Number(limit) : null;
    const visitors = safeLimit
      ? this._queryAll(
          'SELECT * FROM visitors WHERE account_token = ? ORDER BY last_seen DESC LIMIT ?',
          [accountToken, safeLimit]
        )
      : this._queryAll(
          'SELECT * FROM visitors WHERE account_token = ? ORDER BY last_seen DESC',
          [accountToken]
        );
    const users = this.getAllUsers(accountToken);
    const usersById = new Map();
    const usersByHash = new Map();

    for (const u of users) {
      usersById.set(u.user_id, u);
      const hash = this._extractAvatarHash(u.avatar_url);
      if (hash && !usersByHash.has(hash)) {
        usersByHash.set(hash, u);
      }
    }

    const watchMap = this.getWatchUsersMap(accountToken);
    return visitors.map((v) => {
      const hash = this._extractAvatarHash(v.avatar_url);
      const matched = (v.matched_user_id && usersById.get(v.matched_user_id)) || (hash && usersByHash.get(hash)) || null;
      let rawUser = null;
      if (v.raw_user) {
        try { rawUser = JSON.parse(v.raw_user); } catch (e) { rawUser = null; }
      }
      const matchedId = matched ? matched.user_id : (v.matched_user_id || null);
      return {
        ...v,
        matched_user_id: matchedId,
        name: (v.name && v.name !== 'Locked Visitor' && v.name !== 'Unknown') ? v.name : (matched?.name || v.name || 'Locked Visitor'),
        country: (v.country && v.country !== 'Unknown') ? v.country : (matched?.country || v.country || 'Unknown'),
        age: (matched?.age && matched.age !== 'N/A') ? matched.age : (rawUser?.age || null),
        gender: matched?.gender || rawUser?.gender || null,
        status: matched?.status || rawUser?.status || null,
        wakie_last_seen: matched?.wakie_last_seen || rawUser?.last_seen || null,
        app_last_seen: matched?.last_seen || null,
        rating_value: Number(matched?.rating_value || rawUser?.rating?.value || 0),
        rating_count: Number(matched?.rating_count || rawUser?.rating?.count || 0),
        languages: matched?.languages || rawUser?.user_languages || [],
        bio: matched?.bio || rawUser?.about || rawUser?.expertise || '',
        topics_found: matched?.topics_found || 0,
        is_favorite: Boolean(matched?.is_favorite),
        is_watching: Boolean(matchedId && watchMap[matchedId]),
        matched_user: matched,
        raw_user: rawUser
      };
    });
  }

  // ==================== PUBLIC USER PROFILES (on-demand) ====================
  // Full public profile captured from WS `user.get_profile` ({ id: userId }).
  // Respects the target user's privacy: `show` allow-list + `is_private`.

  upsertUserProfile(accountToken, profile) {
    if (!accountToken || !profile || !profile.id) return null;
    const now = new Date().toISOString();
    const avatarUrl = String(profile.avatar || '').replace('{size}', '304');
    const country = (profile.country && typeof profile.country === 'object')
      ? (profile.country.title || '')
      : (profile.country || '');
    const show = Array.isArray(profile.show) ? profile.show : [];
    const stats = profile.stats && typeof profile.stats === 'object' ? profile.stats : {};
    const isPrivate = profile.is_private ? 1 : 0;
    const age = profile.age === null || profile.age === undefined ? '' : String(profile.age);
    const incomingName = this._normalizeUsername(profile.name);
    const safeProfileName = incomingName || 'Unknown';

    const nameChange = this._recordUsername(accountToken, profile.id, incomingName, now);
    if (nameChange.changed) {
      this._recordWatchedUsernameChange(accountToken, profile.id, nameChange.name, nameChange.previous_name, now);
    }

    const incomingBio = this._normalizeBio(profile.about || profile.expertise || '');
    if (incomingBio) {
      const bioChange = this._recordBio(accountToken, profile.id, incomingBio, now);
      if (bioChange.changed) {
        this._recordWatchedBioChange(accountToken, profile.id, bioChange.bio, bioChange.previous_bio, now);
      }
    }

    this.db.run(`
      INSERT INTO user_profiles (
        account_token, user_id, name, avatar_url, about, age, gender, country, birthday, status,
        is_private, show_list, stats, profile_json, fetched_at, fetched_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_token, user_id) DO UPDATE SET
        name = COALESCE(NULLIF(excluded.name, ''), user_profiles.name),
        avatar_url = COALESCE(NULLIF(excluded.avatar_url, ''), user_profiles.avatar_url),
        about = excluded.about,
        age = excluded.age,
        gender = COALESCE(NULLIF(excluded.gender, ''), user_profiles.gender),
        country = COALESCE(NULLIF(excluded.country, ''), user_profiles.country),
        birthday = excluded.birthday,
        status = excluded.status,
        is_private = excluded.is_private,
        show_list = excluded.show_list,
        stats = excluded.stats,
        profile_json = excluded.profile_json,
        fetched_at = excluded.fetched_at,
        fetched_date = excluded.fetched_date
    `, [
      accountToken, profile.id, safeProfileName, avatarUrl, profile.about || '',
      age, profile.gender || '', country, profile.birthday || '', profile.status || '',
      isPrivate, JSON.stringify(show), JSON.stringify(stats), JSON.stringify(profile), now, now.slice(0, 10)
    ]);

    // Enrich the global users row without touching is_favorite / favorite_manual.
    const avatarState = this._resolveAvatarUpdate(accountToken, profile.id, avatarUrl, now, null);
    const langsJson = Array.isArray(profile.user_languages) && profile.user_languages.length > 0
      ? JSON.stringify(profile.user_languages)
      : '';
    const ratingVal = Number(profile.rating?.value || 0);
    const ratingCnt = Number(profile.rating?.count || 0);
    const wakieLastSeen = profile.last_seen || '';
    const tz = profile.timezone || '';
    const inFaves = profile.in_faves === 'yes' ? 'yes' : (profile.in_faves === 'no' ? 'no' : '');

    this.db.run(`
      INSERT INTO users(
        user_id, account_token, name, age, country, avatar_url, avatar_path, avatar_key,
        topics_found, is_favorite, favorite_manual, first_seen, last_seen,
        gender, status, wakie_last_seen, rating_value, rating_count, languages, timezone, in_faves, bio
      )
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, 0, 0, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, account_token) DO UPDATE SET
        name = CASE
          WHEN excluded.name != '' AND excluded.name != 'Unknown' THEN excluded.name
          ELSE users.name
        END,
        age = COALESCE(NULLIF(excluded.age, ''), users.age),
        country = COALESCE(NULLIF(excluded.country, ''), users.country),
        avatar_url = excluded.avatar_url,
        avatar_path = excluded.avatar_path,
        avatar_key = excluded.avatar_key,
        last_seen = excluded.last_seen,
        gender = COALESCE(NULLIF(excluded.gender, ''), users.gender),
        status = COALESCE(NULLIF(excluded.status, ''), users.status),
        wakie_last_seen = COALESCE(NULLIF(excluded.wakie_last_seen, ''), users.wakie_last_seen),
        rating_value = CASE WHEN excluded.rating_count > 0 THEN excluded.rating_value ELSE users.rating_value END,
        rating_count = CASE WHEN excluded.rating_count > 0 THEN excluded.rating_count ELSE users.rating_count END,
        languages = COALESCE(NULLIF(excluded.languages, ''), users.languages),
        timezone = COALESCE(NULLIF(excluded.timezone, ''), users.timezone),
        in_faves = COALESCE(NULLIF(excluded.in_faves, ''), users.in_faves),
        bio = COALESCE(NULLIF(excluded.bio, ''), users.bio)
    `, [
      profile.id, accountToken, safeProfileName, age || 'N/A', country || 'Unknown',
      avatarState.avatar_url, avatarState.avatar_path, avatarState.avatar_key, now, now,
      profile.gender || '', profile.status || '', wakieLastSeen, ratingVal, ratingCnt,
      langsJson, tz, inFaves, incomingBio || ''
    ]);

    this._save();
    return true;
  }

  getUserProfile(accountToken, userId) {
    if (!accountToken || !userId) return null;
    const row = this._queryOne('SELECT * FROM user_profiles WHERE account_token = ? AND user_id = ?', [accountToken, userId]);
    if (!row) return null;
    const parse = (s, fallback) => { try { return s ? JSON.parse(s) : fallback; } catch (e) { return fallback; } };
    return {
      ...row,
      is_private: Boolean(row.is_private),
      show_list: parse(row.show_list, []),
      stats: parse(row.stats, {}),
      profile: parse(row.profile_json, null),
    };
  }

  // ==================== FAVES (CORE) ====================
  // direction 'sent'     = faves.get_faves_list  = people I faved (my faves)
  // direction 'received' = faves.get_faved_list  = people who faved me (faved me)
  // NOTE: Faves are a Wakie-native concept and are kept completely separate from
  // the local "favorites" addon stored on users.is_favorite.

  _normalizeFaveItem(item) {
    const user = (item && typeof item.user === 'object' && item.user) ? item.user : (item || {});
    let avatarUrl = '';
    if (typeof user.avatar === 'string') avatarUrl = user.avatar.replace('{size}', '304');
    else if (user.avatar && typeof user.avatar === 'object') avatarUrl = String(user.avatar.url || '').replace('{size}', '304');
    const country = (user.country && typeof user.country === 'object')
      ? (user.country.title || user.country.a2 || '')
      : (user.country || '');
    return {
      user_id: user.id,
      fave_id: item?.id || null,
      name: user.name || 'Unknown',
      avatar_url: avatarUrl,
      gender: user.gender || '',
      age: user.age === null || user.age === undefined ? '' : String(user.age),
      country,
      status: user.status || '',
      timezone: user.timezone || '',
      languages: JSON.stringify(Array.isArray(user.user_languages) ? user.user_languages : []),
      rating_value: Number(user.rating?.value || 0),
      rating_count: Number(user.rating?.count || 0),
      in_faves: user.in_faves === 'yes' ? 'yes' : 'no',
      fave_created_at: item?.created || null,
      confirmed_at: item?.confirmed || null,
      raw: JSON.stringify(item || {}),
    };
  }

  syncFaves(accountToken, direction, items) {
    if (!accountToken || !direction) return 0;
    const now = new Date().toISOString();
    const day = now.slice(0, 10);

    const prevRows = this._queryAll(
      'SELECT user_id, fave_id, name, avatar_url, gender, age, country, in_faves, fave_created_at FROM faves WHERE account_token = ? AND direction = ?',
      [accountToken, direction]
    );
    const baselineKey = `faves_baseline_${direction}_${accountToken}`;
    const baselineRow = this._queryOne('SELECT value FROM settings WHERE key = ?', [baselineKey]);
    const hadPrior = prevRows.length > 0 || (baselineRow && baselineRow.value === '1');

    const prevMap = new Map();
    for (const row of prevRows) {
      if (row.user_id) prevMap.set(row.user_id, row);
    }

    const normalizedList = [];
    const incomingMap = new Map();
    for (const item of (items || [])) {
      const f = this._normalizeFaveItem(item);
      if (!f.user_id || incomingMap.has(f.user_id)) continue;
      normalizedList.push({ item, f });
      incomingMap.set(f.user_id, f);
    }

    if (hadPrior) {
      for (const [uid, f] of incomingMap.entries()) {
        if (!prevMap.has(uid)) {
          this.db.run(`
            INSERT INTO fave_events(
              account_token, direction, event_type, user_id, name, avatar_url,
              fave_id, event_at, fave_created_at, detected_at, details_json
            ) VALUES(?, ?, 'faved', ?, ?, ?, ?, ?, ?, ?, ?)
          `, [
            accountToken, direction, uid, f.name, f.avatar_url, f.fave_id,
            f.fave_created_at || now, f.fave_created_at || null, now,
            JSON.stringify({ country: f.country, age: f.age, gender: f.gender, in_faves: f.in_faves })
          ]);
          if (direction === 'received' && this.isWatchingUser(accountToken, uid)) {
            this.upsertWatchActivities(accountToken, uid, [{
              activity_type: 'status',
              object_id: `faved:${uid}:${now}`,
              title: 'Faved you',
              text: `${f.name || uid} added you to their faves`,
              activity_at: f.fave_created_at || now,
            }]);
          }
        }
      }
      for (const [uid, prev] of prevMap.entries()) {
        if (!incomingMap.has(uid)) {
          this.db.run(`
            INSERT INTO fave_events(
              account_token, direction, event_type, user_id, name, avatar_url,
              fave_id, event_at, fave_created_at, detected_at, details_json
            ) VALUES(?, ?, 'unfaved', ?, ?, ?, ?, ?, ?, ?, ?)
          `, [
            accountToken, direction, uid, prev.name, prev.avatar_url, prev.fave_id,
            now, prev.fave_created_at || null, now,
            JSON.stringify({ country: prev.country, age: prev.age, gender: prev.gender, in_faves: prev.in_faves })
          ]);
          if (direction === 'received' && this.isWatchingUser(accountToken, uid)) {
            this.upsertWatchActivities(accountToken, uid, [{
              activity_type: 'status',
              object_id: `unfaved:${uid}:${now}`,
              title: 'Unfaved you',
              text: `${prev.name || uid} removed you from their faves`,
              activity_at: now,
            }]);
          }
        }
      }
    }
    this.db.run('INSERT OR REPLACE INTO settings(key, value) VALUES(?, ?)', [baselineKey, '1']);

    // Full replace for this direction (list endpoint is authoritative).
    this.db.run('DELETE FROM faves WHERE account_token = ? AND direction = ?', [accountToken, direction]);

    let count = 0;
    for (const { item, f } of normalizedList) {
      // Pending fave request: is_request flag set by Wakie, or unconfirmed with a created date.
      const isRequestFlag = (item && (item.is_request === true || item.is_request === 1)) ? 1
        : (!item?.confirmed && Boolean(item?.created)) ? 1 : 0;
      this.db.run(`
        INSERT INTO faves (
          account_token, direction, user_id, fave_id, name, avatar_url, gender, age,
          country, status, timezone, languages, rating_value, rating_count, in_faves,
          fave_created_at, confirmed_at, is_request, raw, fetched_at, fetched_date
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        accountToken, direction, f.user_id, f.fave_id, f.name, f.avatar_url, f.gender, f.age,
        f.country, f.status, f.timezone, f.languages, f.rating_value, f.rating_count, f.in_faves,
        f.fave_created_at, f.confirmed_at, isRequestFlag, f.raw, now, day
      ]);

      // Keep the global users table populated for profile pages, but NEVER touch
      // is_favorite/favorite_manual here (that is the separate favorites addon).
      const avatarState = this._resolveAvatarUpdate(accountToken, f.user_id, f.avatar_url, now, null);
      const favoriteName = this._normalizeUsername(f.name);
      const safeFaveName = favoriteName || 'Unknown';
      this._recordUsername(accountToken, f.user_id, favoriteName, now);
      const faveUserRaw = item && typeof item.user === 'object' ? item.user : item;
      const faveBio = this._normalizeBio(faveUserRaw?.about || faveUserRaw?.expertise || '');
      if (faveBio) this._recordBio(accountToken, f.user_id, faveBio, now);
      const faveWakieLastSeen = faveUserRaw?.last_seen || '';
      this.db.run(`
        INSERT INTO users(
          user_id, account_token, name, age, country, avatar_url, avatar_path, avatar_key,
          topics_found, is_favorite, favorite_manual, first_seen, last_seen,
          gender, status, wakie_last_seen, rating_value, rating_count, languages, timezone, in_faves, bio
        )
        VALUES(?, ?, ?, ?, ?, ?, ?, ?, 0, 0, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(user_id, account_token) DO UPDATE SET
          name = CASE
            WHEN excluded.name != '' AND excluded.name != 'Unknown' THEN excluded.name
            ELSE users.name
          END,
          age = COALESCE(NULLIF(excluded.age, ''), users.age),
          country = COALESCE(NULLIF(excluded.country, ''), users.country),
          avatar_url = excluded.avatar_url,
          avatar_path = excluded.avatar_path,
          avatar_key = excluded.avatar_key,
          last_seen = excluded.last_seen,
          gender = COALESCE(NULLIF(excluded.gender, ''), users.gender),
          status = COALESCE(NULLIF(excluded.status, ''), users.status),
          wakie_last_seen = COALESCE(NULLIF(excluded.wakie_last_seen, ''), users.wakie_last_seen),
          rating_value = CASE WHEN excluded.rating_count > 0 THEN excluded.rating_value ELSE users.rating_value END,
          rating_count = CASE WHEN excluded.rating_count > 0 THEN excluded.rating_count ELSE users.rating_count END,
          languages = COALESCE(NULLIF(excluded.languages, ''), users.languages),
          timezone = COALESCE(NULLIF(excluded.timezone, ''), users.timezone),
          in_faves = COALESCE(NULLIF(excluded.in_faves, ''), users.in_faves),
          bio = COALESCE(NULLIF(excluded.bio, ''), users.bio)
      `, [
        f.user_id, accountToken, safeFaveName, f.age || 'N/A', f.country || 'Unknown',
        avatarState.avatar_url, avatarState.avatar_path, avatarState.avatar_key, now, now,
        f.gender || '', f.status || '', faveWakieLastSeen, f.rating_value || 0, f.rating_count || 0,
        f.languages || '', f.timezone || '', f.in_faves || '', faveBio || ''
      ]);
      count++;
    }

    this._save();
    return count;
  }

  _parseFaveRow(row) {
    if (!row) return row;
    let languages = [];
    if (row.languages) {
      try { languages = JSON.parse(row.languages); } catch (e) { languages = []; }
    }
    let raw = null;
    if (row.raw) {
      try { raw = JSON.parse(row.raw); } catch (e) { raw = null; }
    }
    return { ...row, languages, raw };
  }

  getFaves(accountToken, direction = null, search = null, { requestStatus = null } = {}) {
    if (!accountToken) return [];
    const conditions = ['f.account_token = ?'];
    const params = [accountToken];
    if (direction) {
      conditions.push('f.direction = ?');
      params.push(direction);
    }
    if (requestStatus === 'pending') {
      conditions.push('COALESCE(f.is_request, 0) = 1');
    } else if (requestStatus === 'confirmed') {
      conditions.push('COALESCE(f.is_request, 0) = 0');
    }
    const term = typeof search === 'string' ? search.trim() : '';
    if (term) {
      const like = `%${term}%`;
      conditions.push('(f.name LIKE ? OR f.user_id LIKE ? OR f.country LIKE ? OR COALESCE(u.bio, up.about, \'\') LIKE ?)');
      params.push(like, like, like, like);
    }
    const rows = this._queryAll(`
      SELECT f.*,
        u.last_seen AS app_last_seen,
        u.first_seen AS app_first_seen,
        u.wakie_last_seen AS user_wakie_last_seen,
        u.topics_found AS topics_found,
        u.is_favorite AS is_favorite,
        COALESCE(NULLIF(u.bio, ''), up.about, '') AS bio,
        up.stats AS profile_stats,
        up.fetched_at AS profile_fetched_at,
        up.birthday AS birthday,
        CASE WHEN w.user_id IS NOT NULL AND COALESCE(w.is_active, 1) = 1 THEN 1 ELSE 0 END AS is_watching
      FROM faves f
      LEFT JOIN users u ON u.account_token = f.account_token AND u.user_id = f.user_id
      LEFT JOIN user_profiles up ON up.account_token = f.account_token AND up.user_id = f.user_id
      LEFT JOIN watch_users w ON w.account_token = f.account_token AND w.user_id = f.user_id
      WHERE ${conditions.join(' AND ')}
      ORDER BY (f.fave_created_at IS NULL), f.fave_created_at DESC, f.name ASC
    `, params);
    const nameMap = this.getUsernameChangesMap(accountToken);
    return rows.map((r) => {
      const parsed = this._parseFaveRow(r);
      let profileStats = null;
      if (parsed.profile_stats && typeof parsed.profile_stats === 'string') {
        try { profileStats = JSON.parse(parsed.profile_stats); } catch (e) { profileStats = null; }
      }
      const rawUser = parsed.raw?.user || parsed.raw || {};
      const wakieLastSeen = parsed.user_wakie_last_seen || rawUser?.last_seen || null;
      const previousNames = nameMap[parsed.user_id]?.previous_names || [];
      return {
        ...parsed,
        wakie_last_seen: wakieLastSeen,
        app_last_seen: parsed.app_last_seen || null,
        is_watching: Boolean(parsed.is_watching),
        is_favorite: Boolean(parsed.is_favorite),
        profile_stats: profileStats,
        previous_names: previousNames,
      };
    });
  }

  getFavesCount(accountToken, direction = null) {
    if (!accountToken) return 0;
    let row;
    if (direction) {
      row = this._queryOne('SELECT COUNT(*) as count FROM faves WHERE account_token = ? AND direction = ?', [accountToken, direction]);
    } else {
      row = this._queryOne('SELECT COUNT(*) as count FROM faves WHERE account_token = ?', [accountToken]);
    }
    return row ? row.count : 0;
  }

  getFaveEventStats(accountToken) {
    const empty = { total: 0, received_faved: 0, received_unfaved: 0, sent_faved: 0, sent_unfaved: 0 };
    if (!accountToken) return empty;
    const rows = this._queryAll(
      'SELECT direction, event_type, COUNT(*) AS cnt FROM fave_events WHERE account_token = ? GROUP BY direction, event_type',
      [accountToken]
    );
    const stats = { ...empty };
    for (const r of rows) {
      const n = Number(r.cnt || 0);
      stats.total += n;
      if (r.direction === 'received' && r.event_type === 'faved') stats.received_faved = n;
      if (r.direction === 'received' && r.event_type === 'unfaved') stats.received_unfaved = n;
      if (r.direction === 'sent' && r.event_type === 'faved') stats.sent_faved = n;
      if (r.direction === 'sent' && r.event_type === 'unfaved') stats.sent_unfaved = n;
    }
    return stats;
  }

  getFaveEvents(accountToken, { direction = null, eventType = null, search = null, limit = 150, offset = 0 } = {}) {
    if (!accountToken) return { events: [], total: 0, stats: this.getFaveEventStats(null) };
    const conditions = ['e.account_token = ?'];
    const params = [accountToken];
    if (direction === 'received' || direction === 'sent') {
      conditions.push('e.direction = ?');
      params.push(direction);
    }
    if (eventType === 'faved' || eventType === 'unfaved') {
      conditions.push('e.event_type = ?');
      params.push(eventType);
    }
    const term = typeof search === 'string' ? search.trim() : '';
    if (term) {
      conditions.push("(COALESCE(u.name, e.name, '') LIKE ? OR e.user_id LIKE ?)");
      params.push(`%${term}%`, `%${term}%`);
    }
    const joins = `
      FROM fave_events e
      LEFT JOIN users u ON u.account_token = e.account_token AND u.user_id = e.user_id
      LEFT JOIN watch_users wu ON wu.account_token = e.account_token AND wu.user_id = e.user_id AND wu.is_active = 1
      WHERE ${conditions.join(' AND ')}
    `;
    const countRow = this._queryOne(`SELECT COUNT(*) AS count ${joins}`, params);
    const lim = Math.max(1, Math.min(Number(limit) || 150, 500));
    const off = Math.max(0, Number(offset) || 0);
    const rows = this._queryAll(`
      SELECT e.*,
        COALESCE(NULLIF(u.name, ''), e.name) AS current_name,
        COALESCE(NULLIF(u.avatar_url, ''), e.avatar_url) AS current_avatar_url,
        u.country AS user_country,
        u.age AS user_age,
        u.gender AS user_gender,
        u.last_seen AS app_last_seen,
        u.wakie_last_seen AS wakie_last_seen,
        COALESCE(u.is_favorite, 0) AS is_favorite,
        CASE WHEN wu.user_id IS NOT NULL THEN 1 ELSE 0 END AS is_watching
      ${joins}
      ORDER BY e.detected_at DESC, e.id DESC
      LIMIT ? OFFSET ?
    `, [...params, lim, off]);

    const nameHistMap = this.getUsernameChangesMap(accountToken);
    const events = rows.map((r) => {
      let details = {};
      if (r.details_json) {
        try { details = JSON.parse(r.details_json) || {}; } catch {}
      }
      const previousNames = nameHistMap[r.user_id]?.previous_names || [];
      return {
        ...r,
        name: r.current_name || r.name || 'Unknown',
        avatar_url: r.current_avatar_url || r.avatar_url || '',
        country: r.user_country || details.country || '',
        age: r.user_age || details.age || '',
        gender: r.user_gender || details.gender || '',
        is_favorite: Boolean(r.is_favorite),
        is_watching: Boolean(r.is_watching),
        previous_names: previousNames,
        details,
      };
    });
    return {
      events,
      total: countRow ? countRow.count : 0,
      stats: this.getFaveEventStats(accountToken),
    };
  }

  // ==================== Notifications (activity.get) ====================

  _parseNotificationRow(row) {
    if (!row) return row;
    let content = null;
    let raw = null;
    if (typeof row.content_json === 'string' && row.content_json.trim()) {
      try { content = JSON.parse(row.content_json); } catch (e) { content = null; }
    }
    if (typeof row.raw_json === 'string' && row.raw_json.trim()) {
      try { raw = JSON.parse(row.raw_json); } catch (e) { raw = null; }
    }
    const parsed = { ...row, content };
    parsed.club = raw && raw.club !== undefined ? raw.club : null;
    if (row.author_avatar_now) {
      parsed.author_avatar = row.author_avatar_now;
      delete parsed.author_avatar_now;
    }
    delete parsed.raw_json;
    return parsed;
  }

  upsertNotifications(accountToken, items) {
    if (!accountToken || !Array.isArray(items) || items.length === 0) return 0;
    const now = new Date().toISOString();
    let saved = 0;

    for (const item of items) {
      if (!item || typeof item !== 'object') continue;
      const notificationId = item.id || item.notification_id;
      if (!notificationId) continue;

      const author = item.author && typeof item.author === 'object' ? item.author : {};
      let authorAvatar = '';
      if (typeof author.avatar === 'string') {
        authorAvatar = author.avatar.replace('{size}', '304');
      } else if (author.avatar && typeof author.avatar === 'object') {
        authorAvatar = String(author.avatar.url || '').replace('{size}', '304');
      }

      const content = item.content && typeof item.content === 'object' ? item.content : {};

      this._run(`
        INSERT INTO notifications(
          account_token, notification_id, content_type, text, status,
          author_id, author_name, author_avatar, topic_id, comment_id, reaction_type,
          content_json, created_at, updated_at, fetched_at, raw_json
        ) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(account_token, notification_id) DO UPDATE SET
          content_type = excluded.content_type,
          text = excluded.text,
          status = excluded.status,
          author_id = excluded.author_id,
          author_name = excluded.author_name,
          author_avatar = excluded.author_avatar,
          topic_id = excluded.topic_id,
          comment_id = excluded.comment_id,
          reaction_type = excluded.reaction_type,
          content_json = excluded.content_json,
          updated_at = excluded.updated_at,
          fetched_at = excluded.fetched_at,
          raw_json = excluded.raw_json
      `, [
        accountToken,
        String(notificationId),
        item.content_type || null,
        item.text || null,
        item.status || 'new',
        author.id || null,
        author.name || null,
        authorAvatar || null,
        content.topic_id || null,
        content.comment_id || null,
        content.reaction_type || null,
        JSON.stringify(content),
        item.created || null,
        item.updated || null,
        now,
        JSON.stringify(item),
      ]);
      saved++;
    }

    return saved;
  }

  getNotifications(accountToken, { type = null, status = null, search = null, limit = 100, offset = 0 } = {}) {
    if (!accountToken) return [];

    const conditions = ['n.account_token = ?'];
    const params = [accountToken];

    if (type && type !== 'all') {
      // Supports comma-separated types for merged tabs (e.g. "topic_comment,topic_comment_quote")
      const types = String(type).split(',').map((t) => t.trim()).filter(Boolean);
      if (types.length === 1) {
        conditions.push('n.content_type = ?');
        params.push(types[0]);
      } else if (types.length > 1) {
        conditions.push(`n.content_type IN (${types.map(() => '?').join(',')})`);
        params.push(...types);
      }
    }
    if (status && status !== 'all') {
      conditions.push('n.status = ?');
      params.push(status);
    }
    if (search) {
      conditions.push('(n.text LIKE ? OR n.author_name LIKE ? OR n.content_type LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    const lim = Math.max(1, Math.min(Number(limit) || 100, 500));
    const off = Math.max(0, Number(offset) || 0);
    params.push(lim, off);

    return this._queryAll(`
      SELECT n.*, COALESCE(u.avatar_url, n.author_avatar) AS author_avatar_now
      FROM notifications n
      LEFT JOIN users u ON n.author_id = u.user_id AND n.account_token = u.account_token
      WHERE ${conditions.join(' AND ')}
      ORDER BY COALESCE(n.created_at, n.fetched_at) DESC, n.notification_id DESC
      LIMIT ? OFFSET ?
    `, params).map(row => this._parseNotificationRow(row));
  }

  getNotificationStats(accountToken) {
    const empty = { total: 0, unread: 0, by_type: {} };
    if (!accountToken) return empty;

    const rows = this._queryAll(`
      SELECT COALESCE(content_type, 'unknown') AS content_type,
             COUNT(*) AS count,
             SUM(CASE WHEN status = 'new' OR status IS NULL OR status != 'read' THEN 1 ELSE 0 END) AS unread
      FROM notifications
      WHERE account_token = ?
      GROUP BY COALESCE(content_type, 'unknown')
    `, [accountToken]);

    const stats = { total: 0, unread: 0, by_type: {} };
    for (const row of rows) {
      const count = Number(row.count) || 0;
      const unread = Number(row.unread) || 0;
      stats.by_type[row.content_type] = { count, unread };
      stats.total += count;
      stats.unread += unread;

    }
    return stats;
  }

  // ==================== Watch users & activity feed (ADDON) ====================

  // #13/32: mark notifications read locally (all, or specific ids).
  markNotificationsRead(accountToken, ids = null) {
    if (!accountToken) return 0;
    if (ids && ids.length) {
      const placeholders = ids.map(() => '?').join(',');
      this._run(
        `UPDATE notifications SET status = 'read', read_at = COALESCE(read_at, ?) WHERE account_token = ? AND notification_id IN (${placeholders})`,
        [new Date().toISOString(), accountToken, ...ids]
      );
      return ids.length;
    }
    this._run(
      "UPDATE notifications SET status = 'read', read_at = COALESCE(read_at, ?) WHERE account_token = ? AND (status IS NULL OR status != 'read')",
      [new Date().toISOString(), accountToken]
    );
    return this.getNotificationStats(accountToken).total;
  }

  _parseWatchActivityRow(row) {
    if (!row) return row;
    let metadata = null;
    if (typeof row.metadata === 'string' && row.metadata.trim()) {
      try { metadata = JSON.parse(row.metadata); } catch (e) { metadata = null; }
    }
    return { ...row, metadata };
  }

  setWatchUser(accountToken, userId, watch, meta = {}) {
    if (!accountToken || !userId) return null;
    const now = new Date().toISOString();
    const existing = this._queryOne(
      'SELECT * FROM watch_users WHERE account_token = ? AND user_id = ?',
      [accountToken, userId]
    );
    if (!watch) {
      if (existing) {
        this._run(`
          UPDATE watch_users
          SET is_active = 0, ended_at = ?, updated_at = ?
          WHERE account_token = ? AND user_id = ?
        `, [now, now, accountToken, userId]);
        this._run(`
          UPDATE watch_sessions
          SET ended_at = ?
          WHERE account_token = ? AND user_id = ? AND ended_at IS NULL
        `, [now, accountToken, userId]);
      }
      const row = this.getWatchUser(accountToken, userId);
      return { ...(row || { user_id: userId }), watching: false };
    }

    const user = this.getUserById(accountToken, userId);
    const name = (typeof meta.name === 'string' && meta.name.trim())
      ? meta.name.trim()
      : (existing?.name || user?.name || 'Unknown');
    const avatarUrl = (typeof meta.avatar_url === 'string' && meta.avatar_url)
      ? meta.avatar_url
      : (existing?.avatar_url || user?.avatar_url || '');
    const wasActive = Boolean(existing && existing.is_active !== 0);
    const startedAt = wasActive ? (existing.added_at || now) : now;

    this._run(`
      INSERT INTO watch_users(account_token, user_id, name, avatar_url, added_at, updated_at, last_synced_at, last_sync_error, is_active, ended_at)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, 1, NULL)
      ON CONFLICT(account_token, user_id) DO UPDATE SET
        name = excluded.name,
        avatar_url = excluded.avatar_url,
        added_at = excluded.added_at,
        updated_at = excluded.updated_at,
        is_active = 1,
        ended_at = NULL
    `, [accountToken, userId, name, avatarUrl, startedAt, now, existing?.last_synced_at || null, existing?.last_sync_error || null]);

    if (!wasActive) {
      this._run(`
        INSERT INTO watch_sessions(account_token, user_id, started_at, ended_at)
        VALUES(?, ?, ?, NULL)
      `, [accountToken, userId, now]);
    }

    const row = this.getWatchUser(accountToken, userId);
    return { ...row, watching: true };
  }

  isWatchingUser(accountToken, userId) {
    if (!accountToken || !userId) return false;
    const row = this._queryOne(
      'SELECT is_active FROM watch_users WHERE account_token = ? AND user_id = ?',
      [accountToken, userId]
    );
    return Boolean(row && row.is_active !== 0);
  }

  getWatchUser(accountToken, userId) {
    if (!accountToken || !userId) return null;
    const row = this._queryOne(
      'SELECT * FROM watch_users WHERE account_token = ? AND user_id = ?',
      [accountToken, userId]
    );
    if (!row) return null;
    const sessions = this._queryAll(
      'SELECT id, started_at, ended_at FROM watch_sessions WHERE account_token = ? AND user_id = ? ORDER BY started_at DESC, id DESC',
      [accountToken, userId]
    );
    return {
      ...row,
      is_active: row.is_active !== 0,
      started_at: row.added_at || null,
      sessions: sessions.length > 0 ? sessions : [{ started_at: row.added_at || null, ended_at: row.ended_at || null }],
    };
  }

  getWatchUsersMap(accountToken) {
    if (!accountToken) return {};
    const rows = this._queryAll(
      'SELECT user_id FROM watch_users WHERE account_token = ? AND COALESCE(is_active, 1) = 1',
      [accountToken]
    );
    const map = {};
    for (const r of rows) {
      map[r.user_id] = true;
    }
    return map;
  }

  _backfillWatchSessions() {
    try {
      const rows = this._queryAll('SELECT account_token, user_id, added_at, ended_at FROM watch_users');
      let inserted = 0;
      for (const r of rows) {
        const existing = this._queryOne(
          'SELECT id FROM watch_sessions WHERE account_token = ? AND user_id = ? LIMIT 1',
          [r.account_token, r.user_id]
        );
        if (existing) continue;
        this.db.run(
          'INSERT INTO watch_sessions(account_token, user_id, started_at, ended_at) VALUES(?, ?, ?, ?)',
          [r.account_token, r.user_id, r.added_at || new Date().toISOString(), r.ended_at || null]
        );
        inserted++;
      }
      if (inserted > 0) console.log(`[DB] Watch sessions backfilled: ${inserted}`);
    } catch (e) {
      console.log('[DB] Watch sessions backfill failed:', e.message);
    }
  }

  getWatchUsers(accountToken, includeInactive = false) {
    if (!accountToken) return [];
    const activeClause = includeInactive ? '' : 'AND COALESCE(w.is_active, 1) = 1';
    const rows = this._queryAll(`
      SELECT w.*,
        COALESCE(u.name, w.name) AS name,
        COALESCE(u.avatar_url, w.avatar_url) AS avatar_url,
        u.last_seen AS user_last_seen,
        u.wakie_last_seen AS wakie_last_seen,
        u.age AS age,
        u.gender AS gender,
        u.country AS country,
        u.status AS status,
        u.bio AS bio,
        u.rating_value AS rating_value,
        u.rating_count AS rating_count,
        u.topics_found AS topics_found,
        (SELECT COUNT(*) FROM watch_activities a
          WHERE a.account_token = w.account_token AND a.user_id = w.user_id) AS activity_count,
        (SELECT MAX(COALESCE(a.activity_at, a.detected_at)) FROM watch_activities a
          WHERE a.account_token = w.account_token AND a.user_id = w.user_id) AS latest_activity_at
      FROM watch_users w
      LEFT JOIN users u ON u.account_token = w.account_token AND u.user_id = w.user_id
      WHERE w.account_token = ? ${activeClause}
      ORDER BY COALESCE(w.is_active, 1) DESC, w.updated_at DESC, w.user_id ASC
    `, [accountToken]);

    const sessionsByUser = new Map();
    const sessionRows = this._queryAll(
      'SELECT id, user_id, started_at, ended_at FROM watch_sessions WHERE account_token = ? ORDER BY started_at DESC, id DESC',
      [accountToken]
    );
    for (const s of sessionRows) {
      if (!sessionsByUser.has(s.user_id)) sessionsByUser.set(s.user_id, []);
      const startMs = s.started_at ? new Date(s.started_at).getTime() : NaN;
      const endMs = s.ended_at ? new Date(s.ended_at).getTime() : Date.now();
      const durationMs = Number.isFinite(startMs) && Number.isFinite(endMs) ? Math.max(0, endMs - startMs) : 0;
      sessionsByUser.get(s.user_id).push({
        id: s.id,
        started_at: s.started_at,
        ended_at: s.ended_at,
        duration_ms: durationMs,
      });
    }

    const breakdownByUser = new Map();
    for (const b of this._queryAll(
      'SELECT user_id, activity_type, COUNT(*) AS cnt FROM watch_activities WHERE account_token = ? GROUP BY user_id, activity_type',
      [accountToken]
    )) {
      if (!breakdownByUser.has(b.user_id)) breakdownByUser.set(b.user_id, {});
      breakdownByUser.get(b.user_id)[b.activity_type] = b.cnt || 0;
    }

    const nameMap = this.getUsernameChangesMap(accountToken);

    return rows.map((r) => {
      const rawSessions = sessionsByUser.get(r.user_id);
      const sessions = rawSessions && rawSessions.length > 0
        ? rawSessions
        : [{
            id: 0,
            started_at: r.added_at || null,
            ended_at: r.ended_at || null,
            duration_ms: (r.added_at ? Math.max(0, (r.ended_at ? new Date(r.ended_at).getTime() : Date.now()) - new Date(r.added_at).getTime()) : 0) || 0,
          }];
      const firstWatchedAt = sessions.reduce((earliest, s) => {
        if (!s.started_at) return earliest;
        if (!earliest) return s.started_at;
        return new Date(s.started_at).getTime() < new Date(earliest).getTime() ? s.started_at : earliest;
      }, r.added_at || null);
      const totalDurationMs = sessions.reduce((sum, s) => sum + (s.duration_ms || 0), 0);
      return {
        ...r,
        is_active: r.is_active !== 0,
        started_at: r.added_at || null,
        ended_at: r.ended_at || null,
        first_watched_at: firstWatchedAt,
        total_duration_ms: totalDurationMs,
        sessions,
        activity_breakdown: breakdownByUser.get(r.user_id) || {},
        previous_names: nameMap[r.user_id]?.previous_names || [],
      };
    });
  }

  upsertWatchUserMeta(accountToken, userId, meta = {}) {
    if (!accountToken || !userId) return null;
    const existing = this.getWatchUser(accountToken, userId);
    if (!existing) return null;
    const name = (typeof meta.name === 'string' && meta.name.trim()) ? meta.name.trim() : existing.name;
    const avatarUrl = (typeof meta.avatar_url === 'string' && meta.avatar_url) ? meta.avatar_url : existing.avatar_url;
    this._run(`
      UPDATE watch_users SET name = ?, avatar_url = ?
      WHERE account_token = ? AND user_id = ?
    `, [name, avatarUrl, accountToken, userId]);
    return this.getWatchUser(accountToken, userId);
  }

  setWatchUserSyncResult(accountToken, userId, error = null) {
    if (!accountToken || !userId) return null;
    const now = new Date().toISOString();
    this._run(`
      UPDATE watch_users
      SET last_synced_at = ?, last_sync_error = ?
      WHERE account_token = ? AND user_id = ?
    `, [now, error ? String(error).slice(0, 1000) : null, accountToken, userId]);
    return this.getWatchUser(accountToken, userId);
  }

  upsertWatchActivities(accountToken, userId, items) {
    if (!accountToken || !userId || !Array.isArray(items) || items.length === 0) {
      return { inserted: 0, updated: 0 };
    }
    const now = new Date().toISOString();
    let inserted = 0;
    let updated = 0;
    this.runBatch(() => {
      for (const item of items) {
        if (!item || typeof item !== 'object' || !item.activity_type) continue;
        const activityType = String(item.activity_type);
        const objectId = String(item.object_id || item.topic_id || `${activityType}:${item.activity_at || now}`);
        const existing = this._queryOne(`
          SELECT id FROM watch_activities
          WHERE account_token = ? AND user_id = ? AND activity_type = ? AND object_id = ?
        `, [accountToken, userId, activityType, objectId]);
        this._run(`
          INSERT INTO watch_activities(
            account_token, user_id, activity_type, object_id, topic_id, title, text, url, metadata, activity_at, detected_at
          ) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(account_token, user_id, activity_type, object_id) DO UPDATE SET
            topic_id = COALESCE(excluded.topic_id, watch_activities.topic_id),
            title = COALESCE(NULLIF(excluded.title, ''), watch_activities.title),
            text = COALESCE(excluded.text, watch_activities.text),
            url = COALESCE(excluded.url, watch_activities.url),
            metadata = COALESCE(excluded.metadata, watch_activities.metadata),
            activity_at = COALESCE(excluded.activity_at, watch_activities.activity_at)
        `, [
          accountToken,
          userId,
          activityType,
          objectId,
          item.topic_id || null,
          item.title || '',
          item.text || '',
          item.url || null,
          item.metadata ? JSON.stringify(item.metadata) : null,
          item.activity_at || null,
          item.detected_at || now,
        ]);
        if (existing) updated++;
        else inserted++;
      }
    });
    return { inserted, updated };
  }

  backfillWatchActivitiesFromLocal(accountToken, userId) {
    if (!accountToken || !userId) return { inserted: 0, updated: 0 };
    const events = [];
    const topics = this._queryAll(`
      SELECT topic_id, title, created_at, fetched_at, likes, comments
      FROM topics
      WHERE account_token = ? AND author_id = ? AND COALESCE(deleted, 0) = 0
    `, [accountToken, userId]);
    for (const t of topics) {
      events.push({
        activity_type: 'topic',
        object_id: t.topic_id,
        topic_id: t.topic_id,
        title: 'Posted a topic',
        text: t.title || '',
        activity_at: t.created_at || t.fetched_at || null,
        metadata: { likes: t.likes || 0, comments: t.comments || 0 },
      });
    }

    const comments = this._queryAll(`
      SELECT c.comment_id, c.topic_id, c.text, c.created_at, t.title AS topic_title
      FROM comments c
      LEFT JOIN topics t ON t.account_token = c.account_token AND t.topic_id = c.topic_id
      WHERE c.account_token = ? AND c.author_id = ?
    `, [accountToken, userId]);
    for (const c of comments) {
      events.push({
        activity_type: 'comment',
        object_id: c.comment_id,
        topic_id: c.topic_id || null,
        title: c.topic_title ? `Commented on: ${c.topic_title}` : 'Commented on a topic',
        text: c.text || '',
        activity_at: c.created_at || null,
      });
    }

    const likes = this._queryAll(`
      SELECT l.content_id, l.content_type, l.reaction_type, t.title AS topic_title
      FROM like_users l
      LEFT JOIN topics t ON t.account_token = l.account_token AND t.topic_id = l.content_id
      WHERE l.account_token = ? AND l.user_id = ?
    `, [accountToken, userId]);
    for (const l of likes) {
      const contentType = l.content_type || 'topic';
      events.push({
        activity_type: 'like',
        object_id: `${contentType}:${l.content_id}`,
        topic_id: contentType === 'topic' ? l.content_id : null,
        title: l.topic_title ? `Reacted to: ${l.topic_title}` : 'Reacted to a post',
        text: l.reaction_type && l.reaction_type !== 'thumbs_up' ? String(l.reaction_type) : '',
        metadata: { content_id: l.content_id, content_type: contentType, reaction_type: l.reaction_type || 'thumbs_up' },
      });
    }

    const avatars = this._queryAll(`
      SELECT avatar_key, avatar_url, local_url, first_seen, last_seen, is_current
      FROM avatar_history
      WHERE account_token = ? AND user_id = ?
    `, [accountToken, userId]);
    for (const a of avatars) {
      events.push({
        activity_type: 'avatar',
        object_id: a.avatar_key || a.avatar_url || '',
        title: a.is_current ? 'Current profile picture' : 'Changed profile picture',
        text: '',
        url: a.local_url || a.avatar_url || '',
        activity_at: a.first_seen || a.last_seen || null,
        metadata: { avatar_url: a.avatar_url, is_current: Boolean(a.is_current) },
      });
    }

    const usernames = this._queryAll(`
      SELECT name, first_seen, last_seen, is_current
      FROM username_history
      WHERE account_token = ? AND user_id = ?
      ORDER BY first_seen ASC, id ASC
    `, [accountToken, userId]);
    if (usernames.length > 1) {
      for (const u of usernames) {
        events.push({
          activity_type: 'username',
          object_id: `name:${u.name}`,
          title: u.is_current ? `Current username: ${u.name}` : `Used username: ${u.name}`,
          text: '',
          activity_at: u.first_seen || u.last_seen || null,
          metadata: { name: u.name, is_current: Boolean(u.is_current) },
        });
      }
    }

    const bios = this._queryAll(`
      SELECT bio, first_seen, last_seen, is_current
      FROM bio_history
      WHERE account_token = ? AND user_id = ?
      ORDER BY first_seen ASC, id ASC
    `, [accountToken, userId]);
    if (bios.length > 1) {
      for (const b of bios) {
        events.push({
          activity_type: 'bio',
          object_id: `bio:${b.bio.slice(0, 60)}`,
          title: b.is_current ? 'Current bio' : 'Previous bio',
          text: b.bio,
          activity_at: b.first_seen || b.last_seen || null,
          metadata: { bio: b.bio, is_current: Boolean(b.is_current) },
        });
      }
    }

    const messages = this._queryAll(`
      SELECT message_id, chat_id, text, created_at
      FROM messages
      WHERE account_token = ? AND sender_id = ?
    `, [accountToken, userId]);
    for (const m of messages) {
      events.push({
        activity_type: 'message',
        object_id: m.message_id,
        title: 'Sent a chat message',
        text: m.text || '',
        activity_at: m.created_at || null,
        metadata: { chat_id: m.chat_id },
      });
    }

    const userRow = this.getUserById(accountToken, userId);
    if (userRow?.wakie_last_seen) {
      events.push({
        activity_type: 'last_seen',
        object_id: userRow.wakie_last_seen,
        title: 'Last seen observed',
        text: `Wakie last seen: ${userRow.wakie_last_seen}`,
        activity_at: userRow.wakie_last_seen,
        metadata: { last_seen: userRow.wakie_last_seen },
      });
    }

    return this.upsertWatchActivities(accountToken, userId, events);
  }

  getWatchFeed(accountToken, { userId = null, type = null, search = null, limit = 100, offset = 0 } = {}) {
    if (!accountToken) return { activities: [], total: 0 };
    const conditions = ['a.account_token = ?'];
    const params = [accountToken];
    if (userId) {
      conditions.push('a.user_id = ?');
      params.push(userId);
    }
    if (type && type !== 'all') {
      conditions.push('a.activity_type = ?');
      params.push(type);
    }
    const term = typeof search === 'string' ? search.trim() : '';
    if (term) {
      conditions.push(`(
        COALESCE(a.title, '') LIKE ?
        OR COALESCE(a.text, '') LIKE ?
        OR COALESCE(u.name, w.name, '') LIKE ?
      )`);
      const like = `%${term}%`;
      params.push(like, like, like);
    }
    const joins = `
      FROM watch_activities a
      INNER JOIN watch_users w
        ON w.account_token = a.account_token AND w.user_id = a.user_id
      LEFT JOIN users u
        ON u.account_token = a.account_token AND u.user_id = a.user_id
      WHERE ${conditions.join(' AND ')}
    `;
    const countRow = this._queryOne(`SELECT COUNT(*) AS count ${joins}`, params);
    const lim = Math.max(1, Math.min(Number(limit) || 100, 500));
    const off = Math.max(0, Number(offset) || 0);
    const rows = this._queryAll(`
      SELECT a.*,
        COALESCE(u.name, w.name) AS user_name,
        COALESCE(u.avatar_url, w.avatar_url) AS user_avatar_url
      ${joins}
      ORDER BY COALESCE(a.activity_at, a.detected_at) DESC, a.id DESC
      LIMIT ? OFFSET ?
    `, [...params, lim, off]);
    return {
      activities: rows.map(r => this._parseWatchActivityRow(r)),
      total: countRow ? countRow.count : 0,
    };
  }

  getWatchStats(accountToken) {
    if (!accountToken) return { watched_users: 0, history_users: 0, activities: 0 };
    const users = this._queryOne('SELECT COUNT(*) AS count FROM watch_users WHERE account_token = ? AND COALESCE(is_active, 1) = 1', [accountToken]);
    const historyUsers = this._queryOne('SELECT COUNT(*) AS count FROM watch_users WHERE account_token = ?', [accountToken]);
    const activities = this._queryOne('SELECT COUNT(*) AS count FROM watch_activities WHERE account_token = ?', [accountToken]);
    return {
      watched_users: users ? users.count : 0,
      history_users: historyUsers ? historyUsers.count : 0,
      activities: activities ? activities.count : 0,
    };
  }

  // ==================== Scheduled posts ====================

  createScheduledPost(accountToken, { title, scheduled_at, source = 'manual' } = {}) {
    if (!accountToken) return null;
    const text = typeof title === 'string' ? title.trim() : '';
    const when = this._coerceScheduledTimestamp(scheduled_at);
    if (!text || !when) return null;
    const now = new Date().toISOString();
    this._run(`
      INSERT INTO scheduled_posts(account_token, title, scheduled_at, status, source, created_at, updated_at)
      VALUES(?, ?, ?, 'pending', ?, ?, ?)
    `, [accountToken, text, when, source || 'manual', now, now]);
    return this._queryOne('SELECT * FROM scheduled_posts WHERE account_token = ? ORDER BY id DESC LIMIT 1', [accountToken]);
  }

  getScheduledPost(accountToken, id) {
    if (!accountToken || !id) return null;
    return this._queryOne('SELECT * FROM scheduled_posts WHERE account_token = ? AND id = ?', [accountToken, id]);
  }

  listScheduledPosts(accountToken, status = null) {
    if (!accountToken) return [];
    if (status && status !== 'all') {
      return this._queryAll('SELECT * FROM scheduled_posts WHERE account_token = ? AND status = ? ORDER BY scheduled_at ASC, id ASC', [accountToken, status]);
    }
    return this._queryAll('SELECT * FROM scheduled_posts WHERE account_token = ? ORDER BY scheduled_at ASC, id ASC', [accountToken]);
  }

  getScheduledPostCounts(accountToken) {
    const counts = { total: 0, pending: 0, posted: 0, cancelled: 0, failed: 0 };
    if (!accountToken) return counts;
    const rows = this._queryAll('SELECT status, COUNT(*) AS count FROM scheduled_posts WHERE account_token = ? GROUP BY status', [accountToken]);
    for (const row of rows) {
      const count = Number(row.count) || 0;
      counts[row.status] = count;
      counts.total += count;
    }
    return counts;
  }

  updateScheduledPost(accountToken, id, fields = {}) {
    if (!accountToken || !id) return null;
    const existing = this.getScheduledPost(accountToken, id);
    if (!existing) return null;
    const updates = [];
    const params = [];
    if (fields.title !== undefined) {
      const text = typeof fields.title === 'string' ? fields.title.trim() : '';
      if (text) {
        updates.push('title = ?');
        params.push(text);
      }
    }
    if (fields.scheduled_at !== undefined) {
      const when = this._coerceScheduledTimestamp(fields.scheduled_at);
      if (when) {
        updates.push('scheduled_at = ?');
        params.push(when);
      }
    }
    if (fields.status !== undefined && ['pending', 'posted', 'cancelled', 'failed'].includes(fields.status)) {
      updates.push('status = ?');
      params.push(fields.status);
    }
    if (!updates.length) return existing;
    updates.push('updated_at = ?');
    params.push(new Date().toISOString(), accountToken, id);
    this._run(`UPDATE scheduled_posts SET ${updates.join(', ')} WHERE account_token = ? AND id = ?`, params);
    return this.getScheduledPost(accountToken, id);
  }

  cancelScheduledPost(accountToken, id) {
    if (!accountToken || !id) return null;
    const now = new Date().toISOString();
    this._run("UPDATE scheduled_posts SET status = 'cancelled', updated_at = ? WHERE account_token = ? AND id = ? AND status = 'pending'", [now, accountToken, id]);
    return this.getScheduledPost(accountToken, id);
  }

  deleteScheduledPost(accountToken, id) {
    if (!accountToken || !id) return 0;
    this._run('DELETE FROM scheduled_posts WHERE account_token = ? AND id = ?', [accountToken, id]);
    return 1;
  }

  getDueScheduledPosts(accountToken, nowIso = new Date().toISOString(), limit = 10) {
    if (!accountToken) return [];
    return this._queryAll(`
      SELECT * FROM scheduled_posts
      WHERE account_token = ? AND status = 'pending' AND scheduled_at <= ?
      ORDER BY scheduled_at ASC, id ASC
      LIMIT ?
    `, [accountToken, nowIso, Math.max(1, Number(limit) || 10)]);
  }

  markScheduledPostPosted(accountToken, id, topicId) {
    if (!accountToken || !id) return null;
    const now = new Date().toISOString();
    this._run(`
      UPDATE scheduled_posts
      SET status = 'posted', topic_id = ?, error = NULL, posted_at = ?, updated_at = ?
      WHERE account_token = ? AND id = ?
    `, [topicId || null, now, now, accountToken, id]);
    return this.getScheduledPost(accountToken, id);
  }

  markScheduledPostFailed(accountToken, id, error) {
    if (!accountToken || !id) return null;
    const now = new Date().toISOString();
    this._run(`
      UPDATE scheduled_posts
      SET status = 'failed', error = ?, updated_at = ?
      WHERE account_token = ? AND id = ?
    `, [String(error || 'unknown_error').slice(0, 1000), now, accountToken, id]);
    return this.getScheduledPost(accountToken, id);
  }

  _coerceScheduledTimestamp(value) {
    if (value === null || value === undefined || value === '') return null;
    if (typeof value === 'number' && Number.isFinite(value)) {
      const ms = value < 1e12 ? value * 1000 : value;
      const d = new Date(ms);
      return Number.isNaN(d.getTime()) ? null : d.toISOString();
    }
    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (!trimmed) return null;
      if (/^\d+(\.\d+)?$/.test(trimmed)) {
        const num = Number(trimmed);
        const ms = num < 1e12 ? num * 1000 : num;
        const d = new Date(ms);
        return Number.isNaN(d.getTime()) ? null : d.toISOString();
      }
      const d = new Date(trimmed);
      return Number.isNaN(d.getTime()) ? null : d.toISOString();
    }
    return null;
  }

  importScheduledPosts(accountToken, items, source = 'import') {
    const result = { imported: 0, errors: [] };
    if (!accountToken || !Array.isArray(items)) {
      result.errors.push('Expected an array of posts');
      return result;
    }

    items.forEach((item, index) => {
      if (!item || typeof item !== 'object') {
        result.errors.push({ index, error: 'invalid_item' });
        return;
      }
      const title = item.title ?? item.message ?? item.text ?? item.content ?? item.body;
      const text = typeof title === 'string' ? title.trim() : '';
      if (text.length < 10) {
        result.errors.push({ index, error: 'title_too_short', message: 'Minimum 10 characters' });
        return;
      }

      const rawWhen = item.scheduled_at ?? item.timestamp ?? item.time ?? item.schedule_at ?? item.at ?? item.date;
      const when = this._coerceScheduledTimestamp(rawWhen);
      if (!when) {
        result.errors.push({ index, error: 'invalid_timestamp', value: rawWhen ?? null });
        return;
      }

      const created = this.createScheduledPost(accountToken, {
        title: text,
        scheduled_at: when,
        source: item.source || source,
      });
      if (created) result.imported++;
      else result.errors.push({ index, error: 'save_failed' });
    });

    return result;
  }

  getStats(accountToken) {
    if (!accountToken) {
      return {
        total_topics: 0,
        live_topics: 0,
        personal_topics: 0,
        my_topics: 0,
        users_count: 0,
        stored_visitors: 0,
        my_faves_count: 0,
        faved_me_count: 0
      };
    }

    const totalTopics = this._queryOne('SELECT COUNT(*) as count FROM topics WHERE account_token = ?', [accountToken]);
    const liveCount = this._queryOne("SELECT COUNT(*) as count FROM topics WHERE account_token = ? AND feed_type = 'live'", [accountToken]);
    const persCount = this._queryOne(`
      SELECT COUNT(*) as count
      FROM topics
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      WHERE topics.account_token = ? AND (topics.feed_type = 'personal' OR COALESCE(users.is_favorite, 0) = 1)
    `, [accountToken]);
    const myCount = this._queryOne("SELECT COUNT(*) as count FROM topics WHERE account_token = ? AND feed_type = 'my'", [accountToken]);
    const usersCount = this._queryOne('SELECT COUNT(*) as count FROM users WHERE account_token = ?', [accountToken]);
    const visitorCount = this._queryOne('SELECT COUNT(*) as count FROM visitors WHERE account_token = ?', [accountToken]);
    const myFavesCount = this._queryOne("SELECT COUNT(*) as count FROM faves WHERE account_token = ? AND direction = 'sent'", [accountToken]);
    const favedMeCount = this._queryOne("SELECT COUNT(*) as count FROM faves WHERE account_token = ? AND direction = 'received'", [accountToken]);
    const savedTopicsCount = this._queryOne('SELECT COUNT(*) as count FROM topic_bookmarks WHERE account_token = ?', [accountToken]);
    const newTopicsCounts = this.getNewTopicsCounts(accountToken);
    const newVisitorsCount = this.getNewVisitorsCount(accountToken);
    const alertStats = this.getKeywordAlertStats(accountToken);
    const chatUnreadStats = this.getChatsUnreadStats(accountToken);

    return {
      total_topics: totalTopics ? totalTopics.count : 0,
      live_topics: liveCount ? liveCount.count : 0,
      personal_topics: persCount ? persCount.count : 0,
      my_topics: myCount ? myCount.count : 0,
      saved_topics: savedTopicsCount ? savedTopicsCount.count : 0,
      new_topics_count: newTopicsCounts.all || 0,
      new_topics_counts: newTopicsCounts,
      keyword_alerts_unread: alertStats.unread_hits || 0,
      keyword_alerts_count: alertStats.active_count || 0,
      chat_unread_count: chatUnreadStats.unread_messages || 0,
      chat_unread_threads: chatUnreadStats.unread_threads || 0,
      users_count: usersCount ? usersCount.count : 0,
      stored_visitors: visitorCount ? visitorCount.count : 0,
      new_visitors_count: newVisitorsCount,
      my_faves_count: myFavesCount ? myFavesCount.count : 0,
      faved_me_count: favedMeCount ? favedMeCount.count : 0
    };
  }

  _ensureSeenBaseline(key, fallbackNow = new Date().toISOString()) {
    const existing = this._queryOne('SELECT value FROM settings WHERE key = ?', [key]);
    if (existing && existing.value) return existing.value;
    this._run('INSERT OR REPLACE INTO settings(key, value) VALUES(?, ?)', [key, fallbackNow]);
    return fallbackNow;
  }

  getNewTopicsCounts(accountToken) {
    if (!accountToken) return { all: 0, live: 0, personal: 0, my: 0 };
    const now = new Date().toISOString();
    const sAll = this._ensureSeenBaseline(`feed_seen_at_all_${accountToken}`, now);
    const sLive = this._ensureSeenBaseline(`feed_seen_at_live_${accountToken}`, now);
    const sPersonal = this._ensureSeenBaseline(`feed_seen_at_personal_${accountToken}`, now);
    const sMy = this._ensureSeenBaseline(`feed_seen_at_my_${accountToken}`, now);

    const allRow = this._queryOne(`
      SELECT COUNT(*) as count FROM topics
      WHERE account_token = ? AND COALESCE(first_fetched_at, fetched_at) > ?
    `, [accountToken, sAll]);
    const liveRow = this._queryOne(`
      SELECT COUNT(*) as count FROM topics
      WHERE account_token = ? AND feed_type = 'live' AND COALESCE(first_fetched_at, fetched_at) > ?
    `, [accountToken, sLive]);
    const personalRow = this._queryOne(`
      SELECT COUNT(*) as count FROM topics
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      WHERE topics.account_token = ?
        AND (topics.feed_type = 'personal' OR COALESCE(users.is_favorite, 0) = 1)
        AND COALESCE(topics.first_fetched_at, topics.fetched_at) > ?
    `, [accountToken, sPersonal]);
    const myRow = this._queryOne(`
      SELECT COUNT(*) as count FROM topics
      WHERE account_token = ? AND feed_type = 'my' AND COALESCE(first_fetched_at, fetched_at) > ?
    `, [accountToken, sMy]);

    return {
      all: allRow ? allRow.count : 0,
      live: liveRow ? liveRow.count : 0,
      personal: personalRow ? personalRow.count : 0,
      my: myRow ? myRow.count : 0,
    };
  }

  markFeedSeen(accountToken, feedType = 'all') {
    if (!accountToken) return { all: 0, live: 0, personal: 0, my: 0 };
    const now = new Date().toISOString();
    const target = ['all', 'live', 'personal', 'my'].includes(feedType) ? feedType : 'all';
    this._run('INSERT OR REPLACE INTO settings(key, value) VALUES(?, ?)', [`feed_seen_at_${target}_${accountToken}`, now]);
    if (target === 'all') {
      this._run('INSERT OR REPLACE INTO settings(key, value) VALUES(?, ?)', [`feed_seen_at_live_${accountToken}`, now]);
      this._run('INSERT OR REPLACE INTO settings(key, value) VALUES(?, ?)', [`feed_seen_at_personal_${accountToken}`, now]);
      this._run('INSERT OR REPLACE INTO settings(key, value) VALUES(?, ?)', [`feed_seen_at_my_${accountToken}`, now]);
    }
    return this.getNewTopicsCounts(accountToken);
  }

  getNewVisitorsCount(accountToken) {
    if (!accountToken) return 0;
    const now = new Date().toISOString();
    const seenAt = this._ensureSeenBaseline(`visitors_seen_at_${accountToken}`, now);
    const row = this._queryOne(`
      SELECT COUNT(*) as count FROM visitors
      WHERE account_token = ?
        AND (
          COALESCE(first_seen_at, '') > ?
          OR (COALESCE(is_new, 0) = 1 AND COALESCE(last_seen, '') > ?)
        )
    `, [accountToken, seenAt, seenAt]);
    return row ? row.count : 0;
  }

  markVisitorsSeen(accountToken) {
    if (!accountToken) return 0;
    const now = new Date().toISOString();
    this._run('INSERT OR REPLACE INTO settings(key, value) VALUES(?, ?)', [`visitors_seen_at_${accountToken}`, now]);
    this._run('UPDATE visitors SET is_new = 0 WHERE account_token = ? AND is_new = 1', [accountToken]);
    return 0;
  }

  // ==================== Topic Bookmarks / Saved Topics (ADDON #34) ====================

  getTopicBookmarkMap(accountToken) {
    const map = {};
    if (!accountToken) return map;
    const rows = this._queryAll(
      'SELECT topic_id, bookmarked_at, comments_count FROM topic_bookmarks WHERE account_token = ?',
      [accountToken]
    );
    for (const r of rows) {
      map[r.topic_id] = {
        bookmarked_at: r.bookmarked_at || null,
        snapshot_comments_count: Number(r.comments_count || 0),
      };
    }
    return map;
  }

  setTopicBookmark(accountToken, topicId, bookmarked, { note = '' } = {}) {
    if (!accountToken || !topicId) return null;
    if (!bookmarked) {
      this._run('DELETE FROM topic_bookmarks WHERE account_token = ? AND topic_id = ?', [accountToken, topicId]);
      return { topic_id: topicId, bookmarked: false };
    }
    const now = new Date().toISOString();
    const existing = this._queryOne(
      'SELECT * FROM topic_bookmarks WHERE account_token = ? AND topic_id = ?',
      [accountToken, topicId]
    );
    const liveRow = this._queryOne(`
      SELECT topics.*, users.topics_found as author_topics, COALESCE(users.is_favorite, 0) as is_favorite,
        tl.counters as reaction_counters, tl.avatars as reaction_avatars, tl.my_reaction as my_reaction
      FROM topics
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      LEFT JOIN topic_likes tl ON topics.topic_id = tl.content_id AND topics.account_token = tl.account_token AND tl.content_type = 'topic'
      WHERE topics.account_token = ? AND topics.topic_id = ?
    `, [accountToken, topicId]);
    const topicObj = liveRow
      ? this._parseTopicRow(liveRow)
      : (existing?.topic_snapshot ? (() => { try { return JSON.parse(existing.topic_snapshot); } catch { return null; } })() : null);

    const liveComments = this.getComments(accountToken, topicId);
    let prevSnapComments = [];
    if (existing?.comments_snapshot) {
      try { prevSnapComments = JSON.parse(existing.comments_snapshot) || []; } catch {}
    }
    const snapComments = liveComments.length > 0 ? liveComments : prevSnapComments;
    const bookmarkedAt = existing?.bookmarked_at || now;
    const cleanNote = note !== undefined && note !== '' ? String(note) : (existing?.note || '');

    this._run(`
      INSERT INTO topic_bookmarks(
        account_token, topic_id, topic_url, note, topic_snapshot, comments_snapshot, comments_count, bookmarked_at, updated_at
      ) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_token, topic_id) DO UPDATE SET
        topic_url = COALESCE(excluded.topic_url, topic_bookmarks.topic_url),
        note = excluded.note,
        topic_snapshot = COALESCE(excluded.topic_snapshot, topic_bookmarks.topic_snapshot),
        comments_snapshot = excluded.comments_snapshot,
        comments_count = excluded.comments_count,
        updated_at = excluded.updated_at
    `, [
      accountToken,
      topicId,
      `https://wakie.com/topic/${topicId}`,
      cleanNote,
      topicObj ? JSON.stringify(topicObj) : null,
      JSON.stringify(snapComments),
      snapComments.length,
      bookmarkedAt,
      now,
    ]);
    return {
      topic_id: topicId,
      topic_url: `https://wakie.com/topic/${topicId}`,
      bookmarked: true,
      bookmarked_at: bookmarkedAt,
      updated_at: now,
      comments_count: snapComments.length,
      note: cleanNote,
    };
  }

  getTopicBookmarkSnapshot(accountToken, topicId) {
    if (!accountToken || !topicId) return null;
    const row = this._queryOne(
      'SELECT * FROM topic_bookmarks WHERE account_token = ? AND topic_id = ?',
      [accountToken, topicId]
    );
    if (!row) return null;
    let topicSnapshot = null;
    let commentsSnapshot = [];
    try { topicSnapshot = row.topic_snapshot ? JSON.parse(row.topic_snapshot) : null; } catch {}
    try { commentsSnapshot = row.comments_snapshot ? JSON.parse(row.comments_snapshot) : []; } catch {}
    return {
      ...row,
      topic_snapshot: topicSnapshot,
      comments_snapshot: Array.isArray(commentsSnapshot) ? commentsSnapshot : [],
    };
  }

  getSavedTopics(accountToken, { search = null, sort = 'date_desc', fromDate = null, toDate = null, deletedOnly = false, limit = 100, offset = 0 } = {}) {
    if (!accountToken) return { topics: [], total: 0 };
    const rows = this._queryAll(`
      SELECT tb.*,
        topics.*, users.topics_found as author_topics, COALESCE(users.is_favorite, 0) as is_favorite,
        tl.counters as reaction_counters, tl.avatars as reaction_avatars, tl.my_reaction as my_reaction,
        tb.topic_id AS tb_topic_id, tb.bookmarked_at AS tb_bookmarked_at,
        tb.comments_count AS tb_comments_count, tb.note AS tb_note,
        tb.topic_snapshot AS tb_topic_snapshot
      FROM topic_bookmarks tb
      LEFT JOIN topics ON tb.topic_id = topics.topic_id AND tb.account_token = topics.account_token
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      LEFT JOIN topic_likes tl ON tb.topic_id = tl.content_id AND tb.account_token = tl.account_token AND tl.content_type = 'topic'
      WHERE tb.account_token = ?
    `, [accountToken]);

    const fromMs = fromDate ? new Date(this._parseTopicDateBound(fromDate, false) || 0).getTime() : null;
    const toMs = toDate ? new Date(this._parseTopicDateBound(toDate, true) || 0).getTime() : null;
    const term = typeof search === 'string' ? search.trim().toLowerCase() : '';

    let topics = rows.map((r) => {
      let base = null;
      if (r.topic_id) {
        base = this._parseTopicRow(r);
      } else if (r.tb_topic_snapshot) {
        try { base = JSON.parse(r.tb_topic_snapshot); } catch {}
      }
      if (!base) {
        base = { topic_id: r.tb_topic_id, title: '(Saved topic)', author_name: 'Unknown', feed_type: 'saved', likes: 0, comments: 0 };
      }
      return {
        ...base,
        topic_url: r.topic_url || base.topic_url || `https://wakie.com/topic/${r.tb_topic_id}`,
        is_bookmarked: true,
        bookmarked_at: r.tb_bookmarked_at || null,
        bookmark_note: r.tb_note || '',
        snapshot_comments_count: Number(r.tb_comments_count || 0),
      };
    }).filter((t) => {
      if (deletedOnly && !t.deleted) return false;
      if (term) {
        const hay = `${t.title || ''} ${t.author_name || ''} ${t.bookmark_note || ''}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      if (fromMs || toMs) {
        const ts = new Date(t.created_at || t.fetched_at || t.bookmarked_at || 0).getTime();
        if (fromMs && ts < fromMs) return false;
        if (toMs && ts > toMs) return false;
      }
      return true;
    });

    topics.sort((a, b) => {
      const ta = new Date(a.created_at || a.fetched_at || a.bookmarked_at || 0).getTime();
      const tb = new Date(b.created_at || b.fetched_at || b.bookmarked_at || 0).getTime();
      if (sort === 'date_asc') return ta - tb;
      if (sort === 'likes_desc') return (b.likes || 0) - (a.likes || 0) || tb - ta;
      if (sort === 'comments_desc') return (b.comments || 0) - (a.comments || 0) || tb - ta;
      return tb - ta;
    });

    const total = topics.length;
    const lim = Math.max(1, Math.min(Number(limit) || 100, 500));
    const off = Math.max(0, Number(offset) || 0);
    return { topics: topics.slice(off, off + lim), total };
  }

  deleteTopics(accountToken, feedType) {
    if (!accountToken || !feedType) return 0;
    this._run('DELETE FROM topics WHERE account_token = ? AND feed_type = ?', [accountToken, feedType]);
    return 1;
  }

  getMostRecentAccountToken() {
    const result = this._queryOne('SELECT token FROM app_accounts ORDER BY last_used DESC LIMIT 1');
    return result ? result.token : null;
  }

  deleteAccountData(accountToken) {
    if (!accountToken) return;
    this._run('DELETE FROM topics WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM users WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM self_profile WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM visitors WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM chats WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM messages WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM faves WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM user_profiles WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM avatar_history WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM username_history WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM bio_history WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM avatar_keep_users WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM avatar_clear_state WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM notifications WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM scheduled_posts WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM watch_activities WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM watch_sessions WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM watch_users WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM user_notes WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM topic_bookmarks WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM keyword_alert_hits WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM keyword_alerts WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM fave_events WHERE account_token = ?', [accountToken]);
    this._run('DELETE FROM app_accounts WHERE token = ?', [accountToken]);
  }

  getTopicsByDateRange(accountToken, fromDate, toDate, feedType = null, userId = null) {
    if (!accountToken || !fromDate || !toDate) return [];

    let conditions = ['account_token = ?', 'fetched_date >= ?', 'fetched_date <= ?'];
    let params = [accountToken, fromDate, toDate];

    if (feedType && feedType !== 'all') {
      conditions.push('feed_type = ?');
      params.push(feedType);
    }

    if (userId) {
      conditions.push('author_id = ?');
      params.push(userId);
    }

    const where = 'WHERE ' + conditions.join(' AND ');

    return this._queryAll(`
      SELECT topics.*, users.topics_found as author_topics
      FROM topics
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      ${where}
      ORDER BY COALESCE(created_at, fetched_at) DESC
    `, params);
  }

  getUsersByDateRange(accountToken, fromDate, toDate) {
    if (!accountToken || !fromDate || !toDate) return [];

    return this._queryAll(`
      SELECT * FROM users 
      WHERE account_token = ? 
        AND (first_seen >= ? OR last_seen >= ?)
        AND (first_seen <= ? OR last_seen <= ?)
      ORDER BY last_seen DESC
    `, [accountToken, fromDate, fromDate, toDate, toDate]);
  }

  getChatsByDateRange(accountToken, fromDate, toDate) {
    if (!accountToken || !fromDate || !toDate) return [];

    return this._queryAll(`
      SELECT chats.*, users.name as other_name, users.avatar_url
      FROM chats
      LEFT JOIN users ON chats.other_user_id = users.user_id AND chats.account_token = users.account_token
      WHERE chats.account_token = ? 
        AND chats.fetched_date >= ? 
        AND chats.fetched_date <= ?
      ORDER BY updated_at DESC
    `, [accountToken, fromDate, toDate]);
  }

  upsertComment(accountToken, commentId, topicId, authorId, authorName, avatarUrl, text, likes, reactionsData, createdAt, extra = {}) {
    if (!accountToken || !commentId || !topicId) return;

    const now = new Date().toISOString();
    const existing = this._queryOne(
      'SELECT * FROM comments WHERE comment_id = ? AND account_token = ?',
      [commentId, accountToken]
    );

    // SQLite doesn't natively support JSON objects, so reactions/quote/complaint are stringified
    const reactionsStr = reactionsData ? JSON.stringify(reactionsData) : '{}';
    const quoteObj = extra.quote && typeof extra.quote === 'object' ? extra.quote : null;
    const quoteStr = quoteObj ? JSON.stringify(quoteObj) : null;
    const quoteId = extra.quote_id || quoteObj?.id || null;
    const myReaction = extra.my_reaction !== undefined ? (extra.my_reaction || null) : null;
    const complaintObj = extra.complaint && typeof extra.complaint === 'object' ? extra.complaint : null;
    const complaintStr = complaintObj ? JSON.stringify(complaintObj) : null;
    const isHidden = extra.is_hidden ? 1 : (complaintObj?.is_hidden ? 1 : 0);
    const isHiddenByOwner = extra.is_hidden_by_owner ? 1 : (complaintObj?.is_hidden_by_owner ? 1 : 0);
    const isDeletedByModer = extra.is_deleted_by_moder ? 1 : (complaintObj?.is_deleted_by_moder ? 1 : 0);
    const isAvailable = extra.is_available === false ? 0 : 1;
    const isDeleted = Boolean(extra.deleted || extra.is_deleted || isDeletedByModer || isAvailable === 0);

    const ret = this._computeTextRetention({
      existing,
      nextText: text,
      isDeleted,
      deletedAt: extra.deleted_at || null,
      now,
    });

    this._run(`
      INSERT INTO comments (
        comment_id, account_token, topic_id, author_id, author_name, avatar_url, text, likes, reactions, created_at,
        quote, quote_id, my_reaction, complaint, is_hidden, is_hidden_by_owner, is_deleted_by_moder, is_available,
        deleted, deleted_at, edited, edited_at, original_text, edit_history
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(comment_id, account_token) DO UPDATE SET
        author_name = excluded.author_name,
        avatar_url = excluded.avatar_url,
        text = excluded.text,
        likes = excluded.likes,
        reactions = excluded.reactions,
        quote = COALESCE(excluded.quote, comments.quote),
        quote_id = COALESCE(excluded.quote_id, comments.quote_id),
        my_reaction = excluded.my_reaction,
        complaint = COALESCE(excluded.complaint, comments.complaint),
        is_hidden = excluded.is_hidden,
        is_hidden_by_owner = excluded.is_hidden_by_owner,
        is_deleted_by_moder = excluded.is_deleted_by_moder,
        is_available = excluded.is_available,
        deleted = MAX(COALESCE(comments.deleted, 0), excluded.deleted),
        deleted_at = COALESCE(comments.deleted_at, excluded.deleted_at),
        edited = MAX(COALESCE(comments.edited, 0), excluded.edited),
        edited_at = COALESCE(excluded.edited_at, comments.edited_at),
        original_text = COALESCE(comments.original_text, excluded.original_text),
        edit_history = COALESCE(excluded.edit_history, comments.edit_history)
    `, [
      commentId, accountToken, topicId, authorId, authorName, avatarUrl, ret.text, likes, reactionsStr, createdAt,
      quoteStr, quoteId, myReaction, complaintStr, isHidden, isHiddenByOwner, isDeletedByModer, isAvailable,
      ret.deleted, ret.deleted_at, ret.edited, ret.edited_at, ret.original_text, ret.edit_history,
    ]);
  }

  updateCommentFromPush(accountToken, commentId, updates = {}) {
    if (!accountToken || !commentId) return false;
    const existing = this._queryOne(
      'SELECT * FROM comments WHERE account_token = ? AND comment_id = ?',
      [accountToken, commentId]
    );
    if (!existing) return false;

    const now = new Date().toISOString();
    const likesObj = updates.likes && typeof updates.likes === 'object' ? updates.likes : null;
    const nextLikes = likesObj ? (Number(likesObj.count) || 0) : existing.likes;
    let nextReactions = existing.reactions;
    if (likesObj) {
      nextReactions = JSON.stringify({
        counters: likesObj.counters || {},
        avatars: likesObj.avatars || {},
      });
    }
    const nextMyReaction = likesObj && likesObj.is_set !== undefined
      ? (likesObj.is_set ? (likesObj.reaction_type || 'thumbs_up') : null)
      : (updates.my_reaction !== undefined ? updates.my_reaction : existing.my_reaction);

    const nextComplaint = updates.complaint && typeof updates.complaint === 'object'
      ? JSON.stringify(updates.complaint)
      : existing.complaint;
    const nextHidden = updates.complaint?.is_hidden !== undefined
      ? (updates.complaint.is_hidden ? 1 : 0)
      : (updates.is_hidden !== undefined ? (updates.is_hidden ? 1 : 0) : existing.is_hidden);
    const nextHiddenByOwner = updates.complaint?.is_hidden_by_owner !== undefined
      ? (updates.complaint.is_hidden_by_owner ? 1 : 0)
      : (updates.is_hidden_by_owner !== undefined ? (updates.is_hidden_by_owner ? 1 : 0) : existing.is_hidden_by_owner);
    const nextDeletedByModer = updates.complaint?.is_deleted_by_moder !== undefined
      ? (updates.complaint.is_deleted_by_moder ? 1 : 0)
      : (updates.is_deleted_by_moder !== undefined ? (updates.is_deleted_by_moder ? 1 : 0) : existing.is_deleted_by_moder);
    const nextAvailable = updates.is_available !== undefined ? (updates.is_available ? 1 : 0) : existing.is_available;
    const isDeleted = Boolean(updates.deleted || updates.is_deleted || nextDeletedByModer || nextAvailable === 0);

    const ret = this._computeTextRetention({
      existing,
      nextText: updates.text !== undefined ? updates.text : existing.text,
      isDeleted,
      deletedAt: updates.deleted_at || null,
      now,
    });

    this._run(`
      UPDATE comments
      SET text = ?, likes = ?, reactions = ?, my_reaction = ?, complaint = ?,
          is_hidden = ?, is_hidden_by_owner = ?, is_deleted_by_moder = ?, is_available = ?,
          deleted = ?, deleted_at = ?, edited = ?, edited_at = ?, original_text = ?, edit_history = ?
      WHERE account_token = ? AND comment_id = ?
    `, [
      ret.text, nextLikes, nextReactions, nextMyReaction, nextComplaint,
      nextHidden, nextHiddenByOwner, nextDeletedByModer, nextAvailable,
      ret.deleted, ret.deleted_at, ret.edited, ret.edited_at, ret.original_text, ret.edit_history,
      accountToken, commentId
    ]);
    return true;
  }

  markCommentDeleted(accountToken, commentId, deletedAt = null) {
    if (!accountToken || !commentId) return false;
    const now = deletedAt || new Date().toISOString();
    const existing = this._queryOne(
      'SELECT comment_id FROM comments WHERE comment_id = ? AND account_token = ?',
      [commentId, accountToken]
    );
    if (!existing) return false;
    this._run(`
      UPDATE comments
      SET deleted = 1,
          deleted_at = COALESCE(deleted_at, ?),
          original_text = COALESCE(original_text, text),
          is_available = 0
      WHERE comment_id = ? AND account_token = ?
    `, [now, commentId, accountToken]);
    return true;
  }

  markMissingCommentsDeleted(accountToken, topicId, returnedIds = [], minCreatedAt = null, maxCreatedAt = null) {
    if (!accountToken || !topicId || !minCreatedAt || !maxCreatedAt || minCreatedAt >= maxCreatedAt) return 0;
    const idSet = new Set((returnedIds || []).map(String));
    const existingRows = this._queryAll(
      'SELECT comment_id, deleted FROM comments WHERE account_token = ? AND topic_id = ? AND created_at > ? AND created_at < ?',
      [accountToken, topicId, minCreatedAt, maxCreatedAt]
    );
    const now = new Date().toISOString();
    let marked = 0;
    for (const r of existingRows) {
      if (!r.deleted && !idSet.has(String(r.comment_id))) {
        if (this.markCommentDeleted(accountToken, r.comment_id, now)) marked++;
      }
    }
    return marked;
  }

  getComments(accountToken, topicId) {
    if (!accountToken || !topicId) return [];

    const rows = this._queryAll(`
      SELECT * FROM comments 
      WHERE account_token = ? AND topic_id = ?
      ORDER BY created_at ASC
    `, [accountToken, topicId]);

    // Parse JSON fields before sending to frontend
    return rows.map(row => {
      try {
        row.reactions = row.reactions ? JSON.parse(row.reactions) : { counters: {}, avatars: {} };
      } catch (e) {
        row.reactions = { counters: {}, avatars: {} };
      }
      if (row.quote && typeof row.quote === 'string') {
        try { row.quote = JSON.parse(row.quote); } catch (e) { row.quote = null; }
      } else {
        row.quote = row.quote || null;
      }
      if (row.complaint && typeof row.complaint === 'string') {
        try { row.complaint = JSON.parse(row.complaint); } catch (e) { row.complaint = null; }
      } else {
        row.complaint = row.complaint || null;
      }
      let editHistory = [];
      if (typeof row.edit_history === 'string' && row.edit_history.trim()) {
        try {
          const parsed = JSON.parse(row.edit_history);
          if (Array.isArray(parsed)) editHistory = parsed;
        } catch {}
      }
      row.is_hidden = Boolean(row.is_hidden);
      row.is_hidden_by_owner = Boolean(row.is_hidden_by_owner);
      row.is_deleted_by_moder = Boolean(row.is_deleted_by_moder);
      row.is_available = row.is_available === 0 ? false : true;
      row.deleted = Boolean(row.deleted || row.is_deleted_by_moder || !row.is_available);
      row.deleted_at = row.deleted_at || null;
      row.edited = Boolean(row.edited);
      row.edited_at = row.edited_at || null;
      row.original_text = row.original_text || null;
      row.edit_history = editHistory;
      row.my_reaction = row.my_reaction || null;
      return row;
    });
  }

  // ==================== LIKES & REACTIONS ====================

  saveLikeInfo(accountToken, contentId, contentType, count, counters, avatars, myReaction = undefined, isSet = undefined) {
    if (!accountToken || !contentId) return;

    const countersStr = counters ? JSON.stringify(counters) : '{}';
    const avatarsStr = avatars ? JSON.stringify(avatars) : '{}';
    const now = new Date().toISOString();
    const existing = this._queryOne(
      'SELECT my_reaction, is_set FROM topic_likes WHERE content_id = ? AND account_token = ?',
      [contentId, accountToken]
    );
    const nextIsSet = isSet !== undefined ? (isSet ? 1 : 0) : (existing?.is_set ? 1 : 0);
    const nextMyReaction = myReaction !== undefined
      ? (myReaction || null)
      : (isSet === false ? null : (existing?.my_reaction || null));

    this._run(`
      INSERT INTO topic_likes (content_id, account_token, content_type, count, counters, avatars, my_reaction, is_set, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(content_id, account_token) DO UPDATE SET
        count = excluded.count,
        counters = excluded.counters,
        avatars = excluded.avatars,
        my_reaction = excluded.my_reaction,
        is_set = excluded.is_set,
        updated_at = excluded.updated_at
    `, [contentId, accountToken, contentType || 'topic', count || 0, countersStr, avatarsStr, nextMyReaction, nextIsSet, now]);

    if ((contentType || 'topic') === 'topic') {
      this._run(
        'UPDATE topics SET likes = ? WHERE topic_id = ? AND account_token = ?',
        [Number(count) || 0, contentId, accountToken]
      );
    }
  }

  saveLikeUser(accountToken, contentId, contentType, userId, userName, reactionType) {
    if (!accountToken || !contentId || !userId) return;
    const now = new Date().toISOString();

    this._run(`
      INSERT INTO like_users (content_id, account_token, content_type, user_id, user_name, reaction_type)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(content_id, account_token, user_id) DO UPDATE SET
        user_name = excluded.user_name,
        reaction_type = excluded.reaction_type
    `, [contentId, accountToken, contentType || 'topic', userId, userName, reactionType || 'thumbs_up']);

    if (this.isWatchingUser(accountToken, userId)) {
      const cType = contentType || 'topic';
      const topicRow = cType === 'topic'
        ? this._queryOne('SELECT title FROM topics WHERE account_token = ? AND topic_id = ?', [accountToken, contentId])
        : null;
      this.upsertWatchActivities(accountToken, userId, [{
        activity_type: 'like',
        object_id: `${cType}:${contentId}`,
        topic_id: cType === 'topic' ? contentId : null,
        title: topicRow?.title ? `Reacted to: ${topicRow.title}` : 'Reacted to a post',
        text: reactionType && reactionType !== 'thumbs_up' ? String(reactionType) : '',
        activity_at: now,
        metadata: { content_id: contentId, content_type: cType, reaction_type: reactionType || 'thumbs_up' },
      }]);
    }
  }

  saveTopicParticipants(accountToken, topicId, participants, count) {
    if (!accountToken || !topicId) return;

    const participantsStr = participants ? JSON.stringify(participants) : '[]';
    const now = new Date().toISOString();

    this._run(`
      INSERT INTO topic_participants (topic_id, account_token, count, participants, updated_at)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(topic_id, account_token) DO UPDATE SET
        count = excluded.count,
        participants = excluded.participants,
        updated_at = excluded.updated_at
    `, [topicId, accountToken, count || 0, participantsStr, now]);
  }

  getTopicLikes(accountToken, topicId) {
    if (!accountToken || !topicId) return { count: 0, users: [], counters: {}, avatars: {}, my_reaction: null, is_set: false };

    // Get like info
    const likeRow = this._queryOne(`
      SELECT * FROM topic_likes WHERE content_id = ? AND account_token = ? AND content_type = 'topic'
    `, [topicId, accountToken]);

    // Get users who liked
    const users = this._queryAll(`
      SELECT * FROM like_users WHERE content_id = ? AND account_token = ? AND content_type = 'topic'
    `, [topicId, accountToken]);

    let counters = {};
    if (likeRow && likeRow.counters) {
      try {
        counters = JSON.parse(likeRow.counters);
      } catch (e) {
        counters = {};
      }
    }
    let avatars = {};
    if (likeRow && likeRow.avatars) {
      try {
        avatars = JSON.parse(likeRow.avatars);
      } catch (e) {
        avatars = {};
      }
    }

    return {
      count: likeRow ? likeRow.count : 0,
      users: users || [],
      counters: counters,
      avatars: avatars,
      my_reaction: likeRow?.my_reaction || null,
      is_set: Boolean(likeRow?.is_set),
    };
  }

  getCommentLikes(accountToken, commentId) {
    if (!accountToken || !commentId) return { count: 0, users: [], counters: {}, avatars: {}, my_reaction: null, is_set: false };

    // Get like info
    const likeRow = this._queryOne(`
      SELECT * FROM topic_likes WHERE content_id = ? AND account_token = ? AND content_type = 'topic_comment'
    `, [commentId, accountToken]);

    // Get users who liked
    const users = this._queryAll(`
      SELECT * FROM like_users WHERE content_id = ? AND account_token = ? AND content_type = 'topic_comment'
    `, [commentId, accountToken]);

    let counters = {};
    if (likeRow && likeRow.counters) {
      try {
        counters = JSON.parse(likeRow.counters);
      } catch (e) {
        counters = {};
      }
    }
    let avatars = {};
    if (likeRow && likeRow.avatars) {
      try {
        avatars = JSON.parse(likeRow.avatars);
      } catch (e) {
        avatars = {};
      }
    }

    return {
      count: likeRow ? likeRow.count : 0,
      users: users || [],
      counters: counters,
      avatars: avatars,
      my_reaction: likeRow?.my_reaction || null,
      is_set: Boolean(likeRow?.is_set),
    };
  }

  getTopicParticipants(accountToken, topicId) {
    if (!accountToken || !topicId) return { count: 0, participants: [] };

    const row = this._queryOne(`
      SELECT * FROM topic_participants WHERE topic_id = ? AND account_token = ?
    `, [topicId, accountToken]);

    let participants = [];
    if (row && row.participants) {
      try {
        participants = JSON.parse(row.participants);
      } catch (e) {
        participants = [];
      }
    }

    return {
      count: row ? row.count : 0,
      participants: participants
    };
  }

  getMessagesByDateRange(accountToken, fromDate, toDate, chatId = null) {
    if (!accountToken || !fromDate || !toDate) return [];

    let conditions = ['account_token = ?', 'fetched_date >= ?', 'fetched_date <= ?'];
    let params = [accountToken, fromDate, toDate];

    if (chatId) {
      conditions.push('chat_id = ?');
      params.push(chatId);
    }

    const where = 'WHERE ' + conditions.join(' AND ');

    return this._queryAll(`
      SELECT * FROM messages 
      ${where}
      ORDER BY created_ts DESC
    `, params);
  }

  globalSearch(accountToken, query, { limit = 30 } = {}) {
    const q = typeof query === 'string' ? query.trim() : '';
    const empty = {
      query: q,
      total_matches: 0,
      counts: {
        users: 0,
        usernames: 0,
        bios: 0,
        topics: 0,
        comments: 0,
        messages: 0,
        watch: 0,
        fave_events: 0,
        notifications: 0,
      },
      results: {
        users: [],
        usernames: [],
        bios: [],
        topics: [],
        comments: [],
        messages: [],
        watch: [],
        fave_events: [],
        notifications: [],
      },
    };
    if (!accountToken || !q) return empty;

    const lim = Math.max(1, Math.min(Number(limit) || 30, 100));
    const like = `%${q}%`;

    const users = this._queryAll(`
      SELECT u.*, un.note AS private_note, un.tags AS private_tags
      FROM users u
      LEFT JOIN user_notes un ON un.account_token = u.account_token AND un.user_id = u.user_id
      WHERE u.account_token = ?
        AND (
          COALESCE(u.name, '') LIKE ?
          OR u.user_id LIKE ?
          OR COALESCE(u.country, '') LIKE ?
          OR COALESCE(u.bio, '') LIKE ?
          OR COALESCE(un.note, '') LIKE ?
          OR COALESCE(un.tags, '') LIKE ?
        )
      ORDER BY COALESCE(u.last_seen, '') DESC
      LIMIT ?
    `, [accountToken, like, like, like, like, like, like, lim]).map((r) => {
      const parsed = this._parseUserRow(r);
      const nInfo = this._parseUserNoteRow({ user_id: r.user_id, note: r.private_note, tags: r.private_tags });
      return {
        ...parsed,
        is_favorite: Boolean(parsed.is_favorite),
        private_note: nInfo.note,
        private_tags: nInfo.tags,
      };
    });

    const usernames = this._queryAll(`
      SELECT uh.*, u.name AS current_name, u.avatar_url AS avatar_url, u.last_seen AS app_last_seen
      FROM username_history uh
      LEFT JOIN users u ON u.account_token = uh.account_token AND u.user_id = uh.user_id
      WHERE uh.account_token = ? AND uh.name LIKE ?
      ORDER BY uh.is_current ASC, COALESCE(uh.last_seen, uh.first_seen) DESC
      LIMIT ?
    `, [accountToken, like, lim]).map((r) => ({
      ...r,
      is_current: Boolean(r.is_current),
    }));

    const bios = this._queryAll(`
      SELECT bh.*, u.name AS current_name, u.avatar_url AS avatar_url, u.last_seen AS app_last_seen
      FROM bio_history bh
      LEFT JOIN users u ON u.account_token = bh.account_token AND u.user_id = bh.user_id
      WHERE bh.account_token = ? AND bh.bio LIKE ?
      ORDER BY COALESCE(bh.last_seen, bh.first_seen) DESC
      LIMIT ?
    `, [accountToken, like, lim]).map((r) => ({
      ...r,
      is_current: Boolean(r.is_current),
    }));

    const topics = this._queryAll(`
      SELECT topics.*, users.topics_found AS author_topics, COALESCE(users.is_favorite, 0) AS is_favorite
      FROM topics
      LEFT JOIN users ON topics.author_id = users.user_id AND topics.account_token = users.account_token
      WHERE topics.account_token = ?
        AND (COALESCE(topics.title, '') LIKE ? OR COALESCE(topics.author_name, '') LIKE ?)
      ORDER BY COALESCE(topics.created_at, topics.fetched_at) DESC
      LIMIT ?
    `, [accountToken, like, like, lim]).map((r) => this._parseTopicRow(r));

    const comments = this._queryAll(`
      SELECT c.*, t.title AS topic_title
      FROM comments c
      LEFT JOIN topics t ON t.account_token = c.account_token AND t.topic_id = c.topic_id
      WHERE c.account_token = ?
        AND (
          COALESCE(c.text, '') LIKE ?
          OR COALESCE(c.original_text, '') LIKE ?
          OR COALESCE(c.author_name, '') LIKE ?
        )
      ORDER BY c.created_at DESC
      LIMIT ?
    `, [accountToken, like, like, like, lim]).map((r) => ({
      ...r,
      deleted: Boolean(r.deleted || r.is_deleted_by_moder || r.is_available === 0),
      edited: Boolean(r.edited),
    }));

    const messages = this._queryAll(`
      SELECT m.*, ch.other_user_id AS other_user_id,
        COALESCE(ch.other_name, u.name, 'Chat') AS other_name,
        COALESCE(ch.avatar_url, u.avatar_url, '') AS chat_avatar_url
      FROM messages m
      LEFT JOIN chats ch ON ch.account_token = m.account_token AND ch.chat_id = m.chat_id
      LEFT JOIN users u ON u.account_token = ch.account_token AND u.user_id = ch.other_user_id
      WHERE m.account_token = ?
        AND (
          COALESCE(m.text, '') LIKE ?
          OR COALESCE(m.original_text, '') LIKE ?
          OR COALESCE(ch.other_name, u.name, '') LIKE ?
        )
      ORDER BY m.created_ts DESC
      LIMIT ?
    `, [accountToken, like, like, like, lim]).map((r) => this._parseMessageRow(r));

    const watch = this._queryAll(`
      SELECT wa.*, COALESCE(u.name, wu.name, wa.user_id) AS user_name,
        COALESCE(u.avatar_url, wu.avatar_url, '') AS user_avatar_url
      FROM watch_activities wa
      LEFT JOIN watch_users wu ON wu.account_token = wa.account_token AND wu.user_id = wa.user_id
      LEFT JOIN users u ON u.account_token = wa.account_token AND u.user_id = wa.user_id
      WHERE wa.account_token = ?
        AND (
          COALESCE(wa.title, '') LIKE ?
          OR COALESCE(wa.text, '') LIKE ?
          OR COALESCE(u.name, wu.name, '') LIKE ?
        )
      ORDER BY COALESCE(wa.activity_at, wa.detected_at) DESC
      LIMIT ?
    `, [accountToken, like, like, like, lim]);

    const faveEvents = this._queryAll(`
      SELECT e.*, COALESCE(NULLIF(u.name, ''), e.name) AS user_name,
        COALESCE(NULLIF(u.avatar_url, ''), e.avatar_url) AS user_avatar_url
      FROM fave_events e
      LEFT JOIN users u ON u.account_token = e.account_token AND u.user_id = e.user_id
      WHERE e.account_token = ?
        AND (COALESCE(u.name, e.name, '') LIKE ? OR e.user_id LIKE ?)
      ORDER BY e.detected_at DESC, e.id DESC
      LIMIT ?
    `, [accountToken, like, like, lim]);

    const notifications = this._queryAll(`
      SELECT * FROM notifications
      WHERE account_token = ?
        AND (COALESCE(text, '') LIKE ? OR COALESCE(author_name, '') LIKE ?)
      ORDER BY COALESCE(created_at, fetched_at) DESC
      LIMIT ?
    `, [accountToken, like, like, lim]);

    const counts = {
      users: users.length,
      usernames: usernames.length,
      bios: bios.length,
      topics: topics.length,
      comments: comments.length,
      messages: messages.length,
      watch: watch.length,
      fave_events: faveEvents.length,
      notifications: notifications.length,
    };
    const totalMatches = Object.values(counts).reduce((acc, n) => acc + n, 0);

    return {
      query: q,
      total_matches: totalMatches,
      counts,
      results: {
        users,
        usernames,
        bios,
        topics,
        comments,
        messages,
        watch,
        fave_events: faveEvents,
        notifications,
      },
    };
  }
}

module.exports = WakieDB;
