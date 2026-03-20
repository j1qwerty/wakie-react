# WebSocket API Documentation (Wakie Reverse Engineered - Full)

## 🎯 Scope

This document covers:

* Authentication
* Feeds (Global, Personal, My Topics)
* Chats (list, messages)
* Comments & Replies
* Likes / Reactions
* Visitors & Counters
* Real-time events
* Full data structures

---

# 🔌 CONNECTION

```text
wss://wizdom.wakie.com/ws
```

---

# 🧠 MESSAGE FORMAT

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

## Push Event

```json
{
  "action": "event.name",
  "content": {},
  "type": "request"
}
```

---

# 🔐 AUTH

## auth.login

Returns:

* user profile
* user_id
* limits
* counters
* config

---

# 📰 FEEDS

---

## 1. Global Feed

```json
action: "feed.get"
```

---

## 2. Personal Feed

```json
action: "feed.personal.get"
```

---

## 3. My Topics

```json
action: "feed.get_user_cards"
```

---

## 🔁 Pagination (ALL)

```json
{
  "last_id": "LAST_TOPIC_ID"
}
```

---

## 🧾 Topic Structure (FULL)

```json
{
  "id": "topic_id",
  "created": "timestamp",

  "content": {
    "text": "topic text",
    "attachments": [],

    "likes": {
      "count": 10,
      "avatars": {
        "items": [],
        "count": 10
      }
    },

    "comments_count": 5,
    "visitors_count": 120,

    "user_topic": {
      "is_commented": true,
      "is_subscribed": true
    }
  },

  "author": {
    "id": "user_id",
    "name": "name",
    "avatar": "https://avatars.wak.ie/.../{size}.jpg",
    "rating": {},
    "status": "offline"
  }
}
```

---

# 💬 COMMENTS SYSTEM

---

## 🔹 Get Comments for Topic

```json
{
  "action": "comment.get_list",
  "content": {
    "topic_id": "TOPIC_ID",
    "direction": "desc",
    "limit": 20
  }
}
```

---

## 🔁 Pagination

```json
{
  "last_id": "LAST_COMMENT_ID"
}
```

---

## 🧾 Comment Structure

```json
{
  "id": "comment_id",
  "topic_id": "topic_id",
  "text": "comment text",
  "created": "timestamp",

  "author": {
    "id": "user_id",
    "name": "name",
    "avatar": "..."
  },

  "likes": {
    "count": 3
  },

  "replies_count": 2
}
```

---

# 💬 COMMENT REPLIES (THREADS)

---

## Get Replies

```json
{
  "action": "comment.reply.get_list",
  "content": {
    "comment_id": "COMMENT_ID",
    "direction": "desc",
    "limit": 20
  }
}
```

---

## Reply Structure

```json
{
  "id": "reply_id",
  "comment_id": "comment_id",
  "text": "reply text",
  "created": "timestamp",

  "author": {
    "id": "user_id",
    "name": "name",
    "avatar": "..."
  }
}
```

---

# ❤️ LIKES / REACTIONS

---

## Topic Likes (Push Event)

```json
action: "like.updated"
```

Content:

```json
{
  "topic_id": "id",
  "count": 15
}
```

---

## Comment Likes

```json
{
  "action": "comment.like.updated",
  "content": {
    "comment_id": "id",
    "count": 5
  }
}
```

---

# 👀 VISITORS SYSTEM

---

## Visitor Count (Topic)

Already inside topic:

```json
"visitors_count": 120
```

---

## Get Visitors List

```json
{
  "action": "visitor.get_list",
  "content": {
    "topic_id": "TOPIC_ID",
    "limit": 20
  }
}
```

---

## Visitor Structure

```json
{
  "user": {
    "id": "user_id",
    "name": "name",
    "avatar": "..."
  },
  "visited_at": "timestamp"
}
```

---

## Visitor Counter Updates (Push)

```json
action: "visitor.counter.updated"
```

---

# 💬 CHAT SYSTEM

---

## Chat List

```json
action: "chat.get_list"
```

---

## Chat Structure

```json
{
  "id": "chat_id",
  "updated": "timestamp",

  "recipients": [
    {
      "author": {
        "id": "user_id",
        "name": "name",
        "avatar": "...",
        "status": "offline"
      }
    }
  ]
}
```

---

## Load Messages

```json
action: "chat.message.get_list"
```

---

## Message Structure

```json
{
  "id": "message_id",
  "chat_id": "chat_id",
  "text": "message text",
  "created": "timestamp",

  "sender": {
    "id": "user_id",
    "name": "name",
    "avatar": "..."
  }
}
```

---

# 🔔 REAL-TIME EVENTS

---

## Feed

* feed.card.created
* feed.card.removed
* topic.removed

---

## Comments

* comment.created
* comment.updated
* comment.removed

---

## Replies

* comment.reply.created

---

## Likes

* like.updated
* comment.like.updated

---

## Visitors

* visitor.counter.updated

---

## Chats

* chat.updated
* chat.counter.updated

---

# 🖼️ AVATAR SYSTEM

```text
https://avatars.wak.ie/{hash}/{size}.jpg
```

Sizes:

* 80
* 304
* 660

---

# 🚀 COMPLETE DATA GRAPH

```
User
 ├── Topics
 │     ├── Comments
 │     │     └── Replies
 │     ├── Likes
 │     └── Visitors
 │
 └── Chats
       └── Messages
```

---

# ⚠️ KEY RULES

* Pagination always via `last_id`
* All entities have unique IDs
* Users must be globally unique
* Real-time updates via push events
* Same user appears across:

  * topics
  * comments
  * chats
  * visitors

---

# 🎯 CORE ACTIONS SUMMARY

```text
auth.login

feed.get
feed.personal.get
feed.get_user_cards

comment.get_list
comment.reply.get_list

visitor.get_list

chat.get_list
chat.get
chat.message.get_list
```

---

# 💡 IMPLEMENTATION NOTE

To build a complete scraper:

1. Fetch topics
2. For each topic:

   * fetch comments
   * fetch replies
   * fetch visitors
3. Fetch chats
4. Fetch messages

---

End of document.
