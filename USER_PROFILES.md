# Wakie Public User Profiles (Other Users)

How the app fetches and respects another Wakie user's public profile details, using read-only WebSocket actions. Discovered with approved read-only WS probes; raw captures live in `analysis/profile-probe*.json`, `analysis/probe-*.json`.

> **Separation rule:** Wakie **Faves** (CORE, native `faves`) remain separate from local **Favorites (★)** (ADDON, manual `users.is_favorite`). Reading a profile never changes Favorites; manual Favorites are never overwritten from profile/fave data.

## 1. WS actions

| Section | Action | Content | Notes |
| --- | --- | --- | --- |
| Profile info | `user.get_profile` | `{ "id": "<userId>" }` | **Must use `id`**. Sending `{ "user_id": ... }` returns `id_missing`. |
| Topics / posts | `feed.get_user_cards` | `{ "user_id": "<userId>", "direction": "desc", "limit": 20, "last_id": "<topicId>"? }` | Same cards format as feed. `last_id` for pagination. |
| Target's faves (people they faved) | `faves.get_faves_list` | `{ "user_id": "<userId>", "direction": "desc", "limit": 50, "last_id": "<faveItemId>"? }` | Cursor is `item.id` (the fave relationship ID), not `user.id`. |
| Faved by (people who faved target) | `faves.get_faved_list` | `{ "user_id": "<userId>", "direction": "desc", "limit": 50, "last_id": "<faveItemId>"? }` | Same cursor rule. |
| Profile clubs | `club.get_user_profile_clubs_list` | `{ "user_id": "<userId>" }` | Returns the clubs selected for the target's profile. |

### Action candidates that do **not** work / traps

- `user.get_profile` with `{ "user_id": ... }` → `id_missing`.
- `user.get_user_profile`, `user.get_public_profile`, `user.get_info`, `user.get`, `profile.get`, `club.get_profile_clubs`, `club.get_user_clubs`, `club.get_clubs_list`, etc. → `action_404`.
- `club.get_user_clubs_list` and `club.get_unified_clubs_list` ignore the target `user_id` and return the **authenticated account's** own clubs. Use `club.get_user_profile_clubs_list` for another user.
- `user.get_own_profile` always returns the authenticated user, even if a target ID is supplied.

## 2. Profile response (`user.get_profile`)

Observed fields in `content`:

`id, name, name_hidden, avatar, avatar_sizes, average_avatar_color, background_color, background_image, about, age, birthday, gender, country, status, timezone, last_seen, user_languages, rating, stats, custom_info, expertise, company_role, badge, roles, is_anon, is_bot, is_banned, is_blocked, is_deleted, is_muted, is_private, is_chat_allowed, is_boost_mode, is_fave_confirmation_needed, in_faves, minigame, distance, shape, voice_prompt, conf_relation_status, complaints, chat_id, moderations, show`

- `country`: `{ "a2": "IN", "title": "India" }` or `null`.
- `avatar`: template `https://avatars.wak.ie/<hash>/{size}.jpg` (UI replaces `{size}` with `304`).
- `stats`: `topics, topics_answered, topics_requested, talks, faves, faved, clubs, profile_clubs` (some keys may be absent depending on privacy/zero values).
  - `stats.faves` = people the target faved (their "sent" list).
  - `stats.faved` = people who faved the target (their "received" list).
  - `stats.clubs` = total memberships; `stats.profile_clubs` = clubs shown on profile.
- `in_faves` is relative to the **authenticated viewer** (whether the viewer has faved the target), not a mutual flag for the target's lists.
- `custom_info`: array of blocks/items `{ "t": "<title>", "v": <value> }` (empty when hidden/private).
- Raw `birthday` may be populated even when `show` hides age (e.g. public `show: []`). The UI only displays birthday when the profile is not private and `show` contains `age` or `age_only`.

## 3. Privacy model

Visibility is controlled by two independent fields on the target profile: `show` (allow-list) and `is_private` (account-level override).

### `show` allow-list

Observed values:

| `show` value | Effect |
| --- | --- |
| `country` | `country` returned; otherwise `null`. |
| `age` / `age_only` | Public profile can return numeric `age` (`age_only_day` observed with `age: null`). Absent → `age: null`. |
| `topics_list` | Allows `feed.get_user_cards` for the target. |
| `clubs_list` | Allows `club.get_user_profile_clubs_list` to return the target's profile clubs. |
| `faves_list` | Allows **both** target fave lists (`faves.get_faves_list` and `faves.get_faved_list`). |
| `extended_stats` | Observed on profiles with extended stats/custom info. |
| `gifts` | Observed flag; not used by the profile UI. |

Unknown/future values are treated as restricted for the sections this app understands.

### `is_private: true` override

For private profiles, even if `show` still contains section flags:

- `age` and `birthday` are `null`, `about` is `""`, `custom_info` is `[]`.
- `country` can still be returned when `country` is in `show`.
- `topics_list` in `show` still yields `user_denied` for `feed.get_user_cards`.
- Fave lists yield `access_forbidden` even if `faves_list` is in `show`.
- `club.get_user_profile_clubs_list` returns `[]` even if `clubs_list` is in `show` and the profile has profile clubs.

### Section access matrix (observed)

| Target state | Profile info | Topics (`feed.get_user_cards`) | Faves / Faved By | Profile clubs |
| --- | --- | --- | --- | --- |
| Public + flag in `show` | Returned | Topics OK | Both lists OK | Clubs array OK |
| Public + flag absent (`show: []` etc.) | Basic fields; age/country `null`; birthday raw possible | `user_denied` | `access_forbidden` | `[]` |
| Private (`is_private: true`) | Sensitive fields hidden as above; country if shared | `user_denied` | `access_forbidden` | `[]` |

Error codes seen: `id_missing`, `action_404`, `user_denied`, `access_forbidden`; plus transport-level `offline` / `timeout` in this backend.

## 4. Backend implementation

### Storage (`back/src/database.js`)

- Table `user_profiles` keyed by `(account_token, user_id)`:
  `name, avatar_url, about, age, gender, country, birthday, status, is_private, show_list (JSON), stats (JSON), profile_json (raw), fetched_at, fetched_date`.
- `upsertUserProfile(accountToken, profile)` caches the raw profile and enriches the `users` row (`name`, `avatar_url`, `age`, `country`) **without touching** `is_favorite` / `favorite_manual`.
- `getUserProfile(accountToken, userId)` returns parsed profile row (offline/cache fallback).
- `deleteAccountData` also deletes the account's `user_profiles`.
- `upsertUser` no longer auto-sets `is_favorite` from `in_faves`; Favorites are manual-only.

### Tracker (`back/src/tracker.js`)

- `pendingApiRequests` + `apiRequest(action, content, timeoutMs)` send on-demand requests with `api.*` request IDs and resolve directly from the response; pending requests are rejected on disconnect/close/account switch.
- `fetchPublicProfile(userId)` → `user.get_profile { id }`, caches via `upsertUserProfile`.
- `getUserProfileForApi(userId, fetchLive)` → live fetch with cache fallback and `live_error`.
- `fetchPublicClubs(userId)` → `club.get_user_profile_clubs_list { user_id }`.
- `fetchPublicFaves(userId, direction, lastId, limit)` → `sent` maps to `faves.get_faves_list`, `received` maps to `faves.get_faved_list`; returns normalized fave users + `nextCursor` (`item.id`) + `hasMore`.
- `fetchPublicTopics(userId, lastId, limit)` → `feed.get_user_cards`, parses/stores cards through `feedModule.parseSingleTopic`, returns topics + cursor.

### Server endpoints (`back/src/server.js`)

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/user_profile?user_id=...&live=1\|0` | Cached/live public profile + derived `capabilities` (`is_private`, `show`, `can_view_topics`, `can_view_clubs`, `can_view_faves`, `can_view_faved_by`) |
| `GET` | `/user_profile/clubs?user_id=...` | Target's profile clubs |
| `GET` | `/user_profile/faves?user_id=...&direction=received\|sent&last_id=...&limit=50` | One page of target's faved-by or faves list |
| `GET` | `/user_profile/topics?user_id=...&last_id=...&limit=20` | One page of target's topics (stored to `topics`) |

Status mapping: `offline` → 503, `timeout` → 504, `access_forbidden`/`user_denied` → 403, other request errors → 400.

### Frontend (`front/src/pages/users/UserDetailPage.jsx`, `front/src/services/api.js`)

`usersApi` additions: `getProfile`, `getProfileClubs`, `getProfileFaves`, `getProfileTopics`.

User detail page now shows:

- Full public profile card: avatar, name, private badge, viewer's faves indicator, age/country/gender/status/rating, about text, languages, last seen/timezone, fetched timestamp, stats grid, custom info blocks.
- Privacy/capability banner listing shared `show` flags; private profiles show restrictions.
- **Clubs** section with title/type/owner/member counts/description/joined/roles; locked notice when hidden/private.
- **Faves** section with two tabs: *Faved By (who faved them)* and *Their Faves (whom they faved)*, user rows, mutual indicator computed from the two loaded lists, pagination ("Load more").
- **Topics** section using stored topics plus live `Fetch Topics from Server`; locked/empty notices respect privacy.
- Cached profile fallback when disconnected; auto-loads allowed sections once per opened profile when connected.

## 5. Known sample profiles for UI checks

| Label | Name | User ID | State |
| --- | --- | --- | --- |
| Public full | `clumsy` | `6ae0ac389f8893b19ca94c48` | `show: [faves_list, clubs_list, age_only, topics_list, extended_stats]`; 3 profile clubs; both fave lists and topics allowed |
| Public empty show | `nunoff` | `6b185af52d705a7ce6ec0f22` | `show: []`; topics denied, fave lists forbidden, clubs `[]` |
| Public topics-only | `Pari🧚🏻‍♀️` | `625410f8537b7d3d0828a875` | `show: [age_only_day, topics_list, country]`; topics OK, fave lists/clubs hidden |
| Private | `Paracetamol 500 MG.😍😘` | `6089a6135c002c190cf959ca` | `is_private: true`, `show` has `clubs_list`, but lists/clubs/topics blocked |
| Private | `Kaustabh` | `5c517fe65e2d0858f69bcb48` | `is_private: true`, `show` has `topics_list`, still `user_denied` |
| Private | `Stevie143` | `6092349a6d0ef339376fd94f` | `is_private: true`, `show: [country, age_only]`; age/birthday hidden, country shown |
