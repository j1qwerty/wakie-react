# note 
our react app is in frida/temp folder, for all react app related work use this folder only and do not touch root folders 
to understand more use websocket already on app to get more info
do not test using built in browser or computer use unless needed and then ask me first if i did not mention it in prompt
use api and db and running apps status using commands to verify anything you want to verify on app
while working on any feature specifically tell me what you are working on 
work on any feature and then commit once done then move to next feature
also include my changes on the commits so always use git add . for adding files for staging

## original app has only limited features as following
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
22. [inprogress] Global Local Search (Addon): One search bar to query everything in your offline DB—old usernames, past bios, archived chats, deleted topics, and watch history.
23. [pending] Keyword & Topic Alerts (Addon): Set custom keywords to highlight or notify you whenever a matching topic hits the Live Feed.
24. [partial] Data Export & Backup/Restore (Addon): Export chats, user histories, or watch logs to JSON/CSV, plus full local DB backup and restore in Settings.
25. [pending] Sync Queue & Rate-Limit Guard (Addon): Pause/resume background jobs, throttle requests during "Load All" runs, and log failed API calls to avoid rate limits.

More Features & Simple Things You Might Have Missed
Simple / Essential App Basics
26. [pending] Edit Your Own Profile: Update your own avatar, nickname, bio, and account settings directly inside the app.
27. [pending] Chat Media Gallery: A quick "Media" tab inside each chat to view all exchanged images in a grid without scrolling through the whole conversation.
28. [pending] Drafts Auto-Save: Automatically save unfinished topic posts or chat messages locally so you don't lose them if you switch tabs or go offline.
29. [pending] Quick-Copy Actions: One-click copy for User IDs, usernames, topic text, or direct links (super useful when debugging or searching your DB).
30. [pending] Scroll-to-Top & Jump-to-Unread: Simple floating buttons for long feeds and "Load All" chats so you don't have to manually scroll back.
31. [pending] Storage & Cache Usage Breakdown: In Settings (right next to your image-clearing tool), show how much disk space avatars, chat images, and the database are using.
32. [pending] Session / Auth Status Indicator: A clear indicator or auto-relogin handler if your Wakie auth token expires or the WebSocket disconnects, plus optional multi-account switching (handy for testing).

High-Value V2 Addons
33. [done] Global "Stealth Mode" Toggle (Addon): A master switch that blocks all live profile-visit API calls across the app—clicking any user anywhere only opens their local DB card unless you explicitly click the Refresh button.
34. [pending] Topic Bookmarks / Saved Topics (Addon): Bookmark any topic (and snapshot its current comments) into a local "Saved" tab so it never gets lost in the feed.
35. [pending] Online Pattern / Activity Heatmap (Addon): Since you're already logging last_seen timestamps in your DB, display a simple "Usually active between X–Y" summary on watched users' cards.
36. [pending] Saved Filter Presets (Addon): Let you save your most-used filter combinations (e.g., "Deleted Topics Only", "Faves + Today") as one-click chips.


## android app later only when asked specifically ( note android app should not use exact UI as react app instead it should use latest mobile features for UI to make it better )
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
