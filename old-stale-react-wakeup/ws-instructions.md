# 🧠 AI AGENT INSTRUCTIONS: Wakie WS Data System

## 🎯 Objective

Build a **modular full-stack application** with:

* Node.js backend (WebSocket + API)
* React frontend (dashboard)
* SQLite database (offline storage)
* Dual mode:

  * 🟢 Online (live WebSocket data)
  * 🔴 Offline (local database)
* Multi-account support
* Full data export system
* Date-wise storage & filtering

---

# 🧱 1. SYSTEM ARCHITECTURE

## Backend

* Node.js (Express)
* WebSocket client (connect to Wakie)
* SQLite (better-sqlite3 or sqlite3)

## Frontend

* React + Tailwind
* Dashboard-style UI

---

# 🗄️ 2. DATABASE DESIGN

## 🔹 Core Rule

* ALL data must be stored **date-wise**
* Every table must support filtering by date

---

## 📌 Tables

### 1. accounts

Stores multiple login accounts

Fields:

* id (PK)
* user_id (unique)
* name
* auth_token
* avatar
* created_at

---

### 2. users (GLOBAL UNIQUE USERS)

Fields:

* id (PK, wakie user_id)
* name
* avatar
* gender
* rating
* status
* last_seen
* created_at
* updated_at

Rules:

* Must be UNIQUE
* Always UPSERT (no duplicates)

---

### 3. topics

Fields:

* id (PK)
* author_id (FK → users.id)
* text
* created_at (from wakie)
* fetched_date (IMPORTANT)
* like_count
* is_commented
* is_subscribed

👉 `fetched_date` = date when data was collected

---

### 4. chats

Fields:

* id (PK)
* updated_at
* fetched_date

---

### 5. chat_participants

Fields:

* id (PK)
* chat_id
* user_id

---

### 6. messages

Fields:

* id (PK)
* chat_id
* sender_id
* text
* created_at
* fetched_date

---

### 7. sync_state

Fields:

* id
* type (feed, personal, user_topics, chat)
* ref_id (user_id or chat_id)
* last_id
* updated_at

---

# 📅 3. DATE-WISE STORAGE STRATEGY

## RULES

1. Every insert must include:

```js
fetched_date = CURRENT_DATE
```

2. Do NOT overwrite historical data

3. Same topic/message can exist across multiple fetch dates

---

## OPTIONAL (ADVANCED)

Add:

```sql
UNIQUE(id, fetched_date)
```

👉 Enables time-based snapshots

---

# 🔌 4. WEBSOCKET CLIENT

## Responsibilities

* Connect to Wakie WS
* Authenticate
* Send actions:

  * feed.get
  * feed.personal.get
  * feed.get_user_cards
  * chat.get_list
  * chat.message.get_list
* Handle responses
* Store data in DB

---

## Flow

1. Connect
2. auth.login
3. Fetch:

   * global feed
   * personal feed
   * my topics
4. Fetch chats
5. Fetch messages

---

# 💾 5. DATA STORAGE RULES

## USERS

* Always UPSERT

## TOPICS

* Insert with fetched_date
* Link to author_id

## MESSAGES

* Insert with fetched_date

---

# ⚙️ 6. API DESIGN (NODE)

---

## Mode-based endpoints

### Online

* /api/feed/live
* /api/chats/live

### Offline

* /api/feed/local
* /api/chats/local

---

## User APIs

* /api/users
* /api/users/:id
* /api/users/:id/topics

---

## Filters

Support:

* date range
* user_id
* multiple users

---

# ⚛️ 7. FRONTEND (REACT)

---

## Pages

* Feed
* Users
* User Details
* Chats
* Export

---

## Features

### Mode Switch

```js
mode = "online" | "offline"
```

---

### Filters

* Date picker (from → to)
* User selector (multi-select)

---

### User Features

* View all users
* View specific user
* View topics of user

---

# 📦 8. EXPORT SYSTEM

---

## Export Types

* Topics
* Users
* Chats
* Messages
* ALL

---

## Filters

* Date range (MANDATORY)
* Selected users (optional)

---

## API

POST /api/export

Payload:

```json
{
  "type": "topics",
  "user_ids": ["id1", "id2"],
  "from_date": "2026-03-01",
  "to_date": "2026-03-10",
  "format": "json"
}
```

---

## SQL Example

```sql
SELECT * FROM topics
WHERE author_id IN (...)
AND fetched_date BETWEEN ? AND ?
```

---

## Output Formats

* JSON
* CSV

---

# 🔁 9. OFFLINE MODE

---

## Behavior

* No WebSocket calls
* Only query SQLite

---

## Must Support

* full browsing
* filtering
* exports

---

# 🟢 10. ONLINE MODE

---

## Behavior

* Fetch live data via WS
* Store in DB
* Return response

---

# 🔄 11. SYNC STRATEGY

---

Use `sync_state`:

* store last_id per feed/chat
* fetch incrementally

---

# 🧩 12. MODULAR DESIGN

---

## Modules

### Feed Module

* global
* personal
* user topics

### Chat Module

* chat list
* messages

### User Module

* profiles
* filtering

### Export Module

* data export

---

# ⚠️ 13. IMPORTANT RULES

---

1. No duplicate users
2. Always store fetched_date
3. Use last_id for pagination
4. Keep DB normalized
5. Support multi-account

---

# 🚀 14. FINAL OUTPUT REQUIREMENTS

AI Agent must generate:

✅ Node.js backend (WS + API)
✅ SQLite schema + queries
✅ React frontend (dashboard UI)
✅ Mode switching (online/offline)
✅ Export system (date-wise + user-wise)
✅ Multi-account support
✅ Clean modular structure

---

# 💡 BONUS (IF POSSIBLE)

* background auto-sync
* cron-based data collection
* real-time updates
* UI charts (activity over time)

---

End of instructions.
