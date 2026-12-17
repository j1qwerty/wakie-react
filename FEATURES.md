# WakeUp (Wakie Tracker) — Features (Core vs Addons)

> **Key rule:** **Faves** are a Wakie-native **CORE** feature. **Favorites (★)** are a local **ADDON** feature. They are stored separately and must never be mixed.  
> **Updated:** 2026-12-18 (audited against `front/src/` and `back/src/`; #13–#18 completed and live-verified). See [WS_FINDINGS.md](WS_FINDINGS.md) for full WebSocket protocol details and newly discovered actions.

---

## Master Feature Checklist

### Core & Requested Features (1–18)

| # | Feature | Type | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Post topics & delete own topics (deleted topics remain in DB with red deleted badge) | Core | **Done** | `topic.create` + `topic.remove`; kept locally with `deleted = 1`, `deleted_at` |
| 2 | Notifications (mentions, comments, quotes, comment likes, topic likes, unknown types) | Core | **Done** | `activity.get` + `activity.counter.updated`; `/notifications` inbox + Header/Sidebar unread badges |
| 3 | Scheduled posts with JSON timestamp import | Addon | **Done** | Local queue (`scheduled_posts`) + background worker calling `topic.create`; supports ISO & epoch timestamps |
| 4 | Track user avatars/history, editable keep-list, clear image data in Settings | Addon | **Done** | `avatar_history`, `avatar_keep_users`, local `avatars/` cache, `POST /clear_image_data` |
| 4.2 | Track username & bio changes with full history per user | Addon | **Done** | `username_history`, `bio_history`, `Renamed` filter, expandable `Users → History` cards, Watch feed tracking |
| 5 | Separate Offline/Online modes with background sync & blinking top-right sync dot | Addon | **Done** | Offline serves SQLite; Online keeps local data visible while syncing; Header blinking blue dot + active task tooltip |
| 6 | Source-aware user `last_seen` (Wakie green vs app DB amber) | Addon | **Done** | `UserDetailPage` & `UserCard` distinguish Wakie `last_seen` vs local DB `last_seen` |
| 7 | Watch feed (passive activity tracking without visiting profiles + session history) | Addon | **Done** | `Watch` view (`/watch`), `WatchEyeButton` next to star; tracks topics, comments, reactions, messages, pics, names, bios, status & last seen without calling `user.get_profile` |
| 8 | `⚡ Load All` + `Stop` for My Topics, Personal Feed, Chats list & Chat messages | Addon | **Done** | `FeedPage`, `ChatsPage`, `ChatDetailPage` via `POST /load_chats` & `POST /load_messages` (`wait: true`) |
| 9 | Full visitor history archive beyond latest 50 | Addon | **Done** | Paginated `visitor.get_list_v2` archive with `last_id` cursor; stores/searches all historical & locked visitors |
| 10 | Topic comments, 6 reactions (`thumbs_up` + 5 emojis), `quote` replies, comment reactions & moderation UI | Core | **Done** | `topic.comment.get_list_v2`, `topic.comment.create`, `like.set`/`like.remove`/`like.get_reactions`; `reportComment` now uses the real `topic.comment.complaint` (reason `'other'`, live-verified); `hideComment`/`kickTopicUser` moderation options on own topics |
| 11 | Collapsible sort & date-range filters (`Today` default) on Feed & User Topics | Addon | **Done** | Funnel toggle on `FeedPage` & `UserDetailPage` (`date_desc/asc`, likes, comments, date range, presets, `Deleted only`) |
| 12 | Enriched user metadata everywhere + `Users → History` expandable cards + explicit `↻ Refresh` | Addon | **Done** | `UserHistoryCard` shows DP, username, last seen collapsed; expands to full local histories/notes/heatmap without visiting; `↻ Refresh` explicitly fetches `user.get_profile` |
| 13 | Fave Requests & Own Privacy Settings Controls | Core | **Done** | Requests tab with accept/decline (`faves.confirm`/`faves.decline`), fave/unfave (`faves.add`/`faves.remove`), own privacy settings tab (`user.update`: private profile, chat lock, show-in-profile list), Wakie fave button on profiles |
| 14 | Compliments & Full Chat Mechanics | Core | **Done** | Real message composer (`chat.message.send`), delete own message, chat requests/compliments (`chat.request` + accept), delete/clear thread, chat-blocked users list, `chat.mark_read`, `chat.hide`, unread counts, image gallery, `Load All + Stop` |
| 15 | Clubs (Browse, Detail, Chats, Join/Leave, Airs, Moderation) | Core | **Done** | `ClubsPage` (`club.get_unified_clubs_list`), club detail + chats, member lists (`club.member.get_list`), join/leave (`club.member.request`/`remove`), live airs row (`get_discovery_airs_list` + `club.air.get`), club chat message reporting |
| 16 | Search & Discovery (Carousel + Offline Search) | Core / Addon | **Done** | Global Local Search (`SearchPage`), Discovery Carousel, talk requests, mention autocomplete (`user.mention.get_list`), faves search (`faves.find_faved`), `author.updated`/`feed.personal.card.created`/carousel push handling |
| 17 | Blocking & Reporting | Core | **Done** | `user.block`/`unblock` buttons, Wakie blocked-users card (`user.get_blocked_list`), chat-blocked card (`chat.get_blocked_list` + `chat.unblock`), local hidden-users feed filter (hide user's topics from feeds, Settings card), report topic/comment/profile/club-chat buttons using real actions (`topic.complaint`, `topic.comment.complaint`, `user.complaint` with `content_type`, `club.chat.complaint` with `message_id`) — all live-verified (reason must be `'other'`) |
| 18 | Virtual Gifts, Stickers, Coins & Badges | Core | **Done** | `GiftsCard` (received gifts + wishlist), full gift store: coins balance + 120-gift catalog (`paidfeatures.get`, `paidfeatures.gifts.get_list`), `SendGiftModal` with search/affordability gating + send (`paidfeatures.gifts.send`, live-verified), profile badges on cards. Stickers: no WS action exists (probed, see WS_FINDINGS) |

### V2 Power-User & Essential App Features (19–36)

| # | Feature | Type | Status | Notes |
| --- | --- | --- | --- | --- |
| 19 | Unfave & Relationship Tracker | Addon | **Done** | Diffs `received` & `sent` faves on each sync to log `faved`/`unfaved` events in `fave_events` + *Unfaves & Fave Log* tab |
| 20 | Deleted / Edited Chat & Comment Retention | Addon | **Done** | Keeps original text & `edit_history` in `messages` & `comments` with red `deleted` / expandable `edited` badges |
| 21 | Private User Notes & Tags | Addon | **Done** | Local-only notes & custom tags (`user_notes`) editable on `UserHistoryCard` & `UserDetailPage`, searchable & filterable |
| 22 | Global Local Search | Addon | **Done** | Header search bar + `/search` (`SearchPage`) querying across 9 categories in offline SQLite (`globalSearch`) |
| 23 | Keyword & Topic Alerts | Addon | **Done** | Custom keywords with color highlights, pause/resume, feed highlighting, `topic_url` links, and unread alert hits |
| 24 | Data Export & Database/Backup Manager | Addon | **Done** | `ExportPage` (JSON/CSV by date range) + `SettingsPage → Database & Backup` (`.db`/`.zip` export, backups, restore, import, create, hot-switch in Offline Mode) |
| 25 | Sync Queue & Rate-Limit Guard | Addon | **Done** | `SettingsPage`: pause/resume background workers, configurable min WS request interval (`rate_limit_ms`), pending count, and failed API log (`GET/POST /sync_queue`, `GET /api_failures`) |
| 26 | Edit Own Profile | Core | **Done** | Edit own `name` and `about` live via `user.update` (`POST /profile/update`); privacy settings tab with private-profile toggle, chat lock/faves-only, and show-in-profile allow-list (`user.update`), chat-blocked + Wakie blocked users management. Avatar upload requires a Wakie CDN endpoint not exposed over WS (not implementable client-side) |
| 27 | Chat Media Gallery | Addon | **Done** | `Messages` / `🖼️ Media` view toggle in both `ChatsPage` (global chat images) and `ChatDetailPage` (per-chat image grid with sender badge, pagination, zoom modal, download) |
| 28 | Drafts Auto-Save | Addon | **Done** | `useDraft` hook (`localStorage`) persists unfinished topic posts (`FeedPage`) and comments (`TopicCommentsModal`, `TopicDetailPage`) |
| 29 | Quick-Copy Actions | Addon | **Done** | `CopyButton` for User IDs, Chat IDs, Club IDs, usernames, topic text, and URLs across pages |
| 30 | Scroll-to-Top & Jump-to-Latest | Addon | **Done** | Floating `ScrollTopButton` & `JumpToLatestButton` across feeds, chats, users, visitors, notifications, search, and clubs |
| 31 | Storage & Cache Usage Breakdown | Addon | **Done** | `SettingsPage → Database & Backup` (`GET /storage_stats`): active DB size, avatars size/file count, backups, exports, total bytes, and per-table row counts |
| 32 | Session / Auth Status Indicator & Auto-Reconnect | Addon | **Done** | `tracker.getSessionStatus()` (`disconnected`/`connecting`/`authenticated`/`reconnecting`/`auth_invalid`/`gave_up`), exponential-backoff auto-reconnect (up to 15 attempts), Header status dot toggle |
| 33 | Global "Stealth Mode" Toggle | Addon | **Done** | Header & Settings master switch blocking automatic `user.get_profile`, clubs, faves, and user-topic WS calls unless explicitly refreshed (`force=1`) |
| 34 | Topic Bookmarks / Saved Topics | Addon | **Done** | Bookmark any topic + comments JSON snapshot (`topic_bookmarks`) into `Feed → 🔖 Saved` tab (works offline) |
| 35 | Online Pattern / Activity Heatmap | Addon | **Done** | `GET /activity_pattern` + `ActivityPattern` component on `UserDetailPage`, `UserHistoryCard`, `WatchPage` aggregating all observed UTC hour/weekday timestamps |
| 36 | Saved Filter Presets | Addon | **Done** | `useFilterPresets` + `FilterPresetChips` saving one-click filter combos on `FeedPage` and `UsersPage` |
| — | Rich Wakie Links & Mentioned Users + `/topic/:topicId` | Addon | **Done** | `RichText` parses `[label](https://wakie.com/topic/...)`, `[<user_id>@Name]`, and `wakie.com/user/...` into clickable in-app links with avatar chips; direct `TopicDetailPage` (`/topic/:topicId`) |
| — | Wakie Calls (1-on-1 Voice & Video Calls) | Core | **Pending** | Passive pushes (`user.directcall.status`, `user.directcall.updated`, `talk.request.counter_updated`) observed; WebRTC signaling & call actions not implemented |

---

## Core Features (Wakie Data & Tracking)

| # | Feature | What it does | Where it lives | Data source / storage |
| --- | --- | --- | --- | --- |
| 1 | **Global / Live Feed** | Shows global topics with live WS updates, pagination (`Load Older`), and full topic detail | `FeedPage`, `TopicDetailPage`; `GET /topics`, `/topic`; `POST /load_older` | WS `feed.get` + `feed.card.created` → `topics` (`feed_type = 'live'`) |
| 2 | **Personal Feed** | Topics from faved/followed users | `FeedPage` (Personal); `GET /topics?feed_type=personal` | WS `feed.personal.get` → `topics` (`feed_type = 'personal'`) |
| 3 | **My Topics** | Own topics with `Load All + Stop` paging | `FeedPage` (My Topics); `GET /topics?feed_type=my` | WS `feed.get_user_cards` → `topics` (`feed_type = 'my'`) |
| 4 | **Post & Delete Topics** | Compose topics (min 10 chars + language code) and delete own topics (tombstoned locally as `deleted = 1`) | `FeedPage`, `TopicCard`; `POST /topics/create`, `/topics/delete` | WS `topic.create`, `topic.remove`, `topic.removed` |
| 5 | **Comments, Quotes & Reactions** | Commenting, `quote` replies, 6 reaction types (`thumbs_up`, `red_heart`, `face_joy`, `face_open_mouth`, `face_cry`, `folded_hands`), reactor user lists, topic participants | `TopicCommentsModal`, `ReactionSummaryBar`, `TopicDetailPage`; `GET /comments`, `/topic_likes`, `/comment_likes`, `/topic_participants`; `POST /load_comments`, `/comments/create`, `/reactions/set`, `/load_likes` | WS `topic.comment.get_list_v2`, `topic.comment.create`, `like.set`, `like.remove`, `like.get_reactions`, `like.updated`, `topic.participants.updated` → `comments`, `topic_likes`, `like_users`, `topic_participants` |
| 6 | **Faves — Faved Me & I Faved** | Full paginated lists of people who faved you (`received`) and people you faved (`sent`), mutual flag, search | `FavesPage` (`/faves`); `GET /faves`, `POST /load_faves` | WS `faves.get_faved_list`, `faves.get_faves_list` → `faves` |
| 7 | **Users Directory & Public Profiles** | Searchable user directory + public profile details with `show` allow-list & `is_private` capability gating | `UsersPage`, `UserDetailPage` (`/users/:userId`); `GET /users`, `/user_detail`, `/user_profile`, `/user_profile/clubs`, `/user_profile/faves`, `/user_profile/topics` | WS `user.get_profile`, `club.get_user_profile_clubs_list`, `faves.*`, `feed.get_user_cards` → `users`, `user_profiles` |
| 8 | **Own Profile & Profile Edit** | Own profile info, Wakie stats, custom info blocks, visit count, live edit of `name` & `about` | `VisitorsPage`, `SettingsPage`; `GET /profile`, `POST /profile/update` | WS `user.get_own_profile`, `auth.login`, `user.update` → `self_profile` |
| 9 | **Visitors** | Full paginated visitor archive beyond latest 50 (identified + locked avatar-only visitors) | `VisitorsPage` (`/visitors`); `GET /visitors`, `POST /load_visitors`, `/visitors/mark_seen` | WS `visitor.get_list_v2` + `visitor.counter.updated` → `visitors` |
| 10 | **Chats & Messages** | Chat list + messages with `Load All + Stop`, unread badges, mark read (`chat.mark_read`), hide thread (`chat.hide`), image attachments | `ChatsPage`, `ChatDetailPage` (`/chats/:chatId`); `GET /chats`, `/chat_messages`, `/chat_images`; `POST /load_chats`, `/load_messages`, `/chat/mark_read`, `/chat/hide` | WS `chat.get_list`, `chat.message.get_list`, `chat.mark_read`, `chat.hide`, `chat.message.created`, `chat.updated`, `chat.counter.updated` → `chats`, `messages` |
| 11 | **Notifications Inbox** | Mentions, comments, quotes, topic/comment likes, unread badges | `NotificationsPage` (`/notifications`); `GET /notifications`, `POST /load_notifications` | WS `activity.get` + `activity.counter.updated` → `notifications` |
| 12 | **Clubs & Discovery Carousel** | Browse unified clubs, view club details & club chats, browse horizontal Discover carousel cards, view talk requests | `ClubsPage` (`/clubs`), `DiscoverPage` (`/discover` → `/clubs`); `GET /clubs`, `/club_detail`, `/carousel`, `/talk_requests`; `POST /carousel/next` | WS `club.get_unified_clubs_list`, `club.get`, `club.chat.get_list`, `feed.carousel.load`, `feed.carousel.next`, `talk.request.get_list` |
| 13 | **User Blocking & Gifts Display** | Block/unblock users on Wakie; view received gifts & wishlist on user profiles | `UserDetailPage`, `ChatDetailPage`, `GiftsCard`; `POST /user/block`, `/user/unblock`, `GET /gifts` | WS `user.block`, `user.unblock`, `paidfeatures.gifts.get_user_list`, `paidfeatures.gifts.get_wishlist` |
| 14 | **Multi-Account & Live WS Tracker** | Add/delete/switch accounts, auto-login, bulk/push acking, auto-reconnect, rate-limit guard, date-wise SQLite storage | `AccountsPage`, `Header`, `WakieTracker`; `GET /accounts`, `/active_account`, `/status`, `/config`; `POST /connect`, `/disconnect`, `/active_account`, `/accounts/add`, `/accounts/delete` | `app_accounts`, `settings`, `sync_state`, `back/src/tracker.js` |

---

## Addon Features (Local / Power-User)

| # | Feature | What it does | Where it lives | Storage / Endpoints |
| --- | --- | --- | --- | --- |
| 1 | **Favorites (★)** | Local manual bookmark on any user (`is_favorite`), independent of Wakie Faves | `FavoriteStarButton`, `UsersPage` | `users.is_favorite`, `users.favorite_manual`; `POST /users/favorite` |
| 2 | **Watch Feed** | Passive activity log (topics, comments, reactions, messages, pics, names, bios, status, last seen) + watch/unwatch session logs | `WatchPage`, `WatchEyeButton` | `watch_users`, `watch_sessions`, `watch_activities`; `/watch_users`, `/watch_status`, `/watch_feed`, `/watch_users/sync` |
| 3 | **Avatar, Username & Bio History + Keep-List** | Tracks all avatar versions, past usernames, and bio revisions; editable keep-list; clear unkept image cache | `UsersPage` (History tab), `UserHistoryCard`, `UserDetailPage`, `SettingsPage` | `avatar_history`, `username_history`, `bio_history`, `avatar_keep_users`; `/avatar_history`, `/username_history`, `/bio_history`, `/avatar_keep_list`, `/clear_image_data` |
| 4 | **Unfave & Relationship Tracker** | Logs every `faved` and `unfaved` diff across `sent` and `received` faves | `FavesPage` (*Unfaves & Fave Log* tab) | `fave_events`; `GET /fave_events` |
| 5 | **Deleted / Edited Retention** | Preserves deleted/edited chat messages and topic comments with `original_text` and `edit_history` | `MessageBubble`, `TopicCommentsModal` | `messages`, `comments` retention columns |
| 6 | **Private User Notes & Tags** | Local-only notes & custom tags per user | `UserHistoryCard`, `UserDetailPage`, `UsersPage` | `user_notes`; `GET/POST /users/note` |
| 7 | **Global Local Search** | Offline search across users, notes/tags, past names/bios, topics, comments, messages, watch history, fave events, notifications | `Header`, `SearchPage` (`/search`) | `GET /search?q=...` |
| 8 | **Topic Bookmarks & Keyword Alerts** | Bookmark topics with comment snapshots; define colored keyword alerts with unread hits & `topic_url` links | `FeedPage`, `TopicCard`, `TopicDetailPage` | `topic_bookmarks`, `keyword_alerts`, `keyword_alert_hits`; `/topics/bookmark`, `/keyword_alerts*` |
| 9 | **Scheduled Posts + JSON Import** | Schedule future posts manually or via JSON import; local scheduler publishes via `topic.create` when due | `ScheduledPage` (`/scheduled`), `FeedPage` | `scheduled_posts`; `/scheduled_posts*` |
| 10 | **Global Stealth Mode** | Master switch blocking live profile-visit WS calls unless explicitly refreshed (`force=1`) | `Header`, `SettingsPage`, `UserDetailPage` | `settings` (`stealth_mode`); `POST /stealth_mode` |
| 11 | **Activity Pattern Heatmap** | Hour-of-day + weekday activity histogram built from all stored timestamps for a user | `ActivityPattern` on `UserDetailPage`, `UserHistoryCard`, `WatchPage` | `GET /activity_pattern` |
| 12 | **Saved Filter Presets & Auto-Save Drafts** | Save reusable filter chips on Feed & Users; auto-save topic/comment drafts | `FilterPresetChips`, `useFilterPresets`, `useDraft` | Browser `localStorage` |
| 13 | **Chat Media Gallery & Image Viewer** | Global & per-chat image grids, zoom modal, and proxy downloader | `ChatsPage`, `ChatDetailPage`, `ImageModal` | `GET /chat_images`, `/download_image` |
| 14 | **Export, Storage Stats & DB Backup Manager** | Export JSON/CSV by date range; inspect disk/table usage; backup/restore/import/create/hot-switch `.db` & `.zip` bundles | `ExportPage`, `SettingsPage` (*Database & Backup* tab) | `back/exports/`, `back/databases/`, `back/backups/`; `/export`, `/storage_stats`, `/databases`, `/database/*` |
| 15 | **Sync Queue, Rate-Limit Guard & Developer WS Traffic** | Pause/resume background sync, throttle WS sends, inspect failed API calls, view live WS traffic | `SettingsPage`, `TrafficPanel` | `GET/POST /sync_queue`, `GET /api_failures`, `GET /traffic`, `POST /ws_probe` |

---

## Separation Matrix — Faves vs Favorites

| Aspect | Faves (CORE) | Favorites (ADDON) |
| --- | --- | --- |
| Origin | Wakie server (`faves.get_faves_list`, `faves.get_faved_list`) | Local app action (`POST /users/favorite`) |
| Direction | Two lists: people who faved me (`received`) and people I faved (`sent`) | Single flag per user (`is_favorite`) |
| Storage | `faves` table (`direction`, `fave_id`, `fave_created_at`, full profile snapshot) | `users.is_favorite` + `favorite_manual` |
| UI | `Faves` tab in Users + nav badge | ★ star buttons (`FavoriteStarButton`) + `★ Favorites` filter |
| Sync | Synced from WS on login or Refresh Faves | Never overwritten by fave sync |
