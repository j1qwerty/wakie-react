# App Name - WakeUp
##(optional - ask user first if they did not specify for browser or computer use )
do not test using built in browser or computer use unless needed and then ask me first if i did not mention it in prompt
use api and db and running apps status using commands to verify anything you want to verify on app

## main note 
to understand more use websocket already on app to get more info
while working on any feature specifically tell me what you are working on 
work on any feature and then commit once done then move to next feature
also include my changes on the commits so always use git add . for adding files for staging

# original app has only limited features as following
1. [done] live feed and fave feed showing topics ( all topics are text based ) users can like a topic, react to it with one of 5 emoji, users can also comment on topics and reply and react to comments
2. [partial] faves are like followers , we can fave users and they can fave us. when profile is private we can send fave request
3. [partial] users can chat in chats and can send images also , if a user has disabled chats or set it to only faves then only faves can message directly, if chat is locked then we can send compliments to get to chat. if we have prior chat history than we can chat anytime irrespective if chat is locked or not 
4. [partial] there are clubs where users can join a club and talk to each other multiple members can talk together

1. [done] **Live Feed & Fave Feed:** Shows text-based topics where users can like, react with one of 5 emojis, comment, reply, and react to comments.
2. [partial] **Faves (Followers):** Works like a follow system where users can fave each other; if a profile is private, you have to send a fave request first.
3. [partial] **Private Chats & Compliments:** Users can send texts, voice messages, and images. If a user disables chats or sets them to faves-only, others can send a compliment to request a chat—unless there is already prior chat history, in which case they can message anytime.
4. [partial] **Clubs:** Interest-based communities where users can join group text chats and live group voice calls ("club airs") to talk or listen together, managed by club admins and moderators.
5. [pending] **1-on-1 Voice Calls:** Users can post a topic or send a "Let's talk" request from someone's profile to start a 1-on-1 voice call, complete with noise suppression and a minimized call window so you can keep browsing the app.
6. [pending] **Optional Video Calls & Filters:** Users can start a video call from a private chat or switch to video during a voice call (if both agree), with live filters and masks available.
7. [pending] **Carousel (Discovery):** A swipe-based discovery tool to browse active community members based on their profiles and topics.
8. [done] **Profiles & Ratings:** Customizable profiles with nicknames, bios, and community ratings/call counts (which users can choose to hide in settings).
9. [partial] **Virtual Gifts, Stickers & Coins:** Users can purchase Wakie Coins to send stickers and virtual gifts to other users during chats or calls.
10. [partial] **Wakie Plus (Premium):** A paid subscription that unlocks profile badges, custom background colors, topic promotion for wider reach, profile visitor tracking, and easy access to past topics.
11. [partial] **Safety & Moderation:** Includes blocking, reporting (profiles, messages, topics, and clubs), mutual consent requirements for 1-on-1 calls, automated content filtering, and 24/7 moderation.

## feature to add to our app( check git status to know what to do , some are implemented and on some we are working on right now )

1. [done] post topics , where i can post topics, and also delete topic options on the topics i posted ( for testing post one say "hi...." and then try deleting  it also , the deleted topics remain in database marked as deletedd with a red delete icon small on topics , while on live app its deleted 
2. [done] notifications figure out all kinds of notifications
3. [done] schedule posts , and shedule posts with import option with timestamps in json format (addon feature)
9. [done] visitors hostory stored (addon feature)
4. [done] for users track thier pics if any one changes pics load new one also and keep hostory of old pics also (for that user) so we can see hostory of pics for all users ( also option to clear image data in settings , here we can mark users to keep data as a saved list so we do not have to mark everytimne and we can edit list) (addon feature)
4.2 [done] we are keeping track of user avatars and changes and keeping history of avatars , we also need to keep track of usernamees also and keep history of those as well
5. [done] offline and online mode separate and work in sync like show data for things already there while syncing in bg and show some visual info on top right corner a dot blinking when doing this (addon feature)
6. [done] for last seen show last seen info if available on users profile on visitnig their profile and if not then show our apps database info last seen but in different color so we know  (addon feature)
7. [done] watch feed where we can mark users to watch and whenever any activity from them its shown on feed along with history ( addon feature ) to set users for watch show eye icon next to star icon under the dp , also keep history of watched users on watch page so even if we unwatch anyone we can still see their details of being watched along with date time watch started and ended (addon feature watch users )
make sure the watch users work without visiting thier profile 
and also shows history of people watched and unwatched and time and date and all data related to that watch 

8. [done] my topics has load all button along with stop option similarly give same option with chats where it loads full chat (addon feature )
10. [done] topic commnets and likes and emoji reactions ( there are 5 emojis with which anyone can react on topic , figure all those out, also comment under topics by eveeryone and comment myself , reply to any comment and who replied to which comment like proper comment interaction , we can also react to commments like the topics and also if its my topic then i have some extra options also inside the comment section to report , hide and kick , 
11. [done] we also get small icon for sort filter to show and hide filters , on filters for toopics and feed we can sort by date and sort between two dates etc , by dafault select todays date for one input (add on feature )
12. [done] on all pages like users and faves always show as much info about user as we can inlcuding last seen date and time . 
also on users page add tab for history where we see all relvant info about the user that is available without visiting their profile either from stored data or info we get as it is without visiting that user directly so this tab also has search and sort for various kinds of info and we track username history, image history , bio history also  and other stats show on big cards where only username and lastseen is shown on card and current dp , when we click on card it expands and show all other info  without actually visiting the user 
and on same card give refresh option that on click actually visits the user and updates the info 


13. [partial] Fave Requests & Privacy Controls: Accept/decline incoming fave requests, track outgoing pending requests, and toggle your own privacy settings (private profile, chat lock / faves-only).
14. [partial] Compliments & Chat Mechanics: Send compliments to locked chats, built-in image viewer/downloader, typing indicators, read receipts, unread badges, and muting/deleting threads.
15. [pending] Clubs (Text-Only): Browse and join clubs, group text chats, member lists, and club moderation tools (kick/ban/mute) if you're an admin or mod.
16. [partial] Search & Discovery: Search users (by username, bio, or ID), search live topics by keyword, and browse the Carousel/Explore feed.
17. [partial] Blocking & Reporting: Manage blocked users, hide specific users' topics from your feed, and report profiles, chats, or clubs.
18. [partial] Stickers, Gifts & Badges: Send/view stickers and virtual gifts in chats, and display profile badges (like Wakie Plus) on user cards.

Added V2 Power-User Addons
19. [done] Unfave & Relationship Tracker (Addon): Diff your faved-by list during background syncs to log who faved or unfaved you with timestamps.
20. [done] Deleted/Edited Chat & Comment Retention (Addon): Keep original messages and comments in your local DB with a small red "deleted" or "edited" badge if another user removes or changes them.
21. [done] Private User Notes & Tags (Addon): Attach local-only notes or tags (e.g., "alt account", "met in X club") to any user and display them on their expandable card.
22. [done] Global Local Search (Addon): One search bar to query everything in your offline DB—old usernames, past bios, archived chats, deleted topics, and watch history.
23. [done] Keyword & Topic Alerts (Addon): Set custom keywords to highlight or notify you whenever a matching topic hits the Live Feed.
24. [partial] Data Export & Backup/Restore (Addon): Export chats, user histories, or watch logs to JSON/CSV, plus full local DB backup and restore in Settings.
25. [pending] Sync Queue & Rate-Limit Guard (Addon): Pause/resume background jobs, throttle requests during "Load All" runs, and log failed API calls to avoid rate limits.

More Features & Simple Things You Might Have Missed
Simple / Essential App Basics
26. [pending] Edit Your Own Profile: Update your own avatar, nickname, bio, and account settings directly inside the app.
27. [done] Chat Media Gallery: A quick "Media" tab inside each chat to view all exchanged images in a grid without scrolling through the whole conversation.
28. [pending] Drafts Auto-Save: Automatically save unfinished topic posts or chat messages locally so you don't lose them if you switch tabs or go offline.
29. [pending] Quick-Copy Actions: One-click copy for User IDs, usernames, topic text, or direct links (super useful when debugging or searching your DB).
30. [pending] Scroll-to-Top & Jump-to-Unread: Simple floating buttons for long feeds and "Load All" chats so you don't have to manually scroll back.
31. [pending] Storage & Cache Usage Breakdown: In Settings (right next to your image-clearing tool), show how much disk space avatars, chat images, and the database are using.
32. [pending] Session / Auth Status Indicator: A clear indicator or auto-relogin handler if your Wakie auth token expires or the WebSocket disconnects, plus optional multi-account switching (handy for testing).

High-Value V2 Addons
33. [done] Global "Stealth Mode" Toggle (Addon): A master switch that blocks all live profile-visit API calls across the app—clicking any user anywhere only opens their local DB card unless you explicitly click the Refresh button.
34. [done] Topic Bookmarks / Saved Topics (Addon): Bookmark any topic (and snapshot its current comments) into a local "Saved" tab so it never gets lost in the feed.
35. [done] Online Pattern / Activity Heatmap (Addon): Since you're already logging last_seen timestamps in your DB, display a simple "Usually active between X–Y" summary on watched users' cards.
36. [done] Saved Filter Presets (Addon): Let you save your most-used filter combinations (e.g., "Deleted Topics Only", "Faves + Today") as one-click chips.

## fixes or updates
- [done] for keyword and topic alerts and bookmarks etc we need to store topic link also so we can directly click on it and go to that topic or any other way also to do this 
and also the users some time post users link or topic links in format [some text](topic or profile link) so on topics show those properly rendered and also on click open that topic or user profile , also if its user then on topic itself show user name and image mentioned from database if it exists


# android app later only when asked specifically ( note android app should not use exact UI as react app instead it should use latest mobile features for UI to make it better )
- offilne and online mode working perfectly
- notifications and set custom ringtone for various kinds of notifications or silent or hide those from app options for all kinds of notifications
- options to save more accounts with auth tokens etc in settings menu 
- schedule and all other types of data
- export and share all kinds of data 
- on mobile version once we load chats for anyone then only new chats are loaded when come online , old chats are loaded from database , priority on optimizing the app with databse and cache etc
- all data is stored on database 
- for users track thier pics if any one changes pics load new one also and keep hostory of old pics also (for that user) so we can see hostory of pics for all users ( also option to clear image data in settings , here we can mark users to keep data as a saved list so we do not have to mark everytimne and we can edit list) 
- optimize performance for the app
- the websocket packet data is only shown on settings developer tab 
- app wise tabs can be switched between with swiping left or right 
- add proper image gallery with thumbnails for optimisation for images 
- add a side bar to app also 
- once we have a lot of data then make sure that the app does not directly loads all of it all the time like all social media apps where search and other featuers work while not all data is loaded all the time , its loaded when needed
- for android app scrolling down on a feed loads more of the topics for that feed , while it automatically loads one batch of topics in bg in advance so when we scroll down it shows those and loads next batch on bg 
- make sure topics are loaded first from db if they exist and fetched from live server if needed so app works perfectly
- app has in settings offine and online mode toggle button


## android instructions 
CREATE THE APP IN THE mobile FOLDER AND ALSO WHEN APK IS GENERATED ADD IT TO APK FOLDER AND MAKE SURE IT GETS COMMITTED AND PUSHED ALSO , everytime a new apk is generated by default it should be replaced with new one and renamed 

## Additional Android-Native Features to Add

* **Per-Event Notification Channels (OS-Level):** Map every Wakie event (Watched User Activity, New Comment, Fave Request, Visitor, Compliment, Chat Message) to its own Android `NotificationChannel`. This lets Android natively handle custom ringtones, vibration patterns, silent delivery, or complete hiding per category.
* **Direct Reply from Notifications:** Reply to private chats or topic comments straight from the notification shade without opening the app (and without triggering a profile visit).
* **Swipe Gestures (Social Media UX):** Swipe right on a chat row to mark unread/mute, swipe left to archive/delete; swipe left/right on a topic card to bookmark or hide; double-tap to like.
* **Bottom Sheets for Everything:** Replace web modals with draggable Material 3 Bottom Sheets for expanded user cards, sort/date filters, emoji reaction pickers, and comment threads—keeping navigation thumb-friendly.
* **Biometric / PIN App Lock:** Optional fingerprint or face unlock on app launch (plus an option to hide message previews on the lock screen) since the app stores sensitive history, watch logs, and auth tokens.
* **Background `WorkManager` Engine:** Use Android's `WorkManager` to reliably fire scheduled JSON posts and run periodic Watch Feed checks even when the app is closed, respecting battery optimization.
* **Haptic Feedback:** Subtle tactile feedback on reactions, toggling Stealth Mode, long-pressing user cards, and pull-to-refresh.
* **Android Share Sheet & Deep Export:** Use the native Android Share Sheet to export chats, watch logs, or DB backups directly to Telegram, Drive, or local storage via the Storage Access Framework (SAF).

---

## Android App Conversion Blueprint (React → Mobile-Native)

Use this specification when building the Android app (recommended stack: **Kotlin + Jetpack Compose + Material 3**, or **React Native / Flutter** if cross-platform is preferred, though native Jetpack Compose gives the best performance for Room DB, Paging 3, and background WebSockets).

### 1. UI & Navigation Architecture (Social Media UX)

Do not mirror the desktop/React layout. Structure the app around thumb-zone ergonomics:

* **Ultra-Clean Top App Bar:**
* **Left:** Hamburger menu icon (opens the Sidebar/Navigation Drawer) + current screen title.
* **Right:** **Stealth Mode icon ONLY** (e.g., an eye-off/incognito icon that glows or changes color when active). Keep all other actions (filters, search, sync status) out of the top bar—place the blinking background-sync dot subtly next to the screen title or inside the drawer header.


* **Swipeable Main Tabs (`HorizontalPager` + Bottom Bar):**
* Link a bottom navigation bar with a horizontal swipeable pager so users can swipe left/right between core feeds: **Live Feed**, **Fave Feed**, **Watch Feed**, **Chats**, and **Users/History**.


* **Navigation Drawer (Sidebar):**
* Houses secondary views and quick toggles: Active Account Switcher, **Offline/Online Mode** quick toggle, Visitors History, Scheduled Posts, Saved/Bookmarked Topics, My Topics, and **Settings**.


* **Collapsible Filters & Expandable User Cards:**
* Place a small floating or inline filter chip bar under the top bar that expands a Bottom Sheet for date-range sorting (defaulting one input to today).
* User cards show only **Current DP, Username, and Last Seen** (color-coded by live vs. local DB). Tapping expands the card inline or opens a Bottom Sheet with full local history (usernames, bios, avatars, notes) **without** calling the profile-visit API. Include an explicit **Refresh** icon button inside the expanded view to force a live visit.



### 2. Offline-First Database & Performance Engine

Treat the local database (**Room / SQLite**) as the Single Source of Truth. The UI should **never** wait on the network to render.

| Module | Local-First & Performance Strategy |
| --- | --- |
| **Feeds & Infinite Scroll** | Use **Paging 3** (`RemoteMediator` + `PagingSource`). Load topics from Room first. Configure `prefetchDistance` so that as the user scrolls, **one full batch is pre-fetched in the background** before they hit the bottom. |
| **Delta-Sync Chats** | Once a chat is loaded, store all messages in Room with `last_synced_message_id` / timestamp. On reconnect, fetch **only newer messages** and append them. Older messages are paged purely from SQLite. |
| **Large Dataset Search** | Never load full tables into RAM. Use **SQLite FTS5 (Full-Text Search)** virtual tables to search across thousands of archived chats, old usernames, bios, and deleted topics in milliseconds. |
| **Offline / Online Toggle** | Master toggle in Settings (and Sidebar). When Offline, block all outbound HTTP/WebSocket calls cleanly and serve 100% from Room. When Online, show cached data immediately while syncing deltas in the background. |
| **Load All + Stop** | Run "Load All" (for My Topics / Chats) inside a cancellable Coroutine / Foreground Service with a rate-limit throttle (e.g., 1 request per 500ms) and a live **Stop** button. |

### 3. Media, Avatar History & Image Gallery

* **Thumbnail Pipeline:** When downloading avatars or chat images, save the full-resolution file to app-private storage and immediately generate a lightweight WebP thumbnail (e.g., 150×150px) for feeds, cards, and gallery grids.
* **Avatar Change Tracking:** Compare incoming avatar URLs/hashes against the user's latest stored record. If changed, download the new image, append it to `user_avatar_history`, and keep the old file intact.
* **Native Image Gallery:** Build a dedicated gallery screen (per user for avatar history, and per chat for shared media) using a lazy thumbnail grid (`LazyVerticalGrid`) with pinch-to-zoom, swipe-to-dismiss, and one-tap save/share.
* **Whitelist-Aware Cache Cleaner:** In Settings, display storage breakdown (Avatars, Chat Media, DB size). Provide a "Clear Image Data" action that purges all cached media **except** for users on a saved, editable **Keep-List**.

### 4. Settings, Multi-Account & Developer Tab

* **Accounts Manager:** Store multiple Wakie accounts (username, user ID, auth tokens, refresh tokens) encrypted via Android Keystore / `EncryptedSharedPreferences`. Switching accounts swaps the active auth header and scopes DB queries by `account_id`.
* **Notification Manager:** Dedicated Settings screen listing every Wakie notification type with per-item controls: *Custom Ringtone*, *Vibrate*, *Silent*, or *Hide completely*.
* **Data & Export:** Export individual chats, watch histories, scheduled post JSONs, or a full SQLite `.db` backup via Android's native file picker and Share Sheet.
* **Developer Tab (Hidden/Isolated in Settings):** Move all raw **WebSocket packet logs**, connection states, and API request/response inspectors here so they never clutter the main social UI. Include a pause/clear log toggle and JSON copy button.




# Task execution instructions
1. Track tasks
Before starting, create TASK_TRACKER.tmp.md in the working directory or an accessible temporary workspace. Resume an existing tracker for the same task. Never overwrite an unrelated tracker.

Copy these instructions to the top of the tracker.

List all tasks, requirements, constraints, priorities, dependencies and acceptance criteria.
Assign task IDs and statuses: Pending, In progress, Completed, Blocked, Verified.
Include implementation, review, testing, documentation and verification tasks as applicable.
Update the tracker immediately after each task, status change or discovery. Record changes, affected files, test results and blockers.
Read the tracker before each new task, after interruptions, context resets and agent handoffs.
Use a shared tracker when working with multiple agents.
2. Execute tasks
Inspect relevant code, documentation, dependencies, instructions and existing issues before making changes.
Preserve user changes and agreed requirements. Distinguish existing failures from new regressions.
Work in priority and dependency order. Complete, check and record each task before starting the next.
Add newly discovered required tasks to the tracker and execute them.
Continue until all in-scope tasks are verified or genuinely blocked.
Document blockers, attempt safe alternatives and continue independent tasks. Ask questions only when necessary.
Fix in-scope issues. Report unrelated improvements instead of expanding scope without approval.
Avoid unauthorized destructive actions, breaking changes, permission bypasses and secret exposure.
Follow project-specific instructions. Keep CI opt-in unless explicitly requested otherwise.
3. Record useful findings
Create or update USEFUL_FINDINGS.md whenever meaningful issues, risks or improvements are discovered, including:

Missing core features and workflow improvements.
UI/UX, accessibility, API, database and architecture improvements.
Bugs, security, privacy and data integrity issues.
Performance, scalability, reliability, maintainability and compatibility concerns.
Missing tests, documentation, backups, monitoring and deployment safeguards.
For each finding, record priority, location, evidence, impact, recommended solution and status (Fixed, Recommended, Blocked).

Distinguish confirmed issues from potential risks. Escalate serious risks promptly. Avoid unnecessary suggestions and never record secrets.

4. Verify everything again
After completing all tasks:

Reread the original requirements and tracker.
Revisit every task individually against its acceptance criteria.
Check for omissions, regressions, inconsistencies and unintended changes.
Run applicable functional, edge-case, integration, regression, build, lint, type, security, permission and UI checks. For non-code tasks, verify accuracy, completeness and consistency.
Add discovered issues to the tracker, fix them and repeat verification until all required checks pass or remaining blockers are documented.
Mark tasks Completed only after implementation and Verified only after successful checks. Never claim unperformed tests passed. Document failed or unavailable checks.

5. Final handoff
Report completed tasks, verification results, affected files, blockers, unresolved tasks, assumptions, decisions and useful findings. Include commit or PR references where applicable.

Link USEFUL_FINDINGS.md and highlight critical and high-priority findings. If there are no findings, state so without creating an empty file.

Retain the tracker until verification and handoff are complete. Do not commit it unless requested. Remove it only when no further work needs to resume and deletion is appropriate; otherwise retain it and report its location. Preserve the findings report.



## temp remove 
fetcth the repo again for new commits and changes and then 
1. my topics delete icon only and on top right and also on topics cards anywhere show the likes and reactions from users with avatar and username in the bottom row 
2. in notifications page remove all texts like 
Notifications
Wakie activity: mentions, comments, quotes and likes.

keep search and refresh button  rename Refresh from Wakie to refresh icon and cloud icon for server
keep these tabs only 
unread
All
Mention , Goto Topic Comment into single tab with disction which is topic or comment 
Comment , Comment like , Quote in one tab with distinction either different color icons etc
Topic like
Gifts Popup
 
 and for read and unread show different color bg or border so its clear 
 
 also app wise where ever we mention fetch from wakie or refresh from wakie then for wakie use cloud icon and for refresh or fetch use icons and combine two like fetch icon and cloud icon mean fetch from wakie 
 tabs , search bar and refresh button on same row 
 
 3. my topics has Syncing changed details (11845 left · 💬 251 · 👍 403) the featuer to load all my topics and comments and like and reactions , make it more comprehensive where we can pause and resume it and also it does not trigger automatically and not everytime things change we do not need to run it all the time , instead keep track of new topics and if those topics are loaded on feed or appear there then check if any of the numbers for comment or like or react changed then only get the details 
 
4. on feed some topics are boosted and they appear with custom bg color or bg pattern , indetify those topics features and for default boosted topic use a different bg color and for custom bg topics boosted just show the bg in that color from the name figire out which custome bg it is.
 
 
5. Next Pending / Partial Features in features for later.md

If you want to keep going, the remaining Core/Partial items there are #13 (Fave Requests & Privacy Controls), #14 (Chat sending / requests / delete thread), #15 (Clubs member lists / join & leave / live airs / club chat messages), #16 (Discovery & search), #17 (Blocked lists & complaint/report actions), #18 (Gifts store & sending), plus #25, #26, #28–#32 status checks/polish in features for later.md. Let me know which one to start next!

6. from this implement all the remaining features and also WS_FINDINGS.md and FEATURES.md and figure out all missing features of app and implement those also 
and verify all on browser yourself and update files if needed 
for task 6 focus and be more comprehensive and precise and make all work also try to optimise app more if possible.
