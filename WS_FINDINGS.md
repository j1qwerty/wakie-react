# WakeUp — WebSocket Traffic Findings & Missing-Feature Research

> Goal 4 working document. Started 2026-12-17. Kept up to date as we intercept more WS traffic.
> Probe method: `POST /ws_probe {action, content}` against the live Wakie WS (wss://wizdom.wakie.com/ws).
> Interpretation: `action_404` = action does NOT exist. A real error payload (e.g. `name_len_short`, `chat_list_empty`) = action EXISTS. A 10s timeout with bogus payload usually means the action exists but is waiting on valid context — re-probe with real params before concluding.

## Confirmed working actions (already used by the app)
- `auth.login`, `feed.get`, `feed.personal.get`, `feed.get_user_cards`
- `topic.create`, `topic.remove`, `topic.get`, `topic.comment.create`, `topic.comment.get_list_v2`
- `like.set`, `like.remove`, `like.get_reactions`
- `moderation.get_reasons_list`, `moderation.complaint.create` (reporting)
- `user.get_profile`, `user.get_own_profile`, `club.get_user_profile_clubs_list`, `club.get_user_clubs_list`
- `faves.get_faves_list`, `faves.get_faved_list`, `chat.get_list`, `chat.get`, `chat.message.get_list`
- `visitor.get_list_v2`, `activity.get`

## Newly discovered this session
| Action | Evidence | Meaning |
| --- | --- | --- |
| `user.update` | `{"content":{"message":"Name: min 2 characters.","error":"name_len_short"}}` | **Edit own profile (name, about)** — implemented as `POST /profile/update` (#26). Field `name` confirmed; `about` accepted in same payload. Avatar upload likely HTTP, still to research. |
| `chat.hide` | `{"error":"chat_list_empty"}` with bogus chat_id | **Hide/archive a chat thread** — exists; needs a real chat_id + hide flag. Implement in #14 chat mechanics. |
| `chat.message.create` | 10s timeout with bogus chat_id, no 404 | Most likely the send-message action. Re-probe with a REAL chat_id to confirm before implementing. |
| `chat.message.read` | 10s timeout, no 404 | Likely read-receipt/seen action. Confirm with real chat. |
| `chat.mute` | 10s timeout, no 404 | Likely mute-thread action. Confirm with real chat. |
| `chat.remove` | 10s timeout, no 404 | Likely delete-thread action. Confirm with real chat. |
| `compliment.create` / `compliment.get_list` | 10s timeout, no 404 | Compliment system actions exist. Need real target/context to map params. |
| `user.block` / `block.set` / `blocklist.get_list` | 10s timeout, no 404 | Blocking system exists. Need real user_id + param mapping. |
| `gift.get_list` / `gifts.get_list` / `sticker.get_list` | 10s timeout, no 404 | Gifts/stickers listing actions likely exist. Map params next. |
| `club.get` / `club.join` / `club.leave` / `club.search` / `club.get_recommended` | 10s timeout, no 404 | Club browse/join/leave likely exist — next big feature (#15). |
| `carousel.get` / `user.get_random` / `discover.get` | 10s timeout, no 404 | Carousel/discovery candidates (#7). |

## Actions that DO NOT exist (action_404)
user.update_profile, user.profile.update, user.set_profile, profile.update,
user.avatar.update, user.update_avatar, avatar.set, faves.get_requests_list,
fave_request.get_list, faves.request.get_list, user.set_privacy, chat.create,
chat.typing, chat.message.typing, chat.read, chat.update, gift.get_store, club.get_list

## Session 2 (2026-12-17, continued): confirmed via real-traffic captures + live probes

Captures (msg/, ws/) revealed the REAL action names — probing random name guesses mostly gave action_404. Exact payloads extracted from captures:

| Action | Payload | Status | Feature |
| --- | --- | --- | --- |
| `feed.carousel.load` | `{}` | **WORKS** (topic cards) | #7 Carousel |
| `feed.carousel.next` | `{content_id, content_type:'topic', reason:'card_removed'}` | WORKS (capture) | #7 |
| `club.get_unified_clubs_list` | `{direction:'desc', limit:20}` | **WORKS** (75 clubs; SLOW 20-40s) | #15 Clubs |
| `club.get` | `{id}` | **WORKS** (full detail) | #15 |
| `club.chat.get_list` | `{id}` | **WORKS** (club group chats) | #15 |
| `club.get_discovery_airs_list` | `{direction,limit}` | exists (capture) | #15 airs |
| `club.subscribe_club_events` | `{club_ids:[...]}` | capture | #15 |
| `paidfeatures.gifts.get_user_list` | `{user_id}` | **WORKS** (SLOW) | #18 Gifts |
| `paidfeatures.gifts.get_wishlist` | `{user_id}` | exists | #18 |
| `chat.mark_read` | `{chat_list:[chat_id]}` | **WORKS** | #14 read receipts |
| `chat.hide` | `{chat_list:[chat_id], hide}` | **WORKS** (chat_list_bad_id on bad id) | #14 hide thread |
| `user.block` | `{id: user_id}` | **WORKS** (id_bad_id validation) | #17 Blocking |
| `user.unblock` | `{id: user_id}` | **WORKS** (id_bad_id validation) | #17 |
| `talk.request.get_list` | `{}` | **WORKS** ([]) | #5 talk requests |
| `bot.get_list` | `{direction,limit}` | capture | bots |
| `user.mention.get_list` | `{}` | capture | mentions |
| `faves.find_faved` | `{input}` | capture | faves search |
| `chat.get_suggestions` | `{}` | exists (slow) | #14 suggestions |
| `user.update` | `{name?, about?}` | WORKS (name_len_short validation) | #26 (already impl.) |

**NOT FOUND (action_404):** chat.message.create/send/new, chat.mute, chat.typing, chat.compliment.create, compliment.create, blocklist.get_list, club.join/leave/search/set, gift.get_list, sticker.get_list, carousel.get, faves.get_requests.
**Limitation:** sending chat messages was NOT discoverable via WS probes — likely HTTP-based or requires an undocumented action. Chat sending + fave-requests list + privacy toggles remain open.
**Probe methodology note:** parallel probes cause flaky timeouts; unknown actions return action_404 quickly, known actions with bad content hang (20-40s server latency is normal for clubs/gifts).

## Next steps (for the next session)
1. Re-probe `chat.message.create/read/mute/remove/hide` + `compliment.create` with a REAL chat_id from the local DB (safe: send to our own test account's existing chat).
2. Map `club.get / club.join / club.leave / club.search` params via a club id from `club.get_user_clubs_list` results, then implement Clubs page (#15).
3. Map `block.set / blocklist.get_list`, gifts and carousel params; implement #17, #18, #7.
4. Privacy toggles: `user.update` may also carry privacy fields (is_private) — probe with `{"is_private": true}` variants.
5. Voice/video calls: 1-on-1 calls almost certainly need WebRTC signaling beyond the JSON WS (offer/answer/ICE). Check `talk.*` / `call.*` action names next.
