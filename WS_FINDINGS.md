# WakeUp — WebSocket Protocol, App Architecture & Traffic Findings

> **Protocol endpoint:** `wss://wizdom.wakie.com/v2/` (legacy docs mention `wss://wizdom.wakie.com/ws`; live client uses `/v2/`)  
> **Updated:** 2026-12-17 (compiled from backend/frontend code inspection, capture logs in `ws/`, `msg/`, `analysis/`, live `/traffic` interception, and sequential `POST /ws_probe` validation)  
> **Probe interpretation:** `action_404` = action does not exist on server. A validation/domain error (`id_missing`, `user_id_missing`, `club_id_missing`, `text_empty_text`, `chat_list_empty`, `id_not_found`, `content_not_found`, etc.) or `ok: true` = action **exists**.

---

## 1. Transport, Auth Headers & Envelope Format

### Connection & Headers (`back/src/config.js`, `back/src/tracker.js`)
The Node backend connects as a Wakie Android client (`Wizdom/6.32.4`) with:

| Header | Value / Purpose |
| --- | --- |
| `X-AUTH-TOKEN` | Account auth token |
| `X-UDID` | Device UUID (`062123a9-a0f2-3874-89a8-61ed044b7921` default) |
| `User-Agent` | `Wizdom/6.32.4; Android 11; sdk_gphone_x86` |
| `Accept-Encoding` | `gzip` |
| `Accept-Language` | `en-US` |
| `Sec-WebSocket-Extensions` | `permessage-deflate; client_max_window_bits` |

### Message Envelope Types

| Direction | `type` | Structure | Ack Required? |
| --- | --- | --- | --- |
| Client → Server (Request) | `"request"` | `{ "action": "ns.method", "content": {}, "request_id": "<unique>", "type": "request" }` | Server replies with `type: "response"` |
| Server → Client (Response) | `"response"` | `{ "content": <any>, "ok": true\|false, "request_id": "<same>", "type": "response" }` | No |
| Server → Client (Single Push) | `"request"` | `{ "action": "event.name", "content": {...}, "request_id": "2026...", "type": "request" }` | **Yes** — reply `{ "content": {}, "ok": true, "request_id": "<same>", "type": "response" }` |
| Server → Client (Bulk Push) | `"bulk"` / `"bulk_request"` | `{ "items": [ ...push items... ], "request_id": "<id>", "type": "bulk" }` (also `data.bulk`) | **Yes** — reply `{ "bulk": items.map(i => ({ content:{}, ok:true, request_id:i.request_id, type:"response" })), "request_id": "<id>", "type": "bulk_response" }` |

> **Error response shape (`ok: false`):**
> ```json
> {
>   "content": { "error": "id_missing", "message": "Field \"id\" is required." },
>   "ok": false,
>   "request_id": "...",
>   "type": "response"
> }
> ```

---

## 2. How the App Sets Up & Processes WebSockets

### Backend Pipeline (`back/src/`)

| File | Responsibility |
| --- | --- |
| `config.js` | `WSS_URL` (`wss://wizdom.wakie.com/v2/`), `DEFAULT_UDID`, and `getDefaultPayload(token)` for `auth.login` (includes `device_meta`, `is_return_profile: true`, `is_return_paidfeatures: true`, `is_invisible: false`). |
| `tracker.js` | Core `WakieTracker` class: manages WS lifecycle, exponential-backoff auto-reconnect (`_maybeScheduleReconnect`, max 15 attempts up to 60s), `pendingApiRequests` map (`api.<action>_<ts>_<rand>`), serialized request throttling (`_throttledSend`, default `250ms`), traffic ring-buffer (`trafficLog`, last 200 frames), failed API log (`failedApiLog`), bulk/push acking, background polling (`startBackgroundPolling` every 2s for `feed.get` + `feed.personal.get`, every 20s for `chat.get_list`, every 60s for `feed.get_user_cards`), and workers (avatars, notifications, scheduled posts, watch sync, visitor history archive). |
| `feed.js` | Sends `feed.get`, `feed.personal.get`, `feed.get_user_cards`, `like.get_reactions`; parses topic cards (`parseSingleTopic`), extracts attachments (`wizdom-attachments.s3.amazonaws.com` → `orig`, `static.wak.ie/gifts` → `304`, others → `660`), upserts authors & topics, records Watch topic activity. |
| `chat.js` | Sends `chat.get_list`, `chat.message.get_list`; normalizes chat threads vs messages, resolves attachment URLs, increments unread counts on real-time pushes, and runs missing-window deletion retention (`markMissingMessagesDeleted`). |
| `comments.js` | Sends `topic.comment.get_list_v2`, `comment.reply.get_list`; parses comments + `quote` reply attribution + `complaint` flags + reaction counters, detects missing/deleted/edited comments, and records Watch comment activity. |
| `likes.js` | Sends `like.set`, `like.remove`, `like.get_reactions`; handles `like.updated` and `topic.participants.updated` push events into `topic_likes`, `like_users`, `topic_participants`, and `comments`. |
| `server.js` | Express HTTP API on port `8765` bridging SQLite cache and live WS actions (`apiRequest`, `wsApi`, `/ws_probe`, `/traffic`, in-memory `liveCache` with 45s `SLOW_TIMEOUT` for clubs/gifts/carousel/talk requests). |

### Two Request Dispatch Patterns in `tracker.js`
1. **Fire-and-forget + `request_id` prefix routing (`processMessage`):** Used by background polling (`feed_get_initial`, `feed.personal.get_personal`, `user_topics_*`, `chat_list_*`, `chat_msg_*`, `visitor.get_list_v2_*`, `faves.get_faves_list_*`, `faves.get_faved_list_*`, `user.get_own_profile_*`, `topic.comment.get_list_v2_*`, `like.get_reactions_*`).
2. **Promise-based RPC (`apiRequest(action, content, timeoutMs)`):** Uses `request_id = "api.<action>_<ts>_<rand>"` through `_throttledSend()`. Resolves the awaiting HTTP handler directly with the WS response.

### Live Interception Endpoints
- `GET /traffic?type=All|Sent|Received|System|Error` — last 100 entries from `tracker.trafficLog` (exposed in Settings → Developer tab).
- `POST /ws_probe { action, content }` — sends a live WS request (`10s` timeout) and returns the raw Wakie response.

---

## 3. Complete Client → Server Actions Reference

Status legend:
- **Implemented** = wired end-to-end in backend + frontend
- **Backend only** = handled in backend, no dedicated UI trigger
- **Missing (Confirmed)** = exists on live Wakie WS (verified via capture or probe), not yet wired into app
- **Broken/Mismatch** = app sends a name that returns `action_404` on Wakie (see Section 8)

### 3.1 Authentication, Telemetry & Navigation

| Action | Request `content` | Response `content` | Error Codes | App Status | Notes |
| --- | --- | --- | --- | --- | --- |
| `auth.login` | `{ auth_token, device_meta, is_invisible, is_return_paidfeatures, is_return_profile, is_saved_token?, mcc_country, now }` | `{ user_id, profile, paidfeatures, ab, voip_token, keepalive_timeout, ping_timeout, talk_request_expire, fields_required }` | `invalid_token` / auth error | **Implemented** | Sent immediately on WS open; triggers post-login sync (`user.get_own_profile`, `visitor.get_list_v2`, `faves.*`, `feed.get_user_cards`, `activity.get`). |
| `ads.update_identifier` | `{ identifier: "<uuid>", is_tracking_enabled: true }` | `null` | — | Missing | Startup telemetry from Android app. |
| `appsflyer.update_id` | `{ appsflyer_id: "<id>" }` | `null` | — | Missing | Startup attribution from Android app. |
| `geo.save_location` | `{ geolocation_access: false\|true }` | `null` | — | Missing | Startup geolocation permission state. |
| `user.update_permissions` | `{ push: true, push_details: { importance: -1000 } }` | `null` | — | Missing | Startup Android push permission state. |
| `user.update_push_token` | `{ token: "<fcm_token>" }` | `null` | — | Missing | Registers FCM push token. |
| `analytics.event` | `{ attributes: [{ name, value }], category, event, value }` | `null` | — | Missing | Client UI analytics (e.g. payment popup open/close). |
| `navigation.update` | `{ stack: ["profile", "visitors"] }` | `null` | — | Missing | Reports current screen stack to Wakie server. |
| `navigation.topics_window` | `{ is_top: bool, topic_ids: [...], users_ids: [...] }` | `null` | — | Missing | Reports currently visible feed topic cards & author IDs (likely triggers server push subscriptions / impression tracking). |

### 3.2 Feeds, Topics & Discovery Carousel

| Action | Request `content` | Response `content` | Pagination / Notes | App Status |
| --- | --- | --- | --- | --- |
| `feed.get` | `{ direction: "desc", limit: 20, is_history?: true, last_id?: "<topic_id>" }` | `[ <TopicCard>, ... ]` | Cursor: `last_id = last.id`. `is_history: true` used when paging older global topics. | **Implemented** |
| `feed.personal.get` | `{ direction: "desc", limit: 20, last_id?: "<topic_id>" }` | `[ <TopicCard>, ... ]` | Cursor: `last_id = last.id`. Topics from faved/followed users. | **Implemented** |
| `feed.get_user_cards` | `{ user_id: "<user_id>", direction: "desc", limit: 20\|50, last_id?: "<topic_id>" }` | `[ <TopicCard>, ... ]` | Cursor: `last_id = last.id`. Returns `user_denied` if target is private or lacks `topics_list` in `show`. | **Implemented** |
| `topic.get` | `{ id: "<topic_id>" }` | `<TopicObject>` (direct topic object, not wrapped in `{content, content_type}`) | Used by `GET /topic?fetch=1` when topic is missing from local DB. | **Implemented** |
| `topic.create` | `{ title: "<min 10 chars>", language_code: "en" }` | `<TopicObject>` or `{ topic\|card }` | Errors: `title_missing`, `title_len_short`. Used by Feed composer & Scheduled Posts. | **Implemented** |
| `topic.remove` | `{ id: "<topic_id>" }` | `{}` / `null` | Deletes own topic on Wakie; app retains local row with `deleted = 1`. | **Implemented** |
| `topic.update` | `{ id: "<topic_id>", ... }` | Updated topic | Error on bad id: `id_not_found`, missing: `id_missing`. | **Missing (Confirmed)** |
| `topic.subscribe` | `{ id: "<topic_id>" }` | `ok: true` | Error: `id_missing` / `id_not_found`. Subscribe to topic push updates. | **Missing (Confirmed)** |
| `topic.unsubscribe` | `{ id: "<topic_id>" }` | `ok: true` | Error: `id_missing` / `id_not_found`. Unsubscribe from topic updates. | **Missing (Confirmed)** |
| `feed.carousel.load` | `{}` | `[ { id, created, is_pinned, is_priority_sort, is_insert_next, insert, content_type: "topic", content: <TopicObject> }, ... ]` | Returns initial batch (typically 10 cards) for swipe discovery. Slow (`20–40s` possible). | **Implemented** (`ClubsPage` / `DiscoverPage`) |
| `feed.carousel.next` | `{ content_id: "<topic_id>", content_type: "topic", reason: "card_removed" }` | `null` | Tells Wakie card was swiped/removed and triggers `feed.carousel.cards.created` push. | **Implemented** |
| `rocket.get_background_list` | `{}` | `[ { id, name, cost }, ... ]` (17 items) | Available rocket/topic promotion backgrounds. | **Missing (Confirmed)** |

### 3.3 Comments, Replies & Reactions

| Action | Request `content` | Response `content` | Pagination / Notes | App Status |
| --- | --- | --- | --- | --- |
| `topic.comment.get_list_v2` | `{ topic_id: "<id>", direction: "desc", limit: 20\|50, last_id?: "<comment_id>" }` | `{ items: [ <CommentObject>, ... ], total: number, next: number }` | Includes `quote` parent comment, `complaint`, `likes`, `is_available`, `author`. | **Implemented** |
| `comment.reply.get_list` | `{ comment_id: "<id>", direction: "desc", limit: 20, last_id?: "<reply_id>" }` | `{ items: [...] }` | Legacy/thread helper in `comments.js` (not invoked by UI; v2 uses `quote` inside flat list). | **Backend only** |
| `topic.comment.create` | `{ topic_id: "<id>", text: "<text>", quote_id?: "<comment_id>" }` | `<CommentObject>` | Errors: `topic_id_missing`, `id_not_found`. Replies pass `quote_id`. | **Implemented** |
| `topic.comment.remove` | `{ id: "<comment_id>" }` | `ok: true` | Errors: `id_missing`, `id_not_found`. Deletes a comment (app marks deleted locally instead of calling this yet). | **Missing (Confirmed)** |
| `like.set` | `{ content_id: "<id>", content_type: "topic"\|"topic_comment", reaction_type: "thumbs_up"\|"red_heart"\|"face_joy"\|"face_open_mouth"\|"face_cry"\|"folded_hands" }` | `null` | Sets/switches one of the 6 reactions on a topic or comment. | **Implemented** |
| `like.remove` | `{ content_id: "<id>", content_type: "topic"\|"topic_comment" }` | `null` | Removes own reaction. | **Implemented** |
| `like.get_reactions` | `{ content_id: "<id>", content_type: "topic"\|"topic_comment", reaction_type?: "<type>", direction: "desc", limit: 10..50 }` | `{ count: number, content: [ { id, reaction_type, user: <AuthorObject> } ] }` | Lists users who reacted (filterable by `reaction_type`). | **Implemented** |

### 3.4 Users, Own Profile, Privacy & Blocking

| Action | Request `content` | Response `content` | Error Codes / Notes | App Status |
| --- | --- | --- | --- | --- |
| `user.get_own_profile` | `{}` | `<OwnProfileObject>` (includes `stats`, `custom_info`, `settings`, `params`, `contacts`, `show`, `is_private`, `is_chat_allowed`, `badge`) | Refreshes self profile & stats. | **Implemented** |
| `user.get_profile` | `{ id: "<user_id>" }` | `<PublicProfileObject>` (54 fields, gated by `is_private` & `show`) | **Must pass `id`**, NOT `user_id` (`id_missing`). Respects Stealth Mode in app. | **Implemented** |
| `user.update` | `{ name?, about?, ... }` (`{}` returns current own profile) | `<OwnProfileObject>` | Validations: `name_len_short` (`Name: min 2 characters.`). Confirmed `settings` fields in own profile can likely be updated here (`private`, `allow_chat`, `show_in_profile`, `show_online`, `directcall`, etc. — app currently updates `name` and `about` only). | **Partial** (`name`, `about` only) |
| `user.mention.get_list` | `{}` | `[ <AuthorObject>, ... ]` | Candidate users for `@mention` autocomplete. | **Missing (Confirmed)** |
| `user.block` | `{ id: "<user_id>" }` | `ok: true` / error | Errors: `id_missing`, `id_bad_id`. Blocks user on Wakie. | **Implemented** (`POST /user/block`) |
| `user.unblock` | `{ id: "<user_id>" }` | `ok: true` / error | Errors: `id_missing`, `id_bad_id`. Unblocks user on Wakie. | **Implemented** (`POST /user/unblock`) |
| `user.get_blocked_list` | `{}` | `[ { id, created, user: <AuthorObject> }, ... ]` | Returns users blocked by account (`params.blocked_users` count). | **Implemented (live-verified)** |

### 3.5 Faves (Followers & Requests)

> **Note:** Wakie Faves are separate from local addon Favorites (★).  
> Pending/request faves use `is_request: true` / `confirmed: null` in the fave list items, and are accepted/declined per `user_id` via `faves.confirm` / `faves.decline`.

| Action | Request `content` | Response `content` | Error Codes / Notes | App Status |
| --- | --- | --- | --- | --- |
| `faves.get_faves_list` | `{ user_id: "<id>", direction: "desc", limit: 20\|50, last_id?: "<fave_item_id>" }` | `[ { id, created, confirmed, is_request, user: <AuthorObject> }, ... ]` | People **user_id faved** (`sent`). Cursor is `item.id` (NOT `user.id`). Returns `access_forbidden` on other users if private/not in `show`. | **Implemented** |
| `faves.get_faved_list` | `{ user_id: "<id>", direction: "desc", limit: 20\|50, last_id?: "<fave_item_id>" }` | `[ { id, created, confirmed, is_request, user: <AuthorObject> }, ... ]` | People **who faved user_id** (`received`). `user.in_faves === "yes"` indicates mutual fave for viewer. | **Implemented** |
| `faves.find_faved` | `{ input: "<query>" }` | `[ { id, created, confirmed, is_request, user: <AuthorObject> }, ... ]` | Server-side search within faves. | **Missing (Confirmed)** |
| `faves.add` | `{ user_id: "<user_id>" }` | Fave object / `ok: true` | Errors: `user_id_missing`, `content_not_found`. Fave a user or send fave request if private. | **Missing (Confirmed)** |
| `faves.remove` | `{ user_id: "<user_id>" }` | `ok: true` | Errors: `user_id_missing`, `content_not_found`. Unfave / cancel fave request. | **Missing (Confirmed)** |
| `faves.confirm` | `{ user_id: "<user_id>" }` | `null` (`ok: true`) | Error: `user_id_missing`. Accept an incoming fave request. | **Missing (Confirmed)** |
| `faves.decline` | `{ user_id: "<user_id>" }` | `ok: true` | Errors: `user_id_missing`, `content_not_found`. Decline an incoming fave request. | **Missing (Confirmed)** |

### 3.6 Chats, Messages & Compliments

| Action | Request `content` | Response `content` | Error Codes / Notes | App Status |
| --- | --- | --- | --- | --- |
| `chat.get_list` | `{ direction: "desc", limit: 20\|50, last_id?: "<chat_id>", topic_id?: "<topic_id>" }` | `[ <ChatObject>, ... ]` | Cursor: `last_id = chat.id`. Supports `Load All + Stop` in app. | **Implemented** |
| `chat.get` | `{ id: "<chat_id>" }` | `{ chat: <ChatObject>, icebreakers: null\|... }` | Single chat metadata + icebreakers. | **Missing in app** (documented only) |
| `chat.message.get_list` | `{ id: "<chat_id>", direction: "desc", limit: 20\|50, last_id?: "<message_id>" }` | `[ <MessageObject>, ... ]` | **Uses `id`** (not `chat_id`) for the chat thread. Cursor: `last_id = msg.id`. | **Implemented** |
| `chat.message.send` | `{ id: "<chat_id>", text: "<message>", quote_id?: "<msg_id>", attachments?: [...] }` | `<MessageObject>` | Errors: `id_missing`, `text_empty_text`, `chat_id_does_not_exist`. **Real send-message action!** | **Missing (Confirmed)** |
| `chat.message.remove` | `{ id: "<chat_id>", message_id: "<msg_id>" }` | `ok: true` | Errors: `id_missing`, `message_id_missing`. Delete a sent message. | **Missing (Confirmed)** |
| `chat.request` | `{ recipients: ["<user_id>"], text?: "<compliment/intro>", ... }` | Chat/request object | Errors: `recipients_missing`, `recipients_len_short` (`The value is under the limit of 1`). Starts a new chat / sends compliment request! | **Missing (Confirmed)** |
| `chat.accept` | `{ id: "<chat_id>" }` | `ok: true` | Errors: `id_missing`, `chat_id_does_not_exist`. Accept an incoming chat/compliment request. | **Missing (Confirmed)** |
| `chat.mark_read` | `{ chat_list: ["<chat_id>"] }` | `{}` | Marks thread(s) as read on Wakie. | **Implemented** (`POST /chat/mark_read`) |
| `chat.hide` | `{ chat_list: ["<chat_id>"], hide?: false }` | `ok: true` | Errors: `chat_list_empty`, `chat_list_bad_id`. Hides/unhides thread on Wakie. | **Implemented** (`POST /chat/hide`) |
| `chat.delete` | `{ chat_list: ["<chat_id>"] }` | `ok: true` | Errors: `chat_list_empty`, `chat_id_does_not_exist`. Deletes chat thread(s). | **Missing (Confirmed)** |
| `chat.clear` | `{ id: "<chat_id>" }` | `ok: true` | Errors: `id_missing`, `chat_id_does_not_exist`. Clears messages in thread. | **Missing (Confirmed)** |
| `chat.get_suggestions` | `{}` | `[]` or suggested users/icebreakers | Slow on server. | **Missing (Confirmed)** |
| `chat.get_blocked_list` | `{}` | `[ { id, created, user: <AuthorObject> }, ... ]` | List of users blocked specifically from chatting. | **Missing (Confirmed)** |
| `chat.unblock` | `{ user_id: "<user_id>" }` | `ok: true` | Error: `user_id_missing`. Unblocks a chat-blocked user. | **Missing (Confirmed)** |
| `bot.get_list` | `{ direction: "desc", limit: 20 }` | `[ ... ]` (currently `[]`) | AI/chat bot directory. | **Missing (Confirmed)** |

### 3.7 Clubs & Club Airs

| Action | Request `content` | Response `content` | Error Codes / Notes | App Status |
| --- | --- | --- | --- | --- |
| `club.get_unified_clubs_list` | `{ direction: "desc", limit: 20\|40 }` | `[ <ClubObject>, ... ]` (72+ clubs; `category: "my_club"` or discovery) | **Slow (`20–40s`)**. Cached 5 min in `server.js`. | **Implemented** (`ClubsPage`) |
| `club.get_user_clubs_list` | `{}` (ignores target `user_id`) | `[ <ClubObject>, ... ]` | Authenticated user's own clubs only. | **Missing (Confirmed)** |
| `club.get_user_profile_clubs_list` | `{ user_id: "<user_id>" }` | `[ <ClubObject>, ... ]` | Returns clubs shown on another user's profile (`[]` if private or `clubs_list` not in `show`). | **Implemented** (`UserDetailPage`) |
| `club.get_discovery_airs_list` | `{ direction: "desc", limit: 20 }` | `[ <ClubObject with live air counts>, ... ]` | Active live club voice airs (`air_participants`, `air_speakers`, `is_air_started`). | **Missing (Confirmed)** |
| `club.get` | `{ id: "<club_id>" }` | `<ClubObject>` (full details, rules, stats, `user_club`) | Fast. | **Implemented** (`GET /club_detail`) |
| `club.chat.get_list` | `{ id: "<club_id>" }` | `[ <ClubChatObject>, ... ]` | Slow (`20–40s`). Lists group chats inside a club. | **Implemented** (`GET /club_detail`) |
| `club.member.get_list` | `{ club_id: "<club_id>", direction: "desc", limit: 10..50, last_id?: "<member_id>" }` | `[ { id, user_club: { id, club_id, status, roles, joined, answer, is_blocked, ability, settings }, user, inviter, accepter }, ... ]` | Error: `club_id_missing`. Lists members of a club! | **Missing (Confirmed)** |
| `club.member.request` | `{ club_id: "<club_id>", answer?: "<join_question_answer>" }` | Membership / request | Error: `club_id_missing`. Join or request to join a club. | **Missing (Confirmed)** |
| `club.member.accept` | `{ id: "<member_request_id>" }` | `ok: true` | Error: `id_missing`. Admin/mod accepts join request. | **Missing (Confirmed)** |
| `club.member.decline` | `{ id: "<member_request_id>" }` | `ok: true` | Error: `id_missing`. Admin/mod declines join request. | **Missing (Confirmed)** |
| `club.member.remove` | `{ club_id: "<club_id>", ... }` | `ok: true` | Errors: `club_id_missing`, `id_not_found`. Leave club or kick member. | **Missing (Confirmed)** |
| `club.air.get` | `{ club_id: "<club_id>" }` | `{ id, air, can_listen, can_start_air, can_stop_air, air_block_until, potential }` | Error: `club_id_missing`. Live club voice air state & permissions. | **Missing (Confirmed)** |
| `club.air.stop` | `{ club_id: "<club_id>" }` | `ok: true` | Error: `club_id_missing`. Stops an active air (owner/mod). | **Missing (Confirmed)** |
| `club.subscribe_club_events` | `{ club_ids: ["<club_id>", ...] }` | `null` | Subscribes WS session to `club.item.updated` / `club.air.updated` pushes for listed clubs. | **Missing (Confirmed)** |

### 3.8 Visitors & Notifications

| Action | Request `content` | Response `content` | Error Codes / Notes | App Status |
| --- | --- | --- | --- | --- |
| `visitor.get_list_v2` | `{ direction: "desc", is_reset_new_counter: bool, limit: 20..100, last_id?: "<visitor_id>" }` | `{ count: number, new_count: number, content: [ { id, last_visit, is_new, price, preview, avatar_sizes, visits: { count, text }, user: <AuthorObject>\|null }, ... ] }` | Paginates full visitor history via `last_id`. `user: null` = locked (non-premium) visitor with blurred/preview avatar. | **Implemented** |
| `activity.get` | `{}` (or pagination params) | `[ { id, status: "read"\|"unread", created, updated, text, content_type, content: {...}, author: <AuthorObject>, club }, ... ]` | `content_type` seen: `goto_topic`, `topic_comment`, `topic_comment_quote`, `topic_comment_like`, `topic_like`. | **Implemented** |
| `activity.mark_read` | `{ id: "<notification_id>" }` | `ok: true` | Errors: `id_missing`, `id_bad_type` (arrays rejected). Marks a notification read on Wakie. | **Implemented** (Mark-all-read loops unread ids) |

### 3.9 Paid Features, Gifts & Talk Requests

| Action | Request `content` | Response `content` | Error Codes / Notes | App Status |
| --- | --- | --- | --- | --- |
| `paidfeatures.get` | `{}` | `{ coins_balance, active_sub, visitor_open_cost, gifts_urls, gifts_objects, available_rockets, rockets, special_offer, visitors, chat_request, talk_request, ... }` | Full store, coin balance, subscription & promotion entitlements. | **Implemented** (`/gifts/store`) |
| `paidfeatures.gifts.get_list` | `{}` | `[ { id, caption, cost, original_cost, type, url, animated_url, foreground_url, background_url, is_new, is_in_wishlist }, ... ]` (120 gifts) | Full virtual gifts catalog. | **Implemented (live-verified: 120 items)** |
| `paidfeatures.gifts.get_user_list` | `{ user_id: "<user_id>" }` | `{ gifts: [ { count, gift: {...} } ], total_gifts: number, is_hidden: bool }` | Slow (`20–40s`). Gifts received by user. | **Implemented** (`GiftsCard`) |
| `paidfeatures.gifts.get_wishlist` | `{ user_id: "<user_id>" }` | `[ ... ]` | Slow (`20–40s`). User's gift wishlist. | **Implemented** (`GiftsCard`) |
| `paidfeatures.gifts.send` | `{ user_id: "<user_id>", gift_id: "<gift_id>" }` | Gift transaction | Errors: `user_id_missing`, `gift_id_missing`, `gift_id_not_found`, `balance_empty` ("Please, top-up your balance."). Send a virtual gift. | **Implemented (live-verified error path)** |
| `talk.request.get_list` | `{}` | `[ ... ]` | Active "Let's talk" call requests. | **Implemented** (`DiscoverPage`) |
| `talk.request.get_attached_gift` | `{}` | `null` or gift | Gift attached to an incoming/outgoing talk request. | **Missing (Confirmed)** |

### 3.10 Moderation & Complaints

| Action | Request `content` | Response `content` | Error Codes / Notes | App Status |
| --- | --- | --- | --- | --- |
| `moderation.get_reasons_list` | `{}` | `{ comment: { violate }, topic: { violate }, username: { violate }, profile_avatar: { violate }, profile_bio: { violate }, profile_background: { violate }, club_chat_message: { violate } }` | Each reason item: `{ text, reason, is_need_clarify }`. | **Implemented** |
| `topic.complaint` | `{ id: "<topic_id>", reason: 'other', text?: "<note>" }` | `ok: true` / error | reason must be `'other'` (others → `reason_bad_value`); fake id → `id_not_found`. Report a topic. | **Implemented (live-verified)** |
| `topic.comment.complaint` | `{ id: "<comment_id>", reason: 'other', text?: "<note>" }` | `null` (`ok: true`) | reason must be `'other'`. Report a comment. | **Implemented (live-verified)** |
| `user.complaint` | `{ id: "<user_id>", reason: 'other', content_type: 'username'\|'profile_bio'\|'profile_avatar', text?: "<note>" }` | `ok: true` / error | `content_type` required (`content_type_missing`); invalid values → `content_type_bad_value`. Report a user profile. | **Implemented (live-verified)** |
| `club.chat.complaint` | `{ club_id: "<club_id>", message_id: "<message_id>", reason: 'other', text? }` | `ok: true` / error | `message_id` required (`message_id_missing`); fake club → `id_does_not_exist`. Report a club chat message. | **Implemented (live-verified)** |

---

## 4. Server → Client Push Events & Bulk Payloads

All push events arrive either directly (`type: "request"`, timestamp-prefixed `request_id` like `202612171455214030106JMI`) or batched inside `type: "bulk"` / `type: "bulk_request"`.

| Push Action | Sample `content` Shape | Meaning | Handled in `tracker.js`? |
| --- | --- | --- | --- |
| `feed.card.created` | `{ id, created, content_type: "topic", is_pinned, position, content: <TopicObject> }` | New topic added to global live feed | **Yes** (`_handleBulk` only — note: standalone live pushes in `processMessage` don't call `parseSingleTopic`! Only `_handleBulk` does!) |
| `feed.personal.card.created` | `{ id, created, content_type: "topic", is_pinned, position, content: <TopicObject> }` | New topic from someone you fave/follow in personal feed | **No** (missing in both `processMessage` and `_handleBulk`) |
| `feed.card.removed` | `{ id: "<topic_id>" }` | Topic removed from feed | **Yes** |
| `topic.removed` | `{ id: "<topic_id>" }` | Topic deleted | **Yes** (`markTopicDeleted`) |
| `topic.updated` | `{ id: "<topic_id>", comments?: number, likes?: {...}, is_boosted?: bool, voice_mode?: string, rocket?: any }` | Topic counters / boost / state changed | **Yes** |
| `topic.participants.updated` | `{ topic_id, count, content: [ { id, topic_id, user, comments, is_liked, reaction_type, is_poll_voted } ] }` | Live topic participants & their reactions | **Yes** |
| `like.updated` | `{ content_id, content_type: "topic"\|"topic_comment", count, counters: {...}, avatars: {...}, is_set?, reaction_type? }` | Live reaction update | **Yes** |
| `topic.comment.updated` | `{ id, likes?: {...}, text?, is_available?, complaint?, ... }` | Live comment update (likes, edit, availability) | **Yes** |
| `author.updated` | `{ id: "<user_id>", status?: "online"\|"offline", timezone?, name?, is_boost_mode? }` | **Passive real-time user status/name/boost update!** | **No** (huge missed signal for passive Watch Feed & `users.last_seen`!) |
| `chat.updated` | `{ id: "<chat_id>", is_read, unread_count, unread_reaction_type, last_message: <MessageObject> }` | Chat thread state / last message updated | **Yes** |
| `chat.counter.updated` | `{ counter: number }` | Global unread chat count changed | **Yes** |
| `chat.message.created` | `<MessageObject>` | New incoming/outgoing message | **Yes** |
| `chat.message.updated` / `edited` | `<MessageObject>` | Message edited/updated | **Yes** |
| `chat.message.removed` / `deleted` | `{ id\|message_id, deleted_at? }` | Message deleted | **Yes** |
| `visitor.counter.updated` | `{ counter: number, total: number, avatars: [...] }` | New profile visitor arrived | **Yes** |
| `activity.counter.updated` | `{ counter: number }` | Unread notifications count changed | **Yes** (triggers `activity.get`) |
| `club.item.updated` | `{ id: "<club_id>", updated, is_air_started, air_participants, air_speakers, avatars: [...], sort_order }` | Subscribed club's live air / activity updated | **No** |
| `club.air.updated` | `{ id: "<club_id>", potential: number }` | Live air potential changed | **No** |
| `club.counter.updated` | `{ counter: number }` | Club unread counter changed | **No** |
| `club.wave.updated` | `{ is_wave: bool }` | Club wave state changed | **No** |
| `feed.carousel.cards.created` | `[ { id, created, is_pinned, is_priority_sort, is_insert_next, insert, content_type, content: <TopicObject> }, ... ]` | New carousel cards pushed after `feed.carousel.next` | **No** |
| `feed.carousel.cards.removed` | `{ id: "<topic_id>", is_force: bool }` | Carousel card expired/removed | **No** |
| `feed.carousel.counter.updated` | `{ counter: number }` | Available carousel cards counter | **No** |
| `feed.personal.counter.updated` | `{ counter: number }` | Personal feed unread/new counter | **No** |
| `gift.new_counter.updated` | `{ new_count: number }` | New received gifts counter | **No** |
| `talk.request.counter_updated` | `{ user_id, counter: number, title: string, is_call_available: bool, is_exceeded: bool }` | Talk request counter / call availability | **No** |
| `user.directcall.status` | `{ user_id: "<user_id>" }` | Direct call status ping | **No** |
| `user.directcall.updated` | `{ user_id: "<user_id>", status: "allowed"\|... }` | Direct call permission/status changed | **No** |
| `connection.reset` | `null` | Server asks client to reset/re-sync state | **No** |

---

## 5. Key Payload Schemas

### 5.1 User / Author Object (embedded in topics, comments, chats, faves, visitors, mentions)
```json
{
  "id": "69bebe13a114e755487e9079",
  "name": "Amaira",
  "name_hidden": false,
  "avatar": "https://avatars.wak.ie/aujXeeNntPmoClYI9JJV0LC0RINvawcT/{size}.jpg",
  "avatar_sizes": ["80", "304", "660"],
  "average_avatar_color": 196609,
  "background_color": 0,
  "background_image": null,
  "badge": { "id": "...", "is_premium": true, "url": "https://static.wak.ie/badges/08/{color}_{size}.png?v=1", "caption": "..." },
  "shape": null,
  "gender": "female",
  "age": 22,
  "country": { "a2": "IN", "title": "India" },
  "timezone": "+05:30",
  "status": "offline",
  "last_seen": "2026-12-17T06:10:23Z",
  "in_faves": "no",
  "is_anon": false,
  "is_bot": false,
  "is_banned": false,
  "is_boost_mode": false,
  "expertise": "",
  "company_role": "",
  "roles": ["moder_copy_profile"],
  "rating": { "value": 5.0, "count": 38, "talks_to_rating": 0 },
  "minigame": { "rating": 0, "min_good_rating": 70, "played": 0 },
  "user_languages": [{ "code": "en", "title": "English", "title_en": "English", "title_orig": "English", "level": "native", "is_enabled": true }],
  "voice_prompt": null
}
```

### 5.2 Own Profile `settings` & Privacy Model (`user.get_own_profile`)
Own profile includes `is_private`, `is_chat_allowed`, `show` (mirroring `settings.show_in_profile`), `params` (feature flags & limits), and `settings`:
```json
{
  "private": false,
  "show_in_profile": ["faves_list", "country", "topics_list", "gifts"],
  "show_online": "nobody",
  "show_location_to_others": false,
  "allow_chat": ["after_minigames", "faves"],
  "directcall": "allowed",
  "mention": "everyone",
  "chat_topic_reply": "everyone",
  "gifts_hidden": false,
  "show_actions": true,
  "antispam": true,
  "show_18_topics": true,
  "default_topic_type": "text",
  "default_voice_mode": "disabled",
  "default_feed_speed": "normal",
  "startup_screen": "feed",
  "push_signal": "default",
  "feed_filter": { "rating": [], "gender": "any", "countries": { "list": [], "select_type": "all", "is_planet_earth": true } },
  "topics_countries": { "only": { "a2": "IN", "title": "India" }, "selected": "none", "excepts": [] }
}
```
> **Public profile privacy rules (`user.get_profile`):** See [USER_PROFILES.md](USER_PROFILES.md) for the full `show` allow-list (`country`, `age`, `age_only`, `age_only_day`, `topics_list`, `clubs_list`, `faves_list`, `extended_stats`, `gifts`) and `is_private: true` override matrix.

### 5.3 Topic Card Wrapper (`feed.get` / `feed.personal.get` / `feed.get_user_cards` / `feed.card.created`)
Feed items arrive as `{ id, created, is_pinned, position, content_type: "topic", content: <TopicObject> }`, whereas `topic.get` returns `<TopicObject>` directly:
- `<TopicObject>`: `id`, `title` (note: **uses `title`**, not `text`, in live v2 payloads), `created`, `edited`, `type`, `voice_mode`, `allow_comment`, `allow_edit`, `is_anon`, `is_boosted`, `comments` (number), `attachments`, `rocket`, `featuring`, `club`, `moderation`, `preset_topic`, `language`, `author`, `complaint: { count, is_set }`, `likes: { count, is_set, reaction_type, counters, avatars }`, `user_topic: { id, can_comment, is_commented, is_subscribed, gift, giver_call_is_allowed, giver_wants_call }`.

### 5.4 Comment Object (`topic.comment.get_list_v2`)
`{ items: [...], total, next }` where each item has:
- `id`, `topic_id`, `text`, `created`, `is_anon`, `is_available`, `attachments`, `moderation`
- `author`: `<AuthorObject>`
- `quote`: `null` or `{ id, text, is_available, author: { id, name, name_hidden } }` (reply-to parent attribution)
- `likes`: `{ count, is_set, reaction_type, counters, avatars }`
- `complaint`: `{ count, is_set, ... }`

### 5.5 Reactions Enum (`like.set`)
6 supported `reaction_type` values:
1. `thumbs_up` (👍)
2. `red_heart` (❤️)
3. `face_joy` (😂)
4. `face_open_mouth` (😮)
5. `face_cry` (😢)
6. `folded_hands` (🙏)

---

## 6. Confirmed Non-Existent Actions (`action_404`)

Verified via sequential `POST /ws_probe` against `wss://wizdom.wakie.com/v2/`:
- **Auth/Profile/Settings:** `user.update_profile`, `user.profile.update`, `user.set_profile`, `profile.update`, `profile.get`, `user.get`, `user.get_info`, `user.get_public_profile`, `user.get_user_profile`, `user.get_profile_v2`, `user.avatar.update`, `user.update_avatar`, `avatar.set`, `user.set_privacy`, `user.privacy.update`, `user.settings.get`, `user.settings.update`, `user.get_settings`, `user.update_settings`, `user.set_status`, `user.search`, `user.find`, `user.get_random`
- **Blocking/Muting:** `blocklist.get_list`, `blacklist.get_list`, `user.get_blacklist`, `user.block.get_list`, `user.blocked.get_list`, `user.get_block_list`, `user.mute`, `user.unmute`, `user.get_muted_list`, `user.get_muted_users`, `user.muted.get_list`, `user.get_chat_blocked_users`, `chat.block`, `chat.block_user`
- **Faves:** `faves.create`, `faves.set`, `faves.delete`, `faves.accept`, `faves.reject`, `faves.get_requests`, `faves.get_requests_list`, `faves.get_requests_list_v2`, `faves.get_requests_list_v3`, `faves.get_request_list`, `faves.requests.get_list`, `faves.request.get_list`, `faves.request.get_list_v2`, `faves.request.accept`, `faves.request.decline`, `faves.get_in_requests`, `faves.get_out_requests`, `faves.get_pending_list`, `faves.get_fave_requests`, `faves.get_faves_requests`, `faves.get_incoming_list`, `faves.get_outgoing_list`, `faves.get_list`, `faves.requests`, `faves.find`, `fave.create`, `fave.remove`, `user.fave`, `user.unfave`, `user.get_fave_requests`
- **Chats/Messages/Compliments:** `chat.create`, `chat.start`, `chat.open`, `chat.init`, `chat.get_or_create`, `chat.create_by_user`, `chat.get_list_v2`, `chat.get_pending_list`, `chat.get_requests`, `chat.request.get_list`, `chat.requests.get_list`, `chat.request.accept`, `chat.request.decline`, `chat.get_new`, `chat.new.get_list`, `chat.decline`, `chat.reject`, `chat.remove`, `chat.update`, `chat.read`, `chat.mark_unread`, `chat.unhide`, `chat.restore`, `chat.mute`, `chat.set_mute`, `chat.mute_set`, `chat.typing`, `chat.typing_start`, `chat.typing_stop`, `chat.typing.start`, `chat.typing.send`, `chat.is_typing`, `typing.start`, `chat.settings.update`, `chat.update_settings`, `chat.complaint`, `chat.compliment`, `chat.compliment.create`, `chat.compliment.send`, `compliment.create`, `compliment.send`, `compliment.get_list`, `compliments.create`, `compliments.get_list`, `chat.icebreakers.get`, `icebreakers.get`, `chat.message.create`, `chat.message.create_v2`, `chat.message.send_v2`, `chat.message.post`, `chat.message.get`, `chat.message.read`, `chat.message.read_all`, `chat.message.delete`, `chat.message.edit`, `chat.message.update`, `chat.message.like`, `chat.message.react`, `chat.message.reaction.set`, `chat.message.typing`, `chat.message.typing_start`, `chat.message.typing_stop`, `message.create`, `message.send`, `message.get_list`, `messages.send`, `messages.create`
- **Topics/Comments/Moderation:** `topic.edit`, `topic.search`, `feed.search`, `search.users`, `search.topics`, `topic.complaint.create`, `topic.kick`, `topic.user.kick`, `topic.participant.kick`, `topic.participants.kick`, `topic.participants.get_list`, `topic.participant.remove`, `topic.participant.mute`, `topic.participant.block`, `topic.user.ban`, `topic.ban`, `topic.comment.edit`, `topic.comment.update`, `topic.comment.hide`, `topic.comment.unhide`, `topic.comment.hide_by_owner`, `topic.comment.hide_user`, `topic.comment.moderate`, `topic.comment.complain`, `topic.comment.report`, `topic.comment.kick`, `topic.comment.block`, `topic.comment.mute`, `topic.comment.ban`, `comment.create`, `comment.remove`, `comment.hide`, `comment.unhide`, `comment.report`, `moderation.complaint.create`, `moderation.complaints.create`, `moderation.complaint.send`, `moderation.complaint.add`, `moderation.complaint`, `moderation.complain`, `moderation.complain.create`, `moderation.complain_create`, `moderation.create_complaint`, `moderation.add_complaint`, `moderation.create`, `moderation.add`, `moderation.send`, `moderation.report`, `moderation.report.create`, `moderation.user.report`, `moderation.report_user`, `moderation.user.kick`, `moderation.comment.hide`, `moderation.comment.remove`, `moderation.topic.hide`, `moderation.topic.kick`, `moderation.topic.kick_user`, `topic.moderation.hide`, `topic.moderation.kick`, `complaint.create`, `user.complaint.create`
- **Clubs:** `club.get_list`, `club.list`, `club.join`, `club.leave`, `club.search`, `club.search_list`, `club.find`, `club.get_recommended`, `club.get_recommended_list`, `club.get_popular`, `club.get_popular_list`, `club.topics.get_list`, `club.feed.get`, `club.enter`, `club.exit`, `club.join_request`, `club.request.join`, `club.complaint`, `club.get_members_list`, `club.members.get_list`, `club.user.get_list`, `club.users.get_list`, `club.member.get`, `club.member.join`, `club.member.leave`, `club.member.add`, `club.member.confirm`, `club.member.invite`, `club.member.ban`, `club.member.kick`, `club.member.mute`, `club.member.unmute`, `club.member.block`, `club.member.unblock`, `club.member.set_role`, `club.member.get_blocked_list`, `club.chat.get`, `club.chat.message.get`, `club.chat.message.get_list`, `club.chat.message.get_list_v2`, `club.chat.messages.get_list`, `club.chat.get_messages`, `club.chat.message.send`, `club.message.get_list`, `club.message.send`, `club.air.get_list`, `club.air.get_list_v2`, `club.air.join`, `club.air.leave`, `club.air.start`, `club.air.participants.get_list`, `club.air.speaker.request`
- **Gifts / Stickers / Paidfeatures / Carousel:** `gift.get_list`, `gifts.get_list`, `gift.get_store`, `chat.gift.send`, `sticker.get_list`, `chat.sticker.get_list`, `chat.stickers.get_list`, `paidfeatures.stickers.get_list`, `paidfeatures.get_list`, `paidfeatures.coins.get_balance`, `paidfeatures.gifts.add_to_wishlist`, `paidfeatures.gifts.remove_from_wishlist`, `carousel.get`
- **Talk / Direct Calls / Activity:** `talk.request.create`, `talk.request.send`, `talk.request.remove`, `talk.request.delete`, `talk.request.cancel`, `talk.request.accept`, `talk.request.accept_v2`, `talk.request.decline`, `talk.request.get`, `talk.get`, `talk.get_list`, `talk.create`, `talk.request`, `talk.cancel`, `talk.accept`, `talk.decline`, `talk.hangup`, `talk.call.get`, `talk.call.start`, `call.get`, `call.create`, `directcall.start`, `user.directcall.start`, `user.directcall.create`, `user.directcall.call`, `user.directcall.accept`, `user.directcall.decline`, `user.directcall.request`, `user.directcall.cancel`, `activity.read`, `activity.set_read`, `activity.mark_all_read`

---

## 7. Operational & Discovery Notes

1. **Sequential probing rule:** Never burst parallel `ws_probe` calls — parallel probes cause false timeouts. Unknown actions return `action_404` in `< 500ms`; `club.*` and `paidfeatures.gifts.*` legitimately take `20–40s` on Wakie.
2. **Mismatches / Bugs found in current backend (`back/src/tracker.js`):**
   - `reportComment()` previously tried `moderation.complaint.create`, `moderation.complain`, `complaint.create`, `topic.comment.complain` — **all 4 returned `action_404`**. **Fixed**: the real action is **`topic.comment.complaint`** (`{ id: commentId, reason: 'other', text? }`) — live-verified (reason must be exactly `'other'`; violate-list names like `spam`/`violate` return `reason_bad_value`).
   - `hideComment()` tries `topic.comment.hide` / `unhide` / `comment.hide` / `unhide` — **all return `action_404`**.
   - `kickTopicUser()` tries `topic.kick` / `topic.user.kick` / `topic.participant.kick` / `topic.participants.kick` / `topic.comment.kick` — **all return `action_404`**.
   - `processMessage()` only handles `feed.card.created` inside `_handleBulk()`, not as a standalone push event, and neither `processMessage()` nor `_handleBulk()` handles **`feed.personal.card.created`** or **`author.updated`** (live user status/name updates).
3. **High-value confirmed actions ready to integrate into the app:**
   - **Send / Delete Chat Messages & Chat Requests:** `chat.message.send`, `chat.message.remove`, `chat.request`, `chat.accept`, `chat.delete`, `chat.clear`, `chat.get_blocked_list`, `chat.unblock`
   - **Faves & Fave Requests:** `faves.add`, `faves.remove`, `faves.confirm`, `faves.decline`, `faves.find_faved`
   - **Block List & Complaints:** `user.get_blocked_list`, `topic.complaint`, `topic.comment.complaint`, `user.complaint`, `club.chat.complaint`
   - **Clubs:** `club.member.get_list`, `club.member.request`, `club.member.accept`, `club.member.decline`, `club.member.remove`, `club.air.get`, `club.get_discovery_airs_list`, `club.subscribe_club_events`
   - **Gifts, Coins & Notifications:** `paidfeatures.get`, `paidfeatures.gifts.get_list`, `paidfeatures.gifts.send`, `activity.mark_read`
   - **Passive Live Signals:** `author.updated`, `feed.personal.card.created`, `club.item.updated`, `user.directcall.updated`
