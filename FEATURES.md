# Wakie Tracker — Features (Core vs Addons)

> **Key rule:** **Faves** are a Wakie-native **CORE** feature. **Favorites (★)** are a local **ADDON** feature. They are stored separately and must never be mixed.

## Requested Feature Checklist

| # | Requested feature | Type | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Post topics and delete own topics; deleted topics stay in DB with a red delete icon | Core | **Done** | `topic.create` + `topic.remove`; tested live (`hi....test` posted then deleted, kept locally as `deleted = 1`) |
| 2 | Notifications, covering all kinds | Core | **Done** | `activity.get`; handles mentions, comments, quotes, comment likes, topic likes, and unknown future types |
| 3 | Scheduled posts with JSON timestamp import | Addon | **Done** | Local queue/scheduler that calls Wakie `topic.create` when due; not a Wakie-native feature |
| 4 | Track user pictures/history; keep-list editing; clear image data in Settings | Addon | **Done** | Avatar history, saved editable keep-list, and image-data clearing |
| 4.2 | Track username changes and keep history of all usernames per user | Addon | **Done** | `username_history` table, `GET /username_history`, search by past names, `Renamed` filter on Users, Username history card on UserDetailPage & Settings, and Watch feed tracking |
| 5 | Separate offline/online modes with background sync; show existing local data while syncing and a blinking dot in the top-right corner | Addon | **Done** | Offline browses SQLite data; `/status` reports aggregate `syncing` / `sync` background work; Header top-right shows blinking blue sync dot with active task tooltip |
| 6 | User profile last seen: Wakie profile value if available, otherwise app DB last seen in a different color | Addon | **Done** | User profile shows green `Last seen (Wakie)` from `profileRaw.last_seen`, or amber `Last seen (app DB)` fallback from `users.last_seen`; user cards label local data as `App last seen` |
| 7 | Watch feed: mark users to watch and show their activity history on a feed | Addon | **Done** | `Watch` page + eye icon next to star under DP (`WatchEyeButton` on `UserCard`, `TopicCard`, `UserDetailPage`, `FavesPage`, `VisitorsPage`); 100% passive tracking without visiting user profiles (`user.get_profile` never called by watch sync); preserves watched & unwatched user history, session start/end timestamps, durations, and activity breakdowns |
| 8 | "Load All + Stop" for chats list and full chat messages, matching My Topics | Addon | **Done** | `⚡ Load All` + `Stop` buttons on both `ChatsPage` (chats list) and `ChatDetailPage` (full chat messages), backed by `POST /load_chats` & `POST /load_messages` `wait: true` cursor paging |
| 9 | Keep full visitor history beyond the latest 50 | Addon | **Done** | Paginated `visitor.get_list_v2` archive with `last_id`; stores and displays all old/new visitors |
| 10 | Topic comments, all 6 reactions (`thumbs_up` + 5 emojis), replies with quote attribution, comment reactions, and own-topic moderation (report, hide, kick) | Core | **Done** | `thumbs_up` 👍 + 5 emojis (`red_heart` ❤️, `face_joy` 😂, `face_open_mouth` 😮, `face_cry` 😢, `folded_hands` 🙏) via `like.set`/`like.remove`/`like.get_reactions`; `topic.comment.get_list_v2` `quote` reply tracking; comment creation/replying; `moderation.get_reasons_list` report, hide/unhide, and kick controls for own topics |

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
| 12 | **Comments & replies** | Comments per topic, `quote` reply attribution (who replied to which comment), posting comments/replies, and own-topic moderation (report, hide/unhide, kick) | Topic cards / `TopicCommentsModal`; `GET /comments`; `POST /load_comments`, `/comments/create`, `/comments/report`, `/comments/hide`, `/topics/kick` | WS `topic.comment.get_list_v2`, `topic.comment.updated`, `moderation.get_reasons_list` → `comments` |
| 13 | **Likes, 5 emoji reactions & Participants** | Topic/comment reactions (`thumbs_up` 👍 + `red_heart` ❤️, `face_joy` 😂, `face_open_mouth` 😮, `face_cry` 😢, `folded_hands` 🙏), who-reacted user lists, and topic participants | `ReactionSummaryBar` / `TopicCommentsModal`; `GET /topic_likes`, `/comment_likes`, `/topic_participants`; `POST /reactions/set`, `/load_likes` | WS `like.set`, `like.remove`, `like.get_reactions`, `like.updated`, `topic.updated`, `topic.participants.updated` → `topic_likes`, `like_users`, `topic_participants` |
| 14 | **Multi-account & connection** | Add/delete accounts, switch active account, connect/disconnect WS, shows online/offline mode | `Accounts` page, header Connect/Disconnect; `POST /connect`, `/disconnect`, `/active_account`, `/accounts/add`, `/accounts/delete` | `app_accounts`, `settings` |
| 15 | **Live WebSocket tracker** | Auto-login, response acking, bulk ack, background polling (feed/personal/my topics/chats), real-time push handling | Backend `WakieTracker` | `back/src/tracker.js` |
| 16 | **Date-wise storage & sync state** | Stores `fetched_date`/`fetched_at`, keeps historical snapshots, supports incremental loading | Backend DB | `topics`, `messages`, `faves`, `user_profiles`, `sync_state` |
| 17 | **Post topic** | Compose and publish a new topic from the Feed page (Wakie requires a title of at least 10 characters and a language code) | `Feed` page composer; `POST /topics/create` | WS `topic.create` |
| 18 | **Delete own topic** | Deletes your own topic on Wakie and keeps a local tombstone (`deleted = 1`, red delete icon) so it remains visible in local history | Own topic cards; `POST /topics/delete` | WS `topic.remove` + `topics.deleted`, `topics.deleted_at` |
| 19 | **Notifications inbox** | Shows Wakie notifications (likes, comments, comment likes/quotes, topic go-to links, and future unknown types), with unread badges, filters, search, and refresh | `/notifications`; `GET /notifications`; `POST /load_notifications`; unread badges in Header/Sidebar | WS `activity.get` + `activity.counter.updated` -> `notifications` (raw JSON preserved) |


## Addon Features (local / convenience)

| # | Feature | What it does | Where it lives | Data source / storage |
| --- | --- | --- | --- | --- |
| 1 | **Favorites (★)** | Local manual bookmark on any user (add/remove star, filter `★ Favorites` in Users, star on user cards/details). **Independent of Wakie faves.** | Users page filter, star buttons; `POST /users/favorite` | `users.is_favorite`, `users.favorite_manual` |
| 2 | **Export (JSON/CSV)** | Export Topics / Users / Chats / Messages by date range to JSON or CSV files | `Export` page; `POST /export`, `POST /export/topics` | SQLite queries → `back/exports/` |
| 3 | **Chat image gallery & download** | Lists image attachments from chats and lets you download/view images | `GET /chat_images`; `GET /download_image` | `messages.attachments` |
| 4 | **Image viewer/modal** | Click avatars/attachments to view full-size and download | `Avatar` / `ImageModal` components | UI only |
| 5 | **Traffic log panel** | Live WS send/receive/system traffic viewer (last 200 entries) | `TrafficPanel`; `GET /traffic` | `tracker.trafficLog` (memory) |
| 6 | **Search & quick filters** | Search users, faves, chats, messages, visitors; filter identified/locked visitors; filter favorites | Multiple pages | SQL `LIKE` / client filter |
| 7 | **Background sync / stats refresh** | Periodic status polling and auto refresh of UI counts; `/status` reports aggregate background work (`visitors_history`, `faves`, `notifications`, `avatars`, `scheduler`, `watch`) | `AppContext` polling + tracker polling; Header top-right blinking **Syncing** dot with active-task tooltip | `GET /status` (`syncing`, `sync`, `mode`, `visitor_history_sync`) |
| 8 | **Offline/online modes** | Separate offline/online modes: offline browses already-stored local data from SQLite; online keeps local data visible while background sync runs, with a blinking top-right dot during sync | Header Online/Offline + `Live` / `Local data` badges + blinking sync dot | SQLite local data + background WS sync workers |
| 9 | **Scheduled posts (own ADDON, not a Wakie feature)** | Local queue where you schedule a post for a future time; a local backend scheduler waits until it is due and then publishes it using Wakie's normal `topic.create` action. Wakie has no native scheduling protocol here; scheduling, queue state, JSON import, and timestamps are entirely our local implementation | `/scheduled` page; `GET/POST /scheduled_posts`, `/scheduled_posts/update`, `/scheduled_posts/cancel`, `/scheduled_posts/delete`, `/scheduled_posts/import`; backend scheduler worker | `scheduled_posts` table; at due time calls WS `topic.create`; accepts flexible JSON `title`/`message`/`text` etc. and ISO or epoch timestamps |
| 10 | **Avatar / picture history & keep-list** | Tracks profile pictures over time for all users (new picture detection + old picture history), lets you mark users to keep their pictures as a saved editable keep-list, and clear cached image data from Settings without changing Wakie data | User detail picture history; Settings image data controls; `GET /avatar_history`, `/avatar_keep_list`; `POST /avatar_keep_list`, `/avatar_keep_list/update`, `/clear_image_data` | `avatar_history`, `avatar_keep_users`, `avatars/` cache |
| 10.2 | **Username & bio history + Users History tab** | Tracks username & bio changes over time (`username_history`, `bio_history`), enriches user/faves/visitors cards with full date-time last seen and stored metadata, and adds a `History` tab on `Users` with search, sorting, expandable big cards (DP, username, last seen collapsed; full stored histories & stats expanded without visiting), and live `↻ Refresh` per card | `UsersPage` History tab (`UserHistoryCard`), `UserCard`, `FavesPage`, `VisitorsPage`, `UserDetailPage`; `GET /users/history`, `POST /users/history/refresh`, `GET /bio_history`, `GET /username_history` | `username_history`, `bio_history`, `avatar_history`, `users`, `user_profiles` |
| 11 | **Visitor history archive** | Keeps all historical profile visitors beyond the latest 50: automatically paginates Wakie's visitor list with `last_id`, stores every page, shows archived visitors with search/filter and incremental "Load more" rendering, and reports background archive progress | `Visitors` page; `GET /visitors` (full history); `POST /load_visitors` | WS `visitor.get_list_v2` (paginated) + `visitor.counter.updated` -> `visitors`; sync cursor/completion in `settings` |
| 12 | **Source-aware last seen** | On a user's profile, shows Wakie's reported `last_seen` when available (green, labeled Wakie); otherwise falls back to this app's database `last_seen` in a visibly different color (amber, labeled app DB) so the source is clear | User profile header (`UserDetailPage`), user cards (`UserCard`) | Wakie `user.get_profile` `profile_json.last_seen`; local `users.last_seen` |
| 13 | **Watch feed** | Mark any user as watched via the eye icon next to the star under their DP or from their profile, then keep a passive activity history feed (topics, comments, reactions, messages, status, last seen, picture, username & bio changes) without ever visiting their profile; preserves full watched & unwatched user history, watch/unwatch session logs, start/end timestamps, durations, and per-type activity counts | `Watch` page (`/watch`); `WatchEyeButton`; `GET /watch_users`, `GET /watch_status`, `POST /watch_users`, `POST /watch_users/sync`, `GET /watch_feed` | `watch_users`, `watch_sessions`, `watch_activities` tables |
| 14 | **Global Stealth Mode toggle (#33)** | Master switch in the top header & Settings that blocks all automatic live profile-visit API calls (`user.get_profile`, clubs, faves, user topics) across the app—clicking any user anywhere only opens their stored local DB card unless you explicitly click a `Refresh` button (`force=1`) | Header master switch (`Header.jsx`), `SettingsPage`, `UserDetailPage`; `GET /status` (`stealth_mode`), `POST /stealth_mode`, `GET /user_profile?force=...` | `settings` (`stealth_mode`) |
| 15 | **Feed & topics sort/date filters (#11)** | Small funnel toggle icon on Feed and User Detail topics that opens/hides sort controls (`Date newest/oldest`, `Most liked`, `Most commented`), between-two-dates range inputs (`To date` defaulting to today's date), quick presets (`Today`, `Last 7 days`, `Last 30 days`), and `Deleted only` filter | `FeedPage`, `UserDetailPage`; `GET /topics?sort=...&from_date=...&to_date=...&deleted_only=...` | `topics` queries in `database.js` |
| 16 | **Unfave & Relationship Tracker (#19)** | Diffs `received` and `sent` fave snapshots on each completed Faves sync to log every `faved` and `unfaved` event with timestamps, links watched users into Watch Feed, and adds an *Unfaves & Fave Log* tab with direction/event filters | `FavesPage` (*Unfaves & Fave Log* tab); `GET /fave_events`, `GET /faves`, `GET /status` (`fave_events_stats`) | `fave_events` table (`syncFaves` snapshot diff in `database.js`) |
| 17 | **Deleted/Edited Chat & Comment Retention (#20)** | Keeps original chat messages and topic comments in SQLite when removed or edited by another user/moderator (via push updates or missing-window sync), attaches `original_text` + `edit_history`, and displays small red `deleted` / expandable `edited` badges in UI | `MessageBubble`, `TopicCommentsModal`; `chat.js`, `comments.js`, `tracker.js`, `database.js` | `messages` & `comments` retention columns (`deleted`, `deleted_at`, `edited`, `edited_at`, `original_text`, `edit_history`) |
| 18 | **Private User Notes & Tags (#21)** | Attach local-only notes and custom tags (e.g. `alt account`, `met in X club`) to any user, edit them directly inside expandable `Users → History` cards or on `UserDetailPage`, search by note/tag, and filter by `Notes/Tags` | `UserHistoryCard`, `UsersPage`, `UserDetailPage`; `GET /users/note`, `POST /users/note`, `GET /users/history`, `GET /users`, `GET /user_detail` | `user_notes` table (`account_token`, `user_id`, `note`, `tags`, `updated_at`) |
| 19 | **Global Local Search (#22)** | Single offline search bar in Header & `/search` page querying across Users & Notes/Tags, Past Usernames, Past Bios, Topics (incl. Deleted), Comments (incl. Deleted/Edited), Archived Chat Messages, Watch History, Unfaves, and Notifications | `Header` quick search, `SearchPage` (`/search`); `GET /search?q=...` | Read-only SQLite `LIKE` across all tables via `database.js` (`globalSearch`) |
| 20 | **Topic Bookmarks / Saved Topics (#34)** | Save/bookmark any topic along with a full JSON snapshot of its topic card and current comments into a local `🔖 Saved` Feed tab so topics & comment snapshots never disappear (works offline & falls back to snapshot comments if cleared) | `TopicCard` (`Save`/`Saved` toggle), `FeedPage` (*Saved* tab), `TopicCommentsModal`; `POST /topics/bookmark`, `GET /topics?feed_type=saved`, `GET /comments` | `topic_bookmarks` table |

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
