# Wakie Tracker — Features (Core vs Addons)

> **Key rule:** **Faves** are a Wakie-native **CORE** feature. **Favorites (★)** are a local **ADDON** feature. They are stored separately and must never be mixed.

## Core Features (Wakie data & tracking)

| # | Feature | What it does | Where it lives | Data source / storage |
| --- | --- | --- | --- | --- |
| 1 | **Faves — Faved Me** | Lists everyone who faved me, with profile details, faved date, mutual flag, search, and profile link | `Faves` page → *Faved Me (who faved me)* tab; `GET /faves?direction=received` | WS `faves.get_faved_list` → `faves` table (`direction = 'received'`) |
| 2 | **Faves — I Faved (My Faves)** | Lists everyone I faved (my fave list), with profile details, faved date, search, and profile link | `Faves` page → *I Faved (whom I faved)* tab; `GET /faves?direction=sent` | WS `faves.get_faves_list` → `faves` table (`direction = 'sent'`) |
| 3 | **Faves sync** | Paginates both fave lists using `last_id = item.id` until exhausted, then replaces each direction in DB and upserts users (without touching Favorites) | Auto on WS login; `POST /load_faves`; *Refresh Faves* button | `back/src/tracker.js` (`fetchFaves`, `_handleFavesListResponse`) |
| 4 | **Global / Live Feed** | Shows global topics, supports live WS updates, pagination ("load older"), and full topic details | `Feed` page; `GET /topics`; `POST /load_older` | WS `feed.get` + push events → `topics` (`feed_type = 'live'`) |
| 5 | **Personal Feed** | Topics from people you follow/fave plus personal feed snapshots | `Feed` page (personal); `GET /topics?feed_type=personal` | WS `feed.personal.get` → `topics` (`feed_type = 'personal'`) |
| 6 | **My Topics** | Your own topics, with paging and refresh | `Feed` page (my topics); `GET /topics?feed_type=my` | WS `feed.get_user_cards` → `topics` (`feed_type = 'my'`) |
| 7 | **Users directory** | Searchable list of all discovered users with profile counts | `Users` page; `GET /users` | `users` table (upserted from feeds, faves, visitors, chats) |
| 8 | **User public profile detail** | Shows cached/live public profile info, stats, custom info, clubs, faves/faved-by lists, and topics with privacy gating (private accounts + `show` allow-list); can fetch allowed sections on demand | `/users/:userId`; `GET /user_profile`, `/user_profile/clubs`, `/user_profile/faves`, `/user_profile/topics`; `GET /user_detail` | WS `user.get_profile` (`{id}`) → `user_profiles`; `club.get_user_profile_clubs_list`; `faves.get_faves_list` / `faves.get_faved_list`; `feed.get_user_cards` → `topics` |
| 9 | **Own Profile** | Shows basic info, Wakie stats (topics, likes, comments, faves, faved), custom info blocks, visit count | `Profile & Visitors` page; `GET /profile` | WS `user.get_own_profile` + `auth.login` → `self_profile` |
| 10 | **Visitors** | Who visited your profile; identified vs locked (avatar-only) visitors, visits count, search, refresh | `Visitors` page; `GET /visitors`; `POST /load_visitors` | WS `visitor.get_list_v2` + `visitor.counter.updated` → `visitors` |
| 11 | **Chats** | Chat list, search, chat detail with messages and paging | `Chats` page, `/chats/:chatId`; `GET /chats`, `/chat_messages`; `POST /load_chats`, `/load_messages` | WS `chat.get_list`, `chat.message.get_list` → `chats`, `messages` |
| 12 | **Comments** | Comments per topic, paging and reactions | Topic cards / `GET /comments`; `POST /load_comments` | WS `topic.comment.get_list_v2` → `comments` |
| 13 | **Likes & Participants** | Topic/comment like lists and reaction counts, topic participants | `GET /topic_likes`, `/topic_participants`; `POST /load_likes` | WS `like.get_reactions`, `like.updated`, `topic.participants.updated` → `topic_likes`, `like_users`, `topic_participants` |
| 14 | **Multi-account & connection** | Add/delete accounts, switch active account, connect/disconnect WS, shows online/offline mode | `Accounts` page, header Connect/Disconnect; `POST /connect`, `/disconnect`, `/active_account`, `/accounts/add`, `/accounts/delete` | `app_accounts`, `settings` |
| 15 | **Live WebSocket tracker** | Auto-login, response acking, bulk ack, background polling (feed/personal/my topics/chats), real-time push handling | Backend `WakieTracker` | `back/src/tracker.js` |
| 16 | **Date-wise storage & sync state** | Stores `fetched_date`/`fetched_at`, keeps historical snapshots, supports incremental loading | Backend DB | `topics`, `messages`, `faves`, `user_profiles`, `sync_state` |

## Addon Features (local / convenience)

| # | Feature | What it does | Where it lives | Data source / storage |
| --- | --- | --- | --- | --- |
| 1 | **Favorites (★)** | Local manual bookmark on any user (add/remove star, filter `★ Favorites` in Users, star on user cards/details). **Independent of Wakie faves.** | Users page filter, star buttons; `POST /users/favorite` | `users.is_favorite`, `users.favorite_manual` |
| 2 | **Export (JSON/CSV)** | Export Topics / Users / Chats / Messages by date range to JSON or CSV files | `Export` page; `POST /export`, `POST /export/topics` | SQLite queries → `back/exports/` |
| 3 | **Chat image gallery & download** | Lists image attachments from chats and lets you download/view images | `GET /chat_images`; `GET /download_image` | `messages.attachments` |
| 4 | **Image viewer/modal** | Click avatars/attachments to view full-size and download | `Avatar` / `ImageModal` components | UI only |
| 5 | **Traffic log panel** | Live WS send/receive/system traffic viewer (last 200 entries) | `TrafficPanel`; `GET /traffic` | `tracker.trafficLog` (memory) |
| 6 | **Search & quick filters** | Search users, faves, chats, messages, visitors; filter identified/locked visitors; filter favorites | Multiple pages | SQL `LIKE` / client filter |
| 7 | **Background sync / stats refresh** | Periodic status polling and auto refresh of UI counts | `AppContext` polling + tracker polling | `GET /status` |
| 8 | **Offline mode** | Browse stored data when disconnected; online features disabled until connected | Header Online/Offline + Local/Live badges | SQLite only |

## Separation matrix — Faves vs Favorites

| Aspect | Faves (CORE) | Favorites (ADDON) |
| --- | --- | --- |
| Origin | Wakie server (`faves.get_faves_list`, `faves.get_faved_list`) | Local app action (`POST /users/favorite`) |
| Direction | Two lists: people who faved me (`received`) and people I faved (`sent`) | Single flag per user (`is_favorite`) |
| Storage | `faves` table (`direction`, `fave_id`, `fave_created_at`, full profile snapshot) | `users.is_favorite` + `favorite_manual` |
| UI | `Faves` page with two tabs + nav badge | ★ star buttons + `★ Favorites` filter on Users page |
| Sync | Replaced/synced from WS on login or Refresh Faves | Never overwritten by fave sync |
| Profile stats | Wakie `faves` = people I faved; `faved` = people who faved me | Not part of Wakie stats |

## Backend endpoints added for Faves

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/faves?direction=received\|sent&search=...` | Return stored faves + counts (`my_faves`, `faved_me`) |
| `POST` | `/load_faves` | Ask the live WS to re-fetch both fave lists |
| — | `GET /status` | Now includes `my_faves_count` and `faved_me_count` |

## Backend endpoints added for Public User Profiles

See `USER_PROFILES.md` for discovered WS actions, privacy rules (`show` allow-list + `is_private`), and field/section behavior.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/user_profile?user_id=...&live=1\|0` | Cached/live target profile + derived capabilities (`can_view_topics`, `can_view_clubs`, `can_view_faves`, `is_private`, `show`) |
| `GET` | `/user_profile/clubs?user_id=...` | Target's profile clubs (`club.get_user_profile_clubs_list`) |
| `GET` | `/user_profile/faves?user_id=...&direction=received\|sent&last_id=...&limit=50` | One page of who faved the target (`received`) or whom the target faved (`sent`) |
| `GET` | `/user_profile/topics?user_id=...&last_id=...&limit=20` | One page of target's topics (`feed.get_user_cards`), stored to `topics` |
