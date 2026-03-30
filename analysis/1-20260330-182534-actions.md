# Actions Analysis (round-1 @ 20260330-182534)

- Total websocket envelopes: `176`
- Total request actions: `73`
- Unique request actions: `32`

## Unique Actions Grouped

### likely-profile-click-or-profile-refresh
- `paidfeatures.gifts.get_user_list` (`3` times)
- `paidfeatures.gifts.get_wishlist` (`3` times)
- `user.get_own_profile` (`3` times)

### likely-ui-click-event
- `analytics.event` (`2` times)

### likely-visitors-click
- `visitor.get_list_v2` (`2` times)

### navigation-state
- `navigation.topics_window` (`3` times)
- `navigation.update` (`11` times)

### server-push-content
- `feed.card.created` (`3` times)
- `feed.carousel.cards.removed` (`3` times)
- `feed.carousel.counter.updated` (`9` times)

### server-push-state
- `author.updated` (`2` times)
- `club.item.updated` (`2` times)
- `talk.request.counter_updated` (`3` times)
- `visitor.counter.updated` (`3` times)

### startup-auth
- `auth.login` (`1` times)

### startup-auto
- `ads.update_identifier` (`1` times)
- `appsflyer.update_id` (`1` times)
- `club.get_discovery_airs_list` (`1` times)
- `club.get_unified_clubs_list` (`1` times)
- `feed.carousel.load` (`1` times)
- `feed.get` (`1` times)
- `feed.personal.get` (`1` times)
- `geo.save_location` (`1` times)
- `moderation.get_reasons_list` (`1` times)
- `rocket.get_background_list` (`2` times)
- `talk.request.get_attached_gift` (`1` times)
- `talk.request.get_list` (`1` times)
- `user.mention.get_list` (`1` times)
- `user.update_permissions` (`1` times)
- `user.update_push_token` (`1` times)

### topic-window-interaction
- `club.subscribe_club_events` (`2` times)
- `feed.carousel.next` (`2` times)

## Action Details

### `ads.update_identifier`
- Classification: `startup-auto`
- Seen: `1`
- First index: `39`
- Last index: `39`
- First payload:
```json
{
  "_index": 39,
  "action": "ads.update_identifier",
  "content": {
    "identifier": "ba3673eb-61f0-49d4-9f3d-502ccb54e3ae",
    "is_tracking_enabled": true
  },
  "request_id": "ads.update_identifier_vT96yTarFUue",
  "type": "request"
}
```

### `analytics.event`
- Classification: `likely-ui-click-event`
- Seen: `2`
- First index: `147`
- Last index: `155`
- First payload:
```json
{
  "_index": 147,
  "action": "analytics.event",
  "content": {
    "attributes": [
      {
        "name": "scenario",
        "value": "visitors"
      }
    ],
    "category": "product_payment",
    "event": "payment_action",
    "value": "open_popup"
  },
  "request_id": "analytics.event_1ASOYOx9QaB8",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 155,
  "action": "analytics.event",
  "content": {
    "attributes": [
      {
        "name": "scenario",
        "value": "visitors"
      }
    ],
    "category": "product_payment",
    "event": "payment_action",
    "value": "close_popup"
  },
  "request_id": "analytics.event_LzRH4I0dpKXD",
  "type": "request"
}
```
- Note: There are more `analytics.event` payloads of the same kind between first and last.

### `appsflyer.update_id`
- Classification: `startup-auto`
- Seen: `1`
- First index: `9`
- Last index: `9`
- First payload:
```json
{
  "_index": 9,
  "action": "appsflyer.update_id",
  "content": {
    "appsflyer_id": "1773091691650-6770526336038568678"
  },
  "request_id": "appsflyer.update_id_PAR8uF8lCs8x",
  "type": "request"
}
```

### `auth.login`
- Classification: `startup-auth`
- Seen: `1`
- First index: `1`
- Last index: `1`
- First payload:
```json
{
  "_index": 1,
  "action": "auth.login",
  "content": {
    "auth_token": "9becefe6108c5c28026b1d770faddd741ddef4d8d49ea0d6156778b8fedc7036",
    "device_meta": {
      "_a4": "32d84b6d96fa6822",
      "_a5": "32d84b6d96fa6822",
      "_a6": "32d84b6d96fa6822",
      "_cpu_abi": "armeabi-v7a",
      "_cpu_abi2": "armeabi",
      "_current_wifi": {
        "mac_address": "02:00:00:00:00:00",
        "ssid": "<unknown ssid>"
      },
      "_d4": "3edaaca304f63109",
      "_d5": "3edaaca304f63109",
      "_d6": "3edaaca304f63109",
      "_display": "sdk_gphone_x86-userdebug 11 RSR1.240422.006 12134477 dev-keys",
      "_external_files_dir": "/storage/emulated/0/Android/data/com.wakie.android/files",
      "_f4": "60729536953c2d68fdd46f47eb9309e",
      "_f5": "efcbb04c9bfff1f280165f20e48d6325",
      "_f6": "efcbb04c9bfff1f280165f20e48d6325",
      "_g4": "3edaaca304f63109",
      "_g5": "3edaaca304f63109",
      "_g6": "3edaaca304f63109",
      "_h4": "7a4b104d1029b4319c53b08d2d6c9853",
      "_h5": "855cb06e5b288ba3d170fd9efdb44417",
      "_h6": "855cb06e5b288ba3d170fd9efdb44417",
      "_host": "r-a60501e1e68e289e-hm01",
      "_id": "RSR1.240422.006",
      "_installed_apps": [
        {
          "package": "com.google.android.networkstack.tethering"
        },
        {
          "name": "com.google.android.apps.youtube.app.YouTubeApplication",
          "package": "com.google.android.youtube"
        },
        {
          "package": "com.google.android.ext.services"
        },
        {
          "package": "com.android.providers.telephony"
        },
        {
          "package": "com.android.dynsystem"
        },
        {
          "name": "com.google.android.apps.gsa.binaries.velvet.app.VelvetRoot_Application",
          "package": "com.google.android.googlequicksearchbox"
        },
        {
          "package": "com.google.android.cellbroadcastservice"
        },
        {
          "package": "com.android.providers.calendar"
        },
        {
          "package": "com.android.providers.media"
        },
        {
          "package": "com.android.externalstorage"
        },
        {
          "package": "com.android.companiondevicemanager"
        },
        {
          "package": "com.android.mms.service"
        },
        {
          "package": "com.android.providers.downloads"
        },
        {
          "name": "com.google.android.apps.messaging.release.BugleRelease_Application",
          "package": "com.google.android.apps.messaging"
        },
        {
          "package": "com.android.theme.icon_pack.circular.themepicker"
        },
        {
          "name": "com.android.providers.media.MediaApplication",
          "package": "com.google.android.providers.media.module"
        },
        {
          "package": "com.android.timezone.updater"
        },
        {
          "package": "com.android.systemui.plugin.globalactions.wallet"
        },
        {
          "package": "com.android.providers.downloads.ui"
        },
        {
          "name": "com.android.vending.VendingApplication",
          "package": "com.android.vending"
        },
        {
          "package": "com.android.pacprocessor"
        },
        {
          "package": "com.android.simappdialog"
        },
        {
          "package": "com.android.certinstaller"
        },
        {
          "package": "com.android.carrierconfig"
        },
        {
          "package": "android"
        },
        {
          "name": "com.android.contacts.ContactsApplication",
          "package": "com.android.contacts"
        },
        {
          "name": "com.android.camera.app.CameraApp",
          "package": "com.android.camera2"
        },
        {
          "package": "com.android.egg"
        },
        {
          "package": "com.android.mtp"
        },
        {
          "name": "com.android.nfc.NfcApplication",
          "package": "com.android.nfc"
        },
        {
          "package": "com.android.ons"
        },
        {
          "package": "com.android.stk"
        },
        {
          "package": "com.android.backupconfirm"
        },
        {
          "name": "com.android.deskclock.DeskClockApplication",
          "package": "com.google.android.deskclock"
        },
        {
          "name": "com.google.android.gm.MailMigrationApplication",
          "package": "com.google.android.gm"
        },
        {
          "name": "com.android.permissioncontroller.PermissionControllerApplication",
          "package": "com.google.android.permissioncontroller"
        },
        {
          "name": "com.google.android.setupwizard.SetupWizardApplication",
          "package": "com.google.android.setupwizard"
        },
        {
          "package": "com.android.emulator.radio.config"
        },
        {
          "package": "com.android.providers.settings"
        },
        {
          "package": "com.android.sharedstoragebackup"
        },
        {
          "name": "com.android.se.SEApplication",
          "package": "com.android.se"
        },
        {
          "package": "com.android.inputdevices"
        },
        {
          "name": "com.google.android.apps.wellbeing.Wellbeing_Application",
          "package": "com.google.android.apps.wellbeing"
        },
        {
          "name": "com.google.android.apps.docs.drive.DriveApplication",
          "package": "com.google.android.apps.docs"
        },
        {
          "name": "com.google.android.apps.gmm.base.app.OemGoogleMapsApplication",
          "package": "com.google.android.apps.maps"
        },
        {
          "package": "com.android.internal.display.cutout.emulation.emu01"
        },
        {
          "name": "com.wakie.wakiex.presentation.App",
          "package": "com.wakie.android"
        },
        {
          "package": "com.google.android.markup"
        },
        {
          "package": "com.android.cellbroadcastreceiver"
        },
        {
          "name": "org.chromium.android_webview.nonembedded.WebViewApkApplication",
          "package": "com.google.android.webview"
        },
        {
          "package": "com.google.android.networkstack"
        },
        {
          "package": "com.android.server.telecom"
        },
        {
          "package": "com.android.theme.icon_pack.rounded.themepicker"
        },
        {
          "package": "com.android.keychain"
        },
        {
          "name": "com.android.service.ims.RcsServiceApp",
          "package": "com.android.service.ims"
        },
        {
          "name": "org.chromium.chrome.browser.ChromeApplication",
          "package": "com.android.chrome"
        },
        {
          "name": "com.android.dialer.binary.aosp.AospDialerApplication",
          "package": "com.android.dialer"
        },
        {
          "name": "com.android.packageinstaller.PackageInstallerApplication",
          "package": "com.google.android.packageinstaller"
        },
        {
          "name": "co.g.App",
          "package": "com.google.android.gms"
        },
        {
          "package": "com.google.android.gsf"
        },
        {
          "package": "com.google.android.overlay.permissioncontroller"
        },
        {
          "package": "com.google.android.overlay.emulatorconfig"
        },
        {
          "package": "com.android.calllogbackup"
        },
        {
          "package": "com.android.localtransport"
        },
        {
          "name": "com.google.android.apps.play.movies.mobile.MobileVideosApplication",
          "package": "com.google.android.videos"
        },
        {
          "package": "com.google.android.apps.nexuslauncher"
        },
        {
          "package": "com.android.carrierdefaultapp"
        },
        {
          "package": "com.android.proxyhandler"
        },
        {
          "name": "com.google.android.apps.photos.PhotosApplication",
          "package": "com.google.android.apps.photos"
        },
        {
          "name": "com.google.android.calendar.CalendarApplication",
          "package": "com.google.android.calendar"
        },
        {
          "package": "com.android.managedprovisioning"
        },
        {
          "package": "com.android.soundpicker"
        },
        {
          "name": "com.android.documentsui.DocumentsApplication",
          "package": "com.google.android.documentsui"
        },
        {
          "package": "com.android.emulator.multidisplay"
        },
        {
          "package": "com.android.service.ims.presence"
        },
        {
          "package": "com.android.wallpaper.livepicker"
        },
        {
          "name": "tech.httptoolkit.android.HttpToolkitApplication",
          "package": "tech.httptoolkit.android.v1"
        },
        {
          "package": "com.google.android.sdksetup"
        },
        {
          "name": "com.android.server.NetworkPermissionConfig",
          "package": "com.google.android.networkstack.permissionconfig"
        },
        {
          "package": "com.android.settings"
        },
        {
          "name": "com.google.android.apps.pixelmigrate.component.MigrateApplication",
          "package": "com.google.android.apps.pixelmigrate"
        },
        {
          "name": "com.google.android.projection.gearhead.GhApplication",
          "package": "com.google.android.projection.gearhead"
        },
        {
          "package": "com.android.vpndialogs"
        },
        {
          "name": "com.google.android.apps.wallpaper.picker.WallpapersApplication",
          "package": "com.google.android.apps.wallpaper"
        },
        {
          "name": "com.android.phone.PhoneApp",
          "package": "com.android.phone"
        },
        {
          "package": "com.android.shell"
        },
        {
          "package": "com.android.theme.icon_pack.filled.themepicker"
        },
        {
          "package": "com.android.wallpaperbackup"
        },
        {
          "package": "com.android.providers.blockednumber"
        },
        {
          "package": "com.android.providers.userdictionary"
        },
        {
          "package": "com.android.emergency"
        },
        {
          "package": "com.android.location.fused"
        },
        {
          "name": "com.android.systemui.SystemUIApplication",
          "package": "com.android.systemui"
        },
        {
          "name": "com.google.android.apps.youtube.music.application.YouTubeMusicApplication",
          "package": "com.google.android.apps.youtube.music"
        },
        {
          "package": "com.android.bluetoothmidiservice"
        },
        {
          "name": "cm.aptoide.pt.NotificationApplicationView",
          "package": "cm.aptoide.pt"
        },
        {
          "package": "com.android.traceur"
        },
        {
          "name": "com.android.cellbroadcastreceiver.CellBroadcastReceiverApp",
          "package": "com.google.android.cellbroadcastreceiver"
        },
        {
          "name": "com.android.bluetooth.btservice.AdapterApp",
          "package": "com.android.bluetooth"
        },
        {
          "package": "com.android.providers.contacts"
        },
        {
          "name": "com.google.android.apps.inputmethod.latin.ImeLatinApp",
          "package": "com.google.android.inputmethod.latin"
        },
        {
          "name": "com.google.android.apps.pixelmigrate.component.MigrateApplication",
          "package": "com.google.android.apps.restore"
        }
      ],
      "_internal_files_dir": "/data/user/0/com.wakie.android/files",
      "_m4": "315d04daee1583bbd8230b9218381cf562ca6280d666c9f4d78cac7fc3002f0d",
      "_m5": "315d04daee1583bbd8230b9218381cf562ca6280d666c9f4d78cac7fc3002f0d",
      "_m6": "315d04daee1583bbd8230b9218381cf562ca6280d666c9f4d78cac7fc3002f0d",
      "_osversion": "5.4.249-android11-2-00004-g212a7aaded26-ab10688362",
      "_product": "sdk_gphone_x86",
      "_release": "11",
      "_serial": "unknown",
      "_stored_wifi_list": [],
      "_unknown": "unknown",
      "_user": "android-build",
      "_wifi_list": [],
      "acoustic_echo_canceller_available": true,
      "brand": "google",
      "device": "generic_x86_arm",
      "fingerprint": "google/raven/raven:11/RSR1.240422.006/12134477:user/release-keys",
      "hardware": "ranchu",
      "manufacturer": "Google",
      "mobile_operator": "Android",
      "model": "sdk_gphone_x86",
      "session_id": "dWZWFuPeD22tHCBsD8LLsqbqs7jehJ6f"
    },
    "is_invisible": false,
    "is_return_paidfeatures": true,
    "is_return_profile": true,
    "is_saved_token": false,
    "mcc_country": "us",
    "now": "2026-03-30T18:14:27"
  },
  "request_id": "auth.login_H3RAjmhNeLUq",
  "type": "request"
}
```

### `author.updated`
- Classification: `server-push-state`
- Seen: `2`
- First index: `69`
- Last index: `81`
- First payload:
```json
{
  "_index": 69,
  "action": "author.updated",
  "content": {
    "id": "6668f0a7718ff2538703b903",
    "last_seen": null,
    "status": "offline"
  },
  "request_id": "20260330124435902395TDsT",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 81,
  "action": "author.updated",
  "content": {
    "id": "6668f0a7718ff2538703b903",
    "name": "potato delight",
    "status": "offline",
    "timezone": "+05:30"
  },
  "request_id": "202603301244394621991Au4",
  "type": "request"
}
```
- Note: There are more `author.updated` payloads of the same kind between first and last.

### `club.get_discovery_airs_list`
- Classification: `startup-auto`
- Seen: `1`
- First index: `35`
- Last index: `35`
- First payload:
```json
{
  "_index": 35,
  "action": "club.get_discovery_airs_list",
  "content": {
    "direction": "desc",
    "limit": 20
  },
  "request_id": "club.get_discovery_airs_list_Jf2NEZzAY2HG",
  "type": "request"
}
```

### `club.get_unified_clubs_list`
- Classification: `startup-auto`
- Seen: `1`
- First index: `36`
- Last index: `36`
- First payload:
```json
{
  "_index": 36,
  "action": "club.get_unified_clubs_list",
  "content": {
    "direction": "desc",
    "limit": 20
  },
  "request_id": "club.get_unified_clubs_list_Q2kyN87b4h5e",
  "type": "request"
}
```

### `club.item.updated`
- Classification: `server-push-state`
- Seen: `2`
- First index: `57`
- Last index: `67`
- First payload:
```json
{
  "_index": 57,
  "action": "club.item.updated",
  "content": {
    "air_participants": 2,
    "air_speakers": 2,
    "avatars": [
      "https://avatars.wak.ie/ptcosxkRllKtQC9vrDS1wObQGfLvcqyz/{size}.jpg",
      "https://avatars.wak.ie/xZd1ZGEPJXbBtWc1YUtDPvAW5zAUj6y8/{size}.jpg"
    ],
    "id": "69857be646c0cd1a02e7aab8",
    "is_air_started": true,
    "sort_order": 1,
    "updated": "2026-03-30T12:43:15Z"
  },
  "request_id": "20260330124431922049gzIH",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 67,
  "action": "club.item.updated",
  "content": {
    "air_participants": 5,
    "air_speakers": 2,
    "avatars": [
      "https://avatars.wak.ie/dDz4KjHLt8kMGMoBdiKvqSOGJqCd3izQ/{size}.jpg",
      "https://avatars.wak.ie/JypeLebGpM3sDPp43g8FabaeXHo4VhNN/{size}.jpg"
    ],
    "id": "69178a4d8bd6670c1123c321",
    "is_air_started": true,
    "sort_order": 1,
    "updated": "2026-03-30T10:12:12Z"
  },
  "request_id": "20260330124434919020wMmD",
  "type": "request"
}
```
- Note: There are more `club.item.updated` payloads of the same kind between first and last.

### `club.subscribe_club_events`
- Classification: `topic-window-interaction`
- Seen: `2`
- First index: `117`
- Last index: `157`
- First payload:
```json
{
  "_index": 117,
  "action": "club.subscribe_club_events",
  "content": {
    "club_ids": [
      "679155e49f239b002cd70bf4",
      "64f19db1718ff28d825d8952",
      "5d58dc3007919a62e8edc813",
      "687d25b49f889394e1c9982e",
      "69b53a1346c0cd2c67a8c949",
      "67cdc5411dab80f8ec3415a7",
      "67d4ee396cb5165686776e6a",
      "66fd8a25c1a1155e38639c0a",
      "68b71e5feef030ce98119481",
      "69178a4d8bd6670c1123c321"
    ]
  },
  "request_id": "club.subscribe_club_events_hZGtG7J1SdO3",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 157,
  "action": "club.subscribe_club_events",
  "content": {
    "club_ids": [
      "679155e49f239b002cd70bf4",
      "64f19db1718ff28d825d8952",
      "5d58dc3007919a62e8edc813",
      "687d25b49f889394e1c9982e",
      "69b53a1346c0cd2c67a8c949",
      "67cdc5411dab80f8ec3415a7",
      "67d4ee396cb5165686776e6a",
      "66fd8a25c1a1155e38639c0a",
      "68b71e5feef030ce98119481",
      "69178a4d8bd6670c1123c321"
    ]
  },
  "request_id": "club.subscribe_club_events_22tnNLCaiFB0",
  "type": "request"
}
```
- Note: There are more `club.subscribe_club_events` payloads of the same kind between first and last.

### `feed.card.created`
- Classification: `server-push-content`
- Seen: `3`
- First index: `63`
- Last index: `145`
- First payload:
```json
{
  "_index": 63,
  "action": "feed.card.created",
  "content": {
    "content": {
      "clubs": [
        {
          "air_participants": 9,
          "air_speakers": 6,
          "avatar": "https://club-avatars.wak.ie/c4REwxFF2ocXDiPmbaFce5IM6TnSsI7q/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/hUbK5nHzzpq1KkURlW8OdpxFX5ky7UXi/{size}.jpg",
            "https://avatars.wak.ie/InTERzooRleEjpINF9ToKjXD1k24YBR6/{size}.jpg",
            "https://avatars.wak.ie/EsDIXF7W3d5AjE3TP6urpUnqShpc0CKh/{size}.jpg",
            "https://avatars.wak.ie/A1wcZ8tkABwhmOS3jrsVIAwtg2MKwjiq/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2025-01-22T20:32:36Z",
          "description": "Welcome to Wakie Radio Station – the ultimate club for music lovers, singers, DJs, RJs, and anyone who enjoys fun, lively conversations! Whether you’re here to drop a beat, sing your heart out, host a show, or just vibe with good people, this is your stage. We believe in creating a positive, creative, and respectful space where everyone feels like family. That’s why we keep it real with a few simple rules: no abusive language, no nuisance talk, no fighting – just good vibes, great talent, and shared passion. So tune in, turn it up, and let’s make some unforgettable moments together! 🎤🎶📻",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "679155e49f239b002cd70bf4",
          "is_air_started": true,
          "language": {
            "code": "en",
            "is_special": false,
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "🦇S P Y G O D D E S S🦇",
          "promotion_target": null,
          "question": "Favourite singer ?",
          "rules": "We ask all our members to follow a few simple rules to maintain that positive environment:\n\nNo abusive language\n\nNo nuisance talk\n\nNo fighting or disruptive behavior\n\nWe’re all here to enjoy great music, talent, and shared passion, so let’s keep it respectful!\n\nPlease note: Any violation of these rules will lead to an immediate revoke of access.",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 608
          },
          "title": "📻 Radio Station ♡ - Tune in for Smile 😊",
          "type": "public",
          "updated": "2025-01-22T20:32:36Z",
          "url": "https://wakie.com/club/679155e49f239b002cd70bf4",
          "user_club": null
        },
        {
          "air_participants": 7,
          "air_speakers": 5,
          "avatar": "https://club-avatars.wak.ie/tI3bUmEqlrLJLWyfrEIx5E3SMW8HThVz/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/rCOA9FFOyUcf4jChhsZgQ8AujcggrasJ/{size}.jpg",
            "https://avatars.wak.ie/5XrOyoTW0nUcwknKCKtQ6HdW5ZZVD8n0/{size}.jpg",
            "https://avatars.wak.ie/3tjcGkmiDisiMbcMcbfEHwXspFEqe972/{size}.jpg",
            "https://avatars.wak.ie/oXIOKTJPxslCr9lNiVz4cp2HrE2Om8Kh/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2023-09-01T08:15:45Z",
          "description": "Aaiye aapka intezaar tha!\n\nNothing is coincidence.\nEvery soul you meet is written\nin your destiny to teach you, to heal you, or\nto love you!",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "64f19db1718ff28d825d8952",
          "is_air_started": true,
          "language": {
            "code": "en",
            "is_special": false,
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "Mini",
          "promotion_target": null,
          "question": "Aap yaha aaye kis liye?👀",
          "rules": "1.Be kind to everyone, you never know what they go through:) \n2.Ladai jhagda kam kre:)\n3.There are no more rules u have all the freedom in this club:)",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 964
          },
          "title": "Selectively Permeable🪬",
          "type": "public",
          "updated": "2023-09-01T08:15:45Z",
          "url": "https://wakie.com/club/64f19db1718ff28d825d8952",
          "user_club": null
        },
        {
          "air_participants": 7,
          "air_speakers": 3,
          "avatar": "https://club-avatars.wak.ie/AYg9WKPR58iZSsveRZYpeNth9IPMgJXJ/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/H9rMh0f0awBVMEbslFUCLEvdoZYY1JGA/{size}.jpg",
            "https://avatars.wak.ie/R7RlRkuLrTtJGTiFm95YYvoJTgeQSt3q/{size}.jpg",
            "https://avatars.wak.ie/jx2pR7Z2yvjHRGamkAkm7Mqnds6XSd9s/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2019-08-18T05:03:44Z",
          "description": "🏡 മലബാർ മല്ലൂസ് 🏡\n\nവാക്കി മലയാളം കൂട്ടായ്മയുടെ തറവാട് ❤️🏡.\n\nകൂട്ടുകാരെ,\nഇത് കുറച്ച് വർഷങ്ങൾക്ക് മുൻപ് തുടങ്ങിയ ക്ലബ്ബാണ്. അന്ന് മുതൽ ദാ ഇന്ന് വരെ സന്തോഷവും ചിരിയും വാർത്തമാനങ്ങളുമായി നമ്മൾ മുന്പോട്ട് തന്നെ പോകുകയാണ്. \n\nഇന്ന് വാക്കി സൗത്ത് ഇന്ത്യൻ കമ്മ്യൂണിറ്റിയിൽ തന്നെ ഏറ്റവും ആളുകൾ ഉള്ള വളരെ കുറച്ചു ക്ലബ്ബുകളിൽ ഒന്നായി നമ്മുടെ മലബാർ മല്ലൂസ്🎖️മാറാൻ കാരണമായത് നിങ്ങൾ ഓരോരുത്തവരുമാണ്❤️. എല്ലാവരോടും നന്ദി മാത്രം☺️.",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "5d58dc3007919a62e8edc813",
          "is_air_started": true,
          "language": {
            "code": "ml",
            "is_special": false,
            "title": "Malayalam",
            "title_en": "Malayalam",
            "title_orig": "മലയാളം"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "Amyz",
          "promotion_target": null,
          "question": "Ningalku malayalam ariyamo.??",
          "rules": "നിയമങ്ങൾ 📜\n---------------------------\n\nനമ്മൾ ഓരോരുത്തവരും ഇവിടെ വരുന്നത് യഥാർത്ഥ ജീവിതത്തിൽ നിന്നും ഒരു ഇടവേളക്ക് വേണ്ടിയാണ്. ഇവിടുന്ന് നമ്മുക്ക് കിട്ടേണ്ടത് സന്തോഷവും സമാധാനവുമായിരിക്കണം. അത് നിങ്ങൾക്ക് കിട്ടുന്നുണ്ടോ എന്നും മറ്റുള്ളവർക്ക് അത് നിങ്ങൾ കാരണം കിട്ടാതെ പോകുന്നുണ്ടോ എന്നും മാത്രം നോക്കുക🤗.",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 2927
          },
          "title": "ጠ | MALABAR MALLUZ 📯",
          "type": "public",
          "updated": "2019-08-18T05:03:44Z",
          "url": "https://wakie.com/club/5d58dc3007919a62e8edc813",
          "user_club": null
        },
        {
          "air_participants": 7,
          "air_speakers": 4,
          "avatar": "https://club-avatars.wak.ie/zpHPpxiaL56D61ZXjQ5CD6ZN0me1iWTC/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/1b4IQ09gwb8xUrnPwG6FKyv3OMp75gh3/{size}.jpg",
            "https://avatars.wak.ie/fn5c1JX2w63PJenfPJ2KQ3l17b91ZGVb/{size}.jpg",
            "https://avatars.wak.ie/iICJ9iYERLz3tiY0l42IzBHcuUxXFMiP/{size}.jpg",
            "https://avatars.wak.ie/PYGUIAt7JVpELabuku3ZQmmjIE3uBOiP/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2025-03-15T03:04:25Z",
          "description": "Please be respectful, patient, and inclusive — everyone is welcome here.\n\nLet the guftagu begin!",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "67d4ee396cb5165686776e6a",
          "is_air_started": true,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "Erum",
          "promotion_target": null,
          "question": "",
          "rules": "",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 76
          },
          "title": "Guftgu",
          "type": "public",
          "updated": "2025-03-15T03:04:25Z",
          "url": "https://wakie.com/club/67d4ee396cb5165686776e6a",
          "user_club": null
        },
        {
          "air_participants": 6,
          "air_speakers": 3,
          "avatar": "https://club-avatars.wak.ie/XyAeTp2A2b0q8k2HOboFjUQ13DjYItgB/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/QsZQMPqwW7FLSJ93V0vsckL2j1JK4SUb/{size}.jpg",
            "https://avatars.wak.ie/knPLqVANWZ6nrijX18mSKxKTi76xmhMF/{size}.jpg",
            "https://avatars.wak.ie/qCv80EzvGKiZuZQ5XJ3jCASNhGFBIexP/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2025-07-20T17:21:56Z",
          "description": "Gile shikve , aapsi ranjish sab club ke bahar chor ke ayein",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "687d25b49f889394e1c9982e",
          "is_air_started": true,
          "language": {
            "code": "en",
            "is_special": false,
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "Tuinton Qurantino 🎥",
          "promotion_target": null,
          "question": "Did you ever experience or hear any real Paranormal stuff?",
          "rules": "",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 395
          },
          "title": "FEAR FILES 2.0",
          "type": "public",
          "updated": "2025-07-20T17:21:56Z",
          "url": "https://wakie.com/club/687d25b49f889394e1c9982e",
          "user_club": null
        },
        {
          "air_participants": 6,
          "air_speakers": 3,
          "avatar": "https://club-avatars.wak.ie/wwLC5vVmrcZk6c3NuKZNvDCoNaYOphJY/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/QjBCvSPmwcXj56a1u9BYELiZA0IVFgFI/{size}.jpg",
            "https://avatars.wak.ie/6MBxiz9v0frHAPxDyxK1tQAzbnyeydjD/{size}.jpg",
            "https://avatars.wak.ie/4MT6eQu6uisTtAU3I5eHNonn8BSRvbmt/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2026-03-14T10:36:03Z",
          "description": "Welcome to Unfiltered Voices🎙️a small corner where people can simply be themselves.\n\nSometimes we all carry thoughts that we don’t say out loud… stories that stay inside us, feelings that don’t always find the right place. This club is meant to be that place. 🌙\n\nHere, you can speak freely, share your thoughts, your stories, your laughter, or even your silence. There is no pressure to be perfect and no need to filter what you feel. Just real voices and real conversations. 💫\n\nSome people come here to talk.\nSome come just to listen.\nAnd sometimes a stranger’s voice becomes a moment of comfort on an ordinary day.\n\nAll we ask is simple be kind, be respectful, and let everyone have their space to speak and be heard. 🤍\n\nSo, come in, sit for a while, take a breath…\nand let your unfiltered voice be part of this little gathering of stories and souls.\n\nBecause here, every voice matters. ✨❤️\n\nThe reason I have created this club is cause there are users who are willing to speak their hearts out to us but, they hardly get the opportunity to speak themselves, this place is gonna be open to all may you come with any type of voice you will be heard.\n\nUnfiltered Voices is built on respect, honesty, and meaningful human connection.",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "69b53a1346c0cd2c67a8c949",
          "is_air_started": true,
          "language": {
            "code": "en",
            "is_special": false,
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "Dev",
          "promotion_target": null,
          "question": "If someone listens to your voice here someday, what kind of feeling, thought, or reflection would you hope they walk away with ? 💫❤️",
          "rules": "Club Rules - Unfiltered Voices ❤️\n\nTo keep it safe, grounded, and respectful for everyone, please follow these simple but important rules:\n\n1.Respect Every Voice 🫱🏻‍🫲🏼\n\nEvery person here carries a story. Listen with patience and speak with respect.\n\n2.No Hate or Personal Attacks 🚫\n\nDiscrimination, harassment, bullying, or insulting anyone will not be tolerated.\n\n3.Let People Finish Their Thoughts 🎧\n\nWhen someone is speaking, allow them to complete their thoughts. Listening is just as important as speaking.\n\n4.No Toxic Drama ⚖️\n\nThis space is meant for thoughtful conversations, not unnecessary conflicts or negativity.\n\n5.Privacy Matters 🔒\n\nWhat people share here stays here. Respect the personal boundaries and stories of others.\n\n6.Kindness is the Minimum Standard 🤍\n\nDisagreements are natural, but kindness and maturity must always remain.\n\n7.Speak Freely, But Responsibly 🎙️\n\nThis is a place for unfiltered voices, but freedom of expression should never harm or disrespect others.\n\n8.Moderator Decisions Are Final 🛡️\n\nModerators help maintain the atmosphere of the club. Their decisions are respected.",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 114
          },
          "title": "🎭 Unfiltered Voices 🎙️",
          "type": "public",
          "updated": "2026-03-14T10:36:03Z",
          "url": "https://wakie.com/club/69b53a1346c0cd2c67a8c949",
          "user_club": null
        },
        {
          "air_participants": 6,
          "air_speakers": 6,
          "avatar": "https://club-avatars.wak.ie/oPQScqShc2b7M84CsMHmzMTRwlqTcNyN/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/3PxdQEKbSNaLO0jMq26CoGZ5l5SS9VcE/{size}.jpg",
            "https://avatars.wak.ie/SiFUqXH78fzeHils9wWKbNoBJeaO4icq/{size}.jpg",
            "https://avatars.wak.ie/VvEO8oS6pRDp74J6nuR7tyzpQZKQ8UdM/{size}.jpg",
            "https://avatars.wak.ie/5PNGLneoIILniyf38mzzEu2e0dkwEYN6/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2025-03-09T16:43:45Z",
          "description": "Welcome to the 𝑯𝑨𝑵𝑮𝑶𝑼𝑻 𝑯𝑼𝑩 ! 🎉\n\nA place where we don’t just chat — we vibe, sing, laugh, and let the chaos flow (peacefully, of course 😌).\n\nWe’re all here to interact and get the most out of each other —\nCelebrate talents, personalities, and yes, even that adorable pookieness you bring along! 🐾💫\n\nSo bring your quirks, drop your energy, and let’s make this space a full-on vibe fest.\nIt’s wild, it’s warm, it’s us. Let’s hang out, lift up, and shine together! 🌀💃",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "67cdc5411dab80f8ec3415a7",
          "is_air_started": true,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "ACE",
          "promotion_target": null,
          "question": "On a scale from ‘potato’ to ‘Einstein on Red Bull,’ how ready are you to bring chaotic brilliance to this club?",
          "rules": "",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 170
          },
          "title": "Hangout Hub",
          "type": "public",
          "updated": "2025-03-09T16:43:45Z",
          "url": "https://wakie.com/club/67cdc5411dab80f8ec3415a7",
          "user_club": null
        },
        {
          "air_participants": 5,
          "air_speakers": 2,
          "avatar": "https://club-avatars.wak.ie/SYfCMKNm86PkiQMXze6tvGHr1I4AiqcN/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/6IQwasu0Zq1E49bvCxkwSqchIkQcxgLF/{size}.jpg",
            "https://avatars.wak.ie/JTslSIgFp60M21iT9M7G6Dcnc6pQfreb/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2024-10-02T18:00:05Z",
          "description": "A cozy, uplifting corner of the Wakie World, where laughter flows freely and meets heart-to-heart conversations. Whether you’re here to share stories, seek advice, or just unwind with a smile, this is your space to be yourself.\n\nWe talk about everything under the sun, from lifestyle to career ambitions, mental health to fitness, love & relationships, self-care & self-love, and even those little life quirks we all experience.\n\nIf you’re here for deep discussions or light-hearted banter, sprinkled with humor and comfort; you’re in the right place, just genuine connection and good vibes.\n\nStep in, feel at home, and let’s make this space as warm and welcoming as you are!",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "66fd8a25c1a1155e38639c0a",
          "is_air_started": true,
          "language": {
            "code": "en",
            "is_special": false,
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "🆅🅴🅻🆅🅴🆃 🅳🆁🅴🅰🅼🆂✨",
          "promotion_target": null,
          "question": "Please finish this sentence:\nI deserve to be a member of 🆅🅰🅽🅸🆃🆈 because…",
          "rules": "“Sawaari Apne Sammaan Ki Khud Zimmedaar Hai”\n\n1. Club Calls can ONLY be started when the Leader or an Admin is around. It’s not a power thing, it’s a peace thing. Just to provide safe and sound time.\n\n2. Speak with respect, kindness, and empathy. We’re here to lift each other up.\n\n3. Share your humor, your quirks, and your joy, but be mindful to keep it light and considerate. We celebrate laughter, not offense.\n\n4. To keep the atmosphere calm and inclusive, we avoid political or religious conversations.\n\n5. Whether it’s mental health, love, or personal struggles, all topics are welcome with care. We’re here to listen, not judge.\n\t\n6. Raat Gayi, Baat Gayi: What’s shared or discussed stays in the moment, we don’t drag issues into the next conversation. Let go, move forward, and keep things fresh.\n\t\n7. While we encourage sharing, we also respect those who may wish to just listen and observe.",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 1764
          },
          "title": "VELVET’S 🆅🅰🅽🅸🆃🆈",
          "type": "public",
          "updated": "2024-10-02T18:00:05Z",
          "url": "https://wakie.com/club/66fd8a25c1a1155e38639c0a",
          "user_club": null
        },
        {
          "air_participants": 5,
          "air_speakers": 3,
          "avatar": "https://club-avatars.wak.ie/P1GFQYTIvHBbQ8oqA25WgJ95oGkHvvsq/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/6SER9DiQCHGwytsJ7Xwl21VuDyiJvxsb/{size}.jpg",
            "https://avatars.wak.ie/NJwfskFxjhmhP1axsw34Rs1IeZtheBkA/{size}.jpg",
            "https://avatars.wak.ie/KIAs49iLTwn55mlxfeZcgHK6fOmf0JFA/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2025-09-02T16:42:07Z",
          "description": "This club is a space for those moments when you're feeling unmotivated, a bit worn out, or simply looking for a chill vibe. Here, you'll find a mixed bag of content – from random thoughts and daily musings to interesting finds and whatever else catches our fancy. Join us as we embrace the laid-back side of life and share a little bit of everything. No judgment, just good vibes and a place to unwind. 🍫",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "68b71e5feef030ce98119481",
          "is_air_started": true,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "Banana Pudding",
          "promotion_target": null,
          "question": "What's your non-negotiable?",
          "rules": "- Be kind, be respectful\n- No spam, no hate\n- Follow the rules, have fun :)",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 83
          },
          "title": "*ZUGZWANG*",
          "type": "public",
          "updated": "2025-09-02T16:42:07Z",
          "url": "https://wakie.com/club/68b71e5feef030ce98119481",
          "user_club": null
        },
        {
          "air_participants": 4,
          "air_speakers": 1,
          "avatar": "https://club-avatars.wak.ie/EyA3GBDOpr816DP9ix76S67iCLciqolg/{size}.jpg",
          "avatars": [
            "https://avatars.wak.ie/JypeLebGpM3sDPp43g8FabaeXHo4VhNN/{size}.jpg"
          ],
          "can_be_promoted": null,
          "created": "2025-11-14T20:00:13Z",
          "description": "The central idea:\n\nDisclaimer: keep wakie gossips and controversies out! Least interested \n\nIn the toxic world of wakie.It is a little space provided for chilling, sharing thoughts and views and your talents.creativity could be the best way to break the ice here! This studio is the platform for socialising freely and where we meet the real side of you and me with anonymity. So share your stories and let's get the movie started🎟️",
          "highlight_chats": false,
          "highlight_topics": false,
          "id": "69178a4d8bd6670c1123c321",
          "is_air_started": true,
          "language": {
            "code": "en",
            "is_special": false,
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          "new_chats": 0,
          "new_topics": 0,
          "owner_name": "Social Lad❤️",
          "promotion_target": null,
          "question": "Are you ready to be a part of the studio and agree to follow the rules",
          "rules": "1. The golden rule is be real! Speak your heart out and don't shy away \n2. Don't abuse be nice to others because the motive is to accomodate thoughts of everybody.\n3. Show respect and do not demean anybody here\n4. Avoid toxic gossips, we don't want to know about other users from a third person and least interested in knowing wakie gossips \n5.Leader's decision is final",
          "sort_order": 1,
          "stats": {
            "favers": 0,
            "members": 267
          },
          "title": "Lad's studio🎥🛋️",
          "type": "public",
          "updated": "2025-11-14T20:00:13Z",
          "url": "https://wakie.com/club/69178a4d8bd6670c1123c321",
          "user_club": null
        }
      ]
    },
    "content_type": "club_airs_promo",
    "created": "2026-03-30T12:44:33Z",
    "id": "69ca7031a61437e4ba240da3",
    "insert": null,
    "is_insert_next": false,
    "is_pinned": false,
    "is_priority_sort": false,
    "position": 0
  },
  "request_id": "20260330124433112537HegF",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 145,
  "action": "feed.card.created",
  "content": {
    "content": {
      "allow_comment": "all",
      "allow_edit": "allow",
      "attachments": null,
      "author": {
        "age": null,
        "avatar": "https://avatars.wak.ie/9enkt50bg71PA0RPMJGCKUKdl3OEAHZr/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7628122,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "69805169a61437cb44edc8cc",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": true,
        "is_bot": false,
        "last_seen": "2026-03-30T12:34:16Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Sayan",
        "name_hidden": false,
        "rating": {
          "count": 9,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "online",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          {
            "code": "hi",
            "is_enabled": true,
            "level": "speak",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          }
        ]
      },
      "club": null,
      "comments": 0,
      "complaint": {
        "count": 0,
        "is_set": false
      },
      "created": "2026-03-30T12:44:43Z",
      "edited": false,
      "featuring": null,
      "id": "69ca7036eef030c5a921f2d1",
      "is_anon": false,
      "is_boosted": false,
      "language": {
        "code": "en",
        "is_special": false,
        "title": "English",
        "title_en": "English",
        "title_orig": "English"
      },
      "likes": {
        "avatars": {},
        "count": 0,
        "counters": {},
        "is_set": false,
        "reaction_type": null
      },
      "moderation": null,
      "preset_topic": null,
      "rocket": null,
      "title": "Anyone who likes stockings here ?",
      "type": "default",
      "user_topic": {
        "can_comment": true,
        "gift": null,
        "giver_call_is_allowed": false,
        "giver_wants_call": false,
        "id": "608727316d0ef37b19794c8d69ca7036eef030c5a921f2d1",
        "is_commented": false,
        "is_subscribed": false
      },
      "voice_mode": "allowed"
    },
    "content_type": "topic",
    "created": "2026-03-30T12:44:50Z",
    "id": "69ca7042d80b3431abd22c8d",
    "is_pinned": false,
    "position": 0
  },
  "request_id": "20260330124451540992199f",
  "type": "request"
}
```
- Note: There are more `feed.card.created` payloads of the same kind between first and last.

### `feed.carousel.cards.removed`
- Classification: `server-push-content`
- Seen: `3`
- First index: `20`
- Last index: `137`
- First payload:
```json
{
  "_index": 20,
  "action": "feed.carousel.cards.removed",
  "content": {
    "id": "69c9cd248bd667f6d50e5a2f",
    "is_force": false
  },
  "request_id": "20260330124429085214JEei",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 137,
  "action": "feed.carousel.cards.removed",
  "content": {
    "id": "6752309aee5258ad349eb6db",
    "is_force": false
  },
  "request_id": "20260330124450853308ccyL",
  "type": "request"
}
```
- Note: There are more `feed.carousel.cards.removed` payloads of the same kind between first and last.

### `feed.carousel.counter.updated`
- Classification: `server-push-content`
- Seen: `9`
- First index: `50`
- Last index: `175`
- First payload:
```json
{
  "_index": 50,
  "action": "feed.carousel.counter.updated",
  "content": {
    "counter": 1787
  },
  "request_id": "20260330124430714659hOKe",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 175,
  "action": "feed.carousel.counter.updated",
  "content": {
    "counter": 1797
  },
  "request_id": "20260330124455655613CUP4",
  "type": "request"
}
```
- Note: There are more `feed.carousel.counter.updated` payloads of the same kind between first and last.

### `feed.carousel.load`
- Classification: `startup-auto`
- Seen: `1`
- First index: `21`
- Last index: `21`
- First payload:
```json
{
  "_index": 21,
  "action": "feed.carousel.load",
  "content": {},
  "request_id": "feed.carousel.load_12RzLHJSCTSJ",
  "type": "request"
}
```

### `feed.carousel.next`
- Classification: `topic-window-interaction`
- Seen: `2`
- First index: `46`
- Last index: `56`
- First payload:
```json
{
  "_index": 46,
  "action": "feed.carousel.next",
  "content": {
    "content_id": "69ca702846c0cdb32803f615",
    "content_type": "topic",
    "reason": "card_removed"
  },
  "request_id": "feed.carousel.next_Aql68gH9XT61",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 56,
  "action": "feed.carousel.next",
  "content": {
    "content_id": "69ca702846c0cdb32803f615",
    "content_type": "topic",
    "reason": "card_removed"
  },
  "request_id": "feed.carousel.next_Ev7hSXyhxZE1",
  "type": "request"
}
```
- Note: There are more `feed.carousel.next` payloads of the same kind between first and last.

### `feed.get`
- Classification: `startup-auto`
- Seen: `1`
- First index: `26`
- Last index: `26`
- First payload:
```json
{
  "_index": 26,
  "action": "feed.get",
  "content": {
    "direction": "desc",
    "is_history": true,
    "limit": 20
  },
  "request_id": "feed.get_0UcFTPMalD99",
  "type": "request"
}
```

### `feed.personal.get`
- Classification: `startup-auto`
- Seen: `1`
- First index: `31`
- Last index: `31`
- First payload:
```json
{
  "_index": 31,
  "action": "feed.personal.get",
  "content": {
    "direction": "desc",
    "limit": 20
  },
  "request_id": "feed.personal.get_tKq8kHu7rdbi",
  "type": "request"
}
```

### `geo.save_location`
- Classification: `startup-auto`
- Seen: `1`
- First index: `8`
- Last index: `8`
- First payload:
```json
{
  "_index": 8,
  "action": "geo.save_location",
  "content": {
    "geolocation_access": false
  },
  "request_id": "geo.save_location_mK5ktO6i7jIJ",
  "type": "request"
}
```

### `moderation.get_reasons_list`
- Classification: `startup-auto`
- Seen: `1`
- First index: `6`
- Last index: `6`
- First payload:
```json
{
  "_index": 6,
  "action": "moderation.get_reasons_list",
  "content": {},
  "request_id": "moderation.get_reasons_list_1RCE8KTxC4DB",
  "type": "request"
}
```

### `navigation.topics_window`
- Classification: `navigation-state`
- Seen: `3`
- First index: `55`
- Last index: `158`
- First payload:
```json
{
  "_index": 55,
  "action": "navigation.topics_window",
  "content": {
    "is_top": true,
    "topic_ids": [
      "69ca6ad18b1e4e6d294d6625",
      "69ca7027a389bb2075e48da9",
      "69ca7025a114e76c19d15395",
      "69ca70219f8893d2359e962e",
      "69ca701f46c0cdb17e0a9032",
      "69ca701846c0cdb2d3a1a2ba"
    ],
    "users_ids": [
      "5f7208e8a8e8c531114b8378",
      "69c286538b1e4e3a5b16b971",
      "5cbd9aa707919a1b0c00bdac",
      "69ca6821a61437e4df99a6de",
      "672f2b62718ff2d10a009b92",
      "6668f0a7718ff2538703b903"
    ]
  },
  "request_id": "navigation.topics_window_R7iYuJ6VdEQQ",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 158,
  "action": "navigation.topics_window",
  "content": {
    "is_top": true,
    "topic_ids": [
      "69ca7036eef030c5a921f2d1",
      "69ca68d2537b7dc11c86ba1d",
      "69c8f789eef030c715386b2b",
      "69ca6ad18b1e4e6d294d6625",
      "69ca7027a389bb2075e48da9"
    ],
    "users_ids": [
      "69805169a61437cb44edc8cc",
      "6957e674a114e7340a2ecdd9",
      "69280b0e537b7dcd635ce106",
      "5f7208e8a8e8c531114b8378",
      "69c286538b1e4e3a5b16b971"
    ]
  },
  "request_id": "navigation.topics_window_thjUtzMFmUpE",
  "type": "request"
}
```
- Note: There are more `navigation.topics_window` payloads of the same kind between first and last.

### `navigation.update`
- Classification: `navigation-state`
- Seen: `11`
- First index: `13`
- Last index: `166`
- First payload:
```json
{
  "_index": 13,
  "action": "navigation.update",
  "content": {
    "stack": []
  },
  "request_id": "navigation.update_UYNp4H7kuXwl",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 166,
  "action": "navigation.update",
  "content": {
    "stack": [
      "profile"
    ]
  },
  "request_id": "navigation.update_vfZnM86c7OUR",
  "type": "request"
}
```
- Note: There are more `navigation.update` payloads of the same kind between first and last.

### `paidfeatures.gifts.get_user_list`
- Classification: `likely-profile-click-or-profile-refresh`
- Seen: `3`
- First index: `83`
- Last index: `160`
- First payload:
```json
{
  "_index": 83,
  "action": "paidfeatures.gifts.get_user_list",
  "content": {
    "user_id": "608727316d0ef37b19794c8d"
  },
  "request_id": "paidfeatures.gifts.get_user_list_pCRKM4oG61fA",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 160,
  "action": "paidfeatures.gifts.get_user_list",
  "content": {
    "user_id": "608727316d0ef37b19794c8d"
  },
  "request_id": "paidfeatures.gifts.get_user_list_xWx3zjDhmwy4",
  "type": "request"
}
```
- Note: There are more `paidfeatures.gifts.get_user_list` payloads of the same kind between first and last.

### `paidfeatures.gifts.get_wishlist`
- Classification: `likely-profile-click-or-profile-refresh`
- Seen: `3`
- First index: `86`
- Last index: `161`
- First payload:
```json
{
  "_index": 86,
  "action": "paidfeatures.gifts.get_wishlist",
  "content": {
    "user_id": "608727316d0ef37b19794c8d"
  },
  "request_id": "paidfeatures.gifts.get_wishlist_SbnlVfXrudwV",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 161,
  "action": "paidfeatures.gifts.get_wishlist",
  "content": {
    "user_id": "608727316d0ef37b19794c8d"
  },
  "request_id": "paidfeatures.gifts.get_wishlist_XIbUZ4rWHHci",
  "type": "request"
}
```
- Note: There are more `paidfeatures.gifts.get_wishlist` payloads of the same kind between first and last.

### `rocket.get_background_list`
- Classification: `startup-auto`
- Seen: `2`
- First index: `29`
- Last index: `34`
- First payload:
```json
{
  "_index": 29,
  "action": "rocket.get_background_list",
  "content": {},
  "request_id": "rocket.get_background_list_yrFk8yQ52cHh",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 34,
  "action": "rocket.get_background_list",
  "content": {},
  "request_id": "rocket.get_background_list_j35tcAdgqGaG",
  "type": "request"
}
```
- Note: There are more `rocket.get_background_list` payloads of the same kind between first and last.

### `talk.request.counter_updated`
- Classification: `server-push-state`
- Seen: `3`
- First index: `2`
- Last index: `79`
- First payload:
```json
{
  "_index": 2,
  "action": "talk.request.counter_updated",
  "content": {
    "counter": 0,
    "is_call_available": false,
    "is_exceeded": false,
    "title": "0",
    "user_id": "608727316d0ef37b19794c8d"
  },
  "request_id": "202603301244279635964oxA",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 79,
  "action": "talk.request.counter_updated",
  "content": {
    "counter": 0,
    "is_call_available": false,
    "is_exceeded": false,
    "title": "0",
    "user_id": "608727316d0ef37b19794c8d"
  },
  "request_id": "20260330124437970782cjNF",
  "type": "request"
}
```
- Note: There are more `talk.request.counter_updated` payloads of the same kind between first and last.

### `talk.request.get_attached_gift`
- Classification: `startup-auto`
- Seen: `1`
- First index: `19`
- Last index: `19`
- First payload:
```json
{
  "_index": 19,
  "action": "talk.request.get_attached_gift",
  "content": {},
  "request_id": "talk.request.get_attached_gift_hhzisNkD4YVm",
  "type": "request"
}
```

### `talk.request.get_list`
- Classification: `startup-auto`
- Seen: `1`
- First index: `23`
- Last index: `23`
- First payload:
```json
{
  "_index": 23,
  "action": "talk.request.get_list",
  "content": {},
  "request_id": "talk.request.get_list_n45r8b58D3kJ",
  "type": "request"
}
```

### `user.get_own_profile`
- Classification: `likely-profile-click-or-profile-refresh`
- Seen: `3`
- First index: `85`
- Last index: `159`
- First payload:
```json
{
  "_index": 85,
  "action": "user.get_own_profile",
  "content": {},
  "request_id": "user.get_own_profile_Eb1eh8BqF07l",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 159,
  "action": "user.get_own_profile",
  "content": {},
  "request_id": "user.get_own_profile_UdEnhxqqIWfQ",
  "type": "request"
}
```
- Note: There are more `user.get_own_profile` payloads of the same kind between first and last.

### `user.mention.get_list`
- Classification: `startup-auto`
- Seen: `1`
- First index: `7`
- Last index: `7`
- First payload:
```json
{
  "_index": 7,
  "action": "user.mention.get_list",
  "content": {},
  "request_id": "user.mention.get_list_WT2lE4Xq0TiT",
  "type": "request"
}
```

### `user.update_permissions`
- Classification: `startup-auto`
- Seen: `1`
- First index: `10`
- Last index: `10`
- First payload:
```json
{
  "_index": 10,
  "action": "user.update_permissions",
  "content": {
    "push": true,
    "push_details": {
      "importance": -1000
    }
  },
  "request_id": "user.update_permissions_PBA48obukxgk",
  "type": "request"
}
```

### `user.update_push_token`
- Classification: `startup-auto`
- Seen: `1`
- First index: `40`
- Last index: `40`
- First payload:
```json
{
  "_index": 40,
  "action": "user.update_push_token",
  "content": {
    "token": "eJSTuRjGR0W_Ec92QRs95N:APA91bExNa4oS_KYReR_muG9IBJBzB_UrTAFtDXuhyT3R9ShFABotuogyeYbS1LxebZlfDzhQ78ecp3UleXKI93gUKMNQH7pYN1yW7pR8uKZfZUwSgvqYUE"
  },
  "request_id": "user.update_push_token_fBWjXy1yBtYX",
  "type": "request"
}
```

### `visitor.counter.updated`
- Classification: `server-push-state`
- Seen: `3`
- First index: `93`
- Last index: `135`
- First payload:
```json
{
  "_index": 93,
  "action": "visitor.counter.updated",
  "content": {
    "avatars": [
      "https://avatars.wak.ie/hgXZbtdwmAnxgYxtLrUdzfhTlzHvKn3t/{size}.jpg",
      "https://avatars.wak.ie/DGXuqO3XFNo1LM1c6OPwRbxQzw3Jidwu/{size}.jpg",
      "https://avatars.wak.ie/AlxcFk3OVMopw3rinBc0NHEUAJukmBTD/{size}.jpg",
      "https://avatars.wak.ie/ORiYS4FHcRgJpmXOyFW8ZvYr8QQ1ho3l/{size}.jpg",
      "https://avatars.wak.ie/o658X1t6yKFQuJdMG6O1bwjLYxGc1u5K/{size}.jpg"
    ],
    "counter": 0,
    "total": 29457
  },
  "request_id": "202603301244408654581Rg8",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 135,
  "action": "visitor.counter.updated",
  "content": {
    "avatars": [
      "https://avatars.wak.ie/hgXZbtdwmAnxgYxtLrUdzfhTlzHvKn3t/{size}.jpg",
      "https://avatars.wak.ie/pB7JJdsVHL8RU4brzxGmIOmI0LPXJNhO/{size}.jpg",
      "https://avatars.wak.ie/ORiYS4FHcRgJpmXOyFW8ZvYr8QQ1ho3l/{size}.jpg",
      "https://avatars.wak.ie/k0aPZRTeUuIpmwJ9MqTdkFgWE5kWSmQW/{size}.jpg",
      "https://avatars.wak.ie/0sQjMR9dFmyUJIgaQdQjrjeIQ0E2Vbac/{size}.jpg"
    ],
    "counter": 0,
    "total": 29457
  },
  "request_id": "2026033012445032546283cb",
  "type": "request"
}
```
- Note: There are more `visitor.counter.updated` payloads of the same kind between first and last.

### `visitor.get_list_v2`
- Classification: `likely-visitors-click`
- Seen: `2`
- First index: `99`
- Last index: `133`
- First payload:
```json
{
  "_index": 99,
  "action": "visitor.get_list_v2",
  "content": {
    "direction": "desc",
    "is_reset_new_counter": true,
    "limit": 20
  },
  "request_id": "visitor.get_list_v2_PSGvwg3kJmar",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 133,
  "action": "visitor.get_list_v2",
  "content": {
    "direction": "desc",
    "is_reset_new_counter": true,
    "limit": 20
  },
  "request_id": "visitor.get_list_v2_wQTYzC7TAZ83",
  "type": "request"
}
```
- Note: There are more `visitor.get_list_v2` payloads of the same kind between first and last.
