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
# 📡 PAGINATED FEED & MY TOPICS (FULL JSON STRUCTURE)

---

# 📰 1. GLOBAL FEED (feed.get)

---

## 🔹 Initial Request

```json
{
  "action": "feed.get",
  "content": {
    "direction": "desc",
    "limit": 20
  },
  "request_id": "feed_get_001",
  "type": "request"
}
```

---

## 🔹 Paginated Request (Next Page)

```json
{
  "action": "feed.get",
  "content": {
    "direction": "desc",
    "limit": 20,
    "last_id": "LAST_TOPIC_ID"
  },
  "request_id": "feed_get_002",
  "type": "request"
}
```

---

# 👤 2. MY TOPICS (feed.get_user_cards)

---

## 🔹 Initial Request

```json
{
  "action": "feed.get_user_cards",
  "content": {
    "user_id": "USER_ID",
    "direction": "desc",
    "limit": 20
  },
  "request_id": "user_topics_001",
  "type": "request"
}
```

---

## 🔹 Paginated Request

```json
{
  "action": "feed.get_user_cards",
  "content": {
    "user_id": "USER_ID",
    "direction": "desc",
    "limit": 20,
    "last_id": "LAST_TOPIC_ID"
  },
  "request_id": "user_topics_002",
  "type": "request"
}
```

---

# 📥 RESPONSE FORMAT (COMMON FOR BOTH)

---

## 🔹 Full Response Wrapper

```json
{
  "content": [
    {
      "id": "topic_id",
      "created": "2026-03-20T10:15:30Z",
      "updated": "2026-03-20T10:20:00Z",

      "content_type": "topic",

      "content": {
        "text": "Topic text here",

        "attachments": [
          {
            "type": "image",
            "url": "https://..."
          }
        ],

        "likes": {
          "count": 12,
          "avatars": {
            "items": [
              "https://avatars.wak.ie/.../80.jpg"
            ],
            "count": 12
          }
        },

        "comments_count": 5,
        "visitors_count": 120,

        "reactions": {
          "like": 10,
          "fire": 1,
          "laugh": 1
        },

        "user_topic": {
          "is_commented": true,
          "is_subscribed": true,
          "is_liked": false
        }
      },

      "author": {
        "id": "user_id",
        "name": "User Name",
        "avatar": "https://avatars.wak.ie/.../{size}.jpg",
        "gender": "m",
        "status": "offline",

        "rating": {
          "value": 4.5,
          "count": 120
        },

        "age": 25,
        "country": "India",
        "city": "Lucknow",

        "is_verified": false,
        "is_premium": false,

        "last_seen": "2026-03-20T09:00:00Z"
      },

      "geo": {
        "country": "India",
        "city": "Lucknow",
        "lat": 26.85,
        "lng": 80.95
      },

      "language": "en",
      "visibility": "public",

      "status": "active"
    }
  ],

  "ok": true,
  "request_id": "same_as_request",
  "type": "response"
}
```

---

# 🔁 PAGINATION LOGIC

---

## Step-by-step

1. Send initial request
2. Receive topics array
3. Extract last topic:

```js
last_id = response.content[response.content.length - 1].id
```

4. Send next request with `last_id`
5. Repeat until empty response

---

## 🔹 End Condition

```json
{
  "content": [],
  "ok": true
}
```

👉 Means no more data

---

# ⚠️ IMPORTANT RULES

---

## 1. Ordering

```json
"direction": "desc"
```

👉 newest → oldest

---

## 2. Pagination key

```json
"last_id"
```

NOT:

* page ❌
* offset ❌

---

## 3. Same structure everywhere

Used in:

* feed.get
* feed.personal.get
* feed.get_user_cards

---

## 4. Partial responses possible

Sometimes fields may be missing:

* geo
* reactions
* attachments

👉 Always handle safely

---

# 🚀 READY-TO-USE FLOW

---

## Example Loop

```js
let last_id = null;

while (true) {
  send({
    action: "feed.get",
    content: {
      direction: "desc",
      limit: 20,
      ...(last_id && { last_id })
    }
  });

  const topics = response.content;

  if (!topics.length) break;

  last_id = topics[topics.length - 1].id;

  save(topics);
}
```

---

# 🎯 FINAL SUMMARY

---

## Actions

```text
feed.get
feed.personal.get
feed.get_user_cards
```

---

## Pagination

```text
last_id
```

---

## Response

```text
Array of topic objects
```

---

With this, you can:

✅ Build feed scraper
✅ Store complete topic graph
✅ Implement infinite scroll
✅ Sync data incrementally

---

# 💬 CHAT & 👀 VISITORS (FULL JSON STRUCTURE)

---

# 💬 1. CHAT LIST (chat.get_list)

---

## 🔹 Initial Request

```json id="7qz3gq"
{
  "action": "chat.get_list",
  "content": {
    "direction": "desc",
    "limit": 20
  },
  "request_id": "chat_list_001",
  "type": "request"
}
```

---

## 🔹 Paginated Request

```json id="e3qgml"
{
  "action": "chat.get_list",
  "content": {
    "direction": "desc",
    "limit": 20,
    "last_id": "LAST_CHAT_ID"
  },
  "request_id": "chat_list_002",
  "type": "request"
}
```

---

## 📥 Response (Chat List)

```json id="x7u4di"
{
  "content": [
    {
      "id": "chat_id",
      "status": "accepted",
      "created": "2026-03-20T08:00:00Z",
      "updated": "2026-03-20T10:00:00Z",

      "recipients": [
        {
          "id": "user_id",
          "status": "confirmed",

          "author": {
            "id": "user_id",
            "name": "User Name",
            "avatar": "https://avatars.wak.ie/.../{size}.jpg",
            "gender": "m",
            "status": "offline",

            "rating": {
              "value": 4.2,
              "count": 50
            },

            "last_seen": "2026-03-20T09:00:00Z"
          }
        }
      ],

      "unread_count": 2,
      "unread_reaction_type": null
    }
  ],

  "ok": true,
  "request_id": "chat_list_001",
  "type": "response"
}
```

---

# 💬 2. CHAT DETAILS (chat.get)

---

## 🔹 Request

```json id="hsvu8p"
{
  "action": "chat.get",
  "content": {
    "id": "CHAT_ID"
  },
  "request_id": "chat_get_001",
  "type": "request"
}
```

---

## 📥 Response

```json id="k5n8h2"
{
  "content": {
    "chat": {
      "id": "chat_id",
      "status": "accepted",
      "created": "timestamp",
      "updated": "timestamp",
      "recipients": []
    },
    "icebreakers": null
  },

  "ok": true,
  "request_id": "chat_get_001",
  "type": "response"
}
```

---

# 💬 3. CHAT MESSAGES (chat.message.get_list)

---

## 🔹 Initial Request

```json id="kqj0b6"
{
  "action": "chat.message.get_list",
  "content": {
    "chat_id": "CHAT_ID",
    "direction": "desc",
    "limit": 20
  },
  "request_id": "chat_msg_001",
  "type": "request"
}
```

---

## 🔹 Paginated Request

```json id="wkmf9k"
{
  "action": "chat.message.get_list",
  "content": {
    "chat_id": "CHAT_ID",
    "direction": "desc",
    "limit": 20,
    "last_id": "LAST_MESSAGE_ID"
  },
  "request_id": "chat_msg_002",
  "type": "request"
}
```

---

## 📥 Response (Messages)

```json id="3o2b1u"
{
  "content": [
    {
      "id": "message_id",
      "chat_id": "chat_id",

      "type": "usual",

      "text": "Hello message",
      "created": "2026-03-20T10:00:00Z",

      "attachments": [
        {
          "type": "image",
          "url": "https://..."
        }
      ],

      "sender": {
        "id": "user_id",
        "name": "User Name",
        "avatar": "https://avatars.wak.ie/.../{size}.jpg"
      },

      "reaction_type": null,

      "counters": {
        "views": 10,
        "reactions": 2
      },

      "avatars": {
        "items": [],
        "count": 0
      }
    }
  ],

  "ok": true,
  "request_id": "chat_msg_001",
  "type": "response"
}
```

---

# 🔁 CHAT PAGINATION LOGIC

---

## Chat List

```js id="96w06y"
last_id = chats[chats.length - 1].id
```

---

## Messages

```js id="l7ysmp"
last_id = messages[messages.length - 1].id
```

---

## End Condition

```json id="mf6bpl"
{
  "content": [],
  "ok": true
}
```

---

# 👀 4. VISITORS SYSTEM

---

## 🔹 Get Visitors (Topic)

---

## Initial Request

```json id="n6woyl"
{
  "action": "visitor.get_list",
  "content": {
    "topic_id": "TOPIC_ID",
    "limit": 20
  },
  "request_id": "visitor_list_001",
  "type": "request"
}
```

---

## 🔹 Paginated Request

```json id="0ny0m3"
{
  "action": "visitor.get_list",
  "content": {
    "topic_id": "TOPIC_ID",
    "limit": 20,
    "last_id": "LAST_VISITOR_ID"
  },
  "request_id": "visitor_list_002",
  "type": "request"
}
```

---

## 📥 Response (Visitors)

```json id="nt3gs0"
{
  "content": [
    {
      "id": "visitor_id",

      "user": {
        "id": "user_id",
        "name": "User Name",
        "avatar": "https://avatars.wak.ie/.../{size}.jpg",
        "gender": "m",
        "status": "offline"
      },

      "visited_at": "2026-03-20T10:00:00Z"
    }
  ],

  "ok": true,
  "request_id": "visitor_list_001",
  "type": "response"
}
```

---

# 🔁 VISITOR PAGINATION LOGIC

```js id="t0pq2v"
last_id = visitors[visitors.length - 1].id
```

---

# 🔔 REAL-TIME EVENTS

---

## Chat Updates

```text id="07r8k3"
chat.updated
chat.counter.updated
```

---

## New Messages

```text id="6x4eyl"
chat.message.created
```

---

## Visitor Updates

```text id="r90p0f"
visitor.counter.updated
```

---

# ⚠️ IMPORTANT RULES

---

## 1. Pagination

```text id="60f6o2"
last_id
```

Used in:

* chat.get_list
* chat.message.get_list
* visitor.get_list

---

## 2. Direction

```text id="dz12rd"
"direction": "desc"
```

Newest first

---

## 3. Missing Fields

Sometimes missing:

* attachments
* counters
* avatars

👉 Always null-check

---

# 🚀 COMPLETE FLOW

---

## Chat Flow

1. chat.get_list
2. for each chat:

   * chat.get
   * chat.message.get_list
   * paginate

---

## Visitor Flow

1. feed.get
2. for each topic:

   * visitor.get_list
   * paginate

---

# 🎯 FINAL SUMMARY

---

## Actions

```text id="5c8t3k"
chat.get_list
chat.get
chat.message.get_list

visitor.get_list
```

---

## Pagination

```text id="kqg3hy"
last_id
```

## Data Returned

```text id="3u9x1r"
Array of chats / messages / visitors

End of document.
