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
