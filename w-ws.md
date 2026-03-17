Here’s a **clean, production-ready `ws.md`** you can directly use in your project.

---

# WebSocket API Documentation (Wakie Reverse Engineered)

## Overview

This document describes the WebSocket protocol used for:

* Authentication
* Feeds (Global, Personal, My Topics)
* Chats (list, messages, pagination)
* Real-time updates

---

# 🔌 Connection

### WebSocket URL

```
wss://wizdom.wakie.com/ws
```

---

# 🧠 Message Format

## Request

```json
{
  "action": "namespace.method",
  "content": {},
  "request_id": "unique_id",
  "type": "request"
}
```

## Response

```json
{
  "content": {},
  "ok": true,
  "request_id": "same_id",
  "type": "response"
}
```

## Server Push Event

```json
{
  "action": "event.name",
  "content": {},
  "type": "request"
}
```

---

# 🔐 1. AUTHENTICATION

## Login

### Request

```json
{
  "action": "auth.login",
  "content": {
    "auth_token": "TOKEN",
    "device_meta": {
      "platform": "web"
    }
  }
}
```

### Response

Returns:

* user profile
* user_id
* feature flags
* limits

---

# 📰 2. FEEDS

---

## A. Global Feed

### Action

```
feed.get
```

### Request

```json
{
  "action": "feed.get",
  "content": {
    "direction": "desc",
    "limit": 20
  }
}
```

---

## B. Personal Feed (Following / Algorithmic)

### Action

```
feed.personal.get
```

### Request

```json
{
  "action": "feed.personal.get",
  "content": {
    "direction": "desc",
    "limit": 20
  }
}
```

---

## C. My Topics (User Posts)

### Action

```
feed.get_user_cards
```

### Request

```json
{
  "action": "feed.get_user_cards",
  "content": {
    "user_id": "USER_ID",
    "direction": "desc",
    "limit": 20
  }
}
```

---

## 🔁 Feed Pagination (All Feeds)

### Request

```json
{
  "action": "feed.get",
  "content": {
    "direction": "desc",
    "limit": 20,
    "last_id": "LAST_TOPIC_ID"
  }
}
```

👉 Same pattern applies to:

* `feed.personal.get`
* `feed.get_user_cards`

---

## 🧾 Feed Response Structure

```json
[
  {
    "id": "topic_id",
    "created": "timestamp",
    "content_type": "topic",

    "content": {
      "text": "topic text",
      "attachments": null,
      "likes": {
        "count": 0,
        "avatars": {
          "items": [],
          "count": 0
        }
      },
      "user_topic": {
        "is_commented": false,
        "is_subscribed": false
      }
    },

    "author": {
      "id": "user_id",
      "name": "name",
      "avatar": "https://avatars.wak.ie/.../{size}.jpg",
      "gender": "m/f",
      "rating": {}
    }
  }
]
```

---

# 💬 3. CHAT SYSTEM

---

## A. Chat List (Names + Avatars)

### Action

```
chat.get_list
```

### Request

```json
{
  "action": "chat.get_list",
  "content": {
    "direction": "desc",
    "limit": 20
  }
}
```

---

## Response

```json
[
  {
    "id": "chat_id",
    "status": "accepted",
    "updated": "timestamp",

    "recipients": [
      {
        "id": "user_id",
        "status": "confirmed",
        "author": {
          "id": "user_id",
          "name": "name",
          "avatar": "https://avatars.wak.ie/.../{size}.jpg",
          "status": "offline",
          "rating": {}
        }
      }
    ],

    "unread_reaction_type": null
  }
]
```

---

## 🔁 Chat List Pagination

```json
{
  "action": "chat.get_list",
  "content": {
    "direction": "desc",
    "limit": 20,
    "last_id": "LAST_CHAT_ID"
  }
}
```

---

## B. Get Chat Details

### Action

```
chat.get
```

### Request

```json
{
  "action": "chat.get",
  "content": {
    "id": "CHAT_ID"
  }
}
```

---

## Response

```json
{
  "chat": {
    "id": "chat_id",
    "status": "accepted",
    "recipients": [],
    "updated": "timestamp"
  },
  "icebreakers": null
}
```

---

## C. Load Messages

### Action

```
chat.message.get_list
```

### Request

```json
{
  "action": "chat.message.get_list",
  "content": {
    "chat_id": "CHAT_ID",
    "direction": "desc",
    "limit": 20
  }
}
```

---

## Response

```json
[
  {
    "id": "message_id",
    "chat_id": "chat_id",
    "type": "usual",
    "text": "message text",
    "created": "timestamp",
    "reaction_type": null,
    "counters": {},
    "avatars": {}
  }
]
```

---

## 🔁 Message Pagination

```json
{
  "action": "chat.message.get_list",
  "content": {
    "chat_id": "CHAT_ID",
    "direction": "desc",
    "limit": 20,
    "last_id": "LAST_MESSAGE_ID"
  }
}
```

---

# 🖼️ AVATAR SYSTEM

### Format

```
https://avatars.wak.ie/{hash}/{size}.jpg
```

### Sizes

* 80
* 304
* 660

---

# 🔔 REAL-TIME EVENTS

---

## Feed Events

```
feed.card.created
feed.card.removed
topic.removed
```

---

## Chat Events

```
chat.counter.updated
chat.updated
```

---

## Interaction Events

```
like.updated
visitor.counter.updated
activity.counter.updated
```

---

# 🚀 COMPLETE IMPLEMENTATION FLOW

---

## 🧩 Feed Scraper

1. auth.login
2. feed.get
3. paginate using last_id
4. optional:

   * feed.personal.get
   * feed.get_user_cards

---

## 🧩 Chat Scraper

1. chat.get_list
2. loop chats
3. chat.get
4. chat.message.get_list
5. paginate messages

---

# ⚠️ KEY RULES

* Pagination always uses `last_id`
* No offset or page system
* All feeds share same structure
* WebSocket is primary API (no REST fallback)
* Real-time updates via push events

---

# 💡 Notes

* `direction: desc` = newest first
* Always store last item ID for pagination
* Expect real-time updates even without polling

---

# ✅ Minimal Required Actions

```
auth.login
feed.get
feed.personal.get
feed.get_user_cards
chat.get_list
chat.get
chat.message.get_list
```

---

End of document.