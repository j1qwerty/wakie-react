# note 
our react app is in frida/temp folder, for all react app related work use this folder only and do not touch root folders 
to understand more use websocket already on app to get more info
do not test using built in browser or computer use unless needed and then ask me first if i did not mention it in prompt
use api and db and running apps status using commands to verify anything you want to verify on app
while working on any feature specifically tell me what you are working on 
work on any feature and then commit once done then move to next feature
also include my changes on the commits so always use git add . for adding files for staging

## original app has only limited features as following
1. live feed and fave feed showing topics ( all topics are text based ) users can like a topic, react to it with one of 5 emoji, users can also comment on topics and reply and react to comments
2. faves are like followers , we can fave users and they can fave us. when profile is private we can send fave request
3. users can chat in chats and can send images also , if a user has disabled chats or set it to only faves then only faves can message directly, if chat is locked then we can send compliments to get to chat. if we have prior chat history than we can chat anytime irrespective if chat is locked or not 
4. there are clubs where users can join a club and talk to each other multiple members can talk together

1. **Live Feed & Fave Feed:** Shows text-based topics where users can like, react with one of 5 emojis, comment, reply, and react to comments.
2. **Faves (Followers):** Works like a follow system where users can fave each other; if a profile is private, you have to send a fave request first.
3. **Private Chats & Compliments:** Users can send texts, voice messages, and images. If a user disables chats or sets them to faves-only, others can send a compliment to request a chat—unless there is already prior chat history, in which case they can message anytime.
4. **Clubs:** Interest-based communities where users can join group text chats and live group voice calls ("club airs") to talk or listen together, managed by club admins and moderators.
5. **1-on-1 Voice Calls:** Users can post a topic or send a "Let's talk" request from someone's profile to start a 1-on-1 voice call, complete with noise suppression and a minimized call window so you can keep browsing the app.
6. **Optional Video Calls & Filters:** Users can start a video call from a private chat or switch to video during a voice call (if both agree), with live filters and masks available.
7. **Carousel (Discovery):** A swipe-based discovery tool to browse active community members based on their profiles and topics.
8. **Profiles & Ratings:** Customizable profiles with nicknames, bios, and community ratings/call counts (which users can choose to hide in settings).
9. **Virtual Gifts, Stickers & Coins:** Users can purchase Wakie Coins to send stickers and virtual gifts to other users during chats or calls.
10. **Wakie Plus (Premium):** A paid subscription that unlocks profile badges, custom background colors, topic promotion for wider reach, profile visitor tracking, and easy access to past topics.
11. **Safety & Moderation:** Includes blocking, reporting (profiles, messages, topics, and clubs), mutual consent requirements for 1-on-1 calls, automated content filtering, and 24/7 moderation.

## feature to add to our app( check git status to know what to do , some are implemented and on some we are working on right now )

1. post topics , where i can post topics, and also delete topic options on the topics i posted ( for testing post one say "hi...." and then try deleting  it also , the deleted topics remain in database marked as deletedd with a red delete icon small on topics , while on live app its deleted 
2. notifications figure out all kinds of notifications
3. schedule posts , and shedule posts with import option with timestamps in json format (addon feature)
9. visitors hostory stored (addon feature)
4. for users track thier pics if any one changes pics load new one also and keep hostory of old pics also (for that user) so we can see hostory of pics for all users ( also option to clear image data in settings , here we can mark users to keep data as a saved list so we do not have to mark everytimne and we can edit list) (addon feature)
4.2 we are keeping track of user avatars and changes and keeping history of avatars , we also need to keep track of usernamees also and keep history of those as well
5. offline and online mode separate and work in sync like show data for things already there while syncing in bg and show some visual info on top right corner a dot blinking when doing this (addon feature)
6. for last seen show last seen info if available on users profile on visitnig their profile and if not then show our apps database info last seen but in different color so we know  (addon feature)
7. watch feed where we can mark users to watch and whenever any activity from them its shown on feed along with history ( addon feature ) to set users for watch show eye icon next to star icon under the dp , also keep history of watched users on watch page so even if we unwatch anyone we can still see their details of being watched along with date time watch started and ended (addon feature watch users )

8. my topics has load all button along with stop option similarly give same option with chats where it loads full chat (addon feature )
10. topic commnets and likes and emoji reactions ( there are 5 emojis with which anyone can react on topic , figure all those out, also comment under topics by eveeryone and comment myself , reply to any comment and who replied to which comment like proper comment interaction , we can also react to commments like the topics and also if its my topic then i have some extra options also inside the comment section to report , hide and kick , 
11. we also get small icon for sort filter to show and hide filters , on filters for toopics and feed we can sort by date and sort between two dates etc , by dafault select todays date for one input (add on feature )
12. on all pages like users and faves always show as much info about user as we can inlcuding last seen date and time . 
also on users page add tab for history where we see all relvant info about the user that is available without visiting their profile either from stored data or info we get as it is without visiting that user directly so this tab also has search and sort for various kinds of info and we track username history, image history , bio history also  and other stats show on big cards where only username and lastseen is shown on card and current dp , when we click on card it expands and show all other info  without actually visiting the user 
and on same card give refresh option that on click actually visits the user and updates the info 
13.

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
