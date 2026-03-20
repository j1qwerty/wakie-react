# Wakie API Actions & Data Contracts

This file summarizes request actions to send, and the response data to expect, with focus on:
- Live feed + my feed topics
- Profile topics after visiting profile
- Visitors + avatars
- Full chat history with upward pagination

## Authentication

### WebSocket login
**Send**
```json
{
  "action": "auth.login",
  "content": {
    "auth_token": "<token>",
    "device_meta": {"...": "..."},
    "is_return_profile": true,
    "is_return_paidfeatures": true,
    "now": "YYYY-MM-DDTHH:MM:SS"
  },
  "request_id": "auth.login_<id>",
  "type": "request"
}
```

**Receive**
- `ok: true`
- `content.profile` object (current user)
- counters (`visitor_counter`, `chat_counter`, activity/club counters)

---

## Feed/topic actions

### A) Live feed (carousel)
- Send: `feed.carousel.get` (`limit`)
- Next page: `feed.carousel.next` (`content_id`, `content_type: topic`)

### B) My feed
- Send: `feed.personal.get` (`direction: desc`, `limit`)
- Next page: `feed.next` (`content_id`, `content_type: topic`)

### C) General feed
- Send: `feed.get` (`is_history: true`, `direction: desc`, `limit`)
- Next page: `feed.next`

### D) Own/profile topics
- Send: `topic.get_list` (`is_history: true`, `direction: desc`, `limit`)
- Optional for specific profile extraction: include `user_id` when backend accepts this in your session captures.

**Topic contract returned in feed-like responses**
```json
{
  "id": "<topic_id>",
  "title": "<string>",
  "text": "<string>",
  "created": "<iso_time>",
  "comments": 0,
  "likes": {"count": 0},
  "author": {
    "id": "<user_id>",
    "name": "<name>",
    "avatar": "https://avatars.wak.ie/.../{size}.jpg"
  }
}
```

---

## Visitor actions

### WebSocket list
- Send: `visitor.get_list_v2` with `is_reset_new_counter`, `direction`, `limit`
- Receive: `content.visitors[]`

### REST preview
- Send: `POST https://wizdom.wakie.com/api/visitor/preview`
- Receive:
```json
{
  "content": {
    "visitors_count": 123,
    "visitors_new_count": 0,
    "avatars": ["https://avatars.wak.ie/.../{size}.jpg"]
  },
  "ok": true
}
```

### Realtime visitor updates
- Bulk action: `visitor.counter.updated`
- Data: `total`, `counter`, `avatars`

---

## Chat actions

### Load chats / latest chunk
- Send: `chat.get_list` (`direction`, `limit`, `topic_id` when required)

### Load older messages when scrolling up
- Send: `chat.get_list` + `last_id`

### Message contract
```json
{
  "id": "<message_id>",
  "text": "<text>",
  "created": "<iso_time>",
  "author_id": "<user_id>",
  "topic_id": "<topic_id>"
}
```

### Realtime chat updates
- Bulk action: `chat.counter.updated`

---

## Extraction model to implement

Store these tables/collections:
1. `topics` (`topic_id` PK, author_id FK)
2. `users` (`user_id` PK, avatar_url)
3. `visitors` (`visitor_id` PK, seen_at)
4. `messages` (`message_id` PK, topic_id FK)
5. `events_raw` (full request/response JSON for audit)

Recommended loop:
1. connect/login
2. fetch feed variants + own topics
3. fetch visitors + preview avatars
4. fetch chat batches (repeat with `last_id` until empty)
5. download avatars to disk
6. export JSON + CSV snapshots
