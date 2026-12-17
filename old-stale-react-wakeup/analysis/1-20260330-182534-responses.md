# Responses Analysis (round-1 @ 20260330-182534)

- Total responses: `73`
- Responses mapped to a request action: `73`
- Orphan responses (no request match): `0`

## Response Counts by Action

- `navigation.update`: `11` responses
- `feed.carousel.counter.updated`: `9` responses
- `feed.card.created`: `3` responses
- `feed.carousel.cards.removed`: `3` responses
- `navigation.topics_window`: `3` responses
- `paidfeatures.gifts.get_user_list`: `3` responses
- `paidfeatures.gifts.get_wishlist`: `3` responses
- `talk.request.counter_updated`: `3` responses
- `user.get_own_profile`: `3` responses
- `visitor.counter.updated`: `3` responses
- `analytics.event`: `2` responses
- `author.updated`: `2` responses
- `club.item.updated`: `2` responses
- `club.subscribe_club_events`: `2` responses
- `feed.carousel.next`: `2` responses
- `rocket.get_background_list`: `2` responses
- `visitor.get_list_v2`: `2` responses
- `ads.update_identifier`: `1` responses
- `appsflyer.update_id`: `1` responses
- `auth.login`: `1` responses
- `club.get_discovery_airs_list`: `1` responses
- `club.get_unified_clubs_list`: `1` responses
- `feed.carousel.load`: `1` responses
- `feed.get`: `1` responses
- `feed.personal.get`: `1` responses
- `geo.save_location`: `1` responses
- `moderation.get_reasons_list`: `1` responses
- `talk.request.get_attached_gift`: `1` responses
- `talk.request.get_list`: `1` responses
- `user.mention.get_list`: `1` responses
- `user.update_permissions`: `1` responses
- `user.update_push_token`: `1` responses

## Response Details

### `ads.update_identifier`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 39,
    "action": "ads.update_identifier",
    "content": {
      "identifier": "ba3673eb-61f0-49d4-9f3d-502ccb54e3ae",
      "is_tracking_enabled": true
    },
    "request_id": "ads.update_identifier_vT96yTarFUue",
    "type": "request"
  },
  "response": {
    "_index": 48,
    "content": null,
    "ok": true,
    "request_id": "ads.update_identifier_vT96yTarFUue",
    "type": "response"
  }
}
```

### `analytics.event`
- Total matched response pairs: `2`
- First request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 150,
    "content": null,
    "ok": true,
    "request_id": "analytics.event_1ASOYOx9QaB8",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 156,
    "content": null,
    "ok": true,
    "request_id": "analytics.event_LzRH4I0dpKXD",
    "type": "response"
  }
}
```
- Note: There are more `analytics.event` response pairs of the same kind between first and last.

### `appsflyer.update_id`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 9,
    "action": "appsflyer.update_id",
    "content": {
      "appsflyer_id": "1773091691650-6770526336038568678"
    },
    "request_id": "appsflyer.update_id_PAR8uF8lCs8x",
    "type": "request"
  },
  "response": {
    "_index": 16,
    "content": null,
    "ok": true,
    "request_id": "appsflyer.update_id_PAR8uF8lCs8x",
    "type": "response"
  }
}
```

### `auth.login`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 4,
    "content": {
      "ab": [
        "7528_hint_filter",
        "personal_feed",
        "founder_letter_hide_badge",
        "vibrate_on_purchase",
        "gift_multi_send_grid",
        "compliments_show_price",
        "feedback_button",
        "show_wish_gift_button",
        "minigame_onboarding_completed",
        "show_rate_screen_skip",
        "skip_calls_tutorial",
        "carousel_notify_mode",
        "show_promo_field",
        "allow_topic_boost",
        "carousel_card_profile",
        "carousel_allow_open_swipe",
        "directcall_video_available",
        "stop_asker_to_giver"
      ],
      "fields_required": [],
      "keepalive_timeout": 30,
      "paidfeatures": {
        "active_sub": null,
        "ai_bot_chat": {
          "features_keys": [
            "ai_bot_chat",
            "visitors",
            "profile_decor",
            "filter",
            "rollback",
            "swipes",
            "polls"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "disabled"
        },
        "ai_bot_photo": {
          "features_keys": [
            "ai_bot_photo",
            "visitors",
            "profile_decor",
            "filter",
            "rollback",
            "swipes",
            "polls"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "disabled"
        },
        "ai_bot_talk": {
          "current_amount": 0,
          "features_keys": [
            "gifts",
            "rockets"
          ],
          "increase_interval": 86400,
          "maximum_amount": 0,
          "offer_available_till": null,
          "products": [
            {
              "count": 3000,
              "product_code": "com.fugesia.wakie.coins_3000pcs_14.99"
            },
            {
              "count": 1000,
              "product_code": "com.fugesia.wakie.coins_1000pcs_7.99"
            },
            {
              "count": 400,
              "product_code": "com.fugesia.wakie.coins_400pcs_5.99"
            },
            {
              "count": 150,
              "product_code": "com.fugesia.wakie.coins_150pcs_4.99"
            }
          ],
          "selected_product": "com.fugesia.wakie.coins_3000pcs_14.99",
          "status": "disabled",
          "topup_cost": 15,
          "topup_items_count": 60,
          "will_available_at": "2026-03-31T12:44:28Z",
          "will_increase": 120
        },
        "available_rockets": [
          {
            "cost": 30,
            "time": 3600
          }
        ],
        "carousel_revert": {
          "features_keys": [
            "rollback",
            "filter",
            "swipes",
            "visitors",
            "profile_decor",
            "polls"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "payment_required"
        },
        "carousel_swipe": {
          "current_amount": 500,
          "features_keys": [
            "swipes",
            "filter",
            "rollback",
            "visitors",
            "profile_decor",
            "polls"
          ],
          "increase_interval": 7200,
          "maximum_amount": 500,
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "enabled",
          "topup_cost": 200,
          "topup_items_count": 1,
          "will_available_at": "2025-11-30T19:32:29Z",
          "will_increase": 100
        },
        "coins_balance": 0,
        "custom_background": {
          "features_keys": [
            "background",
            "filter",
            "profile_decor",
            "polls",
            "swipes",
            "rollback"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "payment_required"
        },
        "deeplink_offers": {
          "features_keys": [
            "visitors",
            "filter",
            "profile_decor",
            "polls",
            "rollback",
            "swipes"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "payment_required"
        },
        "deeplink_onetime_offers": {
          "features_keys": [
            "gifts",
            "rockets"
          ],
          "offer_available_till": null,
          "products": [
            {
              "count": 3000,
              "product_code": "com.fugesia.wakie.coins_3000pcs_14.99"
            },
            {
              "count": 1000,
              "product_code": "com.fugesia.wakie.coins_1000pcs_7.99"
            },
            {
              "count": 400,
              "product_code": "com.fugesia.wakie.coins_400pcs_5.99"
            },
            {
              "count": 150,
              "product_code": "com.fugesia.wakie.coins_150pcs_4.99"
            }
          ],
          "selected_product": "com.fugesia.wakie.coins_3000pcs_14.99",
          "status": "payment_required"
        },
        "extended_feed_filter": {
          "features_keys": [
            "filter",
            "visitors",
            "profile_decor",
            "rollback",
            "swipes",
            "polls"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "payment_required"
        },
        "features_list": {
          "ai_bot_chat": "Chat with Wakie Characters and receive exclusive photos from them with no limits",
          "ai_bot_photo": "Chat with Wakie Characters and receive exclusive photos from them with no limits",
          "ai_bot_talk": "Talk to hyper-realistic Wakie Characters and hear their emotions, just 15 coins a minute!",
          "background": "Be able to customize the background of your profile",
          "badge": "Ability to put or hide badge on your profile “Wakie is free because of me”",
          "filter": "Select people in Feed and Carousel by gender and country",
          "gifts": "Start a new chat or greet your friend with awesome Compliments! Price starts from 50 coins",
          "issen_english_tutor": "Talk with the AI English tutor anytime without any limits",
          "minigames": "Play voice games even if you reach the limit.",
          "polls": "Create topics with polls",
          "profile_decor": "Personalize your profile with photo shape, unique badges, and custom background",
          "requests": "Unlimited call requests",
          "rockets": "You need 30 coins to promote any topic on Wakie for all online users!",
          "rollback": "Bring back the latest card you skipped",
          "swipes": "Unlimited swipes in Carousel",
          "visitors": "See any user who will visit your profile",
          "visitors_coins": "Open any your profile visitor for {coins} coins. Forever."
        },
        "founder_letter": {
          "features_keys": [
            "rollback",
            "filter",
            "swipes",
            "visitors",
            "profile_decor",
            "polls"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "disabled"
        },
        "gift_request": {
          "features_keys": [
            "gifts",
            "rockets"
          ],
          "offer_available_till": null,
          "products": [
            {
              "count": 3000,
              "product_code": "com.fugesia.wakie.coins_3000pcs_14.99"
            },
            {
              "count": 1000,
              "product_code": "com.fugesia.wakie.coins_1000pcs_7.99"
            },
            {
              "count": 400,
              "product_code": "com.fugesia.wakie.coins_400pcs_5.99"
            },
            {
              "count": 150,
              "product_code": "com.fugesia.wakie.coins_150pcs_4.99"
            }
          ],
          "selected_product": "com.fugesia.wakie.coins_3000pcs_14.99",
          "status": "payment_required"
        },
        "gifts_urls": [
          "https://static.wak.ie/gifts/06/{size}.png",
          "https://static.wak.ie/gifts/01/{size}.png",
          "https://static.wak.ie/gifts/86/{size}.png",
          "https://static.wak.ie/gifts/41/{size}.png",
          "https://static.wak.ie/gifts/101/{size}.png",
          "https://static.wak.ie/gifts/167/{size}.png",
          "https://static.wak.ie/gifts/66/{size}.png",
          "https://static.wak.ie/gifts/16/{size}.png",
          "https://static.wak.ie/gifts/59/{size}.png",
          "https://static.wak.ie/gifts/54/{size}.png",
          "https://static.wak.ie/gifts/a2/{size}.png",
          "https://static.wak.ie/gifts/12/{size}.png"
        ],
        "hidden": {
          "features_keys": [
            "filter"
          ],
          "offer_available_till": null,
          "products": [
            {
              "product_code": "com.fugesia.wakie.plus_weekly_discount_4.99",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            },
            {
              "product_code": "com.fugesia.wakie.plus_6m_discount_29.99",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_monthly_9.99_03",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1M"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_6m_discount_29.99",
          "status": "disabled"
        },
        "is_accurate": null,
        "issen_english_tutor": {
          "features_keys": [
            "issen_english_tutor",
            "visitors",
            "profile_decor",
            "filter",
            "rollback",
            "swipes",
            "polls"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "disabled"
        },
        "lifetime_subscriptions": [
          "com.fugesia.wakie.plus_lifetime_99.99_01",
          "com.fugesia.wakie.plus_lifetime_discount_01"
        ],
        "limited_offer": {
          "features_keys": [
            "visitors",
            "filter",
            "profile_decor",
            "polls",
            "rollback",
            "swipes"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "disabled"
        },
        "limited_talk_requests": {
          "features_keys": [
            "requests"
          ],
          "offer_available_till": null,
          "products": [
            {
              "count": 3000,
              "product_code": "com.fugesia.wakie.coins_3000pcs_14.99"
            },
            {
              "count": 1000,
              "product_code": "com.fugesia.wakie.coins_1000pcs_7.99"
            },
            {
              "count": 400,
              "product_code": "com.fugesia.wakie.coins_400pcs_5.99"
            },
            {
              "count": 150,
              "product_code": "com.fugesia.wakie.coins_150pcs_4.99"
            }
          ],
          "selected_product": "com.fugesia.wakie.coins_3000pcs_14.99",
          "status": "enabled"
        },
        "minigames": {
          "current_amount": 30,
          "features_keys": [
            "minigames",
            "gifts"
          ],
          "increase_interval": 360,
          "maximum_amount": 30,
          "offer_available_till": null,
          "products": [
            {
              "count": 3000,
              "product_code": "com.fugesia.wakie.coins_3000pcs_14.99"
            },
            {
              "count": 1000,
              "product_code": "com.fugesia.wakie.coins_1000pcs_7.99"
            },
            {
              "count": 400,
              "product_code": "com.fugesia.wakie.coins_400pcs_5.99"
            },
            {
              "count": 150,
              "product_code": "com.fugesia.wakie.coins_150pcs_4.99"
            }
          ],
          "selected_product": "com.fugesia.wakie.coins_3000pcs_14.99",
          "status": "disabled",
          "topup_cost": 50,
          "topup_items_count": 1,
          "will_available_at": "2021-09-09T08:58:17Z",
          "will_increase": 1
        },
        "newbie_onboarding": {
          "features_keys": [
            "filter",
            "visitors",
            "profile_decor",
            "swipes",
            "polls",
            "rollback"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6m_39.99_3d_trial",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": true,
              "product_trial_days": 3,
              "subscription_period": "P6M"
            },
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "purchase_button_text": "Try {days} FREE and subscribe",
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "disabled"
        },
        "personal_gifts": {
          "features_keys": [
            "gifts",
            "rockets"
          ],
          "offer_available_till": null,
          "products": [
            {
              "count": 3000,
              "product_code": "com.fugesia.wakie.coins_3000pcs_14.99"
            },
            {
              "count": 1000,
              "product_code": "com.fugesia.wakie.coins_1000pcs_7.99"
            },
            {
              "count": 400,
              "product_code": "com.fugesia.wakie.coins_400pcs_5.99"
            },
            {
              "count": 150,
              "product_code": "com.fugesia.wakie.coins_150pcs_4.99"
            }
          ],
          "selected_product": "com.fugesia.wakie.coins_3000pcs_14.99",
          "status": "payment_required"
        },
        "polls": {
          "features_keys": [
            "polls",
            "visitors",
            "profile_decor",
            "filter",
            "rollback",
            "swipes"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "payment_required"
        },
        "pos_design_url": "https://wizdom.wakie.com/api/pos?design=annual_trial_only_tumbler&locale=en_US&version=8",
        "profile_avatars": [
          "https://avatars.wak.ie/zp0A0IKoXwtxBMb5MuuICxDS1uYSnDnk/{size}.jpg",
          "https://avatars.wak.ie/99AaGcGqyXenW9UIicV1zaMvpZCThTXC/{size}.jpg",
          "https://avatars.wak.ie/wer6xbILOwtdp3Fieqod5BqvHPAE16Pm/{size}.jpg",
          "https://avatars.wak.ie/hgXZbtdwmAnxgYxtLrUdzfhTlzHvKn3t/{size}.jpg",
          "https://avatars.wak.ie/iRsMvCyNY5V2ohtO8huml5DyZuH0NwXu/{size}.jpg"
        ],
        "profile_decor": {
          "features_keys": [
            "profile_decor",
            "visitors",
            "filter",
            "polls",
            "rollback",
            "swipes"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "payment_required"
        },
        "rockets": {
          "features_keys": [
            "rockets",
            "gifts"
          ],
          "offer_available_till": null,
          "products": [
            {
              "count": 3000,
              "product_code": "com.fugesia.wakie.coins_3000pcs_14.99"
            },
            {
              "count": 1000,
              "product_code": "com.fugesia.wakie.coins_1000pcs_7.99"
            },
            {
              "count": 400,
              "product_code": "com.fugesia.wakie.coins_400pcs_5.99"
            },
            {
              "count": 150,
              "product_code": "com.fugesia.wakie.coins_150pcs_4.99"
            }
          ],
          "selected_product": "com.fugesia.wakie.coins_3000pcs_14.99",
          "status": "payment_required"
        },
        "special_offer": {
          "features_keys": [
            "visitors",
            "filter",
            "profile_decor",
            "polls",
            "rollback",
            "swipes"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "disabled"
        },
        "talk_request": {
          "features_keys": [
            "rollback",
            "filter",
            "swipes",
            "visitors",
            "profile_decor",
            "polls"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "disabled"
        },
        "terms_url": "https://wakie.com/docs/terms_en",
        "visitor_open_cost": 20,
        "visitors": {
          "features_keys": [
            "visitors",
            "profile_decor",
            "filter",
            "polls",
            "rollback",
            "swipes"
          ],
          "offer_available_till": null,
          "products": [
            {
              "badge_text": "Best price",
              "badged_product_code": "com.fugesia.wakie.plus_6monthly_39.99_01",
              "product_code": "com.fugesia.wakie.plus_annually_99.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P6M"
            },
            {
              "product_code": "com.fugesia.wakie.plus_weekly_7.99_01",
              "product_is_trial": false,
              "product_trial_days": 0,
              "subscription_period": "P1W"
            }
          ],
          "selected_product": "com.fugesia.wakie.plus_annually_99.99_01",
          "status": "payment_required"
        },
        "visitors_coins": {
          "current_amount": 30,
          "features_keys": [
            "minigames",
            "gifts"
          ],
          "increase_interval": 360,
          "maximum_amount": 30,
          "offer_available_till": null,
          "products": [
            {
              "count": 3000,
              "product_code": "com.fugesia.wakie.coins_3000pcs_14.99"
            },
            {
              "count": 1000,
              "product_code": "com.fugesia.wakie.coins_1000pcs_7.99"
            },
            {
              "count": 400,
              "product_code": "com.fugesia.wakie.coins_400pcs_5.99"
            },
            {
              "count": 150,
              "product_code": "com.fugesia.wakie.coins_150pcs_4.99"
            }
          ],
          "selected_product": "com.fugesia.wakie.coins_3000pcs_14.99",
          "status": "disabled",
          "topup_cost": 50,
          "topup_items_count": 1,
          "will_available_at": "2021-09-09T08:58:17Z",
          "will_increase": 1
        }
      },
      "ping_timeout": 31,
      "profile": {
        "about": "",
        "age": 94,
        "avatar": "https://avatars.wak.ie/zp0A0IKoXwtxBMb5MuuICxDS1uYSnDnk/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 13740438,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "birthday": "1931-12-17",
        "company_role": "",
        "conf_relation_status": "want_to_talk",
        "conference_code": null,
        "contacts": [
          {
            "is_verified": true,
            "type": "phone",
            "value": "916394848987"
          },
          {
            "is_verified": true,
            "type": "email",
            "value": "du18ck@gmail.com"
          },
          {
            "is_verified": true,
            "type": "google",
            "value": "Orange Saturday"
          }
        ],
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "custom_info": [
          [
            {
              "t": "Sign up date",
              "v": "April 26, 2021"
            }
          ],
          [
            {
              "t": "Calls",
              "v": 351
            },
            {
              "t": "Topics",
              "v": 12305
            }
          ],
          [
            {
              "t": "Likes given",
              "v": 320177
            },
            {
              "t": "Likes received",
              "v": 153466
            }
          ],
          [
            {
              "t": "Comments given",
              "v": 93030
            },
            {
              "t": "Comments received",
              "v": 45987
            }
          ]
        ],
        "distance": {
          "distance": 0,
          "reason": null
        },
        "expertise": "",
        "gender": "male",
        "id": "608727316d0ef37b19794c8d",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_blocked": false,
        "is_boost_mode": false,
        "is_bot": false,
        "is_chat_allowed": true,
        "is_deleted": false,
        "is_muted": false,
        "is_perm_banned": false,
        "is_private": false,
        "last_boost_updated": "2024-07-03T15:48:26Z",
        "last_boosted_topic_id": "668572c5c1a1151114bbfc93",
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Fleeting Fling 🍹",
        "name_hidden": false,
        "params": {
          "ai_bot_request_url": "https://form.typeform.com/to/UBom69QH#u=608727316d0ef37b19794c8d",
          "allow_chat_available": true,
          "allow_edit_gender": false,
          "allow_edit_name_after": "2026-04-07T13:25:14Z",
          "antispam_enabled_available": true,
          "blocked_users": 3,
          "blocked_users_available": true,
          "carousel_queue_size": 100,
          "clubs_available": true,
          "community_guidelines_url": "https://wakie.zendesk.com/hc/articles/360037206993",
          "current_country": {
            "a2": "IN",
            "flag": "https://s3-us-west-1.amazonaws.com/wizdom-static/countries/flag_in_big.png",
            "title": "India"
          },
          "dark_mode_available": true,
          "directcall_available": true,
          "excluded_featured_friends": 0,
          "faq_url": "https://wakie.zendesk.com/hc/en-us/categories/360002429054",
          "filter_18_available": true,
          "hangup_disabled_timeout": 30,
          "is_minigame_first_ui": false,
          "log_delivery_format": "manual",
          "log_max_size_bytes": 10485760,
          "log_tags": [
            "calls",
            "ws",
            "calls-pjsip"
          ],
          "mastermind_guidelines_url": "https://wakie.zendesk.com/hc/en-us/articles/360037179754",
          "mod_apply_url": "https://form.typeform.com/to/MKgoXDIs#u=608727316d0ef37b19794c8d",
          "muted_users": 0,
          "show_in_profile_available": true,
          "topic_preselected_language": "en",
          "topics_countries_available": true
        },
        "rating": {
          "count": 6,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "settings": {
          "allow_chat": [
            "after_minigames"
          ],
          "antispam": true,
          "default_feed_speed": "normal",
          "default_topic_type": "text",
          "default_voice_mode": "disabled",
          "directcall": "allowed",
          "feed_filter": {
            "countries": {
              "is_planet_earth": true,
              "list": [],
              "select_type": "all"
            },
            "gender": "any",
            "rating": []
          },
          "gifts_hidden": false,
          "mention": "everyone",
          "private": false,
          "push_signal": "default",
          "show_18_topics": true,
          "show_actions": true,
          "show_in_profile": [
            "country",
            "age",
            "topics_list"
          ],
          "show_location_to_others": true,
          "show_online": "nobody",
          "startup_screen": "feed",
          "topics_countries": {
            "excepts": [],
            "only": {
              "a2": "IN",
              "title": "India"
            },
            "selected": "none"
          },
          "wakie_is_free_because_of_me": null
        },
        "shape": null,
        "show": [
          "country",
          "age",
          "topics_list"
        ],
        "stats": {
          "clubs": 2,
          "faved": 841,
          "faves": 20,
          "profile_clubs": 0,
          "talks": 8,
          "topics": 12305,
          "topics_answered": 6,
          "topics_requested": 12493
        },
        "status": "offline",
        "tags": [],
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          {
            "code": "co",
            "is_enabled": true,
            "level": "rw",
            "title": "Corsican",
            "title_en": "Corsican",
            "title_orig": "corsu, lingua corsa"
          }
        ],
        "will_be_deleted": false
      },
      "talk_request_expire": 24,
      "user_id": "608727316d0ef37b19794c8d",
      "voip_token": "c8597781cb6d5b4a4f735c1b"
    },
    "ok": true,
    "request_id": "auth.login_H3RAjmhNeLUq",
    "type": "response"
  }
}
```

### `author.updated`
- Total matched response pairs: `2`
- First request/response:
```json
{
  "request": {
    "_index": 69,
    "action": "author.updated",
    "content": {
      "id": "6668f0a7718ff2538703b903",
      "last_seen": null,
      "status": "offline"
    },
    "request_id": "20260330124435902395TDsT",
    "type": "request"
  },
  "response": {
    "_index": 70,
    "content": {},
    "ok": true,
    "request_id": "20260330124435902395TDsT",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 82,
    "content": {},
    "ok": true,
    "request_id": "202603301244394621991Au4",
    "type": "response"
  }
}
```
- Note: There are more `author.updated` response pairs of the same kind between first and last.

### `club.get_discovery_airs_list`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 35,
    "action": "club.get_discovery_airs_list",
    "content": {
      "direction": "desc",
      "limit": 20
    },
    "request_id": "club.get_discovery_airs_list_Jf2NEZzAY2HG",
    "type": "request"
  },
  "response": {
    "_index": 45,
    "content": [
      {
        "air_participants": 10,
        "air_speakers": 7,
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
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/2OvcF3hhk2S3Qjk8jZdPwmJFo9DzJjMe/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/T4pPQLJVZ2adVBMCG2PtCDfe2lllAJJv/{size}.jpg",
          "https://avatars.wak.ie/XGMlQVEK8Cqdul87h3Gc8VsaKhrBGTot/{size}.jpg",
          "https://avatars.wak.ie/XlEdXQGbKakOAkbiTbFLaFUuqcJORbuW/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2025-10-17T08:31:37Z",
        "description": "Welcome to \"The Lounge\" , where minds meet and ideas flow! Our club is a sanctuary for thoughtful, intellectual, and happy conversations. We foster a culture of respect, empathy, and open-mindedness, where members can engage in meaningful discussions, share insights, and connect with like-minded individuals.\n\nThis club is a judgment-free zone, where diverse perspectives are celebrated and every voice is heard.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "68f1fee99f8893166de6621c",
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
        "owner_name": "🩵▒▒░░🩵ᑢᗩᓰᘻ🩵░░▒▒🩵",
        "promotion_target": null,
        "question": "Club Rules follow cheyyumenkl mathram request idu..., ll accept.",
        "rules": "* A Few Ground Rules\n\n- Treat all members with respect and kindness, regardless of differences in opinion or background.\n- Keep conversations civil and constructive, avoiding personal attacks or inflammatory language.\n- Share your thoughts and ideas, but also listen actively and respond thoughtfully.\n- Keep your language courteous and respectful, avoiding profanity or explicit content.\n- Report any concerns or issues to our leader and admins, who will address them promptly and fairly.\n\nLet's come together to create a vibrant community of curious minds, where ideas flourish and friendships grow!",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 36
        },
        "title": "The Lounge",
        "type": "public",
        "updated": "2025-10-17T08:31:37Z",
        "url": "https://wakie.com/club/68f1fee99f8893166de6621c",
        "user_club": null
      },
      {
        "air_participants": 4,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/ZIDAWv8ZcfWJ9ldTs6z0ICwnJ2dMaYXF/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/k6WCqMyRkxx9QWPCKMRq4Ba83MktxYoD/{size}.jpg",
          "https://avatars.wak.ie/p9GGU1xX6ePzfF3NMYKr9UCdpuc3dd26/{size}.jpg",
          "https://avatars.wak.ie/lkOrxqtFiRKrWf6Kf6BQI1oPKkjDeKJK/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2026-03-09T08:45:34Z",
        "description": "🔥⃝🕊️আ𝗕ΐ𝗥🔥⃝🕊️\n⟣⃟⸻༎আঁড্ডাঁখাঁনাঁ☕🎶🎸🎤",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69ae88ae537b7dbe086c40cd",
        "is_air_started": true,
        "language": {
          "code": "bn",
          "is_special": false,
          "title": "Bengali, Bangla",
          "title_en": "Bengali, Bangla",
          "title_orig": "বাংলা"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "🎸᭄𝐀𝐁𝐈𝐑 🎸",
        "promotion_target": null,
        "question": "^^^আমাদের আঁড্ডাঁখাঁনাঁতে সবাইকে আমন্ত্রণ রইলো |🙏🏻😊^^^",
        "rules": "1/ আড্ডা হলো মনের মাঝে জোনাকির আলো, হাজার ঝড়েও নিভবে নাক মন যে হবে ভালো✌🏻🥰।\n2/ আড্ডাতেই তৈরি করা হয়, যেখানে হাসি এবং কথোপকথন অবাধে প্রবাহিত হয়৷ 😊👥💬 !",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 111
        },
        "title": "⟣⃟⸻༎আঁড্ডাঁখাঁনাঁ☕🎶🎤🎸",
        "type": "public",
        "updated": "2026-03-09T08:45:34Z",
        "url": "https://wakie.com/club/69ae88ae537b7dbe086c40cd",
        "user_club": null
      },
      {
        "air_participants": 4,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/Smqf9BD23vuvbtsHrtvj2tsIeq1VuGVg/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/TyPB7m3e0Hsb4IXnp0Vd77tytgILwwwD/{size}.jpg",
          "https://avatars.wak.ie/VpIRXHzavC757wvYYMP1WWKJdRu75hdm/{size}.jpg",
          "https://avatars.wak.ie/3sia0fHFk5qkjts0rKuVKszIV9Q7cv5l/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2026-03-20T16:03:01Z",
        "description": "The Democratic Republican Doctrine (DRD) is an elite, intellectual society dedicated to exploring and strengthening the principles of democracy, governance, and civic philosophy. Rooted in the idea that power ultimately belongs to the people, the club operates as a forum for deep discussion, strategic thinking, and ideological development.\n\n{At its core, DRD blends three pillars} :\n\nDemocracy — the voice and will of the people\nRepublic — structured governance and accountability\nDoctrine — a shared system of principles and ideas that guide decision making\n\nThe club brings together individuals who are interested in politics, governance, law, philosophy, and societal systems. Members engage in structured debates, analytical discussions, and collaborative thinking to better understand how societies function and evolve.\n\nThe identity of DRD is symbolized by its black and gold emblem, featuring a triangle representing unity of principles, the scales of justice for balance and fairness, and an eye symbolizing awareness and insight. The design reflects the club’s values of clarity, discipline, and intellectual depth.\n\nDRD is not just a discussion group it is a think tank of ideas, a place where concepts are examined critically, and where members aim to shape a more informed and conscious approach to governance and society.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69bd6fb58b1e4e34588886b0",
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
        "owner_name": "⇄ ◃◃ II ▹▹ ↻",
        "promotion_target": null,
        "question": "What does it mean to you that power belongs to the people, and how should that power be protected from misuse?",
        "rules": "The Democratic Republican Doctrine Code of Conduct. \n\n1. Principle of Respect: All members must engage with respect, discipline, and intellectual honesty.\nPersonal attacks, discrimination, or disrespect toward any member are strictly prohibited.\n\n2. Freedom of Thought: Members are encouraged to express independent ideas and perspectives.\nHowever, all arguments must be reasoned, evidence-based, and logically presented.\n\n3. Confidentiality: All internal discussions, proceedings, and identities (if applicable) are to be treated as confidential.\n(What is shared within DRD remains within DRD) \n\n4. Intellectual Integrity: Members must avoid - \nFalse information\nMisleading arguments\nPlagiarism or misrepresentation\nTruth and clarity are the foundation of the doctrine.\n\n5. Order in Discussion: One voice at a time\nNo interruption during formal debates\nDecisions and discussions follow structured procedures. \n\n6. Democratic Process: All major decisions are made through fair voting or consensus.\nEvery member has a voice, but decisions must reflect collective reasoning.\n\n7. Responsibility of Membership: Members are expected to\nAct with integrity in and outside the club\nContribute meaningfully to discussions\nUphold the values of DRD at all times. \n\n8. Equality of Voice: No member holds absolute authority in discussion. All voices carry weight, regardless of rank or status.\n\n9. Ethical Conduct: Any actions that harm the reputation, unity, or principles of DRD are prohibited.\nThe club stands for justice, fairness, and accountability.\n\n10. Symbolic Discipline: Members are expected to respect the symbols of DRD (Δ, ⚖️, 👁️), representing:\nUnity\nJustice\nAwareness\n\n11. Growth & Learning: The purpose of DRD is intellectual and ideological growth. Members must remain open to new ideas and continuous learning.\n\n12. Final Principle: All actions must align with the guiding Doctrine - Power through the people, governed by reason, and bound by principle.\n\nMotto §\n“From the People, Through Reason, For the Future.”",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 40
        },
        "title": "The Democratic Republican Doctrine 📑☢️",
        "type": "public",
        "updated": "2026-03-20T16:03:01Z",
        "url": "https://wakie.com/club/69bd6fb58b1e4e34588886b0",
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
      },
      {
        "air_participants": 4,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/a0OeNd6KVx9ZayUMhwkmY6alINSvYqDK/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/U7oCTlF7fccdTIl9fhKFzv9QVZ2DfNkR/{size}.jpg",
          "https://avatars.wak.ie/69BK2t0fd6BydlFNCycDul7a1HOlpvnp/{size}.jpg",
          "https://avatars.wak.ie/T1mRIboBps9fSzfg31EN45j0EJSOS4yg/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2022-04-17T14:30:47Z",
        "description": "🎙️🅂🄸🄽🄶 ᴼᵁᵀ🎙️\n\"गाना आए या ना आए गाना चाहिए\" \n𝒲𝒽ℯ𝓉𝒽ℯ𝓇 𝓎ℴ𝓊'𝓇ℯ 𝒶 𝓃ℴ𝓋𝒾𝒸ℯ ℴ𝓇 𝒶𝓃 ℯ𝓍𝓅ℯ𝓇𝒾ℯ𝓃𝒸ℯ𝒹 𝓈𝒾𝓃ℊℯ𝓇, ℴ𝓊𝓇 𝒸𝓁𝓊𝒷 𝓂ℯ𝓂𝒷ℯ𝓇𝓈 𝓌𝒾𝓁𝓁 𝒽ℯ𝓁𝓅 𝓎ℴ𝓊 𝒷ℴℴ𝓈𝓉 𝓎ℴ𝓊𝓇 𝒸ℴ𝓃𝒻𝒾𝒹ℯ𝓃𝒸ℯ.\n\n🇩 🇪 🇸 🇨 🇷 🇮 🇵 🇹 🇮 🇴 🇳 \n----------------------------------------------------------\n🅂🄸🄽🄶 ᴼᵁᵀ C̶L̶U̶B̶  ⁱˢ ⁿᵒᵗ ʲᵘˢᵗ ᵃᵇᵒᵘᵗ ˢⁱⁿᵍⁱⁿᵍ, ⁱᵗ'ˢ ᵃᵇᵒᵘᵗ ᵇᵘⁱˡᵈⁱⁿᵍ ˡᵃˢᵗⁱⁿᵍ ᶠʳⁱᵉⁿᵈˢʰⁱᵖˢ. ˢʰᵃʳᵉ ʸᵒᵘʳ ˡᵒᵛᵉ ᶠᵒʳ ᵐᵘˢⁱᶜ ʷⁱᵗʰ ˡⁱᵏᵉ⁻ᵐⁱⁿᵈᵉᵈ ⁱⁿᵈⁱᵛⁱᵈᵘᵃˡˢ, ᶜʳᵉᵃᵗᵉ ᵇᵉᵃᵘᵗⁱᶠᵘˡ ᵐᵉᵐᵒʳⁱᵉˢ, ᵃⁿᵈ ᵉˣᵖᵉʳⁱᵉⁿᶜᵉ ᵗʰᵉ ⁱⁿᶜʳᵉᵈⁱᵇˡᵉ ᵇᵒⁿᵈ ᵗʰᵃᵗ ᵐᵘˢⁱᶜ ᶜᵃⁿ ᶜʳᵉᵃᵗᵉ.\n\n🌿𝒫ℯ𝒶𝒸ℯ𝒻𝓊𝓁 𝓅𝓁𝒶𝒸ℯ 𝓉ℴ 𝓈𝓉𝒶𝓎 🧘🍃\n\n\nWe've reached 1,000 members! A huge achievement that's all thanks to every single one of you.\n\n📅 Fri, 29 Mar, 2024\r\n\n⭐ Outstanding Admins:\r\n\r\n🛡️ Centi\r\n🛡️ Aashvi\r\n🛡️ Noodles\r\n🛡️ Hiri\r\n🛡️ Tessa\r\n🛡️ Jasmine\r\n🛡️ Orion\r\n🛡️ Nikhil\r\n🛡️ Shawn\r\n🛡️ Khushi\r\n🛡️ Isha\r\n🛡️ Hope\r\n🛡️ DangerGirl\r\n🛡️ Yennefer\r\n🛡️ Gugiyububy\r\n\r\n💫 Incredible Singers:\r\n\r\n🎙️ Dr.Deadpool\r\n🎙️ Versado\r\n🎙️ Mr.Grey NicestRudeGuy\r\n🎙️ Euphoria\r\n🎙️ ZEDD\r\n🎙️ Hassan Akhund\r\n🎙️ The Singing Welder\r\n🎙️ Priya\r\n🎙️ Vish Rajpoot\r\n🎙️ Praveen\r\n🎙️ Jahangir\r\n🎙️ Aditi Anand \r\n🎙️ Shaswat\r\n🎙️ Wolfie\r\n🎙️ Lucy\r\n🎙️ Aksha\r\n🎙️ Glitched\r\n🎙️ Adarsh\n🎙️ Swara\n🎙️ Sanket Tanwar\n🎙️ Prithvi\n🎙️ Sundram kumar thakur\n🎙️ Noopur Sanjana Dan \n🎙️ Sukoon \n🎙️ Distant Moon \n🎙️ Jazz\n🎙️ Wide Ball\n🎙️ Astronaut\r\n\r\n💝 Exceptional Contributors:\r\n\r\n🎖️ Mr-Oreo\r\n🎖️ Bella\r\n🎖️ Luck\r\n🎖️ AMIT\r\n🎖️ Awara Panchhi\r\n🎖️ 56\r\n🎖️ Alcie\r\n🎖️ Breeze\r\n🎖️ Aroma\r\n🎖️ Princess\r\n🎖️ Akshita\r\n🎖️ Unicorn\r\n🎖️ Lucky\r\n🎖️ Tapioca\r\n🎖️ Honesty\r\n🎖️ Komal\r\n🎖️ Sincere\r\n🎖️ Smith\r\n🎖️ Jais\r\n🎖️ Nobi\r\n🎖️ KayVee\r\n🎖️ Ishq\r\n🎖️ RDX\r\n🎖️ Radioactive\r\n🎖️ ZzzzzzZzz\r\n\r\n🚧🚧🚧🚧🚧🚧🚧🚧🚧🚧\r\n\n\n☑ ᴿᵉᵃᵈʸ ᵗᵒ ᶜʰᵃᵗ, ᶜʰᵘᶜᵏˡᵉ, ᵃⁿᵈ ᵐᵃᵏᵉ ⁿᵉʷ ᵖᵃˡˢ? ᴶᵒᶦⁿ ᵗʰᵉ ᶜʳᵉʷ ᵃⁿᵈ ˡᵉᵗ ᵗʰᵉ ᵍᵒᵒᵈ ᵗᶦᵐᵉˢ ʳᵒˡˡ! \n\n🔩ᴮᴬᴰ 🄶🅄🅈🅂\nhttps://wakie.com/club/654e4e34128a2ce3180cbd5b",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "625c24972d705ac36e679139",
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
        "owner_name": "ƤΘΓTIΔ🌍⛈️🌈🌠🌦️🍃🌨️☄️🌱",
        "promotion_target": null,
        "question": "\"𝒲𝒽ℴ 𝓌ℴ𝓊𝓁𝒹 𝓎ℴ𝓊 𝒸ℴ𝓂𝓅𝒶𝓇ℯ 𝓎ℴ𝓊𝓇 𝓈𝒾𝓃ℊ𝒾𝓃ℊ 𝓈𝓉𝓎𝓁ℯ?\"",
        "rules": "ⓇⓊⓁⒺⓈ #1🌠\n\n➊ 𝑴𝒆𝒎𝒃𝒆𝒓 𝒘𝒊𝒍𝒍 𝒃𝒆 𝒓𝒆𝒗𝒐𝒌𝒆𝒅 𝒃𝒚 𝑨𝒅𝒎𝒊𝒏 𝒘𝒊𝒕𝒉𝒐𝒖𝒕 𝒂 𝒘𝒂𝒓𝒏𝒊𝒏𝒈 𝒐𝒓 𝒂𝒏𝒚 𝒏𝒐𝒕𝒊𝒄𝒆, 𝒘𝒉𝒐'𝒔 𝒎𝒐𝒕𝒊𝒗𝒆 𝒊𝒔 𝒕𝒐 𝒂𝒃𝒖𝒔𝒆 𝒐𝒓 𝒊𝒏𝒔𝒖𝒍𝒕 𝒐𝒓 𝒉𝒖𝒓𝒕 𝒂𝒏𝒚𝒃𝒐𝒅𝒚.\n﹡ ᵒⁿᶜᵉ ᵗʰᵉ ᵃᵈᵐⁱⁿ ʷⁱˡˡ ᵐᵉⁿᵗⁱᵒⁿ ᵗʰᵉ ʳᵉᵃˢᵒⁿ ᶠᵒʳ ᵗʰᵉ ʳᵉᵛᵒᶜᵃᵗⁱᵒⁿ. ᵗʰᵉʳᵉ ʷⁱˡˡ ᵇᵉ ⁿᵒ ᶠᵘʳᵗʰᵉʳ ᶜˡᵃʳⁱᶠⁱᶜᵃᵗⁱᵒⁿ ᵃⁿᵈ ᶠᵘʳᵗʰᵉʳ ᵈⁱˢᶜᵘˢˢⁱᵒⁿ ᵒⁿ ᵗʰⁱˢ ᵗᵒᵖⁱᶜ.\n➋ 𝑵𝒐 𝑷𝒓𝒐𝒎𝒐𝒕𝒊𝒏𝒈 𝑶𝒕𝒉𝒆𝒓 𝑪𝒍𝒖𝒃𝒔, 𝑶𝒓 𝑶𝒕𝒉𝒆𝒓 𝑷𝒆𝒓𝒔𝒐𝒏𝒂𝒍 𝑳𝒊𝒏𝒌𝒔. \n﹡ ʸᵒᵘ ʷⁱˡˡ ᵇᵉ ʳᵉᵛᵒᵏᵉᵈ ⁱⁿˢᵗᵃⁿᵗˡʸ ᵇʸ ᵃᵈᵐⁱⁿ.\n➌ 𝑵𝒆𝒗𝒆𝒓 𝑩𝒆𝒈 𝑭𝒐𝒓 ADMIN-BADGE 📛 ⁽ ⁱᵗ'ˢ ⁿᵒᵗ ᵃ ᶜᵃⁿᵈʸ 🍬⁾\n﹡ ᵒⁿˡʸ ᵘˢᵉʳˢ ʷʰᵒ ᵃʳᵉ ᵗʰᵉ ᵐᵒˢᵗ ᵃᶜᵗⁱᵛᵉ ⁱⁿ ᵗʰⁱˢ ᶜˡᵘᵇ, ᵃⁿᵈ ʷʰᵒ ᵃʳᵉ ʳᵉᵖᵘᵗᵃᵇˡᵉ ᵃⁿᵈ ʳᵉˢᵖᵒⁿˢⁱᵇˡᵉ ᵐᵉᵐᵇᵉʳˢ ᵒᶠ ᵗʰᵉ ʷᵃᵏⁱᵉ ᶜˡᵘᵇ ᶜᵒᵐᵐᵘⁿⁱᵗʸ.\n﹡ ᵒⁿˡʸ ⁱⁿᵈⁱᵛⁱᵈᵘᵃˡˢ ⁱⁿ ᵐʸ ⁱⁿⁿᵉʳ ᶜⁱʳᶜˡᵉ ᵒʳ ᵗʰᵒˢᵉ ᶜᵒⁿⁿᵉᶜᵗᵉᵈ ᵗᵒ ᵐʸ ᶠʳⁱᵉⁿᵈˢ.\n\n🌿𝒲ℯ 𝓌𝒶𝓃𝓉 𝒶 𝒽ℯ𝒶𝓁𝓉𝒽𝓎 𝒶𝓃𝒹 𝒻𝓇𝒾ℯ𝓃𝒹𝓁𝓎 ℯ𝓃𝓋𝒾𝓇ℴ𝓃𝓂ℯ𝓃𝓉 . 🧘🍃\n\nⓇⓊⓁⒺⓈ #2🌠\n\r\n🅐🅓🅜🅘🅝🅢 Rᴇsᴘᴏɴsɪʙɪʟɪᴛɪᴇs\r\n\r\n➊ 𝑰𝒇 𝒂𝒏𝒚𝒐𝒏𝒆 𝒊𝒔 𝒓𝒆𝒗𝒐𝒌𝒆𝒅 𝒃𝒚 𝒎𝒊𝒔𝒕𝒂𝒌𝒆 𝒊𝒕'𝒔 𝒚𝒐𝒖𝒓 𝒓𝒆𝒔𝒑𝒐𝒏𝒔𝒊𝒃𝒊𝒍𝒊𝒕𝒚 𝒕𝒐 𝒊𝒏𝒗𝒊𝒕𝒆 𝒕𝒉𝒆𝒎 𝒃𝒂𝒄𝒌.\r\n➋ 𝑻𝒓𝒚 𝒕𝒐 𝒔𝒕𝒂𝒚 𝒂𝒄𝒕𝒊𝒗𝒆 𝒊𝒏 𝒕𝒉𝒆 𝒄𝒍𝒖𝒃 𝒘𝒉𝒆𝒏𝒆𝒗𝒆𝒓 𝒊𝒕'𝒔 𝒑𝒐𝒔𝒔𝒊𝒃𝒍𝒆 𝒇𝒐𝒓 𝒚𝒐𝒖.\r\n➌ 𝑵𝒐 𝑰𝒏𝒗𝒊𝒕𝒂𝒕𝒊𝒐𝒏𝒔 𝒐𝒓 𝑨𝒅𝒎𝒊𝒕𝒕𝒂𝒏𝒄𝒆 𝒇𝒐𝒓 𝑹𝒆𝒗𝒐𝒌𝒆𝒅 𝑴𝒆𝒎𝒃𝒆𝒓𝒔 𝒇𝒐𝒓 24 𝑯𝒐𝒖𝒓𝒔.\r\n  ﹡ʳᵉᵛᵒᵏᵉᵈ ᵐᵉᵐᵇᵉʳˢ ʷⁱˡˡ ⁿᵒᵗ ᵇᵉ ᵃˡˡᵒʷᵉᵈ ᵗᵒ ˢᵖᵉᵃᵏ ⁽ᵒⁿ⁻ᵃⁱʳ⁾ ᵘⁿˡᵉˢˢ ᵍᵉᵗ ᵖᵉʳᵐⁱˢˢᵒⁿ ᵇʸ ˡᵉᵃᵈᵉʳ.\r\n\nCᴀʟʟ 🅜🅞🅓 Rᴇsᴘᴏɴsɪʙɪʟɪᴛɪᴇs\r\n\r\n➍ 𝑺𝒑𝒓𝒆𝒂𝒅 𝒔𝒐𝒎𝒆 𝒄𝒉𝒆𝒆𝒓 𝒃𝒚 𝒘𝒆𝒍𝒄𝒐𝒎𝒊𝒏𝒈 𝒆𝒂𝒄𝒉 𝒂𝒏𝒅 𝒆𝒗𝒆𝒓𝒚 𝒑𝒆𝒓𝒔𝒐𝒏 𝒆𝒏𝒕𝒆𝒓𝒊𝒏𝒈 𝒕𝒉𝒆 𝒄𝒍𝒖𝒃!\n➎ 𝑰𝒏𝒗𝒊𝒕𝒆 𝑨𝒍𝒍 𝑴𝒖𝒔𝒊𝒄𝒂𝒍 𝑺𝒐𝒓𝒄𝒆𝒓𝒆𝒓𝒔 𝒇𝒐𝒓 𝒕𝒉𝒆 𝑮𝒓𝒂𝒏𝒅 𝑱𝒂𝒎\r\n➏ 𝑫𝒐 𝒏𝒐𝒕 𝒂𝒍𝒍𝒐𝒘 𝒈𝒖𝒆𝒔𝒕 𝒍𝒊𝒔𝒕𝒆𝒏𝒆𝒓𝒔 𝒐𝒏 𝒂𝒊𝒓.\r\n﹡ᵗᵒ ᶠᵒˢᵗᵉʳ ᵃⁿ ᵉⁿᵛⁱʳᵒⁿᵐᵉⁿᵗ ʷʰᵉʳᵉ ˢⁱⁿᵍⁱⁿᵍ ᵒʳ ᵗᵃˡᵏⁱⁿᵍ ᶜᵃⁿ ʰᵃᵖᵖᵉⁿ ʷⁱᵗʰᵒᵘᵗ ⁱⁿᵗᵉʳʳᵘᵖᵗⁱᵒⁿˢ\r\n➐ 𝑴𝒐𝒕𝒊𝒗𝒂𝒕𝒆 𝒏𝒆𝒘𝒄𝒐𝒎𝒆𝒓𝒔 𝒕𝒐 𝒆𝒏𝒈𝒂𝒈𝒆.\r\n➑ 𝑬𝒏𝒄𝒐𝒖𝒓𝒂𝒈𝒆 𝒂𝒔 𝒎𝒂𝒏𝒚 𝒊𝒏𝒕𝒆𝒓𝒆𝒔𝒕𝒊𝒏𝒈 𝒕𝒐𝒑𝒊𝒄𝒔 𝒂𝒔 𝒑𝒐𝒔𝒔𝒊𝒃𝒍𝒆\r\n➒ 𝑾𝒂𝒓𝒏 𝒎𝒆𝒎𝒃𝒆𝒓𝒔 𝒂𝒈𝒂𝒊𝒏𝒔𝒕 𝒂𝒏 𝒊𝒏𝒂𝒑𝒑𝒓𝒐𝒑𝒓𝒊𝒂𝒕𝒆 𝒃𝒆𝒉𝒂𝒗𝒊𝒐𝒓\n\n\n🌿 ℛℯ𝓁𝒶𝓍𝒾𝓃ℊ ℳ𝓊𝓈𝒾𝒸 ℛℯ𝓁𝒶𝓍 𝒴ℴ𝓊𝓇 ℳ𝒾𝓃𝒹 🧘🍃",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 2198
        },
        "title": "🎙️🅂🄸🄽🄶 ᴼᵁᵀ🎙️",
        "type": "public",
        "updated": "2022-04-17T14:30:47Z",
        "url": "https://wakie.com/club/625c24972d705ac36e679139",
        "user_club": null
      },
      {
        "air_participants": 4,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/MrhLR4sekOw6YhyusMzm2mBsQ9ABmGj2/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/hfsn334lNDQDWTx4n4WZ0QQbRFFXJgnH/{size}.jpg",
          "https://avatars.wak.ie/O3nCHQGzPbTg0qTzfzQu95xpFadNIZ0t/{size}.jpg",
          "https://avatars.wak.ie/4od4wNDWA86kWEDwJjGkGkV6j2sAGRP1/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2024-11-05T06:33:52Z",
        "description": "ചിലപ്പോൾ ജീവിതത്തിൽ ഒറ്റപ്പെടൽ അനുഭവിക്കേണ്ടി വന്നേക്കാം. തുറന്നു സംസാരിക്കാൻ ഒരു കൂട്ടുകാരൻ അല്ലെകിൽ ഒരു കൂട്ടുകാരിബില്ലെന്നു തോന്നുന്നുണ്ടോ ❓ നിങ്ങൾക്കു ഞങൾ ഉണ്ട്‌  🫂 ഇവിടെ വരാം സംസാരിക്കാം ♥️ ഇവിടുത്തെ ചർച്ച പുറത്തു പോയി പറഞ്ഞു കുത്തിത്തിരിപ്പ് ഉണ്ടാക്കരുത്. തമാശയായി എടുക്കാം ചർച്ചകൾ 🫂\nപരസ്പര ബഹുമാനം ഇവിടെ മുഖ്യം ബിഗിലെ",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6729bc50ee52586823cd72ab",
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
        "owner_name": "⚔️👽𝚸⍺ꓒ𝞸s𝙠Y 👽⚔️",
        "promotion_target": null,
        "question": "Malayali from Kerala, come here.♥️🫂",
        "rules": "1. നിങ്ങളുടെ ആശയങ്ങളും കാഴ്ചപ്പാടുകളും ഇവിടെ സംസാരിക്കാമം\n\n2. ഇവിടുത്തെ അഡ്മിൻ പാനൽ എടുക്കുന്ന തീരുമാനങ്ങൾ വ്യക്തിപരമായിരിക്കില്ല. അത് കൂട്ടായി എടുക്കുന്ന തീരുമാനങ്ങൾ ആകും. അത് ചിലർക്ക് ഇഷ്ടപ്പെട്ടിട്ടില്ലെകിൽ അവരോടു സ്നേഹത്തോടെ ക്ഷമചോദിക്കുന്നു. എതെങ്കിലും അഡ്മിൻ മാർ വ്യക്തി പരമായ ഇഷ്ടക്കേടു ക്ലബ്‌ ൽ മെമ്പേഴ്സിനോട് കാണിക്കാൻ പാടില്ല. അങ്ങനെ ഉള്ളവരെ അഡ്മിൻ സ്ഥാനത്തു നിന്നും മാറ്റണം എന്നു ബാധിക്ക പെട്ട ആൾ ആവശ്യപ്പെട്ടാൽ. ലീഡർ ആലോചിച്ചു ഉചിതമായ തീരുമാനം എടുക്കും. \n\n2.1 ഇവിടെ ചോദിച്ചു വരുന്നവർക്ക് അഡ്മിൻഷിപ് കൊടുക്കാറില്ല. ആക്റ്റീവ് ആയ മെംബേർസ്ൽ നിന്നും താല്പര്യം ഉള്ളവരെ അഡ്മിൻ ആക്കും.\n\n3. ക്ലബ്ബിൽ അസഭ്യം പറയരുത്... അഡ്മിനെ കൊണ്ട് പറയിക്കുകയും ചെയ്യരുത്\n\n4. ഇവിടെ ജാതിയും മതവും പറഞ്ഞു കൊണ പറയരുത്\n\n5. രാഷ്ട്രിയം സംസാരിക്കാം സഭ്യമായി\n\n6. എന്തെകിലും ഇഷ്ടക്കേട് ഉണ്ടെകിൽ ലീഡർ എന്ന നിലയിൽ അതാതു ടൈം ആരാണ് ഉള്ളത് അവരെ DM പേർസണൽ ആയി അറിയിക്കാം. എല്ലാർക്കും ഈ ക്ലബ്ബിൽ വോയിസ്‌ ഉണ്ടാകും. \n\n\n7. ഒരു  ക്ലബ്‌ൽ എങ്ങനെ പെരുമാറണം എന്നും അറിഞ്ഞിരിക്കണം. അറിയില്ലെങ്കിൽ ഈ ക്ലബ്ബിൽ ജോയിൻ ചെയ്യാതിരിക്കുക.\n\n8. ഇവിടെ ക്ലബ്‌ ൽ ബോർ അടിക്കുകുയാണെകിൽ ഇറങ്ങി അടുത്ത ക്ലബ്ബിൽ പോകുക. അല്ലാതെ ഇവിടെ ഇരുന്നു കൊണ പറയരുത്.\n\n9. Active അല്ലാത്ത അഡ്മിൻ മാരെ മാറ്റി ആക്റ്റീവ് ആയവരെ ലീഡർ വെക്കും. അപ്പോൾ കേട്ടില്ല കണ്ടില്ല എന്ന് പറയരുത്.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 1078
        },
        "title": "🏠കുടിയൻസ് 🏘️",
        "type": "public",
        "updated": "2024-11-05T06:33:52Z",
        "url": "https://wakie.com/club/6729bc50ee52586823cd72ab",
        "user_club": null
      },
      {
        "air_participants": 3,
        "air_speakers": 2,
        "avatar": "https://club-avatars.wak.ie/6TGAu3KZ9WZhBGST5Teu2cZ78R859kcU/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/pcEP79PDpznUEMv6kPsi3M4BcGSDuePg/{size}.jpg",
          "https://avatars.wak.ie/pnBHWHM8tNPJpLVRwCxBOkBiaYG7JLcr/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2025-11-03T16:39:38Z",
        "description": "🌟 Welcome to Chai ☕️ Shai 🌟\n\nYahan chai bhi garam, vibes bhi garam.\nJoin in for gup-shup, late-night talks, and full-time scene on. ☕🔥.\n\nRules\n\t1.\tBe respectful, no toxicity.\n\t2.\tKeep it fun — no drama.\n\t3.\tNo spam or unnecessary messages.\n\t4.\tPrivacy matters — keep chats inside the club.\n\t5.\tStay active and join the vibe.\n\t6.\tWelcome new members warmly.\n\t7.\tKeep flirting friendly, not creepy.\n\t8.\tMost importantly — have fun! ☕",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6908dacaeef030d1fbafd165",
        "is_air_started": true,
        "language": {
          "code": "ur",
          "is_special": false,
          "title": "Urdu",
          "title_en": "Urdu",
          "title_orig": "اردو"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Lucifer",
        "promotion_target": null,
        "question": "Invitation Only!!!",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 96
        },
        "title": "Chai ☕ Shai",
        "type": "public",
        "updated": "2025-11-03T16:39:38Z",
        "url": "https://wakie.com/club/6908dacaeef030d1fbafd165",
        "user_club": null
      },
      {
        "air_participants": 3,
        "air_speakers": 2,
        "avatar": "https://club-avatars.wak.ie/8WZXuLGfVkZSTQQYknxP9UWCRzutEWx9/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/FMeGAsvDteMni4Z7wcfABkDQA9IVLL6V/{size}.jpg",
          "https://avatars.wak.ie/tgRrjyPR1RhxRb5oOpVx93z1b31VdL9H/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2020-07-21T11:06:07Z",
        "description": "Halooo fraands, chai pilo!! ☕️ \n\nBhel-cum 2 maaahhhh cilub!! 🤣\n\nThe main motive here is to have fun.\n\nMost clubs on here have certain rules that we must abide and respecting them, we have this club where you don’t have those restrictions, of course, when they are in limits!\n\nNoxious means cute.\n\nHar har, Matamdamdere!",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "5f16cc1f07919a53d1942ef7",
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
        "owner_name": "Not Your Average Michael",
        "promotion_target": null,
        "question": "Babulal Chaurasia ko kaise jaante ho?",
        "rules": "1. Aadhar Card is necessary.\n\n2. Bakchodi karo lekin personal nahin hone ka.\n\n3. If you make someone uncomfortable, especially the girls, you’ll be kicked.\n\n4. Inactive members will not be excluded. Padhe raho, sadte raho, you won’t be excluded. 😛\n\n5. Playing songs is not allowed unless by consensus. We have phones, tablets, and laptops with decent sound systems on which we can play for ourselves. \n\n6. Promoting your clubs on this club is prohibited.\n\n7. I trust my team of admins, and if they’ve revoked you, I’m sure they have reasons enough for them to do so. Feel free to cry on other clubs, but don’t create scenes here. Won’t be entertained.\n\n8. Talking in regional languages is not permitted.\n\n9. Start reading again from rule No. 1.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 1472
        },
        "title": "Babulal Chaurasia Matamdhamdere club",
        "type": "public",
        "updated": "2020-07-21T11:06:07Z",
        "url": "https://wakie.com/club/5f16cc1f07919a53d1942ef7",
        "user_club": null
      },
      {
        "air_participants": 3,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/lZwaWm5H6hWdcyN8pbY3ElFxSxIB83dJ/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/LpZYlveLmJZolajPMx2KZgzf2uKKpbQC/{size}.jpg",
          "https://avatars.wak.ie/Hz0qiHGXR741BcSb5z7uuKUSScvRXSGT/{size}.jpg",
          "https://avatars.wak.ie/HAd81LnmXFwKwSwXQbq4GTRm2GWqwPx0/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2025-01-27T18:58:25Z",
        "description": "Welcome to Meraki, a vibrant and passionate club  Meraki means to do something with soul, we believe in pouring our heart and soul into everything we do, whether it’s through art, music, or community.\n\nMeraki ,where people from all walks of life come together to relax, unwind, and form genuine friendships. It’s a space where the hustle and bustle of daily life fade away, and members find solace in meaningful conversations, laughter, and shared experiences. Whether you’re seeking to forget the stress of the day or leave behind the weight of grudges, \nMeraki offers a warm, welcoming community. Here, you can simply be yourself, engage in fun activities, and connect with others who understand the importance of finding joy in life’s simple moments. It’s a virtual haven designed to nurture mental well-being, foster positivity, and encourage true camaraderie.\nwhere every member's unique talents are celebrated\nwhere every contribution is valued, and every moment is infused with passion!✨",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6797d751c1a115f322bcc191",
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
        "owner_name": "Black Pearl 🐾",
        "promotion_target": null,
        "question": "What drew you to Meraki✨?",
        "rules": "❌  No Religious Arguments or Conflicts – Let’s keep it respectful and avoid any debates or tensions over religious beliefs.\n\n❌  No Dark Humor – Keep the jokes light and fun. No stuff that’s mean or off-limits.\n\n❌  Leave Drama at the Door – This is for fun and making friends, Leave the past drama behind.\n\n❌   Keep It Positive – No nasty comments or hate. Let’s keep things respectful.\n\nLet’s keep it a good place for everyone!❣️",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 764
        },
        "title": "Meraki✨",
        "type": "public",
        "updated": "2025-01-27T18:58:25Z",
        "url": "https://wakie.com/club/6797d751c1a115f322bcc191",
        "user_club": null
      },
      {
        "air_participants": 3,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/s00JRDr5uw88YfEJzga6tQ1O5dTXidIO/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/gMEdCs1BRFjfpRgYViTxb5NvOjrPigFK/{size}.jpg",
          "https://avatars.wak.ie/1thVPLc5yyZj0a1kamLCr66SBJGrycTO/{size}.jpg",
          "https://avatars.wak.ie/n5by7IjytV4OCMSXtqHLtiE567ZQ8dUg/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2025-02-04T16:27:41Z",
        "description": "0. GAWAIYE'S ARE NOT ALLOWED HERE. gana sunna hai ya gana hai toh please idhar mat aana. Warna kisi ne niche phek dia toh bura mat maniyega.\n\n1. Create topics and talk about stuff that's relevant to the club.\n\nNon-meaningful topics will be taken down.\n\n2. Be respectful to all the club members.\n\nHave fruitful and constructive dialogues.\n\n3. Be active and engage in club activities. Non-active members will be excluded from the club.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "67a23ffd50e06d9bc5097e2c",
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
        "owner_name": "Silent Soul",
        "promotion_target": null,
        "question": "अगर आप गाना गाते हैं तो कृप्या इधर ना आएं!!",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 166
        },
        "title": "The Bar Code",
        "type": "public",
        "updated": "2025-02-04T16:27:41Z",
        "url": "https://wakie.com/club/67a23ffd50e06d9bc5097e2c",
        "user_club": null
      },
      {
        "air_participants": 18,
        "air_speakers": 7,
        "avatar": "https://club-avatars.wak.ie/Q07drjbju9o1GXJSnFqF9uBd3P49xsrk/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/8W1TPMmZN9n1svBdBGbONEMnDnEb0YEf/{size}.jpg",
          "https://avatars.wak.ie/VUSrIzAAiZfCfvwMPihQXX1hg3XJ9Ohw/{size}.jpg",
          "https://avatars.wak.ie/HfWxLkQtuv2YkNyX6WUv2IAEdCG4G3Uu/{size}.jpg",
          "https://avatars.wak.ie/1I6jAkrj2u3eGZb0cdVV4z0YthJO9eMZ/{size}.jpg"
        ],
        "can_be_promoted": null,
        "created": "2026-02-08T18:22:56Z",
        "description": "Everyone can join, we talk about everything, be nice and positive🫰🏻",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6988d480a114e7dacf2a079c",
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
        "owner_name": "Elara",
        "promotion_target": null,
        "question": "",
        "rules": "1. Create topics and talk about stuff that's relevant to the club. Non-meaningful topics will be taken down.\n2. Be respectful to all the club members. Have fruitful and constructive dialogues.\n3. Be active and engage in club activities. Non-active members will be excluded from the club.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 54
        },
        "title": "Redlight",
        "type": "public",
        "updated": "2026-02-08T18:22:56Z",
        "url": "https://wakie.com/club/6988d480a114e7dacf2a079c",
        "user_club": null
      }
    ],
    "ok": true,
    "request_id": "club.get_discovery_airs_list_Jf2NEZzAY2HG",
    "type": "response"
  }
}
```

### `club.get_unified_clubs_list`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 36,
    "action": "club.get_unified_clubs_list",
    "content": {
      "direction": "desc",
      "limit": 20
    },
    "request_id": "club.get_unified_clubs_list_Q2kyN87b4h5e",
    "type": "request"
  },
  "response": {
    "_index": 47,
    "content": [
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/WiNsJyDSh3ZqWl81kRMPAcf2GieHOL2a/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "my_club",
        "created": "2024-04-13T18:12:49Z",
        "description": "Unity Gang!\n\nSystem fix kar denge! 🦾",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "661acb21ac6e824d0d7e0511",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 11,
        "owner_name": "HumbleBee 🫳🏼🐝😨",
        "promotion_target": null,
        "question": "Why do you want to join?",
        "rules": "1. Be transparent with members. No Goofy or hideous stuffs.\n2. Bros before Crows, Ladies before Daddys.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 4
        },
        "title": "✊🏻 𝐆𝐚𝐧𝐠, 𝐖𝐚𝐤𝐢𝐞 𝐁𝐫𝐚𝐯𝐞𝐡𝐞𝐚𝐫𝐭𝐬 🦾",
        "type": "private",
        "updated": "2024-10-30T03:30:07Z",
        "url": "https://wakie.com/club/661acb21ac6e824d0d7e0511",
        "user_club": {
          "ability": {
            "can_superinvite": false
          },
          "answer": null,
          "club_id": "661acb21ac6e824d0d7e0511",
          "id": "661acdf9c1a11508e09c83b6",
          "inviter": null,
          "is_blocked": false,
          "joined": "2024-04-13T18:27:20Z",
          "roles": [
            "member"
          ],
          "settings": {
            "notify_live_talks": true,
            "notify_new_chat": false,
            "notify_new_topic": true
          },
          "status": "member_accepted"
        }
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": null,
        "avatars": [],
        "can_be_promoted": null,
        "category": "my_club",
        "created": "2022-02-14T08:13:02Z",
        "description": "Najxjsmalapzkx",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "620a0f0e6d0ef35c0d51e37b",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Tunnu",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 2
        },
        "title": "kiss my asss",
        "type": "private",
        "updated": "2022-05-03T21:59:28Z",
        "url": "https://wakie.com/club/620a0f0e6d0ef35c0d51e37b",
        "user_club": {
          "ability": {
            "can_superinvite": true
          },
          "answer": null,
          "club_id": "620a0f0e6d0ef35c0d51e37b",
          "id": "620a0f206d0ef35c0d51e47c",
          "inviter": null,
          "is_blocked": false,
          "joined": "2022-02-14T08:14:45Z",
          "roles": [
            "member",
            "admin"
          ],
          "settings": {
            "notify_live_talks": true,
            "notify_new_chat": false,
            "notify_new_topic": true
          },
          "status": "member_accepted"
        }
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/9iW7P0np11zAgavL3LnILnGSVferCejr/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-08-21T21:57:58Z",
        "description": "\"Happiness depends upon ourselves.\" 🍂",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "68a796669f8893ce4fa2682d",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "ʜᴀᴡᴋ🦅",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 15
        },
        "title": "ᴊᴜꜱᴛ 100 ᴍᴇᴍʙᴇʀꜱ:)🙏🏿",
        "type": "public",
        "updated": "2025-08-21T21:57:58Z",
        "url": "https://wakie.com/club/68a796669f8893ce4fa2682d",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/rbaj5kxQKAXNvsX6FLofkGxzNx6rb5e1/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2024-04-24T06:52:59Z",
        "description": "\"Welcome to The Most Boring Club on Wakie 😌😇\"\n\nFor Only 25+ (restrictions are diluted if somebody is not of age but mature enough to talk)\n\nJust Casual Talk with Complete Decency \n\nNo Gaali, No Stalking (not a single abusive word)\n\nNo Political Or Religious Discussion (any kind of, not evan a single use of word) 👎\n\nLeechers and Laundiyabaj are not allowed",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6628ac4bee5258f9cfd6d490",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Gaurav Gupta",
        "promotion_target": null,
        "question": "Kyun hi Join karna hai tumhe ye Boring Club 😒😏 ? (Only speakers are welcome 😏)",
        "rules": "If you're a member of this club or want to become a member, you must come on Air and talk 🦜, otherwise you won't be a member.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 54
        },
        "title": "Decent Conversations",
        "type": "public",
        "updated": "2024-04-24T06:52:59Z",
        "url": "https://wakie.com/club/6628ac4bee5258f9cfd6d490",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/Iu3sjfg8tftiDj7tBF9kmWtRDIw746Qu/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-11-08T08:45:55Z",
        "description": "✨️ᴍɪ ᴄᴀsᴀ ✨️ ʏᴏᴜ ᴅᴏɴ’ᴛ ʜᴀᴠᴇ ᴛᴏ ʙᴇ sᴛʀᴏɴɢ ʜᴇʀᴇ❤️🌻🌻",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "690f03438b1e4e8720eb8af4",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "♡Ａａｉｓｕ♡",
        "promotion_target": null,
        "question": "",
        "rules": "Join tabhi hue jab club mai aa sake 🙏🙂\n\n1.. Rule of Love: Treat all members with absolute respect and kindness. Personal attacks are strictly banned.\n2.. Rule of Peace: No fighting, yelling, or aggressive arguments. Maintain a calm atmosphere at all times.\n3 ..Rule of Inclusion: Embrace everyone. Discrimination is not tolerated.\n4..Rule of Focus: Avoid topics (like politics or religion) that threaten to break the peace.\n5..Rule of Conduct: If there is a problem, address the leader (Club Admin) calmly and privately, not publicly.✨",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 22
        },
        "title": "♡《𝕞𝕚 𝕔𝕒𝕤𝕒》♡",
        "type": "public",
        "updated": "2025-11-08T08:45:55Z",
        "url": "https://wakie.com/club/690f03438b1e4e8720eb8af4",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/gYU29IMCfwppOBTtJ3FGEzzmsAB8N6DM/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2022-06-10T15:31:59Z",
        "description": "Chalo bitae kuch pal sukoon ke..😌",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "62a363ef8bd667d756faae09",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Harvey",
        "promotion_target": null,
        "question": "Who's/What's your source of sukoon (peace) ?",
        "rules": "-> No fight will be entertained here.\n\n-> Inactive members will be revoked. You can rejoin once you're active again.\n\n-> This is a limited member club. Don't send club request without talking on air.\n\n-> Gaddars will be revoked.\n\nHave a peaceful journey ahead..😌",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 32
        },
        "title": "😌☮️ 𝗣ҽαƈҽ ☮️😌",
        "type": "public",
        "updated": "2022-06-10T15:31:59Z",
        "url": "https://wakie.com/club/62a363ef8bd667d756faae09",
        "user_club": null
      },
      {
        "air_participants": 2,
        "air_speakers": 1,
        "avatar": "https://club-avatars.wak.ie/6ZkvXR7x3T84XWsnJgdFwqU0kfwu7KC4/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/ptcosxkRllKtQC9vrDS1wObQGfLvcqyz/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-06T05:28:06Z",
        "description": "The OGs are back in wakie! \"Rebuilding the wakie, once at a time. if you know you know\"\n\"Wakie legends never sleep, We're back, we're loud, and we've got stories to finish. Old users, new vibes!\"\n\n1. Come on air before joining.\n2 Feel free to text or give your opinion.\n3Make this place safe and friendly for everyone.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69857be646c0cd1a02e7aab8",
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
        "owner_name": "𝑀𝒾𝓈𝒽𝓀𝒾 🌸",
        "promotion_target": null,
        "question": "Say Hi and Introduce yourself",
        "rules": "Here are the rules\n\nSpeak language we can all understand. RESPECT EACH OTHER.\n\nIf an admin revokes a member, the admin’s name will not be disclosed.\n\nIf you leave the club once, you can’t join again.\n\nNo political and religious topics (as much as possible).\n\nNo posting links and advertisements (unless permitted).\n\nDon't bad talk people (especially when they are not here).\n\nNever ever ask the leader to give you\nadminship or else you will get revoked. mute your mic when you're not talking. be polite",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 139
        },
        "title": "𝐓𝐡𝐞 𝐖𝐚𝐤𝐢𝐞 𝐋𝐞𝐠𝐞𝐧𝐝𝐬",
        "type": "public",
        "updated": "2026-02-06T05:28:06Z",
        "url": "https://wakie.com/club/69857be646c0cd1a02e7aab8",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/cPHK2GJ53o4oVcv4aIl5aEHNBxPIXUqo/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-21T15:48:27Z",
        "description": "Where silence is as valued as sound 🦋\nand presence matters more than noise\n\nA space for the rare ones \nwho can sit for hours…lost in thoughts\nor dive into conversations that actually mean something\n\nHere….you don’t have to perform.\nYou don’t have to be loud to be seen\n\nYou can work in peace\nstay quiet without being questioned\ntalk about life, emotions, or deep shayari…\nor simply be there — just listening\n\nBecause sometimes\nthe most powerful connections\nare felt… not forced\n\nNo chaos……No pressure 🦋🙂‍↔️\nJust calm minds, deep souls, and real energy\n\nThis isn’t just a club —\nit’s a space where you can simply exist🦋🙂‍↔️👻\n\nNote:\nInactive for more than a week (without notice) or too many complaints reaching the leader = membership respectfully revoked\n\nNo drama… No harsh feelings… Just peaceful housekeeping 🙂🤌🏻",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6999d3cb46c0cddc9558024d",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "साहिबा…",
        "promotion_target": null,
        "question": "Is it really worth it ..???",
        "rules": "1. No fights. We’re tired, not violent.\n2. No arguments. If you’re right, remain right silently and with dignity.\n3. No forced conversations. Lurking is considered active participation.\n4. Reply anytime—instantly, later, next season, or even in your thoughts.\n5. Overthinking is allowed. Overreacting is not.\n6. Respect social batteries (default setting: low power mode).\n7. No judging. Only observe and occasionally share what you think \n8. Personal space is sacred, even in club \n9. Drama must be entertaining…Stressful drama will be returned to sender\n10. If someone disappears, assume they’re recharging, not offended\n11. Silence is not attitude; it’s energy-saving mode.\n12. Chaos is welcome. Negativity isn’t part of the membership plan.\n13. Discussion is healthy. Arguing isn’t included\n\n⸻\n\nPenalty for Breaking Rules\n\nYou’ll be removed respectfully and silently, just like you usually leave conversations.\n\nNo announcement\nNo confrontation\nYou’ll simply notice notification that you’re no longer here",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 44
        },
        "title": "𝑵𝑶 𝑷𝑹𝑶𝑩𝑳𝑳𝑨𝑴𝑨 🙂‍↔️",
        "type": "public",
        "updated": "2026-02-21T15:48:27Z",
        "url": "https://wakie.com/club/6999d3cb46c0cddc9558024d",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/gMN1sGWABsUPKbj2vjQ7N2wngObgssto/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-03-24T03:00:52Z",
        "description": "Abba dabba jabba",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69c1fe64537b7d8b85b6de7c",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Nobility💕",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 58
        },
        "title": "funzone",
        "type": "public",
        "updated": "2026-03-24T03:00:52Z",
        "url": "https://wakie.com/club/69c1fe64537b7d8b85b6de7c",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/WEjbNBePi6Szx60UcCEVDeKGKzpEqYvN/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-08-14T10:05:06Z",
        "description": "burst bubble business",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "689db4d28b1e4ed8d43b3efc",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "BlueMadonna",
        "promotion_target": null,
        "question": "you spend way too much time blinking and this club requires constant eye contact and mild paranoia.",
        "rules": "refrain from deploying emojis in the comments section",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 14
        },
        "title": "blab",
        "type": "public",
        "updated": "2025-08-14T10:05:06Z",
        "url": "https://wakie.com/club/689db4d28b1e4ed8d43b3efc",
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
        "category": "popular",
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
        "air_participants": 4,
        "air_speakers": 1,
        "avatar": "https://club-avatars.wak.ie/EyA3GBDOpr816DP9ix76S67iCLciqolg/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/JypeLebGpM3sDPp43g8FabaeXHo4VhNN/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "popular",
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
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/FvuUcV6MTIcngXLXXj4ai1UYk6uLG8wm/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-28T04:18:38Z",
        "description": "Aao, baat karo, haso… aur bakwas kam rakho.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69a26c9e2d705adcbbeb1841",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "᧒ỉꪜỉƙꪖ🩷",
        "promotion_target": null,
        "question": "Peaceful log welcome, lafda lovers please leave. 😌✌️",
        "rules": "Welcome to the club 😌\nYeh police station nahi hai — interrogation mat shuru karo.\n“Where are you from?”, “Kya karte ho?” = direct skip ⏭️\nAapas ke dushman ho? Great 👍 Bas yahan WW3 mat chhedna.\nRespect rakho, bakchodi control me rakho.\nDrama free raho warna exit gate khud hi dikh jayega 🚪😄",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 24
        },
        "title": "ᆞRᆞᆞaᆞᆞwᆞ & ᆞRᆞᆞeᆞᆞaᆞᆞlᆞ",
        "type": "public",
        "updated": "2026-02-28T04:18:38Z",
        "url": "https://wakie.com/club/69a26c9e2d705adcbbeb1841",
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
        "category": "popular",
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
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/WxRQCJS1RFdTfZZClcExnLiscacabwdg/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-08T09:36:39Z",
        "description": "God Bless 🫵🏻🫵🏻 🫵🏻🫵🏻\n\nअगर कोई आपके साथ अभद्रता और दुर्व्यवहार करता या करती है उसकी जिम्मेदारी ख़ुद उठाए \n\nआप हमारे लिए टाइमपास है और हम आपके लिए इससे जादा कोई उम्मीद ना रखे \n\nक्लब पे आप जोड़े जाएगे फिर निकाले जाएगे ये प्रक्रिया हर बार दोहराई जाएगी \n\nउँगली 👉उतनी करे जितनी आप वापस👈🏻सहन कर पाए \n\nआप Wakie पे पुराने हो नये हो जो भी उखाड़ा हो हमे उससे कोई मतलब नहीं \n\nपरंपरा - प्रतिष्ठा - अनुशासन 👈इससे हमारा कोई वासता नहीं \n\nअपना रोना मुझे ना सुनाए क्युकी में तुम्हारा बाप नहीं हू\n\n\nधन्यवाद ✋🏻",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69885927a389bb3c44ca2ded",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Timepass",
        "promotion_target": null,
        "question": "क्लब पे आपको Add किया जाएगा फिर निकाला जाएग\n\nHave u read rules 📚of the Club?",
        "rules": "ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 10
        },
        "title": "🎭🎭🎭🎭",
        "type": "public",
        "updated": "2026-02-08T09:36:39Z",
        "url": "https://wakie.com/club/69885927a389bb3c44ca2ded",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/i2S7dYGWNzfs1pie6q8z9MWBXMhLhU2k/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-01-17T16:07:03Z",
        "description": "वसुधैव कुटुम्बकम्✨\n\n\" (Vasudhaiva Kutumbakam) – \"The world is one family.\" 💙",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "678a8027ac6e824546b6a654",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "ᴛᴇʀᴀ.ᴋɪꜱꜱᴀ🖤",
        "promotion_target": null,
        "question": "\"सर्वेषां स्वागतं सुस्वागतम्।\" (Welcome to all heartfelt greetings.) 🙏🏻",
        "rules": "I'm firm believer of this thing :- \n\n\"लहजे बयां कर देते हैं,\nपरवरिश हुई है या सिर्फ, पाले गए हो \"\n\nSo rather than me setting rules for anything, YOU should know them very well...!\n\nThis place is all about the comfort and it's for limited people with lot of stories to share with each other or just with me, all those stories which we usually can't share with anyone.\n\nEven if you dont have anything to talk about but still wanna feel heard, this place is for you. Just come and stay silent, we will hear whatever you are trying to convey through your silence.\n\n\"GHAR\" holds meaning and not mean people!\n\nEk baar chorke jao toh, ghar bikhar jata hain, darwaze band hojate hain!!! Dobara nahi khulenge ✨️\n\nStrictly, No Ɓitching \nStay blessed and happy ❤️",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 106
        },
        "title": "ɢʜᴀʀ✨",
        "type": "public",
        "updated": "2025-01-17T16:07:03Z",
        "url": "https://wakie.com/club/678a8027ac6e824546b6a654",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/iFeB2e4YoRg6Ywvn8G6PipnofW0Rc7zb/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-11-06T13:11:59Z",
        "description": "Friendly club",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "690c9e9f8bd667fd8f87bf1e",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Rushi",
        "promotion_target": null,
        "question": "If you were a ghost, who would you haunt first? 👻",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 17
        },
        "title": "Team Caramel 🍮",
        "type": "public",
        "updated": "2025-11-06T13:11:59Z",
        "url": "https://wakie.com/club/690c9e9f8bd667fd8f87bf1e",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/1p3v7Pmw0v2tzk2UJjGobP3fxE6AAzDn/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-01-31T22:55:39Z",
        "description": "Respect first, Drama last..!!!",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "697e886ba389bb510c0344e8",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Kritika🪄",
        "promotion_target": null,
        "question": "",
        "rules": "1 Respect is compulsory..!\n\n2 No to disrespect or personal attacks.\n\n3 No bad language\n~ Savage ho, cheap nahi \n\n4 No drama, no unnecessary fights! Keep it classy...✨\n\n5 Negativity & backbiting strictly not allowed.\n\n6 Flirting allowed, desperation banned😌\n\n7 Everyone’s opinion matters – forcing yours doesn’t.\n\n8 No spamming, no forwards messages allowed✖️\n\n9 Healthy humour only ~ no offensive jokes.\n\n10 If it disturbs peace, it doesn’t belong here.\n\n11. Attention seekers will be ignored gracefully.\n\n12. Standards high, tolerance low.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 119
        },
        "title": "ꜱᴀᴠᴀɢᴇ 🍑 ꜱᴀɴꜱᴋᴀʀɪ",
        "type": "public",
        "updated": "2026-01-31T22:55:39Z",
        "url": "https://wakie.com/club/697e886ba389bb510c0344e8",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/JcKIJzULxWTJVRLfZM0iRLSVkYMOTlkJ/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-03-22T12:12:21Z",
        "description": "For a minute there, I lost myself, I lost myself!\n\nYou are programmed, not to be yourself, try to be yourself here and lose your 'self' that was never yours!",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69bfdca5537b7d95b3321717",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "D'yer Mak'er",
        "promotion_target": null,
        "question": "How can you be lost, if you got nowhere to go?",
        "rules": "1. Please keep your existential dread organized\n\n2. If someone is talking about falling apart, don't give any advice that defines your fall\n\n3. Proof of life - If you are not active, you will be revoked \n\n4. Trade your dignity to get a stable Wi-Fi \n\n5. Heavy breathing, existential sobbing, and eating crunchy snacks directly into the microphone are strictly forbidden.\n\n6. If you type something like, \"Wait, what is that scratching noise outside my window?\" and then immediately go offline for more than 24 hours, we will assume you have been abducted by cryptids.\n\n7. Loyalty is a hoax, let's try to explain this to ourselves. \n\nApology letter if you break any of the rules-\n\n\nDear Soul Brother,\n\n\nPlease accept my sincerest apologies for [insert minor infraction, e.g., perceiving you without permission / briefly expressing unwarranted optimism / existing too loudly in your general direction].\nIn a momentary lapse of judgment, I forgot that we are all just exhausted souls hurtling through an indifferent void. My actions added unnecessary friction to your already burdensome mortal experience, and I deeply regret it.\nI will immediately return to my designated corner of the abyss and resume my silent brooding. Thank you for your reluctant patience.\n\nRegretfully,\n[Your Name]",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 26
        },
        "title": "Karma Police",
        "type": "public",
        "updated": "2026-03-22T12:12:21Z",
        "url": "https://wakie.com/club/69bfdca5537b7d95b3321717",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/4AX3wpMB8lCygvHNSXqMsj02QsvWe0dZ/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-05-22T03:27:52Z",
        "description": "Kya Gane abhi bhi apke Dil ka Sukoon Hai ?\nTo Aayein aur Dil khol kar Gayein 🎤",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "682e99b88bd66739a0882dec",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "💖QUESTION❓🌸",
        "promotion_target": null,
        "question": "Be Respectful and Kind 🙏 ( Achi zaban nhi apki To Buri Zaban le kr yaha n aayein 😊) [**Your request will be confirmed only if you remain active and consistent in the club; otherwise, it may be revoked later.**]",
        "rules": "1. Don't Be RUDE to anyone.\n2. Speak Politely.\n3. No religious & political debate here.\n4.Do not abuse.\n5. Talk with everyone equally.\n6. U can sing or just simply listen whatever u prefer that's completely fine.\n7. Do not mock anyone here.\n8. Inactive members will be revoked from here.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 35
        },
        "title": "ℂℍ𝕀𝕋ℝ𝔸ℍ𝔸𝔸ℝ 🎹🎤🎼🎵🎶",
        "type": "public",
        "updated": "2025-05-22T03:27:52Z",
        "url": "https://wakie.com/club/682e99b88bd66739a0882dec",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/5V3e62Ul1diwhcA8MgNUq2fFigyRABrr/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-05-22T08:47:27Z",
        "description": "𝕁𝕦𝕤𝕥 𝚔𝚒𝚍𝚍𝚒𝚗𝚐😃🙂🙃....\n𝙻𝚊𝚞𝚐𝚑𝚒𝚗𝚐 𝚒𝚜 𝚗𝚘𝚝 𝚋𝚊𝚗𝚗𝚎𝚍 𝚑𝚎𝚛𝚎...",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "682ee49f537b7d0208aef5f5",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "🍀✨✿祈り✿✨🍀",
        "promotion_target": null,
        "question": "𝐡𝐨𝐰 𝐨𝐟𝐭𝐞𝐧 𝐲𝐨𝐮 𝐬𝐦𝐢𝐥𝐞?? 𝐇𝐨𝐰 𝐦𝐚𝐧𝐲 𝐟𝐚𝐜𝐞𝐬 𝐥𝐚𝐮𝐠𝐡𝐞𝐝 / 𝐬𝐦𝐢𝐥𝐞𝐝 𝐛𝐞𝐜𝐚𝐮𝐬𝐞 𝐨𝐟 𝐲𝐨𝐮??",
        "rules": "(Just kidding, hasna toh zaroori hai! 😂)\n\n1. Positive Vibes Only ✨\nLeave your stress at the door. Only good energy, goofy thoughts, and giggles allowed.\n\n\n2. No Judgy-Judgy 🚫😒\nWe laugh with, not at each other. Zero tolerance for negativity or sarcasm that stings.\n\n\n3. No Politics, No Padhai (unless it’s gossip) 🗣️🤫\nLet’s keep it light. No serious debates unless it ends with “Kya chutkula tha!”\n\n\n4. Be Weird, Be Wonderful 🌈🤪\nThere’s no such thing as “too random.” Share your 3 AM thoughts at 3 PM, we’re here for it.\n\n\n5. Participation = Love 💖📲\nMissing members will be hunted down with love and spammed with a sweet revoked message.\n\n\n6. Games, Quiz, Fun Allowed 🎮❓🎉\nReady for some madness? Games, quizzes, and all kinds of fun are welcome here!\n\n\n7. You’ll Be Added After You Talk On Air 🎤✅\nWant in the club? \nJust speak up on air  we will decide , when you'll be  officially one of us!\nOtherwise you are always welcomed here.😇☺️\n\n\n8. Rule #1 again: Hasna Mana Hai! 😂❤️\nBut actually—hasna toh full allowed hai. Har waqt. Har line mein.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 134
        },
        "title": "ℍ𝔸𝕊ℕ𝕒 𝕄𝔸ℕ𝕒 ℍ𝕒𝕚",
        "type": "public",
        "updated": "2025-05-22T08:47:27Z",
        "url": "https://wakie.com/club/682ee49f537b7d0208aef5f5",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/LVwQzvyBn1GmgLfA1YBtnzuRmvwF1fDq/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-03-17T00:20:23Z",
        "description": "Bunch of chill peeps who like to stay away from drama, can come here and chit chat",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69b89e47537b7df2c294909b",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Chihiro",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 24
        },
        "title": "Homies / Buddies ✌️",
        "type": "public",
        "updated": "2026-03-17T00:20:23Z",
        "url": "https://wakie.com/club/69b89e47537b7df2c294909b",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/Upt8QrncB3Au6ZPi9z4UuJ6tGT9xu7rx/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-06-11T20:41:53Z",
        "description": "Welcome to the Wakie Gaming Zone Club – a space built for pure fun, creativity, and great company! Here, we celebrate the joy of gaming – whether it's playing your favorites, creating new games together, or just sharing laughs over a friendly match. Our community thrives on positivity and respect, so we keep things simple: no abusive language, no disruptive behavior, no fighting. We treat each other like family, with kindness and decency at the heart of everything we do. So grab your seat, your imagination, or just a good vibe – and let’s enjoy the game together! 🎮✨\n\n❤️🏠❤️",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6849ea11537b7daf8b910dc2",
        "is_air_started": false,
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
        "question": "Up for Codenames ?",
        "rules": "No Abusive Language – Speak respectfully to everyone.\n\nNo Nuisance Talk – Avoid unnecessary drama or negativity.\n\nNo Fighting – Keep all interactions peaceful and friendly.\n\nTreat Everyone Like Family – Support, respect, and uplift each other.\n\nRespect the Game and the Players – Win or lose, enjoy the experience together.\n\nEncourage Creativity – Be open to new ideas and help build new games.\n\nHave Fun, Always – That’s what we’re here for!\n\nLet’s keep the club a safe, fun, and inspiring place for all. 🎲✨\n\nPlay some game with us to become a member",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 74
        },
        "title": "🅲🅾🅳🅴🅽🅰🅼🅴🆂",
        "type": "public",
        "updated": "2025-06-11T20:41:53Z",
        "url": "https://wakie.com/club/6849ea11537b7daf8b910dc2",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/vxtFIjZgqKjklWTpFRAnUOTsInV9lC9x/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-03-13T17:54:44Z",
        "description": "Waise bhi kon padhta hai description.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69b44f648bd6672b498f0f3d",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "࿇ 𒆜 B͓̽u͓̽n͓̽ 𒆜 ࿇",
        "promotion_target": null,
        "question": "Code word batao?",
        "rules": "Traffic rules toh follow karte nahi ho\nIss club ke rules kya hi follow karoge.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 56
        },
        "title": "𝐒𝐞𝐜𝐭𝐢𝐨𝐧 𝐀",
        "type": "public",
        "updated": "2026-03-13T17:54:44Z",
        "url": "https://wakie.com/club/69b44f648bd6672b498f0f3d",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/DnHYbJONQwvodk9FbdqKIcIQUAG9pAgc/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-14T05:37:08Z",
        "description": "This club is for persons who can genuinely respect other people.\nSinging, shayri, poetry recitation,discussions' adda☺☺",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69900a048bd66706c01d239e",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "🫶Samir❤️🔥",
        "promotion_target": null,
        "question": "",
        "rules": "1.Your request won't be accepted unless you talk first on mic. \n2.Leave your personal grudges aside. \n3.Respect everyone, if you can't please leave my club or you will be revoked. \n4.Bullying is not allowed.\n5.This club is not for discussing topics like Religion, Caste, Creed etc.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 77
        },
        "title": "🎻Musical hub 🎸🎶",
        "type": "public",
        "updated": "2026-02-14T05:37:08Z",
        "url": "https://wakie.com/club/69900a048bd66706c01d239e",
        "user_club": null
      },
      {
        "air_participants": 3,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/s00JRDr5uw88YfEJzga6tQ1O5dTXidIO/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/gMEdCs1BRFjfpRgYViTxb5NvOjrPigFK/{size}.jpg",
          "https://avatars.wak.ie/1thVPLc5yyZj0a1kamLCr66SBJGrycTO/{size}.jpg",
          "https://avatars.wak.ie/n5by7IjytV4OCMSXtqHLtiE567ZQ8dUg/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-02-04T16:27:41Z",
        "description": "0. GAWAIYE'S ARE NOT ALLOWED HERE. gana sunna hai ya gana hai toh please idhar mat aana. Warna kisi ne niche phek dia toh bura mat maniyega.\n\n1. Create topics and talk about stuff that's relevant to the club.\n\nNon-meaningful topics will be taken down.\n\n2. Be respectful to all the club members.\n\nHave fruitful and constructive dialogues.\n\n3. Be active and engage in club activities. Non-active members will be excluded from the club.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "67a23ffd50e06d9bc5097e2c",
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
        "owner_name": "Silent Soul",
        "promotion_target": null,
        "question": "अगर आप गाना गाते हैं तो कृप्या इधर ना आएं!!",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 166
        },
        "title": "The Bar Code",
        "type": "public",
        "updated": "2025-02-04T16:27:41Z",
        "url": "https://wakie.com/club/67a23ffd50e06d9bc5097e2c",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/bMH1VRuelPcWQSYVLPIvtDPu7eEPjNTp/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2023-06-30T08:56:15Z",
        "description": "It's a space free from judgment, where open-mindedness and empathy flourish.\n\nHere, to create bonds that transcend the boundaries of familiarity.\n__________________________________________\n\nNow go forth and enjoy, connections are forged in the realm of anonymity.♥️",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "649e98afac6e82a27b494115",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "ʙɪʀʏᴀɴ'ᴇ ʙɪᴄᴇᴘꜱ ♡",
        "promotion_target": null,
        "question": "Share one secret that nobody knows.",
        "rules": "You better know how to be normal human being-\nBAAKI - IF YOU CHOOSE NOT TO BE\n\n~BAKKi AAP TODENGE RULE HUM TODENGEE APKi  ****.🫶🏻",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 92
        },
        "title": "Dhurandhar",
        "type": "public",
        "updated": "2023-06-30T08:56:15Z",
        "url": "https://wakie.com/club/649e98afac6e82a27b494115",
        "user_club": null
      },
      {
        "air_participants": 1,
        "air_speakers": 1,
        "avatar": "https://club-avatars.wak.ie/jkM23uQaC02iOUpTLZ19EHxLedxqplQ3/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/UmPbmmAREhjIYK3BtjW7yDQiNxM5MlsA/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-01-31T17:41:32Z",
        "description": "🌹Gulabi Aakhein: where “what’s going on in life?” gets a real answer… with a little comedy.\n\n🌹 Not a club — a 2am support system with WiFi.\n\n🌹 Come saying “I’m fine,” end up giving a full life TED Talk. Allowed.\n\n🌹 If your brain is overactive at night and inactive during the day — welcome home.\n\n🌹 Serious conversations with unserious people. Real talk + humour.\n\n🌹 Need life meaning at 2am but don’t reply at 2pm? Perfect fit.\n\n🌹 No small talk. Either deep talk or meme-level nonsense.\n\n🌹 Silence isn’t awkward — sometimes meaningful, sometimes dramatic.\n\n🌹 Expect honest opinions, fun roasting, and random “are you okay?” check-ins.\n\n\n✔ Respect mandatory hai.\n\n✔ No abusive language. No personal attacks.\n\n✔ Virtual space hai — know your limits\n\n\n🌹 Life has ups and downs. Talk, laugh, vent — but maintain boundaries and dignity.\n\n🌹 Drama optional. Respect mandatory",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "697e3ecca114e7239d62228d",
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
        "owner_name": "Azzu",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 129
        },
        "title": "गुलाबी आँखें 😻💗🌹",
        "type": "public",
        "updated": "2026-01-31T17:41:32Z",
        "url": "https://wakie.com/club/697e3ecca114e7239d62228d",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/WHN15MdLm14jwTrjkmc43XfQoWgi5coN/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-04-30T06:14:02Z",
        "description": "Parallel Souls is where lust meets love: deep desires, soulful connections, and unspoken bonds that transcend the ordinary into the eternal.\n\" Where passion meets purpose, and souls connect beyond the physical \"",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6811bfaaee5258f8a719198f",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Nick Media",
        "promotion_target": null,
        "question": "What turns you on mentally before anything physical happens?",
        "rules": "1. Respect All Souls: Kindness is non-negotiable. No judgment, hate speech, or disrespect will be tolerated.\n\n2. Consent : Flirty or naughty talk is welcome only when it’s mutual. No pressure. No harassment.\n\n3. Real Over Perfect: Be authentic. This is a space for raw thoughts, honest feelings, and soulful conversations.\n\n4. Deep Before Dirty: Engage minds before bodies. We value connection more than just physicality.\n\n5.  No Drama Zone: Keep toxicity, gossip, and negativity out. We're here to elevate, not drain each other.\n\n6. Privacy Matters: What’s shared in the club stays in the club. Respect boundaries and confidentiality.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 33
        },
        "title": "Parallel Souls",
        "type": "public",
        "updated": "2025-04-30T06:14:02Z",
        "url": "https://wakie.com/club/6811bfaaee5258f8a719198f",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/RnusyHhTYXilzCOZ8VYZxLW820vZvPcZ/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-03-25T05:19:05Z",
        "description": "Respect is the only key to enter in this club 😇🙏🏻",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69c37049a114e78f217c43d7",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Jaatni 💢",
        "promotion_target": null,
        "question": "",
        "rules": "Haryanvi boliye🙂‍↕️😮‍💨",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 120
        },
        "title": "JAAT LAND 🧑🏻‍🦳",
        "type": "public",
        "updated": "2026-03-25T05:19:05Z",
        "url": "https://wakie.com/club/69c37049a114e78f217c43d7",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/2Eo4RUoN606UTATpSGIrNKF4KmWq1V92/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-22T09:01:40Z",
        "description": "Elegant Suave Stimulating Beastly  Savage Wild Notorious - No dumbo’s n bozos 🙏🏻",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "699ac5f48b1e4e6f9e1e09cc",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Nomad ⚡️",
        "promotion_target": null,
        "question": "Hop on air n talk to us 😊",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 100
        },
        "title": "Tease n Tango 😈",
        "type": "public",
        "updated": "2026-02-22T09:01:40Z",
        "url": "https://wakie.com/club/699ac5f48b1e4e6f9e1e09cc",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/jZsXvmcFSFKdG4RlPQiXsZW2QnfLdNII/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-12-30T09:53:32Z",
        "description": "Not all who wander are lost ⭐️\nUncovering the extraordinary in the ordinary! Welcome to the hunt of local secrets, hidden gems, and unforgettable adventures💎Follow the map to uncharted, hidden treasures⚓️ Dare to unlock the mystery🏴‍☠️",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6953a11c8bd667e293fcbe0d",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "𝓐𝓴𝓪𝓷𝓼𝓱𝓪🌷✨",
        "promotion_target": null,
        "question": "What’s the weirdest thing in your cupboard ?",
        "rules": "•Keep it civil: No offensive, aggressive, or inappropriate language.\n•Report: Zero tolerance for trolling, hate speech or harassment, you will face direct revocation.\n•Confidentiality: Do not share private information publicly on club.\n•Respectful dialogue: Avoid interrupting others, keep microphones muted unless speaking to reduce background noise.\n•Active Participation: Be the crew, not the passenger.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 43
        },
        "title": "ʜɪᴅᴅᴇɴ ᴛʀᴇᴀꜱᴜʀᴇ ❤️‍🔥",
        "type": "public",
        "updated": "2025-12-30T09:53:32Z",
        "url": "https://wakie.com/club/6953a11c8bd667e293fcbe0d",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/FRjRK1BLPIcF7tAQaYOSZhxpYAJagLZl/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-03-12T08:03:01Z",
        "description": "कह दो ज़रा 📻•॰०0",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69b27335a6143781932ffbd3",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "ऋषि 🦋….",
        "promotion_target": null,
        "question": "कह दो ज़रा📻॰०0",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 22
        },
        "title": "📻 कह दो ज़रा•॰०0",
        "type": "public",
        "updated": "2026-03-12T08:03:01Z",
        "url": "https://wakie.com/club/69b27335a6143781932ffbd3",
        "user_club": null
      },
      {
        "air_participants": 2,
        "air_speakers": 2,
        "avatar": "https://club-avatars.wak.ie/0ZneR47gXcibs1cDGaCpYk3FFqt3WxZD/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/aMqxMKy1BMAr8mBZSCfGVVoeKAaNXCKo/{size}.jpg",
          "https://avatars.wak.ie/0xABPo9Ut9TtiBedukNcP4hr87zyQZJ8/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-03-19T13:02:21Z",
        "description": "..........",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69bbf3ddeef03059ad0bfdeb",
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
        "owner_name": "Manav",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 50
        },
        "title": "The Gossip Hub",
        "type": "public",
        "updated": "2026-03-19T13:02:21Z",
        "url": "https://wakie.com/club/69bbf3ddeef03059ad0bfdeb",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/IPgwOesPVCPgXVmSO70HK1qSlLr4NzFm/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-03-23T16:49:28Z",
        "description": "Yahan sach kam aur “mere sources ke hisaab se” zyada chalta hai 😌\nAao Behen Chugli Kare 💅 ek aisa pavitra sthal hai jahan log dusron ki life sudharne ke liye… unki poori kahani analyse karte hain 🤡\n☕ Yahan kya hota hai?\n“Mujhe toh farak nahi padta” bolke 2 ghante discussion\nNormal baat ko Netflix series bana dena\n“Kisi ko mat batana” se start aur 10 logon tak end\nHar baat pe expert opinion (chahe kisi ne poocha ho ya nahi)\nAur sabse important: free ka entertainment 😏",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69c16f1846c0cddb589b3ed1",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Hand Pump",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 26
        },
        "title": "गाजर का हलवा 🥕🍮",
        "type": "public",
        "updated": "2026-03-23T16:49:28Z",
        "url": "https://wakie.com/club/69c16f1846c0cddb589b3ed1",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/WuNVSEQKWC1tpllq9UmUR7LOlVimshRg/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-19T07:14:15Z",
        "description": "💫Be real. Be kind. Be you💫",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6996b8478bd667f8d4cbf499",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "🌼....SYRA....🌼",
        "promotion_target": null,
        "question": "Agar tum invisible ho jao ek din ke liye, to sabse pehle kya karoge?•••👀💗🫶🏻💫",
        "rules": "💗No Judging – Everyone is different, and that’s beautiful.. \n\n💗No Hate – Respect every opinion..",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 44
        },
        "title": "JUST BE YOU•••★💜",
        "type": "public",
        "updated": "2026-02-19T07:14:15Z",
        "url": "https://wakie.com/club/6996b8478bd667f8d4cbf499",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/fy1xqELBZDuPggZgvOT7VUeIbl4gdvh9/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-10-31T04:39:19Z",
        "description": "Make friends and enemies freely in the club .\nAnd stay happy 🙂.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69043d77a114e7c13c79790d",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "I.A.S",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 14
        },
        "title": "Wakie shudh vichar ✨🧿",
        "type": "public",
        "updated": "2025-10-31T04:39:19Z",
        "url": "https://wakie.com/club/69043d77a114e7c13c79790d",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/23c3E22oY3yIS99mggVwxrKUGO3RQdBi/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2024-06-27T14:40:41Z",
        "description": "the Jhelum, Chenab, Raavi, Sutlej, and Beas.\n\nDilwalon ka club hai, SANJHA 🌺PANJAB\nYahan baatein hoti hain bilkul without grudge\nWakie pe aake milte hain, doston ke yeh pyare yaar\nRaat bhar hasi aur masti lagta hai khushiyo ka baazaar\nHar pal masti har pal maza aur kya hai zindagi\nSANJHA 🌺PUNJAB pe aao aur baanto khushi hi khushi\nDil se dil milte hain, yahan har pal hai pyara\nWakie ke is rangmanch pe, hai yaariyon mela\nEmojis aur jokes se, bhar jaate hain comment box\nSANJHA 🌺PUNJAB ye club nahi ye hai jukebox",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "667d79e9ee5258e2a1faaab9",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "𝐌𝐞𝐡𝐫𝐞𝐞𝐧 𝐊𝐚𝐮𝐫 🌺",
        "promotion_target": null,
        "question": "Please come on air first🙏give us chance to know you🌺\nU will be added only once 😊",
        "rules": "🌺We value a respectful and inclusive environment in our club. To maintain this atmosphere, we ask that all members avoid discussions or debates related to religion. Let's focus on topics that everyone can comfortably engage in. THANK YOU FOR YOUR UNDERSTANDING 🙏🙏🙏\n\nKHUSH RAHO ND REHNE DO🌺",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 91
        },
        "title": "SANJHA 🌺 PANJAB\n(ਪੰਜਾਬ)",
        "type": "public",
        "updated": "2024-06-27T14:40:41Z",
        "url": "https://wakie.com/club/667d79e9ee5258e2a1faaab9",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/E6s6DnETK4tuHBiSgMPcGJTucLifpNWB/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2024-10-19T01:32:03Z",
        "description": "Use to be Manifestation Club\n\nVery limited Member Club. Will add once got to know you. Appreciate your patience 🌻\n\nGuests are as welcome as Members.\n\nJoin us on a transformative journey to unlock your potential! Our community focuses on the power of positive thinking, goal setting, and visualization techniques. \nTogether, we share experiences, tips, and support each other in manifesting our dreams into reality. Whether you're a beginner or experienced, all are welcome to explore and grow in this empowering space.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "67130c131dab80dc649c8b37",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Shabd ♡",
        "promotion_target": null,
        "question": "Please only send the request to join if you already know/vibe with Shabd ♡ , Also please don't mind, appreciate your understanding 🌻",
        "rules": "1. Be nice to people for no reason guys 🫰🏻🌻\n2. No simping/flirting ❌\n3. No Singing, Story telling without permission ❌\n4. Don't put any other club reference in chat or topic anywhere ❌\n5. Don't ask for call mod, Adminship or leadership. If felt needed, callmod or Adminship will be given to you. ❌\n6. No abuse or fighting in club ❌ \n7. Banned users or inactive users will be revoked from club. Please don't mind.\n\nIf any of the above rules you failed to align with, either respectfully leave the club yourself or I have to remove you.\n\nAppreciate your understanding 🫰🏻🌻",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 91
        },
        "title": "Shabd's Club ♡🌙",
        "type": "public",
        "updated": "2024-10-19T01:32:03Z",
        "url": "https://wakie.com/club/67130c131dab80dc649c8b37",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/skKrynHbgn90L8dYQsJpE0ipueI0vyxq/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-01-16T12:04:13Z",
        "description": "This club is a chill space to connect with like minded souls 💬🤝 talk, vibe, laugh 😄, share your thoughts, or just listen 🎧. \nThis club is all about real conversations and positive energy 💫.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6788f5bdbb73fc35f335276e",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Who",
        "promotion_target": null,
        "question": "Imagine your day as a simple cartoon frame.\nWhat’s happening in it?\n\n(Also Try to Talk 🗣️ On air to get your club request accepted faster ✅ )",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 131
        },
        "title": "Alleviate",
        "type": "public",
        "updated": "2025-01-16T12:04:13Z",
        "url": "https://wakie.com/club/6788f5bdbb73fc35f335276e",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/WPbx6R0EFrYtxRD4gNhE6Ns55Q5aGWfK/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-01-02T10:22:34Z",
        "description": "Petals of Memories is a garden of hearts a safe space where memories fall like petals,emotions breathe freely,and even the quietest feelings find a home...🏡\nThis is our safe space  where no one is judged,no one is rushed,and everyone belongs to family....🌷",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69579c6aa614375786748177",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Sanmikshya..💜",
        "promotion_target": null,
        "question": "Who feels like your safe space here on Wakie?",
        "rules": "1-No abuse, no drama ...Say it nicely or zip it! 😌\n2-Safe space always 🫶...Share your thoughts, but keep it gentle.\n3-No bullying, no hate ..If you came to roast, roast yourself instead! 😄\n4-Respect the petals 🌷...People’s feelings are fragile handle with care.\n5-Privacy matters ..What’s said here, stays here (like your own secrets 😏).",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 23
        },
        "title": "Petals of memories 🥀",
        "type": "public",
        "updated": "2026-01-02T10:22:34Z",
        "url": "https://wakie.com/club/69579c6aa614375786748177",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/cGvKrFWbjdql9s1E0BFjrAjW97jDhAgZ/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-12-12T05:13:50Z",
        "description": "Smile Squad Club is a vibrant community built on positivity, kindness, and togetherness. We believe that a simple smile can create meaningful connections and brighten lives. Through teamwork, creativity, and engaging activities, the club encourages confidence, compassion, and mutual support, aiming to spread happiness and create a welcoming environment for everyone✨",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "693ba48e8b1e4e7d507c05c9",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "X𝒊𝒏𝒛𝒖✧",
        "promotion_target": null,
        "question": "What kind of person are you?",
        "rules": "1) All members must treat each other with respect, kindness, and positivity at all times.\n\n2) Bullying, discrimination, or negative behavior is strictly not allowed.\n\n3) Members should actively participate in club activities and support team efforts.\n\n4) Punctuality and discipline must be maintained \n\n5) Every member’s ideas and opinions should be heard and valued.\n\n6) Maintain a friendly, safe, and inclusive environment for everyone.\n\n7) Follow instructions given by club leaders and coordinators.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 53
        },
        "title": "Smile Squad😃",
        "type": "public",
        "updated": "2025-12-12T05:13:50Z",
        "url": "https://wakie.com/club/693ba48e8b1e4e7d507c05c9",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/AVKbWng6byyJGl4WQKYSfieIuk886ApN/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-03-16T16:37:17Z",
        "description": "💫✨⚡Welcome to the 🌊The Insight Lounge 🔥 , where Curiosity meets Conversations!! ✨🪄💫\n\n⚡⚡This group is a space to meet new people, learn about different cultures, and share experiences about life with mutual respect. Feel free to express yourself, share ideas and perspectives about life and engage in meaningful conversations. ⭐⭐\n\n💫💫Consider this as a safe haven for your inner side to come out  in unabashed ways , you won't be judged here for bringing out your fears , anxiety and things that stay deep within but we feel constrained within. We already go through a lot in real life due to chaos , void  , scars or many issues in life , so let's jointly make this space a harmonious atmosphere where we learn from each other and open up in uninhibited ways , get some ideas and values to eventually have a feel good factor , positive impact and buoyancy in the the real life ( and that matters the most ) ✨✨\n\n✨✨Thus we shall be engaging mostly in Topic based conversations about life where we get to learn from each other , share insights , instill courage and motivation to fellow members .✨✨\n\n💃Let's also keep the space light , have relaxed and humorous conversations at times to cut off from the stress , boredom and seriousness elements in life 🕺\nOut Here, you can also showcase your talents- feel free to sing , play instruments , do shayriz , ghazals to light up the atmosphere with your magic 🪄 ✨ \n\n🪄We have a vision to make this space  a thought sanctuary , a room of reflections of our inner sides and thus we present to you a lounge called \" 🌊 The Insight Lounge 🔥\"  to sit back , chill ,relax , interact  and converse effectively adding value and essence  to each other's lives !!💫\n\n🎊🎊Let's keep this space  positive, friendly, and full of good vibes! And finally make sure you enjoy your time here and smile a bit more 😊😊😊",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "67d6fe3dee525869b93a11fd",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "🌻Happiness🌻",
        "promotion_target": null,
        "question": "🌻What makes you feel soulfully amazing in life and what value do you want to add in this club 🌻?",
        "rules": "🚨 Red Signal ( You may be revoked if you do any kind of these activities )\n\n 🚦 Abusive language and fights will not be tolerated.\n\n🚦 No caste, religion discrimination, or political party disputes.\n\n 🚦Respect each other and value privacy\n\n 🚦Request not to bring personal issues , disputes and DM matters in this space . \n\n 🚦Avoid playing mind games ,  you may get called out publicly .\n\n 🚦Strict Zero tolerance towards one to one or public ogling , It isn't really expensive to treat each other with dignity ⚡⚡\n\n⭐⭐Some Yardsticks to feel Valued and be an effective participant /member\n\n⭐Value when You are Valued \n⭐Listen and try to catch the rhythm of the ongoing conversation\n⭐Relax , pause , take turns and speak \n⭐Think a bit before you speak \n\n⚡⚡You can have your personal & private  talks using the personal DM feature or hire pigeons , send letters ( we may ofcourse help share ideas 🙃).We don't encourage that in this space ⚡⚡",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 96
        },
        "title": "🌊𝓣𝓱𝓮 𝓘𝓷𝓼𝓲𝓰𝓱𝓽 𝓛𝓸𝓾𝓷𝓰𝓮 🔥",
        "type": "public",
        "updated": "2025-03-16T16:37:17Z",
        "url": "https://wakie.com/club/67d6fe3dee525869b93a11fd",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/Mk2H0vEt0yPW0CxiKe2wLuUctjLtVQJF/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-06-21T15:23:14Z",
        "description": "Preservation of cherished moments or emotions...🍁\n\n🌸 Petals of Memories 🌸\nA soft, sentimental space where hearts bloom and memories blossom.\n🌷✨where members come for the vibes and accidentally stay for the drama. \n🪷We collect memories the way kids collect candy sticky,colorful,and occasionally stolen from someone else’s stash.Everyone here is a petal some soft,some spiky,all slightly weird in their own adorable way.Together we’re building a garden that’s 50% friendship,50% gossip,and 100% chaos.\n\n\nJoin us, and let’s make memories that never fade  only bloom. 💖",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6856ce629f8893ff63770c18",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Sanmikshya..💜",
        "promotion_target": null,
        "question": "\"If you got a magical rose in Wakie that grants friendship forever, who are you handing it to? 🌸\"",
        "rules": "🌸✨ Petals of Memories – Our Little Garden Rules ✨🌸\n\n1:- Bring your petals  share your giggles 😆,tiny dramas 🐝,and random thoughts 💭.....\n\n2:-Water💧the garden sprinkle love💕,hugs 🤗,and happy vibes 🌈.\n\n3:- Tea time gossip sweetly ☕💌 (no storms please 🌦️).....\n\n4:-No petal plucking be kind🐰and gentle🐥to every little bloom...🌷\n\n5:- Secrets in the soil shhh 🤭, we keep it safe like a treasure 🐚.\n\n6:-No long ghosting disappear too long and we’ll send squirrels to find you 🐿️.\n\n7:-Fun required more giggles 😜,less stress 😌,always magic 🪄 ✨..",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 77
        },
        "title": "Fragments of petals 🥀",
        "type": "public",
        "updated": "2025-06-21T15:23:14Z",
        "url": "https://wakie.com/club/6856ce629f8893ff63770c18",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/Ot1YHT46JiXEphPvAdWZ7B1d7ebI92rR/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2025-09-23T08:27:44Z",
        "description": "CONVERSATION CAFE",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "68d25a002d705a2561ddc902",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "ISHAAN MUKHOPADHYAY",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 51
        },
        "title": "CONVERSATION CAFE",
        "type": "public",
        "updated": "2025-09-23T08:27:44Z",
        "url": "https://wakie.com/club/68d25a002d705a2561ddc902",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/yfAGiPWmxvi1QJp9VfbYMOOFEWCiUpAl/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-11T10:01:07Z",
        "description": "We read bare act here",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "698c53632d705a93df1b7559",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Mard Banno Mard",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 39
        },
        "title": "My law school",
        "type": "public",
        "updated": "2026-02-11T10:01:07Z",
        "url": "https://wakie.com/club/698c53632d705a93df1b7559",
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
        "category": "popular",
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
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/h0CFof1Izvgo2mhrTYKFfpt1rxnQG3sn/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-04T18:57:27Z",
        "description": "Grateful for the hate and the love .",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69839697eef030f806341e86",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Kritikshaa🩷🩶",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 99
        },
        "title": "Gratitude 🙏",
        "type": "public",
        "updated": "2026-02-04T18:57:27Z",
        "url": "https://wakie.com/club/69839697eef030f806341e86",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/AM3R0XEgljofrdQRt01oxM3gQYwgG5Av/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-01-03T16:28:24Z",
        "description": "Procrastination is the only thing which is stopping you from living your best life 🧬🧬🧬",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "695943a8537b7d45d35901f7",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Penny",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 53
        },
        "title": "The Hogwarts Library✨✨",
        "type": "public",
        "updated": "2026-01-03T16:28:24Z",
        "url": "https://wakie.com/club/695943a8537b7d45d35901f7",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/6fRLN0ef1dKPJtNDG8HA1KsHfIBkIlfQ/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-05T18:13:38Z",
        "description": "ChatterVox",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6984ddd2a389bbfac7cfb86a",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "𝗦𝗶𝗹𝘃𝗲𝗿𝗙𝗼𝘅",
        "promotion_target": null,
        "question": "You need to Speak First.",
        "rules": "🙄",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 56
        },
        "title": "𝘾𝙝𝙖𝙩𝙩𝙚𝙧𝙑𝙤𝙭",
        "type": "public",
        "updated": "2026-02-05T18:13:38Z",
        "url": "https://wakie.com/club/6984ddd2a389bbfac7cfb86a",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/t4Dsuf6F6NeO2cnItdpXWcRLGjoDcVHw/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-03-13T22:52:58Z",
        "description": "Everything’s better with good friends✨",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69b4954a8b1e4ea4ea4a277d",
        "is_air_started": false,
        "language": {
          "code": "hi",
          "is_special": false,
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Troublemaker🔥",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 64
        },
        "title": "Ache Log 🫶🏻🙌🏻✨",
        "type": "public",
        "updated": "2026-03-13T22:52:58Z",
        "url": "https://wakie.com/club/69b4954a8b1e4ea4ea4a277d",
        "user_club": null
      },
      {
        "air_participants": 0,
        "air_speakers": 0,
        "avatar": "https://club-avatars.wak.ie/TI6dnroltuLjlNKtrVMyKfGdHMZtk8Zv/{size}.jpg",
        "avatars": [],
        "can_be_promoted": null,
        "category": "popular",
        "created": "2026-02-18T15:54:24Z",
        "description": "Just fun...no emotional talks..",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6995e0b0a389bb1e29432571",
        "is_air_started": false,
        "language": {
          "code": "en",
          "is_special": false,
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Sawera",
        "promotion_target": null,
        "question": "",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 194
        },
        "title": "Toast n roast",
        "type": "public",
        "updated": "2026-02-18T15:54:24Z",
        "url": "https://wakie.com/club/6995e0b0a389bb1e29432571",
        "user_club": null
      },
      {
        "air_participants": 10,
        "air_speakers": 7,
        "avatar": "https://club-avatars.wak.ie/c4REwxFF2ocXDiPmbaFce5IM6TnSsI7q/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/hUbK5nHzzpq1KkURlW8OdpxFX5ky7UXi/{size}.jpg",
          "https://avatars.wak.ie/InTERzooRleEjpINF9ToKjXD1k24YBR6/{size}.jpg",
          "https://avatars.wak.ie/EsDIXF7W3d5AjE3TP6urpUnqShpc0CKh/{size}.jpg",
          "https://avatars.wak.ie/A1wcZ8tkABwhmOS3jrsVIAwtg2MKwjiq/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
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
        "category": "on_air",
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
        "category": "on_air",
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
        "category": "on_air",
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
        "category": "on_air",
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
        "category": "on_air",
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
        "category": "on_air",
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
        "category": "on_air",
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
        "category": "on_air",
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
        "category": "on_air",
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
      },
      {
        "air_participants": 4,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/a0OeNd6KVx9ZayUMhwkmY6alINSvYqDK/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/U7oCTlF7fccdTIl9fhKFzv9QVZ2DfNkR/{size}.jpg",
          "https://avatars.wak.ie/69BK2t0fd6BydlFNCycDul7a1HOlpvnp/{size}.jpg",
          "https://avatars.wak.ie/T1mRIboBps9fSzfg31EN45j0EJSOS4yg/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2022-04-17T14:30:47Z",
        "description": "🎙️🅂🄸🄽🄶 ᴼᵁᵀ🎙️\n\"गाना आए या ना आए गाना चाहिए\" \n𝒲𝒽ℯ𝓉𝒽ℯ𝓇 𝓎ℴ𝓊'𝓇ℯ 𝒶 𝓃ℴ𝓋𝒾𝒸ℯ ℴ𝓇 𝒶𝓃 ℯ𝓍𝓅ℯ𝓇𝒾ℯ𝓃𝒸ℯ𝒹 𝓈𝒾𝓃ℊℯ𝓇, ℴ𝓊𝓇 𝒸𝓁𝓊𝒷 𝓂ℯ𝓂𝒷ℯ𝓇𝓈 𝓌𝒾𝓁𝓁 𝒽ℯ𝓁𝓅 𝓎ℴ𝓊 𝒷ℴℴ𝓈𝓉 𝓎ℴ𝓊𝓇 𝒸ℴ𝓃𝒻𝒾𝒹ℯ𝓃𝒸ℯ.\n\n🇩 🇪 🇸 🇨 🇷 🇮 🇵 🇹 🇮 🇴 🇳 \n----------------------------------------------------------\n🅂🄸🄽🄶 ᴼᵁᵀ C̶L̶U̶B̶  ⁱˢ ⁿᵒᵗ ʲᵘˢᵗ ᵃᵇᵒᵘᵗ ˢⁱⁿᵍⁱⁿᵍ, ⁱᵗ'ˢ ᵃᵇᵒᵘᵗ ᵇᵘⁱˡᵈⁱⁿᵍ ˡᵃˢᵗⁱⁿᵍ ᶠʳⁱᵉⁿᵈˢʰⁱᵖˢ. ˢʰᵃʳᵉ ʸᵒᵘʳ ˡᵒᵛᵉ ᶠᵒʳ ᵐᵘˢⁱᶜ ʷⁱᵗʰ ˡⁱᵏᵉ⁻ᵐⁱⁿᵈᵉᵈ ⁱⁿᵈⁱᵛⁱᵈᵘᵃˡˢ, ᶜʳᵉᵃᵗᵉ ᵇᵉᵃᵘᵗⁱᶠᵘˡ ᵐᵉᵐᵒʳⁱᵉˢ, ᵃⁿᵈ ᵉˣᵖᵉʳⁱᵉⁿᶜᵉ ᵗʰᵉ ⁱⁿᶜʳᵉᵈⁱᵇˡᵉ ᵇᵒⁿᵈ ᵗʰᵃᵗ ᵐᵘˢⁱᶜ ᶜᵃⁿ ᶜʳᵉᵃᵗᵉ.\n\n🌿𝒫ℯ𝒶𝒸ℯ𝒻𝓊𝓁 𝓅𝓁𝒶𝒸ℯ 𝓉ℴ 𝓈𝓉𝒶𝓎 🧘🍃\n\n\nWe've reached 1,000 members! A huge achievement that's all thanks to every single one of you.\n\n📅 Fri, 29 Mar, 2024\r\n\n⭐ Outstanding Admins:\r\n\r\n🛡️ Centi\r\n🛡️ Aashvi\r\n🛡️ Noodles\r\n🛡️ Hiri\r\n🛡️ Tessa\r\n🛡️ Jasmine\r\n🛡️ Orion\r\n🛡️ Nikhil\r\n🛡️ Shawn\r\n🛡️ Khushi\r\n🛡️ Isha\r\n🛡️ Hope\r\n🛡️ DangerGirl\r\n🛡️ Yennefer\r\n🛡️ Gugiyububy\r\n\r\n💫 Incredible Singers:\r\n\r\n🎙️ Dr.Deadpool\r\n🎙️ Versado\r\n🎙️ Mr.Grey NicestRudeGuy\r\n🎙️ Euphoria\r\n🎙️ ZEDD\r\n🎙️ Hassan Akhund\r\n🎙️ The Singing Welder\r\n🎙️ Priya\r\n🎙️ Vish Rajpoot\r\n🎙️ Praveen\r\n🎙️ Jahangir\r\n🎙️ Aditi Anand \r\n🎙️ Shaswat\r\n🎙️ Wolfie\r\n🎙️ Lucy\r\n🎙️ Aksha\r\n🎙️ Glitched\r\n🎙️ Adarsh\n🎙️ Swara\n🎙️ Sanket Tanwar\n🎙️ Prithvi\n🎙️ Sundram kumar thakur\n🎙️ Noopur Sanjana Dan \n🎙️ Sukoon \n🎙️ Distant Moon \n🎙️ Jazz\n🎙️ Wide Ball\n🎙️ Astronaut\r\n\r\n💝 Exceptional Contributors:\r\n\r\n🎖️ Mr-Oreo\r\n🎖️ Bella\r\n🎖️ Luck\r\n🎖️ AMIT\r\n🎖️ Awara Panchhi\r\n🎖️ 56\r\n🎖️ Alcie\r\n🎖️ Breeze\r\n🎖️ Aroma\r\n🎖️ Princess\r\n🎖️ Akshita\r\n🎖️ Unicorn\r\n🎖️ Lucky\r\n🎖️ Tapioca\r\n🎖️ Honesty\r\n🎖️ Komal\r\n🎖️ Sincere\r\n🎖️ Smith\r\n🎖️ Jais\r\n🎖️ Nobi\r\n🎖️ KayVee\r\n🎖️ Ishq\r\n🎖️ RDX\r\n🎖️ Radioactive\r\n🎖️ ZzzzzzZzz\r\n\r\n🚧🚧🚧🚧🚧🚧🚧🚧🚧🚧\r\n\n\n☑ ᴿᵉᵃᵈʸ ᵗᵒ ᶜʰᵃᵗ, ᶜʰᵘᶜᵏˡᵉ, ᵃⁿᵈ ᵐᵃᵏᵉ ⁿᵉʷ ᵖᵃˡˢ? ᴶᵒᶦⁿ ᵗʰᵉ ᶜʳᵉʷ ᵃⁿᵈ ˡᵉᵗ ᵗʰᵉ ᵍᵒᵒᵈ ᵗᶦᵐᵉˢ ʳᵒˡˡ! \n\n🔩ᴮᴬᴰ 🄶🅄🅈🅂\nhttps://wakie.com/club/654e4e34128a2ce3180cbd5b",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "625c24972d705ac36e679139",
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
        "owner_name": "ƤΘΓTIΔ🌍⛈️🌈🌠🌦️🍃🌨️☄️🌱",
        "promotion_target": null,
        "question": "\"𝒲𝒽ℴ 𝓌ℴ𝓊𝓁𝒹 𝓎ℴ𝓊 𝒸ℴ𝓂𝓅𝒶𝓇ℯ 𝓎ℴ𝓊𝓇 𝓈𝒾𝓃ℊ𝒾𝓃ℊ 𝓈𝓉𝓎𝓁ℯ?\"",
        "rules": "ⓇⓊⓁⒺⓈ #1🌠\n\n➊ 𝑴𝒆𝒎𝒃𝒆𝒓 𝒘𝒊𝒍𝒍 𝒃𝒆 𝒓𝒆𝒗𝒐𝒌𝒆𝒅 𝒃𝒚 𝑨𝒅𝒎𝒊𝒏 𝒘𝒊𝒕𝒉𝒐𝒖𝒕 𝒂 𝒘𝒂𝒓𝒏𝒊𝒏𝒈 𝒐𝒓 𝒂𝒏𝒚 𝒏𝒐𝒕𝒊𝒄𝒆, 𝒘𝒉𝒐'𝒔 𝒎𝒐𝒕𝒊𝒗𝒆 𝒊𝒔 𝒕𝒐 𝒂𝒃𝒖𝒔𝒆 𝒐𝒓 𝒊𝒏𝒔𝒖𝒍𝒕 𝒐𝒓 𝒉𝒖𝒓𝒕 𝒂𝒏𝒚𝒃𝒐𝒅𝒚.\n﹡ ᵒⁿᶜᵉ ᵗʰᵉ ᵃᵈᵐⁱⁿ ʷⁱˡˡ ᵐᵉⁿᵗⁱᵒⁿ ᵗʰᵉ ʳᵉᵃˢᵒⁿ ᶠᵒʳ ᵗʰᵉ ʳᵉᵛᵒᶜᵃᵗⁱᵒⁿ. ᵗʰᵉʳᵉ ʷⁱˡˡ ᵇᵉ ⁿᵒ ᶠᵘʳᵗʰᵉʳ ᶜˡᵃʳⁱᶠⁱᶜᵃᵗⁱᵒⁿ ᵃⁿᵈ ᶠᵘʳᵗʰᵉʳ ᵈⁱˢᶜᵘˢˢⁱᵒⁿ ᵒⁿ ᵗʰⁱˢ ᵗᵒᵖⁱᶜ.\n➋ 𝑵𝒐 𝑷𝒓𝒐𝒎𝒐𝒕𝒊𝒏𝒈 𝑶𝒕𝒉𝒆𝒓 𝑪𝒍𝒖𝒃𝒔, 𝑶𝒓 𝑶𝒕𝒉𝒆𝒓 𝑷𝒆𝒓𝒔𝒐𝒏𝒂𝒍 𝑳𝒊𝒏𝒌𝒔. \n﹡ ʸᵒᵘ ʷⁱˡˡ ᵇᵉ ʳᵉᵛᵒᵏᵉᵈ ⁱⁿˢᵗᵃⁿᵗˡʸ ᵇʸ ᵃᵈᵐⁱⁿ.\n➌ 𝑵𝒆𝒗𝒆𝒓 𝑩𝒆𝒈 𝑭𝒐𝒓 ADMIN-BADGE 📛 ⁽ ⁱᵗ'ˢ ⁿᵒᵗ ᵃ ᶜᵃⁿᵈʸ 🍬⁾\n﹡ ᵒⁿˡʸ ᵘˢᵉʳˢ ʷʰᵒ ᵃʳᵉ ᵗʰᵉ ᵐᵒˢᵗ ᵃᶜᵗⁱᵛᵉ ⁱⁿ ᵗʰⁱˢ ᶜˡᵘᵇ, ᵃⁿᵈ ʷʰᵒ ᵃʳᵉ ʳᵉᵖᵘᵗᵃᵇˡᵉ ᵃⁿᵈ ʳᵉˢᵖᵒⁿˢⁱᵇˡᵉ ᵐᵉᵐᵇᵉʳˢ ᵒᶠ ᵗʰᵉ ʷᵃᵏⁱᵉ ᶜˡᵘᵇ ᶜᵒᵐᵐᵘⁿⁱᵗʸ.\n﹡ ᵒⁿˡʸ ⁱⁿᵈⁱᵛⁱᵈᵘᵃˡˢ ⁱⁿ ᵐʸ ⁱⁿⁿᵉʳ ᶜⁱʳᶜˡᵉ ᵒʳ ᵗʰᵒˢᵉ ᶜᵒⁿⁿᵉᶜᵗᵉᵈ ᵗᵒ ᵐʸ ᶠʳⁱᵉⁿᵈˢ.\n\n🌿𝒲ℯ 𝓌𝒶𝓃𝓉 𝒶 𝒽ℯ𝒶𝓁𝓉𝒽𝓎 𝒶𝓃𝒹 𝒻𝓇𝒾ℯ𝓃𝒹𝓁𝓎 ℯ𝓃𝓋𝒾𝓇ℴ𝓃𝓂ℯ𝓃𝓉 . 🧘🍃\n\nⓇⓊⓁⒺⓈ #2🌠\n\r\n🅐🅓🅜🅘🅝🅢 Rᴇsᴘᴏɴsɪʙɪʟɪᴛɪᴇs\r\n\r\n➊ 𝑰𝒇 𝒂𝒏𝒚𝒐𝒏𝒆 𝒊𝒔 𝒓𝒆𝒗𝒐𝒌𝒆𝒅 𝒃𝒚 𝒎𝒊𝒔𝒕𝒂𝒌𝒆 𝒊𝒕'𝒔 𝒚𝒐𝒖𝒓 𝒓𝒆𝒔𝒑𝒐𝒏𝒔𝒊𝒃𝒊𝒍𝒊𝒕𝒚 𝒕𝒐 𝒊𝒏𝒗𝒊𝒕𝒆 𝒕𝒉𝒆𝒎 𝒃𝒂𝒄𝒌.\r\n➋ 𝑻𝒓𝒚 𝒕𝒐 𝒔𝒕𝒂𝒚 𝒂𝒄𝒕𝒊𝒗𝒆 𝒊𝒏 𝒕𝒉𝒆 𝒄𝒍𝒖𝒃 𝒘𝒉𝒆𝒏𝒆𝒗𝒆𝒓 𝒊𝒕'𝒔 𝒑𝒐𝒔𝒔𝒊𝒃𝒍𝒆 𝒇𝒐𝒓 𝒚𝒐𝒖.\r\n➌ 𝑵𝒐 𝑰𝒏𝒗𝒊𝒕𝒂𝒕𝒊𝒐𝒏𝒔 𝒐𝒓 𝑨𝒅𝒎𝒊𝒕𝒕𝒂𝒏𝒄𝒆 𝒇𝒐𝒓 𝑹𝒆𝒗𝒐𝒌𝒆𝒅 𝑴𝒆𝒎𝒃𝒆𝒓𝒔 𝒇𝒐𝒓 24 𝑯𝒐𝒖𝒓𝒔.\r\n  ﹡ʳᵉᵛᵒᵏᵉᵈ ᵐᵉᵐᵇᵉʳˢ ʷⁱˡˡ ⁿᵒᵗ ᵇᵉ ᵃˡˡᵒʷᵉᵈ ᵗᵒ ˢᵖᵉᵃᵏ ⁽ᵒⁿ⁻ᵃⁱʳ⁾ ᵘⁿˡᵉˢˢ ᵍᵉᵗ ᵖᵉʳᵐⁱˢˢᵒⁿ ᵇʸ ˡᵉᵃᵈᵉʳ.\r\n\nCᴀʟʟ 🅜🅞🅓 Rᴇsᴘᴏɴsɪʙɪʟɪᴛɪᴇs\r\n\r\n➍ 𝑺𝒑𝒓𝒆𝒂𝒅 𝒔𝒐𝒎𝒆 𝒄𝒉𝒆𝒆𝒓 𝒃𝒚 𝒘𝒆𝒍𝒄𝒐𝒎𝒊𝒏𝒈 𝒆𝒂𝒄𝒉 𝒂𝒏𝒅 𝒆𝒗𝒆𝒓𝒚 𝒑𝒆𝒓𝒔𝒐𝒏 𝒆𝒏𝒕𝒆𝒓𝒊𝒏𝒈 𝒕𝒉𝒆 𝒄𝒍𝒖𝒃!\n➎ 𝑰𝒏𝒗𝒊𝒕𝒆 𝑨𝒍𝒍 𝑴𝒖𝒔𝒊𝒄𝒂𝒍 𝑺𝒐𝒓𝒄𝒆𝒓𝒆𝒓𝒔 𝒇𝒐𝒓 𝒕𝒉𝒆 𝑮𝒓𝒂𝒏𝒅 𝑱𝒂𝒎\r\n➏ 𝑫𝒐 𝒏𝒐𝒕 𝒂𝒍𝒍𝒐𝒘 𝒈𝒖𝒆𝒔𝒕 𝒍𝒊𝒔𝒕𝒆𝒏𝒆𝒓𝒔 𝒐𝒏 𝒂𝒊𝒓.\r\n﹡ᵗᵒ ᶠᵒˢᵗᵉʳ ᵃⁿ ᵉⁿᵛⁱʳᵒⁿᵐᵉⁿᵗ ʷʰᵉʳᵉ ˢⁱⁿᵍⁱⁿᵍ ᵒʳ ᵗᵃˡᵏⁱⁿᵍ ᶜᵃⁿ ʰᵃᵖᵖᵉⁿ ʷⁱᵗʰᵒᵘᵗ ⁱⁿᵗᵉʳʳᵘᵖᵗⁱᵒⁿˢ\r\n➐ 𝑴𝒐𝒕𝒊𝒗𝒂𝒕𝒆 𝒏𝒆𝒘𝒄𝒐𝒎𝒆𝒓𝒔 𝒕𝒐 𝒆𝒏𝒈𝒂𝒈𝒆.\r\n➑ 𝑬𝒏𝒄𝒐𝒖𝒓𝒂𝒈𝒆 𝒂𝒔 𝒎𝒂𝒏𝒚 𝒊𝒏𝒕𝒆𝒓𝒆𝒔𝒕𝒊𝒏𝒈 𝒕𝒐𝒑𝒊𝒄𝒔 𝒂𝒔 𝒑𝒐𝒔𝒔𝒊𝒃𝒍𝒆\r\n➒ 𝑾𝒂𝒓𝒏 𝒎𝒆𝒎𝒃𝒆𝒓𝒔 𝒂𝒈𝒂𝒊𝒏𝒔𝒕 𝒂𝒏 𝒊𝒏𝒂𝒑𝒑𝒓𝒐𝒑𝒓𝒊𝒂𝒕𝒆 𝒃𝒆𝒉𝒂𝒗𝒊𝒐𝒓\n\n\n🌿 ℛℯ𝓁𝒶𝓍𝒾𝓃ℊ ℳ𝓊𝓈𝒾𝒸 ℛℯ𝓁𝒶𝓍 𝒴ℴ𝓊𝓇 ℳ𝒾𝓃𝒹 🧘🍃",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 2198
        },
        "title": "🎙️🅂🄸🄽🄶 ᴼᵁᵀ🎙️",
        "type": "public",
        "updated": "2022-04-17T14:30:47Z",
        "url": "https://wakie.com/club/625c24972d705ac36e679139",
        "user_club": null
      },
      {
        "air_participants": 4,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/MrhLR4sekOw6YhyusMzm2mBsQ9ABmGj2/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/hfsn334lNDQDWTx4n4WZ0QQbRFFXJgnH/{size}.jpg",
          "https://avatars.wak.ie/O3nCHQGzPbTg0qTzfzQu95xpFadNIZ0t/{size}.jpg",
          "https://avatars.wak.ie/4od4wNDWA86kWEDwJjGkGkV6j2sAGRP1/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2024-11-05T06:33:52Z",
        "description": "ചിലപ്പോൾ ജീവിതത്തിൽ ഒറ്റപ്പെടൽ അനുഭവിക്കേണ്ടി വന്നേക്കാം. തുറന്നു സംസാരിക്കാൻ ഒരു കൂട്ടുകാരൻ അല്ലെകിൽ ഒരു കൂട്ടുകാരിബില്ലെന്നു തോന്നുന്നുണ്ടോ ❓ നിങ്ങൾക്കു ഞങൾ ഉണ്ട്‌  🫂 ഇവിടെ വരാം സംസാരിക്കാം ♥️ ഇവിടുത്തെ ചർച്ച പുറത്തു പോയി പറഞ്ഞു കുത്തിത്തിരിപ്പ് ഉണ്ടാക്കരുത്. തമാശയായി എടുക്കാം ചർച്ചകൾ 🫂\nപരസ്പര ബഹുമാനം ഇവിടെ മുഖ്യം ബിഗിലെ",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6729bc50ee52586823cd72ab",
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
        "owner_name": "⚔️👽𝚸⍺ꓒ𝞸s𝙠Y 👽⚔️",
        "promotion_target": null,
        "question": "Malayali from Kerala, come here.♥️🫂",
        "rules": "1. നിങ്ങളുടെ ആശയങ്ങളും കാഴ്ചപ്പാടുകളും ഇവിടെ സംസാരിക്കാമം\n\n2. ഇവിടുത്തെ അഡ്മിൻ പാനൽ എടുക്കുന്ന തീരുമാനങ്ങൾ വ്യക്തിപരമായിരിക്കില്ല. അത് കൂട്ടായി എടുക്കുന്ന തീരുമാനങ്ങൾ ആകും. അത് ചിലർക്ക് ഇഷ്ടപ്പെട്ടിട്ടില്ലെകിൽ അവരോടു സ്നേഹത്തോടെ ക്ഷമചോദിക്കുന്നു. എതെങ്കിലും അഡ്മിൻ മാർ വ്യക്തി പരമായ ഇഷ്ടക്കേടു ക്ലബ്‌ ൽ മെമ്പേഴ്സിനോട് കാണിക്കാൻ പാടില്ല. അങ്ങനെ ഉള്ളവരെ അഡ്മിൻ സ്ഥാനത്തു നിന്നും മാറ്റണം എന്നു ബാധിക്ക പെട്ട ആൾ ആവശ്യപ്പെട്ടാൽ. ലീഡർ ആലോചിച്ചു ഉചിതമായ തീരുമാനം എടുക്കും. \n\n2.1 ഇവിടെ ചോദിച്ചു വരുന്നവർക്ക് അഡ്മിൻഷിപ് കൊടുക്കാറില്ല. ആക്റ്റീവ് ആയ മെംബേർസ്ൽ നിന്നും താല്പര്യം ഉള്ളവരെ അഡ്മിൻ ആക്കും.\n\n3. ക്ലബ്ബിൽ അസഭ്യം പറയരുത്... അഡ്മിനെ കൊണ്ട് പറയിക്കുകയും ചെയ്യരുത്\n\n4. ഇവിടെ ജാതിയും മതവും പറഞ്ഞു കൊണ പറയരുത്\n\n5. രാഷ്ട്രിയം സംസാരിക്കാം സഭ്യമായി\n\n6. എന്തെകിലും ഇഷ്ടക്കേട് ഉണ്ടെകിൽ ലീഡർ എന്ന നിലയിൽ അതാതു ടൈം ആരാണ് ഉള്ളത് അവരെ DM പേർസണൽ ആയി അറിയിക്കാം. എല്ലാർക്കും ഈ ക്ലബ്ബിൽ വോയിസ്‌ ഉണ്ടാകും. \n\n\n7. ഒരു  ക്ലബ്‌ൽ എങ്ങനെ പെരുമാറണം എന്നും അറിഞ്ഞിരിക്കണം. അറിയില്ലെങ്കിൽ ഈ ക്ലബ്ബിൽ ജോയിൻ ചെയ്യാതിരിക്കുക.\n\n8. ഇവിടെ ക്ലബ്‌ ൽ ബോർ അടിക്കുകുയാണെകിൽ ഇറങ്ങി അടുത്ത ക്ലബ്ബിൽ പോകുക. അല്ലാതെ ഇവിടെ ഇരുന്നു കൊണ പറയരുത്.\n\n9. Active അല്ലാത്ത അഡ്മിൻ മാരെ മാറ്റി ആക്റ്റീവ് ആയവരെ ലീഡർ വെക്കും. അപ്പോൾ കേട്ടില്ല കണ്ടില്ല എന്ന് പറയരുത്.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 1078
        },
        "title": "🏠കുടിയൻസ് 🏘️",
        "type": "public",
        "updated": "2024-11-05T06:33:52Z",
        "url": "https://wakie.com/club/6729bc50ee52586823cd72ab",
        "user_club": null
      },
      {
        "air_participants": 4,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/2OvcF3hhk2S3Qjk8jZdPwmJFo9DzJjMe/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/T4pPQLJVZ2adVBMCG2PtCDfe2lllAJJv/{size}.jpg",
          "https://avatars.wak.ie/XGMlQVEK8Cqdul87h3Gc8VsaKhrBGTot/{size}.jpg",
          "https://avatars.wak.ie/XlEdXQGbKakOAkbiTbFLaFUuqcJORbuW/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2025-10-17T08:31:37Z",
        "description": "Welcome to \"The Lounge\" , where minds meet and ideas flow! Our club is a sanctuary for thoughtful, intellectual, and happy conversations. We foster a culture of respect, empathy, and open-mindedness, where members can engage in meaningful discussions, share insights, and connect with like-minded individuals.\n\nThis club is a judgment-free zone, where diverse perspectives are celebrated and every voice is heard.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "68f1fee99f8893166de6621c",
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
        "owner_name": "🩵▒▒░░🩵ᑢᗩᓰᘻ🩵░░▒▒🩵",
        "promotion_target": null,
        "question": "Club Rules follow cheyyumenkl mathram request idu..., ll accept.",
        "rules": "* A Few Ground Rules\n\n- Treat all members with respect and kindness, regardless of differences in opinion or background.\n- Keep conversations civil and constructive, avoiding personal attacks or inflammatory language.\n- Share your thoughts and ideas, but also listen actively and respond thoughtfully.\n- Keep your language courteous and respectful, avoiding profanity or explicit content.\n- Report any concerns or issues to our leader and admins, who will address them promptly and fairly.\n\nLet's come together to create a vibrant community of curious minds, where ideas flourish and friendships grow!",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 36
        },
        "title": "The Lounge",
        "type": "public",
        "updated": "2025-10-17T08:31:37Z",
        "url": "https://wakie.com/club/68f1fee99f8893166de6621c",
        "user_club": null
      },
      {
        "air_participants": 4,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/ZIDAWv8ZcfWJ9ldTs6z0ICwnJ2dMaYXF/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/k6WCqMyRkxx9QWPCKMRq4Ba83MktxYoD/{size}.jpg",
          "https://avatars.wak.ie/p9GGU1xX6ePzfF3NMYKr9UCdpuc3dd26/{size}.jpg",
          "https://avatars.wak.ie/lkOrxqtFiRKrWf6Kf6BQI1oPKkjDeKJK/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2026-03-09T08:45:34Z",
        "description": "🔥⃝🕊️আ𝗕ΐ𝗥🔥⃝🕊️\n⟣⃟⸻༎আঁড্ডাঁখাঁনাঁ☕🎶🎸🎤",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69ae88ae537b7dbe086c40cd",
        "is_air_started": true,
        "language": {
          "code": "bn",
          "is_special": false,
          "title": "Bengali, Bangla",
          "title_en": "Bengali, Bangla",
          "title_orig": "বাংলা"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "🎸᭄𝐀𝐁𝐈𝐑 🎸",
        "promotion_target": null,
        "question": "^^^আমাদের আঁড্ডাঁখাঁনাঁতে সবাইকে আমন্ত্রণ রইলো |🙏🏻😊^^^",
        "rules": "1/ আড্ডা হলো মনের মাঝে জোনাকির আলো, হাজার ঝড়েও নিভবে নাক মন যে হবে ভালো✌🏻🥰।\n2/ আড্ডাতেই তৈরি করা হয়, যেখানে হাসি এবং কথোপকথন অবাধে প্রবাহিত হয়৷ 😊👥💬 !",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 111
        },
        "title": "⟣⃟⸻༎আঁড্ডাঁখাঁনাঁ☕🎶🎤🎸",
        "type": "public",
        "updated": "2026-03-09T08:45:34Z",
        "url": "https://wakie.com/club/69ae88ae537b7dbe086c40cd",
        "user_club": null
      },
      {
        "air_participants": 4,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/Smqf9BD23vuvbtsHrtvj2tsIeq1VuGVg/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/TyPB7m3e0Hsb4IXnp0Vd77tytgILwwwD/{size}.jpg",
          "https://avatars.wak.ie/VpIRXHzavC757wvYYMP1WWKJdRu75hdm/{size}.jpg",
          "https://avatars.wak.ie/3sia0fHFk5qkjts0rKuVKszIV9Q7cv5l/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2026-03-20T16:03:01Z",
        "description": "The Democratic Republican Doctrine (DRD) is an elite, intellectual society dedicated to exploring and strengthening the principles of democracy, governance, and civic philosophy. Rooted in the idea that power ultimately belongs to the people, the club operates as a forum for deep discussion, strategic thinking, and ideological development.\n\n{At its core, DRD blends three pillars} :\n\nDemocracy — the voice and will of the people\nRepublic — structured governance and accountability\nDoctrine — a shared system of principles and ideas that guide decision making\n\nThe club brings together individuals who are interested in politics, governance, law, philosophy, and societal systems. Members engage in structured debates, analytical discussions, and collaborative thinking to better understand how societies function and evolve.\n\nThe identity of DRD is symbolized by its black and gold emblem, featuring a triangle representing unity of principles, the scales of justice for balance and fairness, and an eye symbolizing awareness and insight. The design reflects the club’s values of clarity, discipline, and intellectual depth.\n\nDRD is not just a discussion group it is a think tank of ideas, a place where concepts are examined critically, and where members aim to shape a more informed and conscious approach to governance and society.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "69bd6fb58b1e4e34588886b0",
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
        "owner_name": "⇄ ◃◃ II ▹▹ ↻",
        "promotion_target": null,
        "question": "What does it mean to you that power belongs to the people, and how should that power be protected from misuse?",
        "rules": "The Democratic Republican Doctrine Code of Conduct. \n\n1. Principle of Respect: All members must engage with respect, discipline, and intellectual honesty.\nPersonal attacks, discrimination, or disrespect toward any member are strictly prohibited.\n\n2. Freedom of Thought: Members are encouraged to express independent ideas and perspectives.\nHowever, all arguments must be reasoned, evidence-based, and logically presented.\n\n3. Confidentiality: All internal discussions, proceedings, and identities (if applicable) are to be treated as confidential.\n(What is shared within DRD remains within DRD) \n\n4. Intellectual Integrity: Members must avoid - \nFalse information\nMisleading arguments\nPlagiarism or misrepresentation\nTruth and clarity are the foundation of the doctrine.\n\n5. Order in Discussion: One voice at a time\nNo interruption during formal debates\nDecisions and discussions follow structured procedures. \n\n6. Democratic Process: All major decisions are made through fair voting or consensus.\nEvery member has a voice, but decisions must reflect collective reasoning.\n\n7. Responsibility of Membership: Members are expected to\nAct with integrity in and outside the club\nContribute meaningfully to discussions\nUphold the values of DRD at all times. \n\n8. Equality of Voice: No member holds absolute authority in discussion. All voices carry weight, regardless of rank or status.\n\n9. Ethical Conduct: Any actions that harm the reputation, unity, or principles of DRD are prohibited.\nThe club stands for justice, fairness, and accountability.\n\n10. Symbolic Discipline: Members are expected to respect the symbols of DRD (Δ, ⚖️, 👁️), representing:\nUnity\nJustice\nAwareness\n\n11. Growth & Learning: The purpose of DRD is intellectual and ideological growth. Members must remain open to new ideas and continuous learning.\n\n12. Final Principle: All actions must align with the guiding Doctrine - Power through the people, governed by reason, and bound by principle.\n\nMotto §\n“From the People, Through Reason, For the Future.”",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 40
        },
        "title": "The Democratic Republican Doctrine 📑☢️",
        "type": "public",
        "updated": "2026-03-20T16:03:01Z",
        "url": "https://wakie.com/club/69bd6fb58b1e4e34588886b0",
        "user_club": null
      },
      {
        "air_participants": 3,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/lZwaWm5H6hWdcyN8pbY3ElFxSxIB83dJ/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/LpZYlveLmJZolajPMx2KZgzf2uKKpbQC/{size}.jpg",
          "https://avatars.wak.ie/Hz0qiHGXR741BcSb5z7uuKUSScvRXSGT/{size}.jpg",
          "https://avatars.wak.ie/HAd81LnmXFwKwSwXQbq4GTRm2GWqwPx0/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2025-01-27T18:58:25Z",
        "description": "Welcome to Meraki, a vibrant and passionate club  Meraki means to do something with soul, we believe in pouring our heart and soul into everything we do, whether it’s through art, music, or community.\n\nMeraki ,where people from all walks of life come together to relax, unwind, and form genuine friendships. It’s a space where the hustle and bustle of daily life fade away, and members find solace in meaningful conversations, laughter, and shared experiences. Whether you’re seeking to forget the stress of the day or leave behind the weight of grudges, \nMeraki offers a warm, welcoming community. Here, you can simply be yourself, engage in fun activities, and connect with others who understand the importance of finding joy in life’s simple moments. It’s a virtual haven designed to nurture mental well-being, foster positivity, and encourage true camaraderie.\nwhere every member's unique talents are celebrated\nwhere every contribution is valued, and every moment is infused with passion!✨",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6797d751c1a115f322bcc191",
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
        "owner_name": "Black Pearl 🐾",
        "promotion_target": null,
        "question": "What drew you to Meraki✨?",
        "rules": "❌  No Religious Arguments or Conflicts – Let’s keep it respectful and avoid any debates or tensions over religious beliefs.\n\n❌  No Dark Humor – Keep the jokes light and fun. No stuff that’s mean or off-limits.\n\n❌  Leave Drama at the Door – This is for fun and making friends, Leave the past drama behind.\n\n❌   Keep It Positive – No nasty comments or hate. Let’s keep things respectful.\n\nLet’s keep it a good place for everyone!❣️",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 764
        },
        "title": "Meraki✨",
        "type": "public",
        "updated": "2025-01-27T18:58:25Z",
        "url": "https://wakie.com/club/6797d751c1a115f322bcc191",
        "user_club": null
      },
      {
        "air_participants": 3,
        "air_speakers": 3,
        "avatar": "https://club-avatars.wak.ie/s00JRDr5uw88YfEJzga6tQ1O5dTXidIO/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/gMEdCs1BRFjfpRgYViTxb5NvOjrPigFK/{size}.jpg",
          "https://avatars.wak.ie/1thVPLc5yyZj0a1kamLCr66SBJGrycTO/{size}.jpg",
          "https://avatars.wak.ie/n5by7IjytV4OCMSXtqHLtiE567ZQ8dUg/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2025-02-04T16:27:41Z",
        "description": "0. GAWAIYE'S ARE NOT ALLOWED HERE. gana sunna hai ya gana hai toh please idhar mat aana. Warna kisi ne niche phek dia toh bura mat maniyega.\n\n1. Create topics and talk about stuff that's relevant to the club.\n\nNon-meaningful topics will be taken down.\n\n2. Be respectful to all the club members.\n\nHave fruitful and constructive dialogues.\n\n3. Be active and engage in club activities. Non-active members will be excluded from the club.",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "67a23ffd50e06d9bc5097e2c",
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
        "owner_name": "Silent Soul",
        "promotion_target": null,
        "question": "अगर आप गाना गाते हैं तो कृप्या इधर ना आएं!!",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 166
        },
        "title": "The Bar Code",
        "type": "public",
        "updated": "2025-02-04T16:27:41Z",
        "url": "https://wakie.com/club/67a23ffd50e06d9bc5097e2c",
        "user_club": null
      },
      {
        "air_participants": 3,
        "air_speakers": 2,
        "avatar": "https://club-avatars.wak.ie/6TGAu3KZ9WZhBGST5Teu2cZ78R859kcU/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/pcEP79PDpznUEMv6kPsi3M4BcGSDuePg/{size}.jpg",
          "https://avatars.wak.ie/pnBHWHM8tNPJpLVRwCxBOkBiaYG7JLcr/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2025-11-03T16:39:38Z",
        "description": "🌟 Welcome to Chai ☕️ Shai 🌟\n\nYahan chai bhi garam, vibes bhi garam.\nJoin in for gup-shup, late-night talks, and full-time scene on. ☕🔥.\n\nRules\n\t1.\tBe respectful, no toxicity.\n\t2.\tKeep it fun — no drama.\n\t3.\tNo spam or unnecessary messages.\n\t4.\tPrivacy matters — keep chats inside the club.\n\t5.\tStay active and join the vibe.\n\t6.\tWelcome new members warmly.\n\t7.\tKeep flirting friendly, not creepy.\n\t8.\tMost importantly — have fun! ☕",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6908dacaeef030d1fbafd165",
        "is_air_started": true,
        "language": {
          "code": "ur",
          "is_special": false,
          "title": "Urdu",
          "title_en": "Urdu",
          "title_orig": "اردو"
        },
        "new_chats": 0,
        "new_topics": 0,
        "owner_name": "Lucifer",
        "promotion_target": null,
        "question": "Invitation Only!!!",
        "rules": "",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 96
        },
        "title": "Chai ☕ Shai",
        "type": "public",
        "updated": "2025-11-03T16:39:38Z",
        "url": "https://wakie.com/club/6908dacaeef030d1fbafd165",
        "user_club": null
      },
      {
        "air_participants": 3,
        "air_speakers": 2,
        "avatar": "https://club-avatars.wak.ie/8WZXuLGfVkZSTQQYknxP9UWCRzutEWx9/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/FMeGAsvDteMni4Z7wcfABkDQA9IVLL6V/{size}.jpg",
          "https://avatars.wak.ie/tgRrjyPR1RhxRb5oOpVx93z1b31VdL9H/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2020-07-21T11:06:07Z",
        "description": "Halooo fraands, chai pilo!! ☕️ \n\nBhel-cum 2 maaahhhh cilub!! 🤣\n\nThe main motive here is to have fun.\n\nMost clubs on here have certain rules that we must abide and respecting them, we have this club where you don’t have those restrictions, of course, when they are in limits!\n\nNoxious means cute.\n\nHar har, Matamdamdere!",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "5f16cc1f07919a53d1942ef7",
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
        "owner_name": "Not Your Average Michael",
        "promotion_target": null,
        "question": "Babulal Chaurasia ko kaise jaante ho?",
        "rules": "1. Aadhar Card is necessary.\n\n2. Bakchodi karo lekin personal nahin hone ka.\n\n3. If you make someone uncomfortable, especially the girls, you’ll be kicked.\n\n4. Inactive members will not be excluded. Padhe raho, sadte raho, you won’t be excluded. 😛\n\n5. Playing songs is not allowed unless by consensus. We have phones, tablets, and laptops with decent sound systems on which we can play for ourselves. \n\n6. Promoting your clubs on this club is prohibited.\n\n7. I trust my team of admins, and if they’ve revoked you, I’m sure they have reasons enough for them to do so. Feel free to cry on other clubs, but don’t create scenes here. Won’t be entertained.\n\n8. Talking in regional languages is not permitted.\n\n9. Start reading again from rule No. 1.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 1472
        },
        "title": "Babulal Chaurasia Matamdhamdere club",
        "type": "public",
        "updated": "2020-07-21T11:06:07Z",
        "url": "https://wakie.com/club/5f16cc1f07919a53d1942ef7",
        "user_club": null
      },
      {
        "air_participants": 18,
        "air_speakers": 7,
        "avatar": "https://club-avatars.wak.ie/Q07drjbju9o1GXJSnFqF9uBd3P49xsrk/{size}.jpg",
        "avatars": [
          "https://avatars.wak.ie/8W1TPMmZN9n1svBdBGbONEMnDnEb0YEf/{size}.jpg",
          "https://avatars.wak.ie/VUSrIzAAiZfCfvwMPihQXX1hg3XJ9Ohw/{size}.jpg",
          "https://avatars.wak.ie/HfWxLkQtuv2YkNyX6WUv2IAEdCG4G3Uu/{size}.jpg",
          "https://avatars.wak.ie/1I6jAkrj2u3eGZb0cdVV4z0YthJO9eMZ/{size}.jpg"
        ],
        "can_be_promoted": null,
        "category": "on_air",
        "created": "2026-02-08T18:22:56Z",
        "description": "Everyone can join, we talk about everything, be nice and positive🫰🏻",
        "highlight_chats": false,
        "highlight_topics": false,
        "id": "6988d480a114e7dacf2a079c",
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
        "owner_name": "Elara",
        "promotion_target": null,
        "question": "",
        "rules": "1. Create topics and talk about stuff that's relevant to the club. Non-meaningful topics will be taken down.\n2. Be respectful to all the club members. Have fruitful and constructive dialogues.\n3. Be active and engage in club activities. Non-active members will be excluded from the club.",
        "sort_order": 1,
        "stats": {
          "favers": 0,
          "members": 54
        },
        "title": "Redlight",
        "type": "public",
        "updated": "2026-02-08T18:22:56Z",
        "url": "https://wakie.com/club/6988d480a114e7dacf2a079c",
        "user_club": null
      }
    ],
    "ok": true,
    "request_id": "club.get_unified_clubs_list_Q2kyN87b4h5e",
    "type": "response"
  }
}
```

### `club.item.updated`
- Total matched response pairs: `2`
- First request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 58,
    "content": {},
    "ok": true,
    "request_id": "20260330124431922049gzIH",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 68,
    "content": {},
    "ok": true,
    "request_id": "20260330124434919020wMmD",
    "type": "response"
  }
}
```
- Note: There are more `club.item.updated` response pairs of the same kind between first and last.

### `club.subscribe_club_events`
- Total matched response pairs: `2`
- First request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 123,
    "content": null,
    "ok": true,
    "request_id": "club.subscribe_club_events_hZGtG7J1SdO3",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 163,
    "content": null,
    "ok": true,
    "request_id": "club.subscribe_club_events_22tnNLCaiFB0",
    "type": "response"
  }
}
```
- Note: There are more `club.subscribe_club_events` response pairs of the same kind between first and last.

### `feed.card.created`
- Total matched response pairs: `3`
- First request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 64,
    "content": {},
    "ok": true,
    "request_id": "20260330124433112537HegF",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 146,
    "content": {},
    "ok": true,
    "request_id": "20260330124451540992199f",
    "type": "response"
  }
}
```
- Note: There are more `feed.card.created` response pairs of the same kind between first and last.

### `feed.carousel.cards.removed`
- Total matched response pairs: `3`
- First request/response:
```json
{
  "request": {
    "_index": 20,
    "action": "feed.carousel.cards.removed",
    "content": {
      "id": "69c9cd248bd667f6d50e5a2f",
      "is_force": false
    },
    "request_id": "20260330124429085214JEei",
    "type": "request"
  },
  "response": {
    "_index": 24,
    "content": {},
    "ok": true,
    "request_id": "20260330124429085214JEei",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
    "_index": 137,
    "action": "feed.carousel.cards.removed",
    "content": {
      "id": "6752309aee5258ad349eb6db",
      "is_force": false
    },
    "request_id": "20260330124450853308ccyL",
    "type": "request"
  },
  "response": {
    "_index": 138,
    "content": {},
    "ok": true,
    "request_id": "20260330124450853308ccyL",
    "type": "response"
  }
}
```
- Note: There are more `feed.carousel.cards.removed` response pairs of the same kind between first and last.

### `feed.carousel.counter.updated`
- Total matched response pairs: `9`
- First request/response:
```json
{
  "request": {
    "_index": 50,
    "action": "feed.carousel.counter.updated",
    "content": {
      "counter": 1787
    },
    "request_id": "20260330124430714659hOKe",
    "type": "request"
  },
  "response": {
    "_index": 52,
    "content": {},
    "ok": true,
    "request_id": "20260330124430714659hOKe",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
    "_index": 175,
    "action": "feed.carousel.counter.updated",
    "content": {
      "counter": 1797
    },
    "request_id": "20260330124455655613CUP4",
    "type": "request"
  },
  "response": {
    "_index": 176,
    "content": {},
    "ok": true,
    "request_id": "20260330124455655613CUP4",
    "type": "response"
  }
}
```
- Note: There are more `feed.carousel.counter.updated` response pairs of the same kind between first and last.

### `feed.carousel.load`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 21,
    "action": "feed.carousel.load",
    "content": {},
    "request_id": "feed.carousel.load_12RzLHJSCTSJ",
    "type": "request"
  },
  "response": {
    "_index": 27,
    "content": [
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": 23,
            "avatar": "https://avatars.wak.ie/nGK4q74Lx8uQMdFf4DmVE5vPJ2bQz1Gn/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 8480850,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "PK",
              "title": "Pakistan"
            },
            "expertise": "",
            "gender": "female",
            "id": "6888a88aa614378b5e3d8890",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:42:21Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Ayesha",
            "name_hidden": false,
            "rating": {
              "count": 462,
              "talks_to_rating": 0,
              "value": 4.4
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "online",
            "timezone": "+05:00",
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
                "code": "ur",
                "is_enabled": true,
                "level": "speak",
                "title": "Urdu",
                "title_en": "Urdu",
                "title_orig": "اردو"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2025-08-08T12:09:22Z",
          "edited": false,
          "featuring": null,
          "id": "6895e8f246c0cda8b4a020a5",
          "is_anon": false,
          "is_boosted": true,
          "language": {
            "code": "en",
            "is_special": false,
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          "likes": {
            "avatars": {},
            "count": 2,
            "counters": {
              "thumbs_up": 2
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": " ",
          "type": "profile",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d6895e8f246c0cda8b4a020a5",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2025-08-08T12:09:22Z",
        "id": "6895e8f246c0cda8b4a020a5",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/1RNS9VMUCtKRS6zOQGOvJe1ERFubnvOw/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 4992562,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "KE",
              "title": "Kenya"
            },
            "expertise": "",
            "gender": "female",
            "id": "69aff4d48b1e4e246a9916e7",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:29Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "fridah mbaka",
            "name_hidden": false,
            "rating": {
              "count": 41,
              "talks_to_rating": 0,
              "value": 3.5
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "online",
            "timezone": "+03:00",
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
                "code": "sw",
                "is_enabled": true,
                "level": "speak",
                "title": "Swahili",
                "title_en": "Swahili",
                "title_orig": "Kiswahili"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-16T04:40:29Z",
          "edited": false,
          "featuring": null,
          "id": "69b789bda614372cbfead63e",
          "is_anon": false,
          "is_boosted": true,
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
          "title": " ",
          "type": "profile",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69b789bda614372cbfead63e",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-16T04:40:29Z",
        "id": "69b789bda614372cbfead63e",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.33333333333333337
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/qikG2Tg9SvdJXDwkDBqA83eiRUfqIaIh/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 2763304,
            "background_color": 0,
            "background_image": null,
            "badge": {
              "caption": "Make friends, not war",
              "id": "6218c2c4fb1e33ae6ef0292c",
              "is_premium": false,
              "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
            },
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "male",
            "id": "6397809650e06d33a7c888f7",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:43:05Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "🌟💥 𝑐𝑢𝑡𝑒 Sub 𝑏𝑜𝑦 💥🌟",
            "name_hidden": false,
            "rating": {
              "count": 699,
              "talks_to_rating": 0,
              "value": 4.9
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
                "is_enabled": false,
                "level": "speak",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "ur",
                "is_enabled": true,
                "level": "rw",
                "title": "Urdu",
                "title_en": "Urdu",
                "title_orig": "اردو"
              },
              {
                "code": "zh",
                "is_enabled": true,
                "level": "speak",
                "title": "Chinese",
                "title_en": "Chinese",
                "title_orig": "中文 (Zhōngwén), 汉语, 漢語"
              },
              {
                "code": "ko",
                "is_enabled": true,
                "level": "speak",
                "title": "Korean",
                "title_en": "Korean",
                "title_orig": "한국어, 조선어"
              },
              {
                "code": "tr",
                "is_enabled": true,
                "level": "speak",
                "title": "Turkish",
                "title_en": "Turkish",
                "title_orig": "Türkçe"
              },
              {
                "code": "pa",
                "is_enabled": true,
                "level": "speak",
                "title": "Panjabi, Punjabi",
                "title_en": "Panjabi, Punjabi",
                "title_orig": "ਪੰਜਾਬੀ, پنجابی‎"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2025-11-18T15:30:25Z",
          "edited": false,
          "featuring": null,
          "id": "691c91118b1e4e77263ddd82",
          "is_anon": false,
          "is_boosted": true,
          "language": {
            "code": "en",
            "is_special": false,
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          "likes": {
            "avatars": {},
            "count": 1,
            "counters": {
              "thumbs_up": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "I’m calm, obedient by nature, and drawn to firm but patient direction. I stay where the energy feels controlled, not chaotic. I’m loyal, quiet, and easy to guide when I feel safe. I value strength delivered softly, honesty spoken plainly, and people who un",
          "type": "profile",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d691c91118b1e4e77263ddd82",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2025-11-18T15:30:25Z",
        "id": "691c91118b1e4e77263ddd82",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.6666666666666667
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/MEWS2nrgQv1aAYzc6czsxAXW87emUpOf/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 6903882,
            "background_color": 0,
            "background_image": null,
            "badge": {
              "caption": "Wakie Old-timer",
              "id": "5e5f7a972b6afc616dd983ce",
              "is_premium": false,
              "url": "https://static.wak.ie/badges/07/{color}_{size}.png?v=1"
            },
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "male",
            "id": "648385ee9f239bb0e1b9b160",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:28Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "𝄟≛⃝🇸Love ❤️Guru✯͜͡𝄞",
            "name_hidden": false,
            "rating": {
              "count": 510,
              "talks_to_rating": 0,
              "value": 4.3
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "online",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "hi",
                "is_enabled": true,
                "level": "native",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              },
              {
                "code": "gu",
                "is_enabled": true,
                "level": "rw",
                "title": "Gujarati",
                "title_en": "Gujarati",
                "title_orig": "ગુજરાતી"
              },
              {
                "code": "bh",
                "is_enabled": true,
                "level": "rw",
                "title": "Bihari",
                "title_en": "Bihari",
                "title_orig": "भोजपुरी"
              },
              {
                "code": "bn",
                "is_enabled": true,
                "level": "rw",
                "title": "Bengali, Bangla",
                "title_en": "Bengali, Bangla",
                "title_orig": "বাংলা"
              },
              {
                "code": "or",
                "is_enabled": true,
                "level": "rw",
                "title": "Oriya",
                "title_en": "Oriya",
                "title_orig": "ଓଡ଼ିଆ"
              },
              {
                "code": "pa",
                "is_enabled": true,
                "level": "rw",
                "title": "Panjabi, Punjabi",
                "title_en": "Panjabi, Punjabi",
                "title_orig": "ਪੰਜਾਬੀ, پنجابی‎"
              },
              {
                "code": "uz",
                "is_enabled": true,
                "level": "rw",
                "title": "Uzbek",
                "title_en": "Uzbek",
                "title_orig": "Oʻzbek, Ўзбек, أۇزبېك‎"
              },
              {
                "code": "ur",
                "is_enabled": true,
                "level": "rw",
                "title": "Urdu",
                "title_en": "Urdu",
                "title_orig": "اردو"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:29Z",
          "edited": false,
          "featuring": null,
          "id": "69ca6ff18bd667f6f8436d1b",
          "is_anon": false,
          "is_boosted": true,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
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
          "title": "Muje meri ek frd bhut pasand hai uske bare me Kuch bat ksrns hai",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca6ff18bd667f6f8436d1b",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:29Z",
        "id": "69ca6ff18bd667f6f8436d1b",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.6666666666666667
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/8k6I0UwmQoQKl3tr6f9oeaJy25q8xUMR/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 9144707,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "male",
            "id": "68a2f7dfa61437b77b043d80",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:29Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Aarav Raj",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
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
          "created": "2026-03-28T21:41:50Z",
          "edited": false,
          "featuring": null,
          "id": "69c84b1e8b1e4e6e1d0e535c",
          "is_anon": false,
          "is_boosted": true,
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
          "title": " ",
          "type": "profile",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c84b1e8b1e4e6e1d0e535c",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-28T21:41:50Z",
        "id": "69c84b1e8b1e4e6e1d0e535c",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.75
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/30jkCzk0eoownAxfLwhAuAvKRoxr6N2b/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 8946261,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "69ca1e4e8b1e4e6de8185d73",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:29Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Priya",
            "name_hidden": false,
            "rating": {
              "count": 3,
              "talks_to_rating": 6,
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
          "created": "2026-03-30T09:39:58Z",
          "edited": false,
          "featuring": null,
          "id": "69ca44ee46c0cdb2f6a34d82",
          "is_anon": false,
          "is_boosted": true,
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
          "title": " ",
          "type": "profile",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca44ee46c0cdb2f6a34d82",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T09:39:58Z",
        "id": "69ca44ee46c0cdb2f6a34d82",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.7638888888888888
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/jqdUqEgP78ShpbFrdJnDsL5AWddlUzkJ/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 9475988,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "69c0c537a389bbe4c0ae48d2",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:29Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "I'm Author",
            "name_hidden": false,
            "rating": {
              "count": 1,
              "talks_to_rating": 6,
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
          "created": "2026-03-23T04:50:43Z",
          "edited": false,
          "featuring": null,
          "id": "69c0c6a3a61437bf011562ba",
          "is_anon": false,
          "is_boosted": true,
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
          "title": "Dil lag jaane Se Mohabbat nahin kahate\nJiske Bina Dil Na Lage use Mohabbat kahate Hain",
          "type": "profile",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c0c6a3a61437bf011562ba",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-23T04:50:43Z",
        "id": "69c0c6a3a61437bf011562ba",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.7777777777777778
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": 30,
            "avatar": "https://avatars.wak.ie/jjIIG7sjjrNvalPzngzfwWawjcImPIEl/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 10388857,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "male",
            "id": "69c970d5eef030c5a9102a7e",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:28Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Call Boy",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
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
          "created": "2026-03-29T18:39:41Z",
          "edited": false,
          "featuring": null,
          "id": "69c971edeef030c5a9104a6b",
          "is_anon": false,
          "is_boosted": true,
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
          "title": "Love is fan",
          "type": "profile",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c971edeef030c5a9104a6b",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-29T18:39:41Z",
        "id": "69c971edeef030c5a9104a6b",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.7777777777777778
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": 20,
            "avatar": "https://avatars.wak.ie/hF3NWRXtbrPgD9t4QgQnPBslEwQCI0F7/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 5189694,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "US",
              "title": "United States"
            },
            "expertise": "",
            "gender": "male",
            "id": "69ae44579f88933fe1829a93",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:29Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Isaiah",
            "name_hidden": false,
            "rating": {
              "count": 30,
              "talks_to_rating": 0,
              "value": 4.1
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "online",
            "timezone": "-05:00",
            "user_languages": [
              {
                "code": "en",
                "is_enabled": true,
                "level": "native",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-09T04:04:26Z",
          "edited": false,
          "featuring": null,
          "id": "69ae46caa114e778a89c4cf9",
          "is_anon": false,
          "is_boosted": true,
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
          "title": "I don't really know what I'm doing here I guess just call me let's see what happens 🦖",
          "type": "profile",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ae46caa114e778a89c4cf9",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-09T04:04:26Z",
        "id": "69ae46caa114e778a89c4cf9",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.8
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": [],
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/CAqaOLsSyUXnE6YCD9MvaT73VglUuJGC/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 10320247,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "6991cda7a114e7fb771da66a",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:29Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Simran",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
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
          "created": "2026-03-30T12:44:29Z",
          "edited": false,
          "featuring": null,
          "id": "69ca702846c0cdb32803f615",
          "is_anon": false,
          "is_boosted": true,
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
          "title": " ",
          "type": "profile",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca702846c0cdb32803f615",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:44:24Z",
        "id": "69ca702846c0cdb32803f615",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0.8
      }
    ],
    "ok": true,
    "request_id": "feed.carousel.load_12RzLHJSCTSJ",
    "type": "response"
  }
}
```

### `feed.carousel.next`
- Total matched response pairs: `2`
- First request/response:
```json
{
  "request": {
    "_index": 46,
    "action": "feed.carousel.next",
    "content": {
      "content_id": "69ca702846c0cdb32803f615",
      "content_type": "topic",
      "reason": "card_removed"
    },
    "request_id": "feed.carousel.next_Aql68gH9XT61",
    "type": "request"
  },
  "response": {
    "_index": 51,
    "content": null,
    "ok": true,
    "request_id": "feed.carousel.next_Aql68gH9XT61",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
    "_index": 56,
    "action": "feed.carousel.next",
    "content": {
      "content_id": "69ca702846c0cdb32803f615",
      "content_type": "topic",
      "reason": "card_removed"
    },
    "request_id": "feed.carousel.next_Ev7hSXyhxZE1",
    "type": "request"
  },
  "response": {
    "_index": 60,
    "content": null,
    "ok": true,
    "request_id": "feed.carousel.next_Ev7hSXyhxZE1",
    "type": "response"
  }
}
```
- Note: There are more `feed.carousel.next` response pairs of the same kind between first and last.

### `feed.get`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 26,
    "action": "feed.get",
    "content": {
      "direction": "desc",
      "is_history": true,
      "limit": 20
    },
    "request_id": "feed.get_0UcFTPMalD99",
    "type": "request"
  },
  "response": {
    "_index": 37,
    "content": [
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/i69imkgszTqxmz6CcUDWiauopQAMg0tD/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 8153967,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "female",
            "id": "69c286538b1e4e3a5b16b971",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "ᎷᎥᏕᏕ ᏁᎧᎧᏒᎥ H 🇸🇦 🌺",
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
            "status": "offline",
            "timezone": "+05:00",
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
                "code": "ur",
                "is_enabled": true,
                "level": "speak",
                "title": "Urdu",
                "title_en": "Urdu",
                "title_orig": "اردو"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:44:30Z",
          "edited": false,
          "featuring": null,
          "id": "69ca7027a389bb2075e48da9",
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
          "title": "\"I really like you\" you haven't asked me a genuine meaningful question about myself. You literally don't know me. (men these days)",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca7027a389bb2075e48da9",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:44:23Z",
        "id": "69ca7027a389bb2075e48da9",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 1
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 20,
            "avatar": "https://avatars.wak.ie/KsNl8CcCayPHpNV065iMy7fJ3WzmMyeq/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 9735039,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "male",
            "id": "5cbd9aa707919a1b0c00bdac",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:28Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 1,
              "rating": 0
            },
            "name": "Sleepy Guy",
            "name_hidden": false,
            "rating": {
              "count": 2,
              "talks_to_rating": 6,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:40",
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
                "code": "ru",
                "is_enabled": true,
                "level": "rw",
                "title": "Russian",
                "title_en": "Russian",
                "title_orig": "Русский"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:44:30Z",
          "edited": false,
          "featuring": null,
          "id": "69ca7025a114e76c19d15395",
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
          "title": "Fake moan\nFake smile\nFake shaking leg\nFake everything I don't care, as long as I nut, I'll leave you with your faking.",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca7025a114e76c19d15395",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:44:21Z",
        "id": "69ca7025a114e76c19d15395",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 2
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/lEzqrEoL1FmF5TfJhyNgDvlKo1JTs85c/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 5985622,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "female",
            "id": "69ca6821a61437e4df99a6de",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:43:28Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Ghy",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "online",
            "timezone": "+02:00",
            "user_languages": [
              {
                "code": "en",
                "is_enabled": true,
                "level": "native",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:44:30Z",
          "edited": false,
          "featuring": null,
          "id": "69ca70219f8893d2359e962e",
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
          "title": "Amen to Allah, the most GLORIOUS ✨🙏🏻💓\n\nChapter: Hope in Allah's Mercy\n- باب الرجاء\nRiyad as-Salihin 432\n\nAbu Musa Al-Ash'ari (May Allah be pleased with him) reported:\n\nMessenger of Allah (ﷺ) said, \"On the Day of Resurrection, Allah will deliver to every Muslim, a Jew or a Christian and say: 'This is your ransom from Hell-fire.\"'",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca70219f8893d2359e962e",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:44:17Z",
        "id": "69ca70219f8893d2359e962e",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 3
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/R7K6q9erPEEMWpkC2sd8asSLCJuQ1UCK/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 13600829,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "male",
            "id": "672f2b62718ff2d10a009b92",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Rust Never Sleeps",
            "name_hidden": false,
            "rating": {
              "count": 444,
              "talks_to_rating": 0,
              "value": 5.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+01:00",
            "user_languages": [
              {
                "code": "en",
                "is_enabled": true,
                "level": "native",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:44:30Z",
          "edited": false,
          "featuring": null,
          "id": "69ca701f46c0cdb17e0a9032",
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
          "title": "Understanding women is easy.\n\nJust like figuring out what colour the number seven smells like.",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca701f46c0cdb17e0a9032",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:44:15Z",
        "id": "69ca701f46c0cdb17e0a9032",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 4
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 25,
            "avatar": "https://avatars.wak.ie/1fpBStQUd9d6WFW3vYey2q06TbeOWAP7/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 10198687,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "6668f0a7718ff2538703b903",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "potato delight",
            "name_hidden": false,
            "rating": {
              "count": 1,
              "talks_to_rating": 9,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
                "level": "rw",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "bn",
                "is_enabled": true,
                "level": "rw",
                "title": "Bengali, Bangla",
                "title_en": "Bengali, Bangla",
                "title_orig": "বাংলা"
              },
              {
                "code": "gu",
                "is_enabled": true,
                "level": "rw",
                "title": "Gujarati",
                "title_en": "Gujarati",
                "title_orig": "ગુજરાતી"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:44:30Z",
          "edited": false,
          "featuring": null,
          "id": "69ca701846c0cdb2d3a1a2ba",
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
          "title": "I wanna take a cold shower for at least 4 hours straight to restore my will to live again.",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca701846c0cdb2d3a1a2ba",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:44:08Z",
        "id": "69ca701846c0cdb2d3a1a2ba",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 5
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/nS02tO9urpV7zrUyONUTSsZhVetebtGx/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 2366232,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "female",
            "id": "69869ce12d705a721560e9c7",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Sia",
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
            "status": "offline",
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
          "created": "2026-03-30T12:44:30Z",
          "edited": false,
          "featuring": null,
          "id": "69ca7018eef030c668992cae",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "likes": {
            "avatars": {
              "face_open_mouth": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/QHne8dNQSC9TzwUZRmNMR8eMYAcL0Syc/{size}.jpg",
                  "user_id": "5c77cbfb5c002c787b9bd2f3"
                }
              ]
            },
            "count": 1,
            "counters": {
              "face_open_mouth": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Sabke sath flirt karne wale kitne cheep hote hai koi personality nhi hoti 😏",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca7018eef030c668992cae",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:44:08Z",
        "id": "69ca7018eef030c668992cae",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 6
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/AaHe6lK1492E1M2uTCS6KmmsdSd7bDoA/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 3355442,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "69ca656d2d705a9ad9d1dcf0",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "The Man 💌",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "created": "2026-03-30T12:44:30Z",
          "edited": false,
          "featuring": null,
          "id": "69ca70142d705a9b2b86bf75",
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
          "title": "My advice : Never lose hope",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca70142d705a9b2b86bf75",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:44:04Z",
        "id": "69ca70142d705a9b2b86bf75",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 7
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 32,
            "avatar": "https://avatars.wak.ie/RmHWElziAmLTdlPfymNLPjDHSoFo49X9/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 7237482,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "69c58b0aeef0302c0cf5bce6",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:41:35Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Shaurya",
            "name_hidden": false,
            "rating": {
              "count": 10,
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
          "comments": 1,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:58Z",
          "edited": false,
          "featuring": null,
          "id": "69ca700ea114e76e6e288fc4",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "likes": {
            "avatars": {
              "face_joy": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/RmHWElziAmLTdlPfymNLPjDHSoFo49X9/{size}.jpg",
                  "user_id": "69c58b0aeef0302c0cf5bce6"
                }
              ]
            },
            "count": 1,
            "counters": {
              "face_joy": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Astrology topics pe itna kuch likhne ka mann krta\n\nPrr phir Wakie k Leechad users yaad aa jaate h\n\nPhir sochta hu kya hi samjhaaye inko😂",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca700ea114e76e6e288fc4",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:58Z",
        "id": "69ca700ea114e76e6e288fc4",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 8
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 22,
            "avatar": "https://avatars.wak.ie/FYZfr3RXhNczASPhNWF1sDlnezzuM5n4/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 3287080,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "69c7d041a61437e62e6ca676",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:13:11Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Vaibhav",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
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
          "created": "2026-03-30T12:43:53Z",
          "edited": false,
          "featuring": null,
          "id": "69ca70098bd667f7d17926e4",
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
            "avatars": {
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "",
                  "user_id": "69ca56c32d705a9e3fc4ffa2"
                }
              ]
            },
            "count": 1,
            "counters": {
              "thumbs_up": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "jumanji or godzilla?",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca70098bd667f7d17926e4",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:53Z",
        "id": "69ca70098bd667f7d17926e4",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 9
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/QHne8dNQSC9TzwUZRmNMR8eMYAcL0Syc/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 1319046,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "female",
            "id": "5c77cbfb5c002c787b9bd2f3",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:43:37Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Spotify®",
            "name_hidden": false,
            "rating": {
              "count": 10,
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
                "code": "gu",
                "is_enabled": true,
                "level": "native",
                "title": "Gujarati",
                "title_en": "Gujarati",
                "title_orig": "ગુજરાતી"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "rw",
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
          "created": "2026-03-30T12:43:49Z",
          "edited": false,
          "featuring": null,
          "id": "69ca7005a61437e4df9a42fe",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "likes": {
            "avatars": {
              "thumbs_up": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/1HbfGiOgZ8xx5UmOQsKD1afZB7BkKGu8/{size}.jpg",
                  "user_id": "69c69e9b2d705a9ea4a57b13"
                }
              ]
            },
            "count": 1,
            "counters": {
              "thumbs_up": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Jo haal dil ka 🎶🎶\nhttps://open.spotify.com/track/3NcmEKBOjD1DSuG6gA0CJi?si=xASf0Q3kRSqcSOVK75TA2w",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca7005a61437e4df9a42fe",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:49Z",
        "id": "69ca7005a61437e4df9a42fe",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 10
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/1o6hqTvWBKRZae2WwJQXrv7Y5BEsahbs/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 1710618,
            "background_color": 0,
            "background_image": null,
            "badge": {
              "caption": "Feeling loved",
              "id": "5e5f7ae52b6afc616dd983d6",
              "is_premium": true,
              "url": "https://static.wak.ie/badges/15/{color}_{size}.png?v=1"
            },
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "69c7c39e8b1e4e6cfb875bc6",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:09Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Aarav",
            "name_hidden": false,
            "rating": {
              "count": 2,
              "talks_to_rating": 2,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": {
              "caption": "shape_caption_06",
              "id": "5e53a38f2b6afc65ae4ab43a",
              "is_premium": true,
              "url": "https://static.wak.ie/shapes/06/{size}.png"
            },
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
              },
              {
                "code": "kn",
                "is_enabled": false,
                "level": "speak",
                "title": "Kannada",
                "title_en": "Kannada",
                "title_orig": "ಕನ್ನಡ"
              },
              {
                "code": "zh",
                "is_enabled": false,
                "level": "speak",
                "title": "Chinese",
                "title_en": "Chinese",
                "title_orig": "中文 (Zhōngwén), 汉语, 漢語"
              },
              {
                "code": "an",
                "is_enabled": false,
                "level": "speak",
                "title": "Aragonese",
                "title_en": "Aragonese",
                "title_orig": "aragonés"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:48Z",
          "edited": false,
          "featuring": null,
          "id": "69ca7004a389bb1f91321304",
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
          "title": "Evening fun talk",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca7004a389bb1f91321304",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:48Z",
        "id": "69ca7004a389bb1f91321304",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 11
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 22,
            "avatar": "https://avatars.wak.ie/FYZfr3RXhNczASPhNWF1sDlnezzuM5n4/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 3287080,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "69c7d041a61437e62e6ca676",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:13:11Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Vaibhav",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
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
          "created": "2026-03-30T12:43:46Z",
          "edited": false,
          "featuring": null,
          "id": "69ca70028bd667f7d17926be",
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
          "title": "dragon or anaconda?",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca70028bd667f7d17926be",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:46Z",
        "id": "69ca70028bd667f7d17926be",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 12
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/Uqpxfms8LZrZJhRGiqvEtC06DOZUaAAc/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 10525336,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "male",
            "id": "6036a6135c002c40ad3d12aa",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Tom",
            "name_hidden": false,
            "rating": {
              "count": 1108,
              "talks_to_rating": 0,
              "value": 4.8
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "en",
                "is_enabled": true,
                "level": "native",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:31Z",
          "edited": true,
          "featuring": null,
          "id": "69ca6ff346c0cdb17e0a8dfa",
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
          "title": "Titbits:\nPersian was once official language of India.\n\nPersian was extensively spoken, written, and used as the official language of administration and high culture in India for nearly 800 years, from the 11th-century Muslim conquests until the early 19th-century British colonial era.",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca6ff346c0cdb17e0a8dfa",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:31Z",
        "id": "69ca6ff346c0cdb17e0a8dfa",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 13
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 31,
            "avatar": "https://avatars.wak.ie/NzbZkSCnZcZsFxKZ4JMkwj7EZRXdraGn/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 12763589,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "5ce6d9a133bd2e296136183a",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Crescent Tart 🐍",
            "name_hidden": false,
            "rating": {
              "count": 71,
              "talks_to_rating": 0,
              "value": 4.5
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "en",
                "is_enabled": true,
                "level": "native",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:31Z",
          "edited": false,
          "featuring": null,
          "id": "69ca6ff38bd667f5842fdaf8",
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
            "avatars": {
              "face_open_mouth": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/QHne8dNQSC9TzwUZRmNMR8eMYAcL0Syc/{size}.jpg",
                  "user_id": "5c77cbfb5c002c787b9bd2f3"
                }
              ],
              "folded_hands": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/NzbZkSCnZcZsFxKZ4JMkwj7EZRXdraGn/{size}.jpg",
                  "user_id": "5ce6d9a133bd2e296136183a"
                }
              ]
            },
            "count": 2,
            "counters": {
              "face_open_mouth": 1,
              "folded_hands": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "The reason why I'm saying this is because, whatever happened between me and anyone I keep it private\n\nBut for the last few months she keeps leaning on to what's her \"gooning friends\" says  so she makes public topics to stay relevant\n\nThat's exactly what she is mad about\n\n\"I called her an attention whore\"\n\nThen tell me how is this not proving that? Why can't she keep things private? Whats the difference between her and vika then\n\nhttps://wakie.com/topic/69ca6efa8bd667f5842fcc0c",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca6ff38bd667f5842fdaf8",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "disabled"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:31Z",
        "id": "69ca6ff38bd667f5842fdaf8",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 14
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/MEWS2nrgQv1aAYzc6czsxAXW87emUpOf/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 6903882,
            "background_color": 0,
            "background_image": null,
            "badge": {
              "caption": "Wakie Old-timer",
              "id": "5e5f7a972b6afc616dd983ce",
              "is_premium": false,
              "url": "https://static.wak.ie/badges/07/{color}_{size}.png?v=1"
            },
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "male",
            "id": "648385ee9f239bb0e1b9b160",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": true,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:28Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "𝄟≛⃝🇸Love ❤️Guru✯͜͡𝄞",
            "name_hidden": false,
            "rating": {
              "count": 510,
              "talks_to_rating": 0,
              "value": 4.3
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "online",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "hi",
                "is_enabled": true,
                "level": "native",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              },
              {
                "code": "gu",
                "is_enabled": true,
                "level": "rw",
                "title": "Gujarati",
                "title_en": "Gujarati",
                "title_orig": "ગુજરાતી"
              },
              {
                "code": "bh",
                "is_enabled": true,
                "level": "rw",
                "title": "Bihari",
                "title_en": "Bihari",
                "title_orig": "भोजपुरी"
              },
              {
                "code": "bn",
                "is_enabled": true,
                "level": "rw",
                "title": "Bengali, Bangla",
                "title_en": "Bengali, Bangla",
                "title_orig": "বাংলা"
              },
              {
                "code": "or",
                "is_enabled": true,
                "level": "rw",
                "title": "Oriya",
                "title_en": "Oriya",
                "title_orig": "ଓଡ଼ିଆ"
              },
              {
                "code": "pa",
                "is_enabled": true,
                "level": "rw",
                "title": "Panjabi, Punjabi",
                "title_en": "Panjabi, Punjabi",
                "title_orig": "ਪੰਜਾਬੀ, پنجابی‎"
              },
              {
                "code": "uz",
                "is_enabled": true,
                "level": "rw",
                "title": "Uzbek",
                "title_en": "Uzbek",
                "title_orig": "Oʻzbek, Ўзбек, أۇزبېك‎"
              },
              {
                "code": "ur",
                "is_enabled": true,
                "level": "rw",
                "title": "Urdu",
                "title_en": "Urdu",
                "title_orig": "اردو"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:29Z",
          "edited": false,
          "featuring": null,
          "id": "69ca6ff18bd667f6f8436d1b",
          "is_anon": false,
          "is_boosted": true,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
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
          "title": "Muje meri ek frd bhut pasand hai uske bare me Kuch bat ksrns hai",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca6ff18bd667f6f8436d1b",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:29Z",
        "id": "69ca6ff18bd667f6f8436d1b",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 15
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/n0A6CXvuA0sd0kx4dhywx2fYsfvJjeCA/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 12755354,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "JM",
              "title": "Jamaica"
            },
            "expertise": "",
            "gender": "male",
            "id": "69b7825a537b7d0eb2d180dd",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:44:24Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "GentleListener",
            "name_hidden": false,
            "rating": {
              "count": 8,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "online",
            "timezone": "-05:00",
            "user_languages": [
              {
                "code": "en",
                "is_enabled": true,
                "level": "native",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:27Z",
          "edited": false,
          "featuring": null,
          "id": "69ca6fef9f8893d117171afe",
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
          "title": "“I know there’s someone here\nwho wants to talk… but won’t start the conversation.\nThis is me starting it for you.”",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca6fef9f8893d117171afe",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:27Z",
        "id": "69ca6fef9f8893d117171afe",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 16
      },
      {
        "content": {
          "allow_comment": "me",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/WlgKmyIgeomi8wSuvToxUbcKGbS4wIUR/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 7565940,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "female",
            "id": "69c8c8898bd667f63fdabd3b",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T12:38:03Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Bubbles 💬",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "online",
            "timezone": "+05:00",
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
                "code": "ur",
                "is_enabled": true,
                "level": "speak",
                "title": "Urdu",
                "title_en": "Urdu",
                "title_orig": "اردو"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:27Z",
          "edited": false,
          "featuring": null,
          "id": "69ca6fef2d705a9c5476deee",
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
            "avatars": {
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/2L9X17dFMUVqjFJ0A1ZKUdqzo3hzZZgI/{size}.jpg",
                  "user_id": "695af9c78bd667c114ec5ba4"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/JE4mLTQveHpgf5rU91hKLqRCY07Jowj1/{size}.jpg",
                  "user_id": "69c4032646c0cd4768d287e6"
                },
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/kNcdPAp3QJXRMYTmQ1B20nCnviGlabj9/{size}.jpg",
                  "user_id": "630df41050e06dacc97e1e69"
                }
              ]
            },
            "count": 4,
            "counters": {
              "thumbs_up": 4
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Lonely 🥺🥺🥺",
          "type": "default",
          "user_topic": {
            "can_comment": false,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca6fef2d705a9c5476deee",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:27Z",
        "id": "69ca6fef2d705a9c5476deee",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 17
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 25,
            "avatar": "https://avatars.wak.ie/nSseJdpyyuaYu3r8j5lbDb3cWFewld2k/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 10855589,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "SA",
              "title": "Saudi Arabia"
            },
            "expertise": "",
            "gender": "male",
            "id": "673cac25718ff2a22664e656",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "HARD R RYAN",
            "name_hidden": false,
            "rating": {
              "count": 1,
              "talks_to_rating": 8,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+03:00",
            "user_languages": [
              {
                "code": "ar",
                "is_enabled": false,
                "level": "native",
                "title": "Arabic",
                "title_en": "Arabic",
                "title_orig": "العربية"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:26Z",
          "edited": false,
          "featuring": null,
          "id": "69ca6feea114e76e1e350ad6",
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
            "avatars": {
              "folded_hands": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/kFFFggh60Gw1T8bNWcBm7xbYMxuGd6w2/{size}.jpg",
                  "user_id": "60fae2845c002c2bfee1ada6"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/NzbZkSCnZcZsFxKZ4JMkwj7EZRXdraGn/{size}.jpg",
                  "user_id": "5ce6d9a133bd2e296136183a"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/2uEoD2mGB5iwuNbBfc25pyA7xb7uDbgX/{size}.jpg",
                  "user_id": "69c9efcaa389bb1f91298760"
                }
              ]
            },
            "count": 3,
            "counters": {
              "folded_hands": 1,
              "thumbs_up": 2
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Being normal is overrated",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca6feea114e76e1e350ad6",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:26Z",
        "id": "69ca6feea114e76e1e350ad6",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 18
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 24,
            "avatar": "https://avatars.wak.ie/oAAOMdkklyarVxgZBizNhmAlOYivbvMc/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 5721155,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": null,
            "expertise": "",
            "gender": "female",
            "id": "69c68f179f8893d4345c7463",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "neglectedDNA",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 9,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "created": "2026-03-30T12:43:26Z",
          "edited": false,
          "featuring": null,
          "id": "69ca6fee46c0cdb35f671878",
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
            "avatars": {
              "folded_hands": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/oAAOMdkklyarVxgZBizNhmAlOYivbvMc/{size}.jpg",
                  "user_id": "69c68f179f8893d4345c7463"
                }
              ]
            },
            "count": 1,
            "counters": {
              "folded_hands": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "good evening to all the loyal men.\nso basically none of y'all",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca6fee46c0cdb35f671878",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:26Z",
        "id": "69ca6fee46c0cdb35f671878",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 19
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/k1cr6s9wyS4clxZdifU4OqA6se8DriMe/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 5000268,
            "background_color": 0,
            "background_image": null,
            "badge": {
              "caption": "Make friends, not war",
              "id": "6218c2c4fb1e33ae6ef0292c",
              "is_premium": false,
              "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
            },
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "6227b71e537b7df7c5a97176",
            "in_faves": "no",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Bhatakta Bhoot👻👻",
            "name_hidden": false,
            "rating": {
              "count": 626,
              "talks_to_rating": 0,
              "value": 4.9
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "hi",
                "is_enabled": true,
                "level": "native",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T12:43:24Z",
          "edited": false,
          "featuring": null,
          "id": "69ca6fec2d705a9c5476dee2",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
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
          "title": "Paani piyo aur thande ho jao... Bahut garam ho rkhi h",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca6fec2d705a9c5476dee2",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T12:43:24Z",
        "id": "69ca6fec2d705a9c5476dee2",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 20
      }
    ],
    "ok": true,
    "request_id": "feed.get_0UcFTPMalD99",
    "type": "response"
  }
}
```

### `feed.personal.get`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 31,
    "action": "feed.personal.get",
    "content": {
      "direction": "desc",
      "limit": 20
    },
    "request_id": "feed.personal.get_tKq8kHu7rdbi",
    "type": "request"
  },
  "response": {
    "_index": 41,
    "content": [
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 28,
            "avatar": "https://avatars.wak.ie/hgXZbtdwmAnxgYxtLrUdzfhTlzHvKn3t/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 5718341,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "692dba3e9f88936241f3d0a9",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Yennefer",
            "name_hidden": false,
            "rating": {
              "count": 5,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 6,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T09:29:05Z",
          "edited": false,
          "featuring": null,
          "id": "69ca4261eef030c7e662d860",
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
            "avatars": {
              "folded_hands": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/KHFmuKohJdd3WQsHcji4TfdI21pOqyoX/{size}.jpg",
                  "user_id": "5e2dd42833bd2e77a0a662a9"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/f1Iaf9iMWLpR90UyFqyPEJ7I9ylCHjen/{size}.jpg",
                  "user_id": "699550f48bd6674277e7abac"
                },
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/BA64eXMY6k71kKU24PyJ8lTnn62D3YKv/{size}.jpg",
                  "user_id": "689c3b218bd667b428154772"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/FaHsk9wiKwl4gUX9MdkChiU2EVzzgwTU/{size}.jpg",
                  "user_id": "65552967ee5258e8ca348701"
                }
              ]
            },
            "count": 6,
            "counters": {
              "folded_hands": 1,
              "thumbs_up": 5
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "GOT theme music is goated.",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca4261eef030c7e662d860",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T09:29:05Z",
        "id": "69ca4261eef030c7e662d860",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 28,
            "avatar": "https://avatars.wak.ie/hgXZbtdwmAnxgYxtLrUdzfhTlzHvKn3t/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 5718341,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "692dba3e9f88936241f3d0a9",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Yennefer",
            "name_hidden": false,
            "rating": {
              "count": 5,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 21,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T08:12:25Z",
          "edited": false,
          "featuring": null,
          "id": "69ca3069537b7dc1932ad9af",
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
            "avatars": {
              "red_heart": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/tdNuBtGmm2IjSyWiNWoB9mTqjCDp1xQH/{size}.jpg",
                  "user_id": "6851550746c0cd1f72c3c1c1"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/QKfiUGxPVxcQ7wMRPXRbzee6WBqA4ygB/{size}.jpg",
                  "user_id": "6993d4f62d705a4851abde1e"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/fiLzHruJ3NimSZQpMKk6e0dvGxWqCeXE/{size}.jpg",
                  "user_id": "697dcb532d705af5e1867ce7"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/iMwSwIPOYBqvIYhR4eWatQ0iWVYJvl9T/{size}.jpg",
                  "user_id": "65adec0550e06d101e68290e"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/kgOrrMxF5ENQKRfSjJ5LEoTT646WBbq9/{size}.jpg",
                  "user_id": "69c7d7c446c0cdb1f3228ed2"
                }
              ]
            },
            "count": 12,
            "counters": {
              "red_heart": 2,
              "thumbs_up": 10
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "I want to scratch your back",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca3069537b7dc1932ad9af",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T08:12:25Z",
        "id": "69ca3069537b7dc1932ad9af",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/7WgwnDo1QuiwqLVPqr16swvwxVkHNamq/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 6381659,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "61c2f3ba5c002c75b5846fbf",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Ninendo",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "mr",
                "is_enabled": false,
                "level": "native",
                "title": "Marathi (Marāṭhī)",
                "title_en": "Marathi (Marāṭhī)",
                "title_orig": "मराठी"
              },
              {
                "code": "hi",
                "is_enabled": true,
                "level": "speak",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 1,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T06:30:46Z",
          "edited": false,
          "featuring": null,
          "id": "69ca18962d705a9e07c70b03",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "likes": {
            "avatars": {
              "face_cry": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/zO5JFE0lyYh5wG3DRBDqoOPVeZCYwlew/{size}.jpg",
                  "user_id": "6983bc378bd667e839e3ca7d"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/T7NNx20hSjscFjZnRECiCSdwcHYL0ZjW/{size}.jpg",
                  "user_id": "688078108b1e4ec65d5965c2"
                },
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/dpWry30SOg96La0qFocFKIrmHiLyN9Bj/{size}.jpg",
                  "user_id": "6700587a128a2c8c9412b313"
                }
              ]
            },
            "count": 3,
            "counters": {
              "face_cry": 1,
              "thumbs_up": 2
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Mai kaun hota hu kisi ko judge karne waala lekin phir bhi judge karta hu",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca18962d705a9e07c70b03",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T06:30:46Z",
        "id": "69ca18962d705a9e07c70b03",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/30rsNp1cnWlHvLvbrH4FQjZp6zwRxalo/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 7096382,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "67cf24c8128a2ca5dad8bb50",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Kothmir",
            "name_hidden": false,
            "rating": {
              "count": 10,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 18,
          "complaint": {
            "count": 2,
            "is_set": false
          },
          "created": "2026-03-30T06:18:45Z",
          "edited": false,
          "featuring": null,
          "id": "69ca15c52d705a9d6ee389eb",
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
            "avatars": {
              "face_open_mouth": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/NzISlAPHEoWRfqj7QZmcxKwyhcO3GK0c/{size}.jpg",
                  "user_id": "5933a9afdb13fa217f76607d"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/OpseAhvH88ZI95k9rWRLfRSsp2BODjzC/{size}.jpg",
                  "user_id": "69afb1cb537b7dbce3993621"
                },
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/dpWry30SOg96La0qFocFKIrmHiLyN9Bj/{size}.jpg",
                  "user_id": "6700587a128a2c8c9412b313"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/AIaGcQrvAx61fmRRNBY9P9xjz8n9Q1TR/{size}.jpg",
                  "user_id": "69bb6fa3537b7d68c90c31b8"
                }
              ]
            },
            "count": 7,
            "counters": {
              "face_open_mouth": 1,
              "thumbs_up": 6
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "So all this drama against trump just because he killed a terrorist?",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69ca15c52d705a9d6ee389eb",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T06:18:45Z",
        "id": "69ca15c52d705a9d6ee389eb",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 28,
            "avatar": "https://avatars.wak.ie/hgXZbtdwmAnxgYxtLrUdzfhTlzHvKn3t/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 5718341,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "692dba3e9f88936241f3d0a9",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Yennefer",
            "name_hidden": false,
            "rating": {
              "count": 5,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 16,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T02:56:46Z",
          "edited": false,
          "featuring": null,
          "id": "69c9e66ea389bb1eb8184109",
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
            "avatars": {
              "face_cry": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/KHFmuKohJdd3WQsHcji4TfdI21pOqyoX/{size}.jpg",
                  "user_id": "5e2dd42833bd2e77a0a662a9"
                }
              ],
              "face_joy": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/BTadcUK7MzuDsjXeUdgslcferzGZEfit/{size}.jpg",
                  "user_id": "69be4acea114e7536d358c0f"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/aURvWsVwbzkYvbiQb9zwm6WTB3g8wNJn/{size}.jpg",
                  "user_id": "69c90a01a61437e5cfb7d457"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/a9xNRzD6BIJISNzC4nBvlSTIYxzMAtTo/{size}.jpg",
                  "user_id": "683ec75646c0cd84eb5004ad"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/Wk5TN5PM9MDcQta3FMPiOC1pjI1Gd1PA/{size}.jpg",
                  "user_id": "69c775a78bd667f69a364dc1"
                }
              ]
            },
            "count": 6,
            "counters": {
              "face_cry": 1,
              "face_joy": 1,
              "thumbs_up": 4
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Y'll deserve a good life that you don't feel need to use wakie",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c9e66ea389bb1eb8184109",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T02:56:46Z",
        "id": "69c9e66ea389bb1eb8184109",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": 28,
            "avatar": "https://avatars.wak.ie/hgXZbtdwmAnxgYxtLrUdzfhTlzHvKn3t/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 5718341,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "692dba3e9f88936241f3d0a9",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Yennefer",
            "name_hidden": false,
            "rating": {
              "count": 5,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 5,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-30T02:07:00Z",
          "edited": false,
          "featuring": null,
          "id": "69c9dac48bd667f815ff30ab",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "likes": {
            "avatars": {
              "face_joy": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/kM30NfPmmXyfnbdrGNizKyE7kYZD4aHg/{size}.jpg",
                  "user_id": "698053caa389bb4f8fe08a9b"
                },
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/BTadcUK7MzuDsjXeUdgslcferzGZEfit/{size}.jpg",
                  "user_id": "69be4acea114e7536d358c0f"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/QqfK0RyLEizlnuPg1kbURpI3eaK6IYnx/{size}.jpg",
                  "user_id": "69c82d51537b7dc11c5d3de7"
                }
              ],
              "folded_hands": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/KHFmuKohJdd3WQsHcji4TfdI21pOqyoX/{size}.jpg",
                  "user_id": "5e2dd42833bd2e77a0a662a9"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/ve5F2nDNBNGQP1QAaybLPA6VqzHuVckD/{size}.jpg",
                  "user_id": "651a57cd1dab80e82252df46"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/mBd2rJLvY8GmRspCLgPJkfh3igKk5wdJ/{size}.jpg",
                  "user_id": "69bd5da046c0cd2b47dbafe6"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/0gqj43oowjuabCNM4P1C9HwBuOAoT5KD/{size}.jpg",
                  "user_id": "69ac9f278bd667d02477b49e"
                }
              ]
            },
            "count": 10,
            "counters": {
              "face_joy": 3,
              "folded_hands": 1,
              "thumbs_up": 6
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Wakie pr hona koi nhi chahta pr yha aane k baad jaa jaa nhi pata",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c9dac48bd667f815ff30ab",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-30T02:07:00Z",
        "id": "69c9dac48bd667f815ff30ab",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/7WgwnDo1QuiwqLVPqr16swvwxVkHNamq/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 6381659,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "61c2f3ba5c002c75b5846fbf",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Ninendo",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "mr",
                "is_enabled": false,
                "level": "native",
                "title": "Marathi (Marāṭhī)",
                "title_en": "Marathi (Marāṭhī)",
                "title_orig": "मराठी"
              },
              {
                "code": "hi",
                "is_enabled": true,
                "level": "speak",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T22:25:08Z",
          "edited": false,
          "featuring": null,
          "id": "69c9a6c4a389bb1ed861b37a",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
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
          "title": "Sone se pehle thodi gandi reels dekh leta hu taaki bhooton ke sapne na aaye",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c9a6c4a389bb1ed861b37a",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-29T22:25:08Z",
        "id": "69c9a6c4a389bb1ed861b37a",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/7WgwnDo1QuiwqLVPqr16swvwxVkHNamq/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 6381659,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "61c2f3ba5c002c75b5846fbf",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Ninendo",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "mr",
                "is_enabled": false,
                "level": "native",
                "title": "Marathi (Marāṭhī)",
                "title_en": "Marathi (Marāṭhī)",
                "title_orig": "मराठी"
              },
              {
                "code": "hi",
                "is_enabled": true,
                "level": "speak",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T21:05:29Z",
          "edited": false,
          "featuring": null,
          "id": "69c99419537b7dc0f71382e2",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "likes": {
            "avatars": {
              "face_joy": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/zO5JFE0lyYh5wG3DRBDqoOPVeZCYwlew/{size}.jpg",
                  "user_id": "6983bc378bd667e839e3ca7d"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/6FNyXTa3baGx0LHVBaSYegzyK8M2D4mc/{size}.jpg",
                  "user_id": "67d8a468718ff23bc49cc884"
                }
              ]
            },
            "count": 2,
            "counters": {
              "face_joy": 1,
              "thumbs_up": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Jo bhi summer's calling ka chod phaila rahe the call utha lo uska, wo hume pareshan kar raha hai",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c99419537b7dc0f71382e2",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-29T21:05:29Z",
        "id": "69c99419537b7dc0f71382e2",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/7WgwnDo1QuiwqLVPqr16swvwxVkHNamq/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 6381659,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "61c2f3ba5c002c75b5846fbf",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Ninendo",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "mr",
                "is_enabled": false,
                "level": "native",
                "title": "Marathi (Marāṭhī)",
                "title_en": "Marathi (Marāṭhī)",
                "title_orig": "मराठी"
              },
              {
                "code": "hi",
                "is_enabled": true,
                "level": "speak",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 1,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T20:32:24Z",
          "edited": false,
          "featuring": null,
          "id": "69c98c58a389bb219c77f3f3",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "likes": {
            "avatars": {
              "red_heart": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/zO5JFE0lyYh5wG3DRBDqoOPVeZCYwlew/{size}.jpg",
                  "user_id": "6983bc378bd667e839e3ca7d"
                }
              ]
            },
            "count": 1,
            "counters": {
              "red_heart": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Aaj galti se kisi ke dm mein ghus jaau aur kal ko creep kehlaau to ignore kar dena please",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c98c58a389bb219c77f3f3",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-29T20:32:24Z",
        "id": "69c98c58a389bb219c77f3f3",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/d6T6YWkBXbkLUiBnXDXZZDZDmXr9zik8/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 12035997,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "58037f0e155f6f5da1b87f33",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T08:27:28Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 100
            },
            "name": "Happie🦋",
            "name_hidden": false,
            "rating": {
              "count": 91,
              "talks_to_rating": 0,
              "value": 4.9
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "hi",
                "is_enabled": true,
                "level": "native",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 7,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T19:43:35Z",
          "edited": false,
          "featuring": null,
          "id": "69c980e72d705a9a7058cc76",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "likes": {
            "avatars": {
              "thumbs_up": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/QHne8dNQSC9TzwUZRmNMR8eMYAcL0Syc/{size}.jpg",
                  "user_id": "5c77cbfb5c002c787b9bd2f3"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/Ux1s5uwilNbmYXTysaWxFsV9wUICYc9A/{size}.jpg",
                  "user_id": "59061597d753c722259e92c7"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/ePF8W3GttQzNG9aDLOqsK4udyM2aZGlO/{size}.jpg",
                  "user_id": "65b09203ee52580a309d7713"
                }
              ]
            },
            "count": 8,
            "counters": {
              "thumbs_up": 8
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Chalo neend aane lagi",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c980e72d705a9a7058cc76",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "disabled"
        },
        "content_type": "topic",
        "created": "2026-03-29T19:43:35Z",
        "id": "69c980e72d705a9a7058cc76",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/d6T6YWkBXbkLUiBnXDXZZDZDmXr9zik8/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 12035997,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "58037f0e155f6f5da1b87f33",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T08:27:28Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 100
            },
            "name": "Happie🦋",
            "name_hidden": false,
            "rating": {
              "count": 91,
              "talks_to_rating": 0,
              "value": 4.9
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "hi",
                "is_enabled": true,
                "level": "native",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 8,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T19:35:18Z",
          "edited": false,
          "featuring": null,
          "id": "69c97ef6a114e76dd113c0bf",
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
            "avatars": {
              "face_joy": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/AlxcFk3OVMopw3rinBc0NHEUAJukmBTD/{size}.jpg",
                  "user_id": "699692758b1e4e8d8004669b"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/u6ga7B2f3FCdMnfji5x5oLOQsDQ8rwEX/{size}.jpg",
                  "user_id": "671d0c86ac6e82f076a5dba5"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/k9ccnO2Vsz3O8n6UtpR6E25QwZU39dxX/{size}.jpg",
                  "user_id": "69c6d46546c0cdb21fc4bec9"
                },
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/QHne8dNQSC9TzwUZRmNMR8eMYAcL0Syc/{size}.jpg",
                  "user_id": "5c77cbfb5c002c787b9bd2f3"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/C1C9Z51W9ieUjb53jVnclaK4IEPW3GlN/{size}.jpg",
                  "user_id": "5f6f179c5c002c508fdb6d6e"
                }
              ]
            },
            "count": 11,
            "counters": {
              "face_joy": 2,
              "thumbs_up": 9
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Ohh this guy is mad at me coz I prioritized my friends over him\nWhat a red flag😓",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c97ef6a114e76dd113c0bf",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "disabled"
        },
        "content_type": "topic",
        "created": "2026-03-29T19:35:18Z",
        "id": "69c97ef6a114e76dd113c0bf",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/d6T6YWkBXbkLUiBnXDXZZDZDmXr9zik8/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 12035997,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "58037f0e155f6f5da1b87f33",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": "2026-03-30T08:27:28Z",
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 100
            },
            "name": "Happie🦋",
            "name_hidden": false,
            "rating": {
              "count": 91,
              "talks_to_rating": 0,
              "value": 4.9
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "hi",
                "is_enabled": true,
                "level": "native",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 4,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T19:32:17Z",
          "edited": false,
          "featuring": null,
          "id": "69c97e41a114e76c3f297144",
          "is_anon": false,
          "is_boosted": false,
          "language": {
            "code": "hi",
            "is_special": false,
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          "likes": {
            "avatars": {
              "thumbs_up": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/QHne8dNQSC9TzwUZRmNMR8eMYAcL0Syc/{size}.jpg",
                  "user_id": "5c77cbfb5c002c787b9bd2f3"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/1brb3ddkQ48NPHdNvZ6QJnZlWYhLg69S/{size}.jpg",
                  "user_id": "6887c4b38bd66719a638a716"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/iB8M0fTEhdf5lWjlBq3vm4BYZwGOnkCF/{size}.jpg",
                  "user_id": "69bc31c7a6143787d9523c25"
                }
              ]
            },
            "count": 5,
            "counters": {
              "thumbs_up": 5
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Mujhe neend na aaye\nMujhe chain na aaye\nKoi jaaye zara dhund ke laaye",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c97e41a114e76c3f297144",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "disabled"
        },
        "content_type": "topic",
        "created": "2026-03-29T19:32:17Z",
        "id": "69c97e41a114e76c3f297144",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/30rsNp1cnWlHvLvbrH4FQjZp6zwRxalo/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 7096382,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "67cf24c8128a2ca5dad8bb50",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Kothmir",
            "name_hidden": false,
            "rating": {
              "count": 10,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 8,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T12:11:24Z",
          "edited": false,
          "featuring": null,
          "id": "69c916eca389bb1e9f7cf872",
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
            "avatars": {
              "face_joy": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/iiDURw7JHhsZGn7Hc6CV1v9O6vQJ6PMo/{size}.jpg",
                  "user_id": "59dbbbdc537b7d6c2c0b6bd4"
                }
              ],
              "folded_hands": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/ZVQMjsoxcJP5bO2mA11t4tfBUMcvbrh4/{size}.jpg",
                  "user_id": "6415c8b3117b5a23a9fd395c"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/3nagljPxuJnOAp4EdyOfcYRW6aevg2Ao/{size}.jpg",
                  "user_id": "6667b9ad6cb516790dd7826c"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/I1QSJ6QPDcbTLit991WcGqXOYqw4ScoL/{size}.jpg",
                  "user_id": "6503581d718ff2d6a98a7893"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/6TC5jdTHqdSNtKqszyxLkoLYgEAmqhBU/{size}.jpg",
                  "user_id": "68bca079eef03093c1a79663"
                }
              ]
            },
            "count": 17,
            "counters": {
              "face_joy": 1,
              "folded_hands": 1,
              "thumbs_up": 15
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Mention silly reasons that made you block a person here",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c916eca389bb1e9f7cf872",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-29T12:11:24Z",
        "id": "69c916eca389bb1e9f7cf872",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/30rsNp1cnWlHvLvbrH4FQjZp6zwRxalo/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 7096382,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "67cf24c8128a2ca5dad8bb50",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Kothmir",
            "name_hidden": false,
            "rating": {
              "count": 10,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 10,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T10:39:45Z",
          "edited": false,
          "featuring": null,
          "id": "69c90171537b7dc042b9ae26",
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
            "avatars": {
              "face_joy": [],
              "red_heart": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/PjGAgF4P6h6oslIepa3VYX9n7rHPoeIs/{size}.jpg",
                  "user_id": "69c3be7146c0cd9300501650"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/2Zsn33PqEmtOTSKINoP0YdhTA8NjXiD5/{size}.jpg",
                  "user_id": "69384d8e8bd667e293f4062d"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/oqG8sut7YEsKEQGTq6AzOFUdhoexpMvh/{size}.jpg",
                  "user_id": "65f1ee4dee5258e8732842e8"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/5ewQYbROLHtGTxSCHcFvXhLQH0ZQe3oL/{size}.jpg",
                  "user_id": "62bf38848bd667074b42f690"
                }
              ]
            },
            "count": 11,
            "counters": {
              "face_joy": 0,
              "red_heart": 1,
              "thumbs_up": 10
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "I hope i choose a husband who would kill whoever would threaten our kids",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c90171537b7dc042b9ae26",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-29T10:39:45Z",
        "id": "69c90171537b7dc042b9ae26",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/30rsNp1cnWlHvLvbrH4FQjZp6zwRxalo/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 7096382,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "67cf24c8128a2ca5dad8bb50",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Kothmir",
            "name_hidden": false,
            "rating": {
              "count": 10,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 6,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T10:35:21Z",
          "edited": false,
          "featuring": null,
          "id": "69c90069537b7dc042b99b44",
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
            "avatars": {
              "face_joy": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/TV7ia7tOvrJSH0V6QnQzEPONgudn8m2P/{size}.jpg",
                  "user_id": "65c1d14fc1a1157ef5f026eb"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/Wk5TN5PM9MDcQta3FMPiOC1pjI1Gd1PA/{size}.jpg",
                  "user_id": "69c775a78bd667f69a364dc1"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/2Zsn33PqEmtOTSKINoP0YdhTA8NjXiD5/{size}.jpg",
                  "user_id": "69384d8e8bd667e293f4062d"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/VrTRZGU3UR4QZpoGduRD0aJLJfsb7ecp/{size}.jpg",
                  "user_id": "69c248c98bd667caba8a111e"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/jlXHeBdSGiV1tD1Z7VgcgsG696d1qws3/{size}.jpg",
                  "user_id": "620b8246f2f2f21fab1e6cc0"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/l7rN6Bd8V1tY1M8OfvAeqwFjy3iEFMAW/{size}.jpg",
                  "user_id": "67c7813550e06d7dc2ceff5d"
                }
              ]
            },
            "count": 10,
            "counters": {
              "face_joy": 5,
              "thumbs_up": 5
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Had a nice experience in a fancy restaurant except the food 🙂",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c90069537b7dc042b99b44",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-29T10:35:21Z",
        "id": "69c90069537b7dc042b99b44",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/30rsNp1cnWlHvLvbrH4FQjZp6zwRxalo/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 7096382,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "67cf24c8128a2ca5dad8bb50",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Kothmir",
            "name_hidden": false,
            "rating": {
              "count": 10,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 2,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T08:23:37Z",
          "edited": true,
          "featuring": null,
          "id": "69c8e189eef030c5da9a31fa",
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
            "avatars": {
              "face_joy": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/YGcwpZeyS5nyOkJrAoZxNGiHZy3reb2R/{size}.jpg",
                  "user_id": "660a72cebb73fc9f5d0939be"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/7gHEUk7Q45jzREDmjgOs5xpIMKa9u4pW/{size}.jpg",
                  "user_id": "67e168a69f239b867e35dd69"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/EFLM1DK4COYk0uVajUGV1m0jHcaOCJ62/{size}.jpg",
                  "user_id": "691193258bd6679a8956f99e"
                }
              ],
              "face_open_mouth": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/iiDURw7JHhsZGn7Hc6CV1v9O6vQJ6PMo/{size}.jpg",
                  "user_id": "59dbbbdc537b7d6c2c0b6bd4"
                }
              ],
              "red_heart": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/f6aTlNxSFgYwVPD4aBd2s8hhxDe7Womr/{size}.jpg",
                  "user_id": "67a85d90bb73fcca2fd83161"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/wRrWBBT4izQKyPrdbErM9CTcW1Gd1vGL/{size}.jpg",
                  "user_id": "59690676efa50b23471abcc8"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/3nagljPxuJnOAp4EdyOfcYRW6aevg2Ao/{size}.jpg",
                  "user_id": "6667b9ad6cb516790dd7826c"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/I1QSJ6QPDcbTLit991WcGqXOYqw4ScoL/{size}.jpg",
                  "user_id": "6503581d718ff2d6a98a7893"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/OpseAhvH88ZI95k9rWRLfRSsp2BODjzC/{size}.jpg",
                  "user_id": "69afb1cb537b7dbce3993621"
                }
              ]
            },
            "count": 15,
            "counters": {
              "face_joy": 3,
              "face_open_mouth": 1,
              "red_heart": 2,
              "thumbs_up": 9
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Lemme apply SPF50 on your chiseled face🥰",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c8e189eef030c5da9a31fa",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-29T08:23:37Z",
        "id": "69c8e189eef030c5da9a31fa",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/30rsNp1cnWlHvLvbrH4FQjZp6zwRxalo/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 7096382,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "female",
            "id": "67cf24c8128a2ca5dad8bb50",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Kothmir",
            "name_hidden": false,
            "rating": {
              "count": 10,
              "talks_to_rating": 0,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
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
          "comments": 12,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-29T07:11:03Z",
          "edited": true,
          "featuring": null,
          "id": "69c8d0879f8893d2df25ccf6",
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
            "avatars": {
              "face_open_mouth": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/iiDURw7JHhsZGn7Hc6CV1v9O6vQJ6PMo/{size}.jpg",
                  "user_id": "59dbbbdc537b7d6c2c0b6bd4"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/Wk5TN5PM9MDcQta3FMPiOC1pjI1Gd1PA/{size}.jpg",
                  "user_id": "69c775a78bd667f69a364dc1"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/u1gL9EUIjWIQePJECmPNO2rs49t6R37y/{size}.jpg",
                  "user_id": "69c83a9da114e76ce6125beb"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/RYrWwJdAZHmtsQZdvdRLfjWaqvZZqDKI/{size}.jpg",
                  "user_id": "620cbd1ade5a97d34068135d"
                }
              ]
            },
            "count": 10,
            "counters": {
              "face_open_mouth": 1,
              "thumbs_up": 9
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "God gave us this life to do something meaningful and here we are, wasting our time on this alarm clock app",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c8d0879f8893d2df25ccf6",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-29T07:11:03Z",
        "id": "69c8d0879f8893d2df25ccf6",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/7WgwnDo1QuiwqLVPqr16swvwxVkHNamq/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 6381659,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "61c2f3ba5c002c75b5846fbf",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Ninendo",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "mr",
                "is_enabled": false,
                "level": "native",
                "title": "Marathi (Marāṭhī)",
                "title_en": "Marathi (Marāṭhī)",
                "title_orig": "मराठी"
              },
              {
                "code": "hi",
                "is_enabled": true,
                "level": "speak",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-28T23:21:32Z",
          "edited": false,
          "featuring": null,
          "id": "69c8627c8b1e4e6dc2a6494a",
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
            "avatars": {
              "red_heart": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/zO5JFE0lyYh5wG3DRBDqoOPVeZCYwlew/{size}.jpg",
                  "user_id": "6983bc378bd667e839e3ca7d"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/HiEhLvNw2kFf0B6DdTRFzbLLpyBmaSkv/{size}.jpg",
                  "user_id": "6995ac0b8b1e4e954798734a"
                }
              ],
              "thumbs_up": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/Wk5TN5PM9MDcQta3FMPiOC1pjI1Gd1PA/{size}.jpg",
                  "user_id": "69c775a78bd667f69a364dc1"
                }
              ]
            },
            "count": 3,
            "counters": {
              "red_heart": 2,
              "thumbs_up": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Can't sleep rn babe, I am so much invested in this comment section",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c8627c8b1e4e6dc2a6494a",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-28T23:21:32Z",
        "id": "69c8627c8b1e4e6dc2a6494a",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/7WgwnDo1QuiwqLVPqr16swvwxVkHNamq/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 6381659,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "61c2f3ba5c002c75b5846fbf",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Ninendo",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "mr",
                "is_enabled": false,
                "level": "native",
                "title": "Marathi (Marāṭhī)",
                "title_en": "Marathi (Marāṭhī)",
                "title_orig": "मराठी"
              },
              {
                "code": "hi",
                "is_enabled": true,
                "level": "speak",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 1,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-28T23:01:16Z",
          "edited": false,
          "featuring": null,
          "id": "69c85dbc8bd667f5ddca4b4b",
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
            "avatars": {
              "face_cry": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/4LZK5S2m9zgxpE8zagugnHAycR9Q36UX/{size}.jpg",
                  "user_id": "692207812d705a3391c7575f"
                }
              ],
              "face_joy": [
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/zO5JFE0lyYh5wG3DRBDqoOPVeZCYwlew/{size}.jpg",
                  "user_id": "6983bc378bd667e839e3ca7d"
                }
              ]
            },
            "count": 2,
            "counters": {
              "face_cry": 1,
              "face_joy": 1
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "Remember when there was an option to wave in the chat and yet nobody waved in your dms?",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c85dbc8bd667f5ddca4b4b",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-28T23:01:16Z",
        "id": "69c85dbc8bd667f5ddca4b4b",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      },
      {
        "content": {
          "allow_comment": "all",
          "allow_edit": "allow",
          "attachments": null,
          "author": {
            "age": null,
            "avatar": "https://avatars.wak.ie/7WgwnDo1QuiwqLVPqr16swvwxVkHNamq/{size}.jpg",
            "avatar_sizes": [
              "80",
              "304",
              "660"
            ],
            "average_avatar_color": 6381659,
            "background_color": 0,
            "background_image": null,
            "badge": null,
            "company_role": "",
            "country": {
              "a2": "IN",
              "title": "India"
            },
            "expertise": "",
            "gender": "male",
            "id": "61c2f3ba5c002c75b5846fbf",
            "in_faves": "yes",
            "is_anon": false,
            "is_banned": false,
            "is_boost_mode": false,
            "is_bot": false,
            "last_seen": null,
            "minigame": {
              "min_good_rating": 70,
              "played": 0,
              "rating": 0
            },
            "name": "Ninendo",
            "name_hidden": false,
            "rating": {
              "count": 0,
              "talks_to_rating": 10,
              "value": 0.0
            },
            "roles": [
              "moder_copy_profile"
            ],
            "shape": null,
            "status": "offline",
            "timezone": "+05:30",
            "user_languages": [
              {
                "code": "mr",
                "is_enabled": false,
                "level": "native",
                "title": "Marathi (Marāṭhī)",
                "title_en": "Marathi (Marāṭhī)",
                "title_orig": "मराठी"
              },
              {
                "code": "hi",
                "is_enabled": true,
                "level": "speak",
                "title": "Hindi",
                "title_en": "Hindi",
                "title_orig": "हिन्दी, हिंदी"
              },
              {
                "code": "en",
                "is_enabled": true,
                "level": "speak",
                "title": "English",
                "title_en": "English",
                "title_orig": "English"
              }
            ]
          },
          "club": null,
          "comments": 0,
          "complaint": {
            "count": 0,
            "is_set": false
          },
          "created": "2026-03-28T22:56:29Z",
          "edited": false,
          "featuring": null,
          "id": "69c85c9d8bd667f69a473a10",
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
            "avatars": {
              "thumbs_up": [
                {
                  "gender": "female",
                  "url": "https://avatars.wak.ie/4LZK5S2m9zgxpE8zagugnHAycR9Q36UX/{size}.jpg",
                  "user_id": "692207812d705a3391c7575f"
                },
                {
                  "gender": "male",
                  "url": "https://avatars.wak.ie/zO5JFE0lyYh5wG3DRBDqoOPVeZCYwlew/{size}.jpg",
                  "user_id": "6983bc378bd667e839e3ca7d"
                }
              ]
            },
            "count": 2,
            "counters": {
              "thumbs_up": 2
            },
            "is_set": false,
            "reaction_type": null
          },
          "moderation": null,
          "preset_topic": null,
          "rocket": null,
          "title": "I don't know who will win the war but I am pretty sure that my knees will be the first to surrender",
          "type": "default",
          "user_topic": {
            "can_comment": true,
            "gift": null,
            "giver_call_is_allowed": false,
            "giver_wants_call": false,
            "id": "608727316d0ef37b19794c8d69c85c9d8bd667f69a473a10",
            "is_commented": false,
            "is_subscribed": false
          },
          "voice_mode": "allowed"
        },
        "content_type": "topic",
        "created": "2026-03-28T22:56:29Z",
        "id": "69c85c9d8bd667f69a473a10",
        "insert": null,
        "is_insert_next": false,
        "is_pinned": false,
        "is_priority_sort": false,
        "position": 0
      }
    ],
    "ok": true,
    "request_id": "feed.personal.get_tKq8kHu7rdbi",
    "type": "response"
  }
}
```

### `geo.save_location`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 8,
    "action": "geo.save_location",
    "content": {
      "geolocation_access": false
    },
    "request_id": "geo.save_location_mK5ktO6i7jIJ",
    "type": "request"
  },
  "response": {
    "_index": 15,
    "content": null,
    "ok": true,
    "request_id": "geo.save_location_mK5ktO6i7jIJ",
    "type": "response"
  }
}
```

### `moderation.get_reasons_list`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 6,
    "action": "moderation.get_reasons_list",
    "content": {},
    "request_id": "moderation.get_reasons_list_1RCE8KTxC4DB",
    "type": "request"
  },
  "response": {
    "_index": 11,
    "content": {
      "club_chat_message": {
        "violate": [
          {
            "is_need_clarify": false,
            "reason": "porno",
            "text": "Pornography or highly sexual"
          },
          {
            "is_need_clarify": false,
            "reason": "sexually_suggestive",
            "text": "Sexually Suggestive"
          },
          {
            "is_need_clarify": false,
            "reason": "harassment",
            "text": "Bullying or direct hate"
          },
          {
            "is_need_clarify": false,
            "reason": "spam",
            "text": "Spam or advertising"
          },
          {
            "is_need_clarify": false,
            "reason": "privacy",
            "text": "Invasion of Privacy"
          },
          {
            "is_need_clarify": false,
            "reason": "illegal",
            "text": "Promoting illegal acts"
          }
        ]
      },
      "comment": {
        "violate": [
          {
            "is_need_clarify": false,
            "reason": "porno",
            "text": "Pornography or highly sexual"
          },
          {
            "is_need_clarify": false,
            "reason": "sexually_suggestive",
            "text": "Sexually Suggestive"
          },
          {
            "is_need_clarify": false,
            "reason": "harassment",
            "text": "Bullying or direct hate"
          },
          {
            "is_need_clarify": false,
            "reason": "wrong_language",
            "text": "Language Mismatch"
          },
          {
            "is_need_clarify": false,
            "reason": "spam",
            "text": "Spam or advertising"
          },
          {
            "is_need_clarify": false,
            "reason": "privacy",
            "text": "Invasion of Privacy"
          },
          {
            "is_need_clarify": false,
            "reason": "illegal",
            "text": "Promoting illegal acts"
          },
          {
            "is_need_clarify": false,
            "reason": "provocative_content",
            "text": "Provocative content"
          }
        ]
      },
      "profile_avatar": {
        "violate": [
          {
            "is_need_clarify": false,
            "reason": "profile_avatar_suggestive",
            "text": "Sexually suggestive"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_avatar_offensive_or_threatening",
            "text": "Offensive or threatening"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_avatar_violent_or_extremely_graphic",
            "text": "Violent or extremely graphic"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_avatar_impersonating",
            "text": "Privacy violation/Impersonating"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_avatar_copyright",
            "text": "Copyright/Trademark"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_avatar_child",
            "text": "Child on photo"
          }
        ]
      },
      "profile_background": {
        "violate": [
          {
            "is_need_clarify": false,
            "reason": "profile_background_porn",
            "text": "Porn or nudity"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_background_suggestive",
            "text": "Sexually suggestive"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_background_offensive_or_threatening",
            "text": "Offensive or threatening"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_background_violent_or_extremely_graphic",
            "text": "Violent or extremely graphic"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_background_impersonating",
            "text": "Privacy violation/Impersonating"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_background_copyright",
            "text": "Copyright/Trademark"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_background_child",
            "text": "Child on photo"
          }
        ]
      },
      "profile_bio": {
        "violate": [
          {
            "is_need_clarify": false,
            "reason": "profile_bio_harassment",
            "text": "Harassment"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_bio_porn",
            "text": "Pornography / highly sexual"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_bio_ask_money",
            "text": "Asking for money"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_bio_illegal",
            "text": "Promoting illegal acts and scam"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_bio_scam_or_fraud",
            "text": "Scam or Fraud"
          },
          {
            "is_need_clarify": false,
            "reason": "profile_bio_external_advertising",
            "text": "Unjustified external advertising"
          }
        ]
      },
      "topic": {
        "violate": [
          {
            "is_need_clarify": false,
            "reason": "porno",
            "text": "Pornography or highly sexual"
          },
          {
            "is_need_clarify": false,
            "reason": "sexually_suggestive",
            "text": "Sexually Suggestive"
          },
          {
            "is_need_clarify": false,
            "reason": "harassment",
            "text": "Bullying or direct hate"
          },
          {
            "is_need_clarify": false,
            "reason": "wrong_language",
            "text": "Language Mismatch"
          },
          {
            "is_need_clarify": false,
            "reason": "spam",
            "text": "Spam or advertising"
          },
          {
            "is_need_clarify": false,
            "reason": "privacy",
            "text": "Invasion of Privacy"
          },
          {
            "is_need_clarify": false,
            "reason": "illegal",
            "text": "Promoting illegal acts"
          },
          {
            "is_need_clarify": false,
            "reason": "provocative_content",
            "text": "Provocative content"
          }
        ]
      },
      "username": {
        "violate": [
          {
            "is_need_clarify": false,
            "reason": "username_copyright",
            "text": "Copyright violation"
          },
          {
            "is_need_clarify": false,
            "reason": "username_offensive",
            "text": "Offensive"
          },
          {
            "is_need_clarify": false,
            "reason": "username_porn",
            "text": "Pornography / highly sexual"
          },
          {
            "is_need_clarify": false,
            "reason": "username_privacy",
            "text": "Privacy violation / Impersonating"
          },
          {
            "is_need_clarify": false,
            "reason": "username_ask_money",
            "text": "Asking for money"
          },
          {
            "is_need_clarify": false,
            "reason": "username_external_advertising",
            "text": "Unjustified external advertising"
          }
        ]
      }
    },
    "ok": true,
    "request_id": "moderation.get_reasons_list_1RCE8KTxC4DB",
    "type": "response"
  }
}
```

### `navigation.topics_window`
- Total matched response pairs: `3`
- First request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 59,
    "content": null,
    "ok": true,
    "request_id": "navigation.topics_window_R7iYuJ6VdEQQ",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 164,
    "content": null,
    "ok": true,
    "request_id": "navigation.topics_window_thjUtzMFmUpE",
    "type": "response"
  }
}
```
- Note: There are more `navigation.topics_window` response pairs of the same kind between first and last.

### `navigation.update`
- Total matched response pairs: `11`
- First request/response:
```json
{
  "request": {
    "_index": 13,
    "action": "navigation.update",
    "content": {
      "stack": []
    },
    "request_id": "navigation.update_UYNp4H7kuXwl",
    "type": "request"
  },
  "response": {
    "_index": 18,
    "content": null,
    "ok": true,
    "request_id": "navigation.update_UYNp4H7kuXwl",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
    "_index": 166,
    "action": "navigation.update",
    "content": {
      "stack": [
        "profile"
      ]
    },
    "request_id": "navigation.update_vfZnM86c7OUR",
    "type": "request"
  },
  "response": {
    "_index": 172,
    "content": null,
    "ok": true,
    "request_id": "navigation.update_vfZnM86c7OUR",
    "type": "response"
  }
}
```
- Note: There are more `navigation.update` response pairs of the same kind between first and last.

### `paidfeatures.gifts.get_user_list`
- Total matched response pairs: `3`
- First request/response:
```json
{
  "request": {
    "_index": 83,
    "action": "paidfeatures.gifts.get_user_list",
    "content": {
      "user_id": "608727316d0ef37b19794c8d"
    },
    "request_id": "paidfeatures.gifts.get_user_list_pCRKM4oG61fA",
    "type": "request"
  },
  "response": {
    "_index": 89,
    "content": {
      "gifts": [
        {
          "count": 1,
          "gift": {
            "animated_url": "https://static.wak.ie/gifts/66/animated.tgs",
            "background_url": null,
            "caption": "Giving you Wakie PLUS Membership for 30 days. Enjoy!",
            "cost": 2500,
            "foreground_url": null,
            "id": "5eb55e655c002c431184a336",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 2500,
            "type": "brilliant",
            "url": "https://static.wak.ie/gifts/66/{size}.png"
          }
        },
        {
          "count": 2,
          "gift": {
            "animated_url": null,
            "background_url": null,
            "caption": "You are so cute!",
            "cost": 50.0,
            "foreground_url": null,
            "id": "5ccc29a0617c0eb5c4e0d8d3",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 50,
            "type": "common",
            "url": "https://static.wak.ie/gifts/06/{size}.png"
          }
        },
        {
          "count": 1,
          "gift": {
            "animated_url": null,
            "background_url": null,
            "caption": "Sweet-smelling flowers for you",
            "cost": 50.0,
            "foreground_url": null,
            "id": "5cc85d585c002c225cfcaa08",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 50,
            "type": "common",
            "url": "https://static.wak.ie/gifts/01/{size}.png"
          }
        },
        {
          "count": 1,
          "gift": {
            "animated_url": null,
            "background_url": null,
            "caption": "The Queen of Wakie",
            "cost": 50,
            "foreground_url": null,
            "id": "5fd74d025c002c407fbe84c4",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 50,
            "type": "common",
            "url": "https://static.wak.ie/gifts/101/{size}.png"
          }
        },
        {
          "count": 1,
          "gift": {
            "animated_url": null,
            "background_url": null,
            "caption": "Now you're safe",
            "cost": 50,
            "foreground_url": null,
            "id": "5e748c825c002c33fba57080",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 50,
            "type": "common",
            "url": "https://static.wak.ie/gifts/42/{size}.png"
          }
        }
      ],
      "is_hidden": true,
      "total_gifts": 6
    },
    "ok": true,
    "request_id": "paidfeatures.gifts.get_user_list_pCRKM4oG61fA",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
    "_index": 160,
    "action": "paidfeatures.gifts.get_user_list",
    "content": {
      "user_id": "608727316d0ef37b19794c8d"
    },
    "request_id": "paidfeatures.gifts.get_user_list_xWx3zjDhmwy4",
    "type": "request"
  },
  "response": {
    "_index": 168,
    "content": {
      "gifts": [
        {
          "count": 1,
          "gift": {
            "animated_url": "https://static.wak.ie/gifts/66/animated.tgs",
            "background_url": null,
            "caption": "Giving you Wakie PLUS Membership for 30 days. Enjoy!",
            "cost": 2500,
            "foreground_url": null,
            "id": "5eb55e655c002c431184a336",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 2500,
            "type": "brilliant",
            "url": "https://static.wak.ie/gifts/66/{size}.png"
          }
        },
        {
          "count": 2,
          "gift": {
            "animated_url": null,
            "background_url": null,
            "caption": "You are so cute!",
            "cost": 50.0,
            "foreground_url": null,
            "id": "5ccc29a0617c0eb5c4e0d8d3",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 50,
            "type": "common",
            "url": "https://static.wak.ie/gifts/06/{size}.png"
          }
        },
        {
          "count": 1,
          "gift": {
            "animated_url": null,
            "background_url": null,
            "caption": "Sweet-smelling flowers for you",
            "cost": 50.0,
            "foreground_url": null,
            "id": "5cc85d585c002c225cfcaa08",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 50,
            "type": "common",
            "url": "https://static.wak.ie/gifts/01/{size}.png"
          }
        },
        {
          "count": 1,
          "gift": {
            "animated_url": null,
            "background_url": null,
            "caption": "The Queen of Wakie",
            "cost": 50,
            "foreground_url": null,
            "id": "5fd74d025c002c407fbe84c4",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 50,
            "type": "common",
            "url": "https://static.wak.ie/gifts/101/{size}.png"
          }
        },
        {
          "count": 1,
          "gift": {
            "animated_url": null,
            "background_url": null,
            "caption": "Now you're safe",
            "cost": 50,
            "foreground_url": null,
            "id": "5e748c825c002c33fba57080",
            "is_in_wishlist": false,
            "is_new": false,
            "original_cost": 50,
            "type": "common",
            "url": "https://static.wak.ie/gifts/42/{size}.png"
          }
        }
      ],
      "is_hidden": true,
      "total_gifts": 6
    },
    "ok": true,
    "request_id": "paidfeatures.gifts.get_user_list_xWx3zjDhmwy4",
    "type": "response"
  }
}
```
- Note: There are more `paidfeatures.gifts.get_user_list` response pairs of the same kind between first and last.

### `paidfeatures.gifts.get_wishlist`
- Total matched response pairs: `3`
- First request/response:
```json
{
  "request": {
    "_index": 86,
    "action": "paidfeatures.gifts.get_wishlist",
    "content": {
      "user_id": "608727316d0ef37b19794c8d"
    },
    "request_id": "paidfeatures.gifts.get_wishlist_SbnlVfXrudwV",
    "type": "request"
  },
  "response": {
    "_index": 91,
    "content": [],
    "ok": true,
    "request_id": "paidfeatures.gifts.get_wishlist_SbnlVfXrudwV",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
    "_index": 161,
    "action": "paidfeatures.gifts.get_wishlist",
    "content": {
      "user_id": "608727316d0ef37b19794c8d"
    },
    "request_id": "paidfeatures.gifts.get_wishlist_XIbUZ4rWHHci",
    "type": "request"
  },
  "response": {
    "_index": 169,
    "content": [],
    "ok": true,
    "request_id": "paidfeatures.gifts.get_wishlist_XIbUZ4rWHHci",
    "type": "response"
  }
}
```
- Note: There are more `paidfeatures.gifts.get_wishlist` response pairs of the same kind between first and last.

### `rocket.get_background_list`
- Total matched response pairs: `2`
- First request/response:
```json
{
  "request": {
    "_index": 29,
    "action": "rocket.get_background_list",
    "content": {},
    "request_id": "rocket.get_background_list_yrFk8yQ52cHh",
    "type": "request"
  },
  "response": {
    "_index": 38,
    "content": [
      {
        "cost": 30,
        "id": "5f7af6db571143147315fa91",
        "name": "gold_default"
      },
      {
        "cost": 50,
        "id": "63873922d2fcdb651b72f197",
        "name": "eggs"
      },
      {
        "cost": 50,
        "id": "5f7af781571143147315fa96",
        "name": "abstract_2"
      },
      {
        "cost": 50,
        "id": "5f7af74f571143147315fa95",
        "name": "violet_bubbles"
      },
      {
        "cost": 50,
        "id": "5f7af73a571143147315fa94",
        "name": "violet_bubbles_questions"
      },
      {
        "cost": 50,
        "id": "5f7af730571143147315fa93",
        "name": "dark_green_bubbles"
      },
      {
        "cost": 50,
        "id": "5f7af722571143147315fa92",
        "name": "violet_lines"
      },
      {
        "cost": 100,
        "id": "5f7af7c3571143147315fa9b",
        "name": "dark_pink_hearts"
      },
      {
        "cost": 100,
        "id": "5f7af7b1571143147315fa9a",
        "name": "abstract_7"
      },
      {
        "cost": 100,
        "id": "5f7af7a8571143147315fa99",
        "name": "abstract_4"
      },
      {
        "cost": 100,
        "id": "5f7af79e571143147315fa98",
        "name": "abstract_5"
      },
      {
        "cost": 100,
        "id": "5f7af78f571143147315fa97",
        "name": "abstract_3"
      },
      {
        "cost": 250,
        "id": "5f7af7ed571143147315fa9e",
        "name": "grey_lines"
      },
      {
        "cost": 250,
        "id": "5f7af7e0571143147315fa9d",
        "name": "light_pink_hearts"
      },
      {
        "cost": 250,
        "id": "5f7af7d5571143147315fa9c",
        "name": "green_watermelons"
      },
      {
        "cost": 250,
        "id": "5f7af7fb571143147315fa9f",
        "name": "dark_red_ghosts"
      },
      {
        "cost": 250,
        "id": "63873932d2fcdb651b72f198",
        "name": "avocado"
      }
    ],
    "ok": true,
    "request_id": "rocket.get_background_list_yrFk8yQ52cHh",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
    "_index": 34,
    "action": "rocket.get_background_list",
    "content": {},
    "request_id": "rocket.get_background_list_j35tcAdgqGaG",
    "type": "request"
  },
  "response": {
    "_index": 42,
    "content": [
      {
        "cost": 30,
        "id": "5f7af6db571143147315fa91",
        "name": "gold_default"
      },
      {
        "cost": 50,
        "id": "63873922d2fcdb651b72f197",
        "name": "eggs"
      },
      {
        "cost": 50,
        "id": "5f7af781571143147315fa96",
        "name": "abstract_2"
      },
      {
        "cost": 50,
        "id": "5f7af74f571143147315fa95",
        "name": "violet_bubbles"
      },
      {
        "cost": 50,
        "id": "5f7af73a571143147315fa94",
        "name": "violet_bubbles_questions"
      },
      {
        "cost": 50,
        "id": "5f7af730571143147315fa93",
        "name": "dark_green_bubbles"
      },
      {
        "cost": 50,
        "id": "5f7af722571143147315fa92",
        "name": "violet_lines"
      },
      {
        "cost": 100,
        "id": "5f7af7c3571143147315fa9b",
        "name": "dark_pink_hearts"
      },
      {
        "cost": 100,
        "id": "5f7af7b1571143147315fa9a",
        "name": "abstract_7"
      },
      {
        "cost": 100,
        "id": "5f7af7a8571143147315fa99",
        "name": "abstract_4"
      },
      {
        "cost": 100,
        "id": "5f7af79e571143147315fa98",
        "name": "abstract_5"
      },
      {
        "cost": 100,
        "id": "5f7af78f571143147315fa97",
        "name": "abstract_3"
      },
      {
        "cost": 250,
        "id": "5f7af7ed571143147315fa9e",
        "name": "grey_lines"
      },
      {
        "cost": 250,
        "id": "5f7af7e0571143147315fa9d",
        "name": "light_pink_hearts"
      },
      {
        "cost": 250,
        "id": "5f7af7d5571143147315fa9c",
        "name": "green_watermelons"
      },
      {
        "cost": 250,
        "id": "5f7af7fb571143147315fa9f",
        "name": "dark_red_ghosts"
      },
      {
        "cost": 250,
        "id": "63873932d2fcdb651b72f198",
        "name": "avocado"
      }
    ],
    "ok": true,
    "request_id": "rocket.get_background_list_j35tcAdgqGaG",
    "type": "response"
  }
}
```
- Note: There are more `rocket.get_background_list` response pairs of the same kind between first and last.

### `talk.request.counter_updated`
- Total matched response pairs: `3`
- First request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 3,
    "content": {},
    "ok": true,
    "request_id": "202603301244279635964oxA",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 80,
    "content": {},
    "ok": true,
    "request_id": "20260330124437970782cjNF",
    "type": "response"
  }
}
```
- Note: There are more `talk.request.counter_updated` response pairs of the same kind between first and last.

### `talk.request.get_attached_gift`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 19,
    "action": "talk.request.get_attached_gift",
    "content": {},
    "request_id": "talk.request.get_attached_gift_hhzisNkD4YVm",
    "type": "request"
  },
  "response": {
    "_index": 22,
    "content": null,
    "ok": true,
    "request_id": "talk.request.get_attached_gift_hhzisNkD4YVm",
    "type": "response"
  }
}
```

### `talk.request.get_list`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 23,
    "action": "talk.request.get_list",
    "content": {},
    "request_id": "talk.request.get_list_n45r8b58D3kJ",
    "type": "request"
  },
  "response": {
    "_index": 28,
    "content": [],
    "ok": true,
    "request_id": "talk.request.get_list_n45r8b58D3kJ",
    "type": "response"
  }
}
```

### `user.get_own_profile`
- Total matched response pairs: `3`
- First request/response:
```json
{
  "request": {
    "_index": 85,
    "action": "user.get_own_profile",
    "content": {},
    "request_id": "user.get_own_profile_Eb1eh8BqF07l",
    "type": "request"
  },
  "response": {
    "_index": 90,
    "content": {
      "about": "",
      "age": 94,
      "avatar": "https://avatars.wak.ie/zp0A0IKoXwtxBMb5MuuICxDS1uYSnDnk/{size}.jpg",
      "avatar_sizes": [
        "80",
        "304",
        "660"
      ],
      "average_avatar_color": 13740438,
      "background_color": 0,
      "background_image": null,
      "badge": {
        "caption": "Make friends, not war",
        "id": "6218c2c4fb1e33ae6ef0292c",
        "is_premium": false,
        "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
      },
      "birthday": "1931-12-17",
      "company_role": "",
      "conf_relation_status": "want_to_talk",
      "conference_code": null,
      "contacts": [
        {
          "is_verified": true,
          "type": "phone",
          "value": "916394848987"
        },
        {
          "is_verified": true,
          "type": "email",
          "value": "du18ck@gmail.com"
        },
        {
          "is_verified": true,
          "type": "google",
          "value": "Orange Saturday"
        }
      ],
      "country": {
        "a2": "IN",
        "title": "India"
      },
      "custom_info": [
        [
          {
            "t": "Sign up date",
            "v": "April 26, 2021"
          }
        ],
        [
          {
            "t": "Calls",
            "v": 351
          },
          {
            "t": "Topics",
            "v": 12305
          }
        ],
        [
          {
            "t": "Likes given",
            "v": 320177
          },
          {
            "t": "Likes received",
            "v": 153466
          }
        ],
        [
          {
            "t": "Comments given",
            "v": 93030
          },
          {
            "t": "Comments received",
            "v": 45987
          }
        ]
      ],
      "distance": {
        "distance": 0,
        "reason": null
      },
      "expertise": "",
      "gender": "male",
      "id": "608727316d0ef37b19794c8d",
      "in_faves": "no",
      "is_anon": false,
      "is_banned": false,
      "is_blocked": false,
      "is_boost_mode": false,
      "is_bot": false,
      "is_chat_allowed": true,
      "is_deleted": false,
      "is_muted": false,
      "is_perm_banned": false,
      "is_private": false,
      "last_boost_updated": "2024-07-03T15:48:26Z",
      "last_boosted_topic_id": "668572c5c1a1151114bbfc93",
      "last_seen": null,
      "minigame": {
        "min_good_rating": 70,
        "played": 0,
        "rating": 0
      },
      "name": "Fleeting Fling 🍹",
      "name_hidden": false,
      "params": {
        "ai_bot_request_url": "https://form.typeform.com/to/UBom69QH#u=608727316d0ef37b19794c8d",
        "allow_chat_available": true,
        "allow_edit_gender": false,
        "allow_edit_name_after": "2026-04-07T13:25:14Z",
        "antispam_enabled_available": true,
        "blocked_users": 3,
        "blocked_users_available": true,
        "carousel_queue_size": 100,
        "clubs_available": true,
        "community_guidelines_url": "https://wakie.zendesk.com/hc/articles/360037206993",
        "current_country": {
          "a2": "IN",
          "flag": "https://s3-us-west-1.amazonaws.com/wizdom-static/countries/flag_in_big.png",
          "title": "India"
        },
        "dark_mode_available": true,
        "directcall_available": true,
        "excluded_featured_friends": 0,
        "faq_url": "https://wakie.zendesk.com/hc/en-us/categories/360002429054",
        "filter_18_available": true,
        "hangup_disabled_timeout": 30,
        "is_minigame_first_ui": false,
        "log_delivery_format": "manual",
        "log_max_size_bytes": 10485760,
        "log_tags": [
          "calls",
          "ws",
          "calls-pjsip"
        ],
        "mastermind_guidelines_url": "https://wakie.zendesk.com/hc/en-us/articles/360037179754",
        "mod_apply_url": "https://form.typeform.com/to/MKgoXDIs#u=608727316d0ef37b19794c8d",
        "muted_users": 0,
        "show_in_profile_available": true,
        "topic_preselected_language": "en",
        "topics_countries_available": true
      },
      "rating": {
        "count": 6,
        "talks_to_rating": 0,
        "value": 0.0
      },
      "roles": [
        "moder_copy_profile"
      ],
      "settings": {
        "allow_chat": [
          "after_minigames"
        ],
        "antispam": true,
        "default_feed_speed": "normal",
        "default_topic_type": "text",
        "default_voice_mode": "disabled",
        "directcall": "allowed",
        "feed_filter": {
          "countries": {
            "is_planet_earth": true,
            "list": [],
            "select_type": "all"
          },
          "gender": "any",
          "rating": []
        },
        "gifts_hidden": false,
        "mention": "everyone",
        "private": false,
        "push_signal": "default",
        "show_18_topics": true,
        "show_actions": true,
        "show_in_profile": [
          "country",
          "age",
          "topics_list"
        ],
        "show_location_to_others": true,
        "show_online": "nobody",
        "startup_screen": "feed",
        "topics_countries": {
          "excepts": [],
          "only": {
            "a2": "IN",
            "title": "India"
          },
          "selected": "none"
        },
        "wakie_is_free_because_of_me": null
      },
      "shape": null,
      "show": [
        "country",
        "age",
        "topics_list"
      ],
      "stats": {
        "clubs": 2,
        "faved": 841,
        "faves": 20,
        "profile_clubs": 0,
        "talks": 8,
        "topics": 12305,
        "topics_answered": 6,
        "topics_requested": 12493
      },
      "status": "offline",
      "tags": [],
      "user_languages": [
        {
          "code": "hi",
          "is_enabled": true,
          "level": "native",
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        {
          "code": "en",
          "is_enabled": true,
          "level": "speak",
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        {
          "code": "co",
          "is_enabled": true,
          "level": "rw",
          "title": "Corsican",
          "title_en": "Corsican",
          "title_orig": "corsu, lingua corsa"
        }
      ],
      "will_be_deleted": false
    },
    "ok": true,
    "request_id": "user.get_own_profile_Eb1eh8BqF07l",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
    "_index": 159,
    "action": "user.get_own_profile",
    "content": {},
    "request_id": "user.get_own_profile_UdEnhxqqIWfQ",
    "type": "request"
  },
  "response": {
    "_index": 165,
    "content": {
      "about": "",
      "age": 94,
      "avatar": "https://avatars.wak.ie/zp0A0IKoXwtxBMb5MuuICxDS1uYSnDnk/{size}.jpg",
      "avatar_sizes": [
        "80",
        "304",
        "660"
      ],
      "average_avatar_color": 13740438,
      "background_color": 0,
      "background_image": null,
      "badge": {
        "caption": "Make friends, not war",
        "id": "6218c2c4fb1e33ae6ef0292c",
        "is_premium": false,
        "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
      },
      "birthday": "1931-12-17",
      "company_role": "",
      "conf_relation_status": "want_to_talk",
      "conference_code": null,
      "contacts": [
        {
          "is_verified": true,
          "type": "phone",
          "value": "916394848987"
        },
        {
          "is_verified": true,
          "type": "email",
          "value": "du18ck@gmail.com"
        },
        {
          "is_verified": true,
          "type": "google",
          "value": "Orange Saturday"
        }
      ],
      "country": {
        "a2": "IN",
        "title": "India"
      },
      "custom_info": [
        [
          {
            "t": "Sign up date",
            "v": "April 26, 2021"
          }
        ],
        [
          {
            "t": "Calls",
            "v": 351
          },
          {
            "t": "Topics",
            "v": 12305
          }
        ],
        [
          {
            "t": "Likes given",
            "v": 320177
          },
          {
            "t": "Likes received",
            "v": 153466
          }
        ],
        [
          {
            "t": "Comments given",
            "v": 93030
          },
          {
            "t": "Comments received",
            "v": 45987
          }
        ]
      ],
      "distance": {
        "distance": 0,
        "reason": null
      },
      "expertise": "",
      "gender": "male",
      "id": "608727316d0ef37b19794c8d",
      "in_faves": "no",
      "is_anon": false,
      "is_banned": false,
      "is_blocked": false,
      "is_boost_mode": false,
      "is_bot": false,
      "is_chat_allowed": true,
      "is_deleted": false,
      "is_muted": false,
      "is_perm_banned": false,
      "is_private": false,
      "last_boost_updated": "2024-07-03T15:48:26Z",
      "last_boosted_topic_id": "668572c5c1a1151114bbfc93",
      "last_seen": null,
      "minigame": {
        "min_good_rating": 70,
        "played": 0,
        "rating": 0
      },
      "name": "Fleeting Fling 🍹",
      "name_hidden": false,
      "params": {
        "ai_bot_request_url": "https://form.typeform.com/to/UBom69QH#u=608727316d0ef37b19794c8d",
        "allow_chat_available": true,
        "allow_edit_gender": false,
        "allow_edit_name_after": "2026-04-07T13:25:14Z",
        "antispam_enabled_available": true,
        "blocked_users": 3,
        "blocked_users_available": true,
        "carousel_queue_size": 100,
        "clubs_available": true,
        "community_guidelines_url": "https://wakie.zendesk.com/hc/articles/360037206993",
        "current_country": {
          "a2": "IN",
          "flag": "https://s3-us-west-1.amazonaws.com/wizdom-static/countries/flag_in_big.png",
          "title": "India"
        },
        "dark_mode_available": true,
        "directcall_available": true,
        "excluded_featured_friends": 0,
        "faq_url": "https://wakie.zendesk.com/hc/en-us/categories/360002429054",
        "filter_18_available": true,
        "hangup_disabled_timeout": 30,
        "is_minigame_first_ui": false,
        "log_delivery_format": "manual",
        "log_max_size_bytes": 10485760,
        "log_tags": [
          "calls",
          "ws",
          "calls-pjsip"
        ],
        "mastermind_guidelines_url": "https://wakie.zendesk.com/hc/en-us/articles/360037179754",
        "mod_apply_url": "https://form.typeform.com/to/MKgoXDIs#u=608727316d0ef37b19794c8d",
        "muted_users": 0,
        "show_in_profile_available": true,
        "topic_preselected_language": "en",
        "topics_countries_available": true
      },
      "rating": {
        "count": 6,
        "talks_to_rating": 0,
        "value": 0.0
      },
      "roles": [
        "moder_copy_profile"
      ],
      "settings": {
        "allow_chat": [
          "after_minigames"
        ],
        "antispam": true,
        "default_feed_speed": "normal",
        "default_topic_type": "text",
        "default_voice_mode": "disabled",
        "directcall": "allowed",
        "feed_filter": {
          "countries": {
            "is_planet_earth": true,
            "list": [],
            "select_type": "all"
          },
          "gender": "any",
          "rating": []
        },
        "gifts_hidden": false,
        "mention": "everyone",
        "private": false,
        "push_signal": "default",
        "show_18_topics": true,
        "show_actions": true,
        "show_in_profile": [
          "country",
          "age",
          "topics_list"
        ],
        "show_location_to_others": true,
        "show_online": "nobody",
        "startup_screen": "feed",
        "topics_countries": {
          "excepts": [],
          "only": {
            "a2": "IN",
            "title": "India"
          },
          "selected": "none"
        },
        "wakie_is_free_because_of_me": null
      },
      "shape": null,
      "show": [
        "country",
        "age",
        "topics_list"
      ],
      "stats": {
        "clubs": 2,
        "faved": 841,
        "faves": 20,
        "profile_clubs": 0,
        "talks": 8,
        "topics": 12305,
        "topics_answered": 6,
        "topics_requested": 12493
      },
      "status": "offline",
      "tags": [],
      "user_languages": [
        {
          "code": "hi",
          "is_enabled": true,
          "level": "native",
          "title": "Hindi",
          "title_en": "Hindi",
          "title_orig": "हिन्दी, हिंदी"
        },
        {
          "code": "en",
          "is_enabled": true,
          "level": "speak",
          "title": "English",
          "title_en": "English",
          "title_orig": "English"
        },
        {
          "code": "co",
          "is_enabled": true,
          "level": "rw",
          "title": "Corsican",
          "title_en": "Corsican",
          "title_orig": "corsu, lingua corsa"
        }
      ],
      "will_be_deleted": false
    },
    "ok": true,
    "request_id": "user.get_own_profile_UdEnhxqqIWfQ",
    "type": "response"
  }
}
```
- Note: There are more `user.get_own_profile` response pairs of the same kind between first and last.

### `user.mention.get_list`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 7,
    "action": "user.mention.get_list",
    "content": {},
    "request_id": "user.mention.get_list_WT2lE4Xq0TiT",
    "type": "request"
  },
  "response": {
    "_index": 14,
    "content": [
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/964fzEBB0FZaSLgaJ0NgEJ41dvuHYYop/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8941430,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "62af5e7a8bd66769c1983f1a",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 7,
          "rating": 57
        },
        "name": "Peppermint",
        "name_hidden": false,
        "rating": {
          "count": 38,
          "talks_to_rating": 0,
          "value": 4.9
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "bn",
            "is_enabled": true,
            "level": "native",
            "title": "Bengali, Bangla",
            "title_en": "Bengali, Bangla",
            "title_orig": "বাংলা"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/07jagYz4f4ax44hTJTR0X360DxLIbVXM/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7430485,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "64d83f77ee52586ba83a152a",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "m○☆n",
        "name_hidden": false,
        "rating": {
          "count": 32,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/30rsNp1cnWlHvLvbrH4FQjZp6zwRxalo/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7096382,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "67cf24c8128a2ca5dad8bb50",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Kothmir",
        "name_hidden": false,
        "rating": {
          "count": 10,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": 28,
        "avatar": "https://avatars.wak.ie/z2eljvxtWrybymQktw2vhpFIKzyYyokv/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8153172,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "692dba3e9f88936241f3d0a9",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Yennefer",
        "name_hidden": false,
        "rating": {
          "count": 5,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": 28,
        "avatar": "https://avatars.wak.ie/ORiYS4FHcRgJpmXOyFW8ZvYr8QQ1ho3l/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7105387,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Wakie Old-timer",
          "id": "5e5f7a972b6afc616dd983ce",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/07/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "631751daac6e8240c4237003",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 5,
          "rating": 40
        },
        "name": "TheLazyBlogger",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+01:00",
        "user_languages": [
          {
            "code": "ml",
            "is_enabled": false,
            "level": "native",
            "title": "Malayalam",
            "title_en": "Malayalam",
            "title_orig": "മലയാളം"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/7WgwnDo1QuiwqLVPqr16swvwxVkHNamq/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 6381659,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "61c2f3ba5c002c75b5846fbf",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Ninendo",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "mr",
            "is_enabled": false,
            "level": "native",
            "title": "Marathi (Marāṭhī)",
            "title_en": "Marathi (Marāṭhī)",
            "title_orig": "मराठी"
          },
          {
            "code": "hi",
            "is_enabled": true,
            "level": "speak",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/BreuJthf2exEP9hnwmetnsjdOnfD7utg/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8025964,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "5d601d1533bd2e1c9a0590a0",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-26T02:40:17Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 42,
          "rating": 90
        },
        "name": "iamlove",
        "name_hidden": false,
        "rating": {
          "count": 68,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "fr",
            "is_enabled": true,
            "level": "rw",
            "title": "French",
            "title_en": "French",
            "title_orig": "français, langue française"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          {
            "code": "es",
            "is_enabled": true,
            "level": "rw",
            "title": "Spanish",
            "title_en": "Spanish",
            "title_orig": "español"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/iRsMvCyNY5V2ohtO8huml5DyZuH0NwXu/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7958382,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "63498921ac6e82af00a3e5c6",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Moving on.",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/5nPdYgMfWezagyL000Z0lDjMehbUxtVI/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 6315098,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "69936be7537b7d8f2cf9212b",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "saba",
        "name_hidden": false,
        "rating": {
          "count": 91,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:00",
        "user_languages": [
          {
            "code": "ur",
            "is_enabled": true,
            "level": "native",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          },
          {
            "code": "hi",
            "is_enabled": true,
            "level": "speak",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/gHS4RcjXp1PKgKuE41Yj56lbE5lqZait/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 4353166,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "69a2575da114e7ae58a684c2",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Maham",
        "name_hidden": false,
        "rating": {
          "count": 15,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:00",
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
            "code": "ur",
            "is_enabled": true,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          },
          {
            "code": "hi",
            "is_enabled": true,
            "level": "rw",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/yd5emTSPPiFAp5KHDqAGuUGtPz10Av9w/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 2302755,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "694fbf7b9f8893e336e54730",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Kal-El",
        "name_hidden": false,
        "rating": {
          "count": 49,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:00",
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
            "code": "ur",
            "is_enabled": true,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/78mXnBy7S0gsdeLLXsKvzyWC7WKuAe1Z/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8283220,
        "background_color": -15643392,
        "background_image": "https://backgrounds.wak.ie/WjY3IBEjSDCkrJ2AzVq9Ds4W0nBcG4NP/{size}.jpg",
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "US",
          "title": "United States"
        },
        "expertise": "",
        "gender": "male",
        "id": "69b3dbf6537b7d9c2196120f",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-28T15:48:10Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Mikey Pt2",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 8,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": {
          "caption": "shape_caption_04",
          "id": "5e53a3882b6afc65ae4ab438",
          "is_premium": true,
          "url": "https://static.wak.ie/shapes/04/{size}.png"
        },
        "status": "offline",
        "timezone": "-04:00",
        "user_languages": [
          {
            "code": "bn",
            "is_enabled": true,
            "level": "native",
            "title": "Bengali, Bangla",
            "title_en": "Bengali, Bangla",
            "title_orig": "বাংলা"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/d6T6YWkBXbkLUiBnXDXZZDZDmXr9zik8/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 12035997,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "58037f0e155f6f5da1b87f33",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T08:23:39Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 100
        },
        "name": "Happie🦋",
        "name_hidden": false,
        "rating": {
          "count": 91,
          "talks_to_rating": 0,
          "value": 4.9
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "698aa2922d705a7f85aef738",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "ginger",
        "name_hidden": false,
        "rating": {
          "count": 10,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": 32,
        "avatar": "https://avatars.wak.ie/uFDqNK2ySDXe5tqSU3sPh8nkAy6uL889/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 11052696,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "6263a3f42d705acf2930d896",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-13T11:09:51Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "🤪 SpriteKitKat😋",
        "name_hidden": false,
        "rating": {
          "count": 26,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "69a508ab8b1e4e74bb670c62",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Prakṛtiḥ",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": false,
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
          },
          {
            "code": "bh",
            "is_enabled": true,
            "level": "speak",
            "title": "Bihari",
            "title_en": "Bihari",
            "title_orig": "भोजपुरी"
          },
          {
            "code": "sa",
            "is_enabled": true,
            "level": "speak",
            "title": "Sanskrit (Saṁskṛta)",
            "title_en": "Sanskrit (Saṁskṛta)",
            "title_orig": "संस्कृतम्"
          },
          {
            "code": "ne",
            "is_enabled": true,
            "level": "speak",
            "title": "Nepali",
            "title_en": "Nepali",
            "title_orig": "नेपाली"
          }
        ]
      },
      {
        "age": 23,
        "avatar": "https://avatars.wak.ie/7amOcrHhIcDoFnQq7Szt2uEekfd8aaMG/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 4342343,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "GE",
          "title": "Georgia"
        },
        "expertise": "",
        "gender": "male",
        "id": "68c5f0f4537b7d73f82de013",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": true,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-27T23:35:51Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "💦💦",
        "name_hidden": false,
        "rating": {
          "count": 89,
          "talks_to_rating": 0,
          "value": 3.1
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+04:00",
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
            "code": "mt",
            "is_enabled": false,
            "level": "speak",
            "title": "Maltese",
            "title_en": "Maltese",
            "title_orig": "Malti"
          },
          {
            "code": "ka",
            "is_enabled": true,
            "level": "speak",
            "title": "Georgian",
            "title_en": "Georgian",
            "title_orig": "ქართული"
          },
          {
            "code": "ru",
            "is_enabled": true,
            "level": "speak",
            "title": "Russian",
            "title_en": "Russian",
            "title_orig": "Русский"
          },
          {
            "code": "uk",
            "is_enabled": true,
            "level": "speak",
            "title": "Ukrainian",
            "title_en": "Ukrainian",
            "title_orig": "Українська"
          },
          {
            "code": "pt",
            "is_enabled": true,
            "level": "speak",
            "title": "Portuguese",
            "title_en": "Portuguese",
            "title_orig": "português"
          },
          {
            "code": "de",
            "is_enabled": true,
            "level": "speak",
            "title": "German",
            "title_en": "German",
            "title_orig": "Deutsch"
          },
          {
            "code": "el",
            "is_enabled": true,
            "level": "speak",
            "title": "Greek (modern)",
            "title_en": "Greek (modern)",
            "title_orig": "ελληνικά"
          },
          {
            "code": "fr",
            "is_enabled": true,
            "level": "speak",
            "title": "French",
            "title_en": "French",
            "title_orig": "français, langue française"
          }
        ]
      },
      {
        "age": 29,
        "avatar": "https://avatars.wak.ie/ikSL2URcxW4gwVPBwMEUeaCeP2omIacH/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7500402,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "6910d686a114e76ef054990f",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T14:02:33Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "K!NK$T€R",
        "name_hidden": false,
        "rating": {
          "count": 65,
          "talks_to_rating": 0,
          "value": 4.8
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": 25,
        "avatar": "https://avatars.wak.ie/w0Zza3c090avCj3FRA218rYu9ujjBwor/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8284504,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "67a7e5a71dab80bd59782b33",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T02:46:27Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Arthur",
        "name_hidden": false,
        "rating": {
          "count": 83,
          "talks_to_rating": 0,
          "value": 4.9
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+02:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/ekSvA7dbB5iE9NU4a7yEXbLi1vbUAn6A/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 9471885,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "609e6f5807919a2b929c8b6b",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Tururu☆",
        "name_hidden": false,
        "rating": {
          "count": 10,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          {
            "code": "mk",
            "is_enabled": true,
            "level": "rw",
            "title": "Macedonian",
            "title_en": "Macedonian",
            "title_orig": "македонски јазик"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/ZkE016RaOPkQUJ8WAs4r8UhlakrWHhxe/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 6376265,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "SA",
          "title": "Saudi Arabia"
        },
        "expertise": "",
        "gender": "female",
        "id": "697f4176a389bb510c100a3d",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Her🖤🥀",
        "name_hidden": false,
        "rating": {
          "count": 4,
          "talks_to_rating": 2,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+03:00",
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
            "code": "ar",
            "is_enabled": false,
            "level": "speak",
            "title": "Arabic",
            "title_en": "Arabic",
            "title_orig": "العربية"
          },
          {
            "code": "hi",
            "is_enabled": true,
            "level": "speak",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "ur",
            "is_enabled": true,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          },
          {
            "code": "az",
            "is_enabled": true,
            "level": "rw",
            "title": "Azerbaijani",
            "title_en": "Azerbaijani",
            "title_orig": "azərbaycan dili"
          },
          {
            "code": "pl",
            "is_enabled": true,
            "level": "rw",
            "title": "Polish",
            "title_en": "Polish",
            "title_orig": "język polski, polszczyzna"
          },
          {
            "code": "sd",
            "is_enabled": true,
            "level": "speak",
            "title": "Sindhi",
            "title_en": "Sindhi",
            "title_orig": "सिन्धी, سنڌي، سندھی‎"
          },
          {
            "code": "mr",
            "is_enabled": true,
            "level": "speak",
            "title": "Marathi (Marāṭhī)",
            "title_en": "Marathi (Marāṭhī)",
            "title_orig": "मराठी"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/C7d4vdpVzhWDg0242IVLqvuDn6lm06ji/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 2376224,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "687320a8a114e75232eb5bb5",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": true,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Skyler d bitchhh",
        "name_hidden": false,
        "rating": {
          "count": 4,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
          },
          {
            "code": "gu",
            "is_enabled": true,
            "level": "rw",
            "title": "Gujarati",
            "title_en": "Gujarati",
            "title_orig": "ગુજરાતી"
          },
          {
            "code": "ur",
            "is_enabled": true,
            "level": "rw",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          }
        ]
      },
      {
        "age": 23,
        "avatar": "https://avatars.wak.ie/k5PjU4M8de12hbai1hqaPmG7lYVSSP1W/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 9466982,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "695ffa35a61437b4341f9d5b",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Myra🍃",
        "name_hidden": false,
        "rating": {
          "count": 31,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "69ad930b2d705a5654ba73bf",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-12T20:34:58Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Vaayu",
        "name_hidden": false,
        "rating": {
          "count": 14,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": 95,
        "avatar": "https://avatars.wak.ie/2LeVafEzDh2yan6wBSvxQVtk7OPGSmtn/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8089700,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "PH",
          "title": "Philippines"
        },
        "expertise": "",
        "gender": "female",
        "id": "69230a149f88935f05589042",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T02:51:26Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Weirdy",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+08:00",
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
            "code": "tl",
            "is_enabled": true,
            "level": "speak",
            "title": "Filipino",
            "title_en": "Filipino",
            "title_orig": "Filipino"
          }
        ]
      },
      {
        "age": 69,
        "avatar": "https://avatars.wak.ie/1jpD32utBL1eyN4LYE23SuWboxMklokN/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 10853518,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "6786c75e718ff21c13404f66",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Obnoxious Paradox (OP)⁶⁹",
        "name_hidden": false,
        "rating": {
          "count": 44,
          "talks_to_rating": 0,
          "value": 4.9
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+02:00",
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
            "code": "fr",
            "is_enabled": true,
            "level": "speak",
            "title": "French",
            "title_en": "French",
            "title_orig": "français, langue française"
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
      {
        "age": 20,
        "avatar": "https://avatars.wak.ie/tTY3EPSZfQYJvdLiuVyugMFIcjmokAMw/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 13024690,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "69ac0e5e8b1e4e5a9384ca41",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-09T15:41:03Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Wtf",
        "name_hidden": false,
        "rating": {
          "count": 3,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/3Y3Vc3S0NWtvxcMDsDvl96A2A7zSaei6/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 4536874,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "62518c48537b7d3d61b4dc40",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "🎀°𝐂𝐨𝐮𝐜𝐡𝐏𝐨𝐭𝐚𝐭𝐨°🎀",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
            "is_enabled": false,
            "level": "speak",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/8S6nlK6Uc6sVunOjvoquos7UA20BFjJe/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 9794679,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "68e5db0a9f8893cc3b6c4091",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": true,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T17:22:01Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "ANAYA 💫",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/VRT5pQyDkeaGjAkHTo34lxf047XIkhPX/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 3154983,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "PK",
          "title": "Pakistan"
        },
        "expertise": "",
        "gender": "female",
        "id": "696bf84346c0cd4ae1bf8296",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-28T20:30:40Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Eshuuuuu",
        "name_hidden": false,
        "rating": {
          "count": 3,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:00",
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
            "code": "ur",
            "is_enabled": true,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/f6aTlNxSFgYwVPD4aBd2s8hhxDe7Womr/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 6048840,
        "background_color": -11720704,
        "background_image": "https://backgrounds.wak.ie/Ziku7QeF3I4IWyo2mlb5v3DfF4Fbp0nV/{size}.jpg",
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "67a85d90bb73fcca2fd83161",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "IlIlIlIlIlIl",
        "name_hidden": false,
        "rating": {
          "count": 24,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "-07:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": 26,
        "avatar": "https://avatars.wak.ie/dG0iQhzigQVvw2VS4UIxSx1rEtJekEdg/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7302509,
        "background_color": -11719168,
        "background_image": "https://backgrounds.wak.ie/ilfFUTdz2sYH97wuSlBtCRVZPm6iQL3C/{size}.jpg",
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "TR",
          "title": "Turkey"
        },
        "expertise": "",
        "gender": "male",
        "id": "5e9b74c0a8e8c56a16a76ca9",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "kheibarshekan",
        "name_hidden": false,
        "rating": {
          "count": 5,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+03:00",
        "user_languages": [
          {
            "code": "tr",
            "is_enabled": false,
            "level": "native",
            "title": "Turkish",
            "title_en": "Turkish",
            "title_orig": "Türkçe"
          },
          {
            "code": "fa",
            "is_enabled": false,
            "level": "rw",
            "title": "Persian (Farsi)",
            "title_en": "Persian (Farsi)",
            "title_orig": "فارسی"
          },
          {
            "code": "ar",
            "is_enabled": false,
            "level": "rw",
            "title": "Arabic",
            "title_en": "Arabic",
            "title_orig": "العربية"
          },
          {
            "code": "es",
            "is_enabled": false,
            "level": "rw",
            "title": "Spanish",
            "title_en": "Spanish",
            "title_orig": "español"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "rw",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "6942959ba389bb4ff542c60a",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-02-28T00:02:21Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "🌀🌀🌀",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+03:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/FjnHNkeDZ99gQrOFdmRSKcQ6hFgzvuLy/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 9209730,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "GB",
          "title": "United Kingdom"
        },
        "expertise": "",
        "gender": "male",
        "id": "6811eed69f239b6dd564cdf7",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Wakie ka Damaad",
        "name_hidden": false,
        "rating": {
          "count": 123,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+01:00",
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
          },
          {
            "code": "kn",
            "is_enabled": false,
            "level": "speak",
            "title": "Kannada",
            "title_en": "Kannada",
            "title_orig": "ಕನ್ನಡ"
          },
          {
            "code": "ta",
            "is_enabled": false,
            "level": "speak",
            "title": "Tamil",
            "title_en": "Tamil",
            "title_orig": "தமிழ்"
          },
          {
            "code": "te",
            "is_enabled": false,
            "level": "speak",
            "title": "Telugu",
            "title_en": "Telugu",
            "title_orig": "తెలుగు"
          },
          {
            "code": "ml",
            "is_enabled": false,
            "level": "speak",
            "title": "Malayalam",
            "title_en": "Malayalam",
            "title_orig": "മലയാളം"
          },
          {
            "code": "ur",
            "is_enabled": false,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          },
          {
            "code": "be",
            "is_enabled": false,
            "level": "speak",
            "title": "Belarusian",
            "title_en": "Belarusian",
            "title_orig": "Беларуская мова"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/Jm6itBBWXwe0ODbx5WpVV9HuulsUWGqv/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 10711659,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "65e0b5b1c1a115c041358cc2",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Huh What",
        "name_hidden": false,
        "rating": {
          "count": 29,
          "talks_to_rating": 0,
          "value": 4.8
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/VtiCHt9idiahCPTzk0e9pqt2teXHZYF2/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 16777215,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "67fd8125128a2c6a1c60278d",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "maggiewithcheese",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "69a688548b1e4e308d11c72d",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "....",
        "name_hidden": false,
        "rating": {
          "count": 1,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
          },
          {
            "code": "ks",
            "is_enabled": true,
            "level": "rw",
            "title": "Kashmiri",
            "title_en": "Kashmiri",
            "title_orig": "कश्मीरी, كشميري‎"
          },
          {
            "code": "fr",
            "is_enabled": true,
            "level": "rw",
            "title": "French",
            "title_en": "French",
            "title_orig": "français, langue française"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/HepHp8IAppdS4O0HvTWfxRzaIgnSY3uw/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 14664337,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "686848b39f889343a013ac11",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Dio",
        "name_hidden": false,
        "rating": {
          "count": 23,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+11:00",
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
            "code": "ur",
            "is_enabled": true,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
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
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Feeling loved",
          "id": "5e5f7ae52b6afc616dd983d6",
          "is_premium": true,
          "url": "https://static.wak.ie/badges/15/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "69541da746c0cd689dff070a",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": true,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "indian cobra",
        "name_hidden": false,
        "rating": {
          "count": 2,
          "talks_to_rating": 6,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": {
          "caption": "shape_caption_10",
          "id": "5e53a39f2b6afc65ae4ab43e",
          "is_premium": true,
          "url": "https://static.wak.ie/shapes/10/{size}.png"
        },
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "6984bd648bd6675bc393293a",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Ether",
        "name_hidden": false,
        "rating": {
          "count": 12,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/vgUtB6q4zN07Gsf3uvpjEfyeVrAD34ri/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 14472920,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "US",
          "title": "United States"
        },
        "expertise": "",
        "gender": "male",
        "id": "5aea47f9a389bb207736b85e",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 6,
          "rating": 67
        },
        "name": "Jerry",
        "name_hidden": false,
        "rating": {
          "count": 32,
          "talks_to_rating": 0,
          "value": 4.4
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "-06:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/p5oJFkJksMUj7dKJW2n3l1UlJebqgo3C/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8867410,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "694b941b8bd66788a21b29d0",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Alien👽",
        "name_hidden": false,
        "rating": {
          "count": 80,
          "talks_to_rating": 0,
          "value": 4.3
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": 30,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "6975b1e046c0cdae5ddf212e",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": true,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Baba Kabira",
        "name_hidden": false,
        "rating": {
          "count": 17,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          {
            "code": "ur",
            "is_enabled": true,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          },
          {
            "code": "mr",
            "is_enabled": true,
            "level": "speak",
            "title": "Marathi (Marāṭhī)",
            "title_en": "Marathi (Marāṭhī)",
            "title_orig": "मराठी"
          },
          {
            "code": "pa",
            "is_enabled": true,
            "level": "speak",
            "title": "Panjabi, Punjabi",
            "title_en": "Panjabi, Punjabi",
            "title_orig": "ਪੰਜਾਬੀ, پنجابی‎"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/7gHEUk7Q45jzREDmjgOs5xpIMKa9u4pW/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 6378065,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Wakie Old-timer",
          "id": "5e5f7a972b6afc616dd983ce",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/07/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "QA",
          "title": "Qatar"
        },
        "expertise": "",
        "gender": "male",
        "id": "67e168a69f239b867e35dd69",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T15:08:00Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Bald Guy",
        "name_hidden": false,
        "rating": {
          "count": 60,
          "talks_to_rating": 0,
          "value": 4.9
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+04:00",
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
            "code": "ar",
            "is_enabled": true,
            "level": "speak",
            "title": "Arabic",
            "title_en": "Arabic",
            "title_orig": "العربية"
          },
          {
            "code": "hi",
            "is_enabled": true,
            "level": "speak",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "ur",
            "is_enabled": true,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          },
          {
            "code": "tt",
            "is_enabled": true,
            "level": "speak",
            "title": "Tatar",
            "title_en": "Tatar",
            "title_orig": "татар теле, tatar tele"
          }
        ]
      },
      {
        "age": 27,
        "avatar": "https://avatars.wak.ie/MeU6W8VkR022BYaPpsREkfsqPMw66liC/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 9923938,
        "background_color": -16761779,
        "background_image": "https://backgrounds.wak.ie/YDfAnu05IBRw9YPDPMOepUDImnwZWiH9/{size}.jpg",
        "badge": {
          "caption": "Looking for the soulmate",
          "id": "5e5f7be32b6afc616dd983d8",
          "is_premium": true,
          "url": "https://static.wak.ie/badges/03/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "US",
          "title": "United States"
        },
        "expertise": "",
        "gender": "male",
        "id": "69825eae2d705adcfbe87894",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T17:37:15Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Veronica Murvice",
        "name_hidden": false,
        "rating": {
          "count": 59,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "online",
        "timezone": "-06:00",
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
            "code": "ha",
            "is_enabled": true,
            "level": "speak",
            "title": "Hausa",
            "title_en": "Hausa",
            "title_orig": "(Hausa) هَوُسَ"
          }
        ]
      },
      {
        "age": 26,
        "avatar": "https://avatars.wak.ie/b4iehWoWhCo4wtFlPkzyS0Ia24P7dsGU/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7237722,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "68ee81ee46c0cd5098d39ab0",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": true,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Small Daddy",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/fDBtYE4378hwUXimK35JnYXAFdEnQYgR/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 2760999,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "5ef735296d0ef3025afe32cf",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 14,
          "rating": 100
        },
        "name": "That Song",
        "name_hidden": false,
        "rating": {
          "count": 361,
          "talks_to_rating": 0,
          "value": 4.9
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": 26,
        "avatar": "https://avatars.wak.ie/4KrU0If0NJqQGqUWlKg9e26V1fBPfO9L/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7563617,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Wakie Old-timer",
          "id": "5e5f7a972b6afc616dd983ce",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/07/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "DE",
          "title": "Germany"
        },
        "expertise": "",
        "gender": "female",
        "id": "583dccd331d9d676261c5dfb",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T17:35:01Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 5,
          "rating": 40
        },
        "name": "Mrs. Lapalu❤StillOnAJourney💔",
        "name_hidden": false,
        "rating": {
          "count": 16,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+02:00",
        "user_languages": [
          {
            "code": "de",
            "is_enabled": true,
            "level": "native",
            "title": "German",
            "title_en": "German",
            "title_orig": "Deutsch"
          },
          {
            "code": "zh",
            "is_enabled": true,
            "level": "rw",
            "title": "Chinese",
            "title_en": "Chinese",
            "title_orig": "中文 (Zhōngwén), 汉语, 漢語"
          },
          {
            "code": "ja",
            "is_enabled": true,
            "level": "rw",
            "title": "Japanese",
            "title_en": "Japanese",
            "title_orig": "日本語 (にほんご)"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "69a837c1a389bbfd5394f094",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T01:49:22Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Looking For Someone",
        "name_hidden": false,
        "rating": {
          "count": 121,
          "talks_to_rating": 0,
          "value": 4.7
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "-04:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "69a7e982537b7dcc48ea28d0",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "sveta",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+01:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/rEPvxGtkp6QueoP0BvTdC6OmymB4SeCw/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 11643305,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "58ff7cd4eb4fa040523aac70",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": true,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T16:06:32Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Simi",
        "name_hidden": false,
        "rating": {
          "count": 2,
          "talks_to_rating": 4,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/pE3tTlGvTiuQqeUcC3mLvKCeryY4nwa2/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 9667196,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "691095d62d705a7e85896aaf",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "MamaOfNineTailedBabySnake",
        "name_hidden": false,
        "rating": {
          "count": 1,
          "talks_to_rating": 9,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+03:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": 81,
        "avatar": "https://avatars.wak.ie/nFVRhT2yolOxBUVZCwmE8OlTafdHTk7A/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 4867389,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "689e286a46c0cd166be29b91",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T04:06:06Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Rahul",
        "name_hidden": false,
        "rating": {
          "count": 88,
          "talks_to_rating": 0,
          "value": 4.3
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
          },
          {
            "code": "tl",
            "is_enabled": true,
            "level": "speak",
            "title": "Filipino",
            "title_en": "Filipino",
            "title_orig": "Filipino"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/7EZ5hEqJuHbeLUuJYxegGzH0ar2MmYEk/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 5853503,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Dark Mode Winner",
          "id": "600a94b64366af91eeedb870",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/dark_mode_winner/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "5f127a1033bd2e4355148c8f",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 26,
          "rating": 88
        },
        "name": "Μόρος☽",
        "name_hidden": false,
        "rating": {
          "count": 27,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "-06:00",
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
            "code": "fr",
            "is_enabled": true,
            "level": "rw",
            "title": "French",
            "title_en": "French",
            "title_orig": "français, langue française"
          },
          {
            "code": "lt",
            "is_enabled": true,
            "level": "rw",
            "title": "Lithuanian",
            "title_en": "Lithuanian",
            "title_orig": "lietuvių kalba"
          },
          {
            "code": "it",
            "is_enabled": true,
            "level": "rw",
            "title": "Italian",
            "title_en": "Italian",
            "title_orig": "italiano"
          }
        ]
      },
      {
        "age": 30,
        "avatar": "https://avatars.wak.ie/h4L1DFMFt0Wxp2k8iPMglxe4o7l8lN1u/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7493712,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "ID",
          "title": "Indonesia"
        },
        "expertise": "",
        "gender": "female",
        "id": "64663a46117b5a7af1f673b0",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T09:49:05Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "syaaaa",
        "name_hidden": false,
        "rating": {
          "count": 124,
          "talks_to_rating": 0,
          "value": 4.7
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+08:00",
        "user_languages": [
          {
            "code": "id",
            "is_enabled": true,
            "level": "native",
            "title": "Indonesian",
            "title_en": "Indonesian",
            "title_orig": "Bahasa Indonesia"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/emIlxAAe1jbNusMHck6nEmVjDQlunDHk/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 15917277,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "689a33d2a114e7087d5a9cf1",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-25T21:19:24Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Bitter Caramel ☕",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+06:00",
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
            "code": "bn",
            "is_enabled": true,
            "level": "speak",
            "title": "Bengali, Bangla",
            "title_en": "Bengali, Bangla",
            "title_orig": "বাংলা"
          }
        ]
      },
      {
        "age": 25,
        "avatar": "https://avatars.wak.ie/If3A748rQFpImJ0pczAKllZ1fyAATl4n/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8878696,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "671d71d1bb73fcfc378cf665",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T06:14:06Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Anmol",
        "name_hidden": false,
        "rating": {
          "count": 64,
          "talks_to_rating": 0,
          "value": 2.7
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
          },
          {
            "code": "ur",
            "is_enabled": true,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          },
          {
            "code": "pa",
            "is_enabled": true,
            "level": "speak",
            "title": "Panjabi, Punjabi",
            "title_en": "Panjabi, Punjabi",
            "title_orig": "ਪੰਜਾਬੀ, پنجابی‎"
          },
          {
            "code": "bn",
            "is_enabled": true,
            "level": "speak",
            "title": "Bengali, Bangla",
            "title_en": "Bengali, Bangla",
            "title_orig": "বাংলা"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "693ad42f537b7dc094ef6f1a",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Concious NPC",
        "name_hidden": false,
        "rating": {
          "count": 2,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "699b441ba61437e508d40c10",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "who knows",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/wer6xbILOwtdp3Fieqod5BqvHPAE16Pm/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 5586530,
        "background_color": -16757427,
        "background_image": "https://backgrounds.wak.ie/Rplm3dcUtKboOy64hf7xmdxbHOPLyTpA/{size}.jpg",
        "badge": {
          "caption": "Wakie Team",
          "id": "5e53a3142b6afc65ae4ab432",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/dev/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "5a0d81afa389bb36dd7b9682",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-18T20:17:18Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Wakie The Robot",
        "name_hidden": false,
        "rating": {
          "count": 89,
          "talks_to_rating": 10,
          "value": 5.0
        },
        "roles": [
          "dev",
          "moder_chat_anyone",
          "featuring",
          "unfeaturing",
          "moder_appeal",
          "moder_ok_content",
          "moder_violate_content",
          "moder_copy_profile"
        ],
        "shape": {
          "caption": "shape_caption_04",
          "id": "5e53a3882b6afc65ae4ab438",
          "is_premium": true,
          "url": "https://static.wak.ie/shapes/04/{size}.png"
        },
        "status": "offline",
        "timezone": "+03:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": 28,
        "avatar": "https://avatars.wak.ie/Xnb69mo5VPmfIhptAnzQImx3Oe1AeEXF/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 9199944,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "61df274e07919a3e4cae4722",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 1,
          "rating": 0
        },
        "name": "Dark Passenger",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
            "code": "pa",
            "is_enabled": true,
            "level": "speak",
            "title": "Panjabi, Punjabi",
            "title_en": "Panjabi, Punjabi",
            "title_orig": "ਪੰਜਾਬੀ, پنجابی‎"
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
      {
        "age": 24,
        "avatar": "https://avatars.wak.ie/yehAu4KYB38pDc7CUqCIdxvGX5SiJl5r/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8882053,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "6752c2dd9f239b6145500cff",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-28T12:33:55Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Bruce Wayne",
        "name_hidden": false,
        "rating": {
          "count": 14,
          "talks_to_rating": 0,
          "value": 4.6
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
            "level": "rw",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "pa",
            "is_enabled": true,
            "level": "speak",
            "title": "Panjabi, Punjabi",
            "title_en": "Panjabi, Punjabi",
            "title_orig": "ਪੰਜਾਬੀ, پنجابی‎"
          },
          {
            "code": "bh",
            "is_enabled": true,
            "level": "rw",
            "title": "Bihari",
            "title_en": "Bihari",
            "title_orig": "भोजपुरी"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/n7GFTWwqU6X6DroTJPSLCEeraLyNghyw/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8341031,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "DE",
          "title": "Germany"
        },
        "expertise": "",
        "gender": "male",
        "id": "63a0a0c2128a2c3a4fd0567b",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 256,
          "rating": 87
        },
        "name": "ℂ𝕣𝕠𝕤𝕤𝔸ǐ𝕣 𝕥𝕙𝕖 𝕔𝕠𝕣𝕤𝕒𝕚𝕣🔻",
        "name_hidden": false,
        "rating": {
          "count": 11,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+02:00",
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
            "code": "de",
            "is_enabled": true,
            "level": "speak",
            "title": "German",
            "title_en": "German",
            "title_orig": "Deutsch"
          },
          {
            "code": "ar",
            "is_enabled": true,
            "level": "speak",
            "title": "Arabic",
            "title_en": "Arabic",
            "title_orig": "العربية"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/vpnUTLwjDIPPJqa63XdCB8sBCuccz6OB/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7237993,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "684a7919a114e7c04dcdb749",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Jala Hua Kala Dosa",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 5,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "699b8857537b7dc7b3c53ccd",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-05T18:39:52Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "FingerPrint",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/e8fpkFbOjocsaI7eS5bFAbJG5bZOVL6M/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 6838612,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "6885f71ba389bb2f0a0b90f5",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Dom!Nant Man ❤️",
        "name_hidden": false,
        "rating": {
          "count": 142,
          "talks_to_rating": 0,
          "value": 4.3
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/eRdUhtpsdeV5Pu9th7hgBu8j60BTB2MQ/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 5000268,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "629dddc2537b7d88000bfb3f",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 111,
          "rating": 80
        },
        "name": "Two Feet",
        "name_hidden": false,
        "rating": {
          "count": 7,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "sa",
            "is_enabled": true,
            "level": "rw",
            "title": "Sanskrit (Saṁskṛta)",
            "title_en": "Sanskrit (Saṁskṛta)",
            "title_orig": "संस्कृतम्"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          {
            "code": "pa",
            "is_enabled": true,
            "level": "speak",
            "title": "Panjabi, Punjabi",
            "title_en": "Panjabi, Punjabi",
            "title_orig": "ਪੰਜਾਬੀ, پنجابی‎"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "6987fc05a389bb3ab59dbbf7",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-16T21:03:19Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "XNomiArtist",
        "name_hidden": false,
        "rating": {
          "count": 1,
          "talks_to_rating": 3,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:00",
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
            "code": "ur",
            "is_enabled": true,
            "level": "speak",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/obyM5xGn3mhgH354r6TSUYOpv9GU6S40/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 5717335,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "683318d42d705a99ab9e52c9",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "ᰔᩚKʳⁱᵈʰᵃ🪷",
        "name_hidden": false,
        "rating": {
          "count": 7,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/rFulhTQlCh9rtDXvk9zDvOD7HgnHTFhj/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 5912781,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "58f5df91ea2ec20ff06377bb",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 3,
          "rating": 100
        },
        "name": "Mojo Jojo",
        "name_hidden": false,
        "rating": {
          "count": 16,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
          },
          {
            "code": "es",
            "is_enabled": false,
            "level": "speak",
            "title": "Spanish",
            "title_en": "Spanish",
            "title_orig": "español"
          },
          {
            "code": "tl",
            "is_enabled": false,
            "level": "speak",
            "title": "Filipino",
            "title_en": "Filipino",
            "title_orig": "Filipino"
          },
          {
            "code": "th",
            "is_enabled": false,
            "level": "speak",
            "title": "Thai",
            "title_en": "Thai",
            "title_orig": "ไทย"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/XcqHH9VsVQ4rI88VtiHvPqxgCp1sAXWK/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 7890264,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "SO",
          "title": "Somalia"
        },
        "expertise": "",
        "gender": "female",
        "id": "698b6717eef0309a081abe89",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "just random",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+03:00",
        "user_languages": [
          {
            "code": "so",
            "is_enabled": true,
            "level": "native",
            "title": "Somali",
            "title_en": "Somali",
            "title_orig": "Soomaaliga, af Soomaali"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/cFuM6V3jv0Jye306BkH7ss5V9Jhflo89/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 9143162,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "669ad98f50e06def4641a257",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Dumfungled",
        "name_hidden": false,
        "rating": {
          "count": 49,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+08:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": 25,
        "avatar": "https://avatars.wak.ie/jcyOpOCSTLjFLg80nSsJxsRiMd3OQ6dn/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 3746619,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Wakie Old-timer",
          "id": "5e5f7a972b6afc616dd983ce",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/07/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "68618028eef0302a9221aced",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Outsider-Monk",
        "name_hidden": false,
        "rating": {
          "count": 50,
          "talks_to_rating": 0,
          "value": 4.5
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "ha",
            "is_enabled": true,
            "level": "native",
            "title": "Hausa",
            "title_en": "Hausa",
            "title_orig": "(Hausa) هَوُسَ"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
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
      {
        "age": 27,
        "avatar": "https://avatars.wak.ie/reksp9tX82OQ0VuhfNXkmSUwjIijREil/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8946532,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Wakie Old-timer",
          "id": "5e5f7a972b6afc616dd983ce",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/07/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "5ef6392d33bd2e5724883b1a",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T14:55:34Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 4,
          "rating": 100
        },
        "name": "THE Abandoned BEAST",
        "name_hidden": false,
        "rating": {
          "count": 76,
          "talks_to_rating": 0,
          "value": 4.6
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          },
          {
            "code": "en",
            "is_enabled": false,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "male",
        "id": "69975bc98b1e4e785c639f85",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-24T17:23:19Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Yes",
        "name_hidden": false,
        "rating": {
          "count": 7,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/7xb48qZx61xA2aaMxTae73q2bNe48rJ0/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8550257,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Wakie Old-timer",
          "id": "5e5f7a972b6afc616dd983ce",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/07/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "68a36037eef030e11ea22966",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": true,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T16:40:43Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "⛓️Mɪᴅɴɪɢʜᴛ Sᴛʀᴀɴɢᴇʀ ⛓️",
        "name_hidden": false,
        "rating": {
          "count": 58,
          "talks_to_rating": 0,
          "value": 4.8
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:00",
        "user_languages": [
          {
            "code": "ur",
            "is_enabled": true,
            "level": "native",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          },
          {
            "code": "sd",
            "is_enabled": true,
            "level": "speak",
            "title": "Sindhi",
            "title_en": "Sindhi",
            "title_orig": "सिन्धी, سنڌي، سندھی‎"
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
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/7uyl7M3pPDL5fu0Wwdq0QNNJPEC5SVBk/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 16185078,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "65eb01569f239b99ec5dd0d4",
        "in_faves": "request",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Nana 🌻",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+07:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": 94,
        "avatar": "https://avatars.wak.ie/e895Ul6ixOxnTNV1mVnWV3LlxnpVDRIl/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 5593155,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "69a05c822d705acd0c00f939",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T14:43:20Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Athena 🔱",
        "name_hidden": false,
        "rating": {
          "count": 38,
          "talks_to_rating": 0,
          "value": 4.9
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "69a26193537b7dd1bd5d51b6",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-16T19:22:19Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "कलयुग का रावण 25.0",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 10,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      {
        "age": 29,
        "avatar": "https://avatars.wak.ie/ucAPay29zKCJMiS475Rz1WVHkTClZYtU/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 8926015,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Wakie Old-timer",
          "id": "5e5f7a972b6afc616dd983ce",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/07/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "679c95b5ac6e82e0c608c934",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Darth Vader",
        "name_hidden": false,
        "rating": {
          "count": 26,
          "talks_to_rating": 0,
          "value": 4.9
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
            "level": "rw",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/Jz96HlcraI2n9yj4Oo6AYe2cE3sZFt9v/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 4273970,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "5831f4b4397faf6d807a8353",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 39,
          "rating": 93
        },
        "name": "✨️Nonnah✨️",
        "name_hidden": false,
        "rating": {
          "count": 103,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+02:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/7OMvJ9jiP8wPTJ1mzmH71X0St0CHo8ut/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 5851949,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "IN",
          "title": "India"
        },
        "expertise": "",
        "gender": "female",
        "id": "68a45a819f88931327b3094a",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Tea ☕️",
        "name_hidden": false,
        "rating": {
          "count": 4,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+05:30",
        "user_languages": [
          {
            "code": "hi",
            "is_enabled": true,
            "level": "native",
            "title": "Hindi",
            "title_en": "Hindi",
            "title_orig": "हिन्दी, हिंदी"
          }
        ]
      },
      {
        "age": 27,
        "avatar": "https://avatars.wak.ie/SrwsADUANCmwcRS7L3n82qCEjdLyNvVG/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 6247491,
        "background_color": 0,
        "background_image": null,
        "badge": {
          "caption": "Make friends, not war",
          "id": "6218c2c4fb1e33ae6ef0292c",
          "is_premium": false,
          "url": "https://static.wak.ie/badges/pigeon/{color}_{size}.png?v=1"
        },
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "678e8e6750e06de74681400d",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-29T16:57:13Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Comrade Raiden ☭",
        "name_hidden": false,
        "rating": {
          "count": 0,
          "talks_to_rating": 0,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
            "code": "ur",
            "is_enabled": true,
            "level": "rw",
            "title": "Urdu",
            "title_en": "Urdu",
            "title_orig": "اردو"
          },
          {
            "code": "ar",
            "is_enabled": false,
            "level": "rw",
            "title": "Arabic",
            "title_en": "Arabic",
            "title_orig": "العربية"
          },
          {
            "code": "fr",
            "is_enabled": true,
            "level": "rw",
            "title": "French",
            "title_en": "French",
            "title_orig": "français, langue française"
          }
        ]
      },
      {
        "age": null,
        "avatar": "https://avatars.wak.ie/rWvilHrUhmBp71d05MSzodU38Z55UBuk/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 10119230,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": {
          "a2": "SO",
          "title": "Somalia"
        },
        "expertise": "",
        "gender": "female",
        "id": "64c1a6ba128a2c1ccac76f99",
        "in_faves": "yes",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Fufucita💜",
        "name_hidden": false,
        "rating": {
          "count": 103,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+03:00",
        "user_languages": [
          {
            "code": "so",
            "is_enabled": true,
            "level": "native",
            "title": "Somali",
            "title_en": "Somali",
            "title_orig": "Soomaaliga, af Soomaali"
          },
          {
            "code": "en",
            "is_enabled": true,
            "level": "speak",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": 95,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "5d3cc03833bd2e68225d86a5",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Cool Beans",
        "name_hidden": false,
        "rating": {
          "count": 21,
          "talks_to_rating": 0,
          "value": 5.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
        "timezone": "+13:00",
        "user_languages": [
          {
            "code": "en",
            "is_enabled": true,
            "level": "native",
            "title": "English",
            "title_en": "English",
            "title_orig": "English"
          }
        ]
      },
      {
        "age": null,
        "avatar": null,
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 0,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "male",
        "id": "69a07588eef030ced5a7363f",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": false,
        "is_bot": false,
        "last_seen": "2026-03-08T19:57:31Z",
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Chasing Nihilism",
        "name_hidden": false,
        "rating": {
          "count": 3,
          "talks_to_rating": 6,
          "value": 0.0
        },
        "roles": [
          "moder_copy_profile"
        ],
        "shape": null,
        "status": "offline",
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
      }
    ],
    "ok": true,
    "request_id": "user.mention.get_list_WT2lE4Xq0TiT",
    "type": "response"
  }
}
```

### `user.update_permissions`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 17,
    "content": null,
    "ok": true,
    "request_id": "user.update_permissions_PBA48obukxgk",
    "type": "response"
  }
}
```

### `user.update_push_token`
- Total matched response pairs: `1`
- First request/response:
```json
{
  "request": {
    "_index": 40,
    "action": "user.update_push_token",
    "content": {
      "token": "eJSTuRjGR0W_Ec92QRs95N:APA91bExNa4oS_KYReR_muG9IBJBzB_UrTAFtDXuhyT3R9ShFABotuogyeYbS1LxebZlfDzhQ78ecp3UleXKI93gUKMNQH7pYN1yW7pR8uKZfZUwSgvqYUE"
    },
    "request_id": "user.update_push_token_fBWjXy1yBtYX",
    "type": "request"
  },
  "response": {
    "_index": 49,
    "content": null,
    "ok": true,
    "request_id": "user.update_push_token_fBWjXy1yBtYX",
    "type": "response"
  }
}
```

### `visitor.counter.updated`
- Total matched response pairs: `3`
- First request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 94,
    "content": {},
    "ok": true,
    "request_id": "202603301244408654581Rg8",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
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
  },
  "response": {
    "_index": 136,
    "content": {},
    "ok": true,
    "request_id": "2026033012445032546283cb",
    "type": "response"
  }
}
```
- Note: There are more `visitor.counter.updated` response pairs of the same kind between first and last.

### `visitor.get_list_v2`
- Total matched response pairs: `2`
- First request/response:
```json
{
  "request": {
    "_index": 99,
    "action": "visitor.get_list_v2",
    "content": {
      "direction": "desc",
      "is_reset_new_counter": true,
      "limit": 20
    },
    "request_id": "visitor.get_list_v2_PSGvwg3kJmar",
    "type": "request"
  },
  "response": {
    "_index": 100,
    "content": {
      "content": [
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "6092997e6d0ef338f77a2328",
          "is_new": false,
          "last_visit": "2026-03-29T07:24:03Z",
          "preview": "https://avatars.wak.ie/iiDURw7JHhsZGn7Hc6CV1v9O6vQJ6PMo/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 20,
            "text": "20 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "6984ce52a389bbfa6a8aa67c",
          "is_new": false,
          "last_visit": "2026-03-29T03:56:01Z",
          "preview": "https://avatars.wak.ie/JF9JFNVJlvbdXX5uHOKVnnpjhZS1Oix9/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 12,
            "text": "12 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "61121ab707919a7e6c7574b6",
          "is_new": false,
          "last_visit": "2026-03-27T01:22:55Z",
          "preview": "https://avatars.wak.ie/57lAusNOCW70IkuDAm4Af7yauYyd28nq/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 157,
            "text": "157 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "634d32d1ac6e828101948c25",
          "is_new": false,
          "last_visit": "2026-03-26T21:53:26Z",
          "preview": "https://avatars.wak.ie/ORiYS4FHcRgJpmXOyFW8ZvYr8QQ1ho3l/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 118,
            "text": "118 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "695a83509f8893dc2f5b9354",
          "is_new": false,
          "last_visit": "2026-03-26T19:23:30Z",
          "preview": "https://avatars.wak.ie/0sQjMR9dFmyUJIgaQdQjrjeIQ0E2Vbac/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 2,
            "text": "2 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "609e60b733bd2e20ae206d11",
          "is_new": false,
          "last_visit": "2026-03-26T19:13:50Z",
          "preview": "https://avatars.wak.ie/wRrWBBT4izQKyPrdbErM9CTcW1Gd1vGL/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 65,
            "text": "65 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c577248bd66755b990b378",
          "is_new": false,
          "last_visit": "2026-03-26T18:12:52Z",
          "preview": "https://avatars.wak.ie/AlxcFk3OVMopw3rinBc0NHEUAJukmBTD/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "61b327136d0ef30b79407b72",
          "is_new": false,
          "last_visit": "2026-03-26T16:57:25Z",
          "preview": "https://avatars.wak.ie/o658X1t6yKFQuJdMG6O1bwjLYxGc1u5K/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 3,
            "text": "3 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c565012d705a96e56aac89",
          "is_new": false,
          "last_visit": "2026-03-26T16:55:29Z",
          "preview": "https://avatars.wak.ie/X3gR63AkRMf3aiNT0sgph1cAVmyhmk2E/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "6911ddada114e72f0e645aaa",
          "is_new": false,
          "last_visit": "2026-03-26T16:53:53Z",
          "preview": "https://avatars.wak.ie/l0a4tWiDnPgnaTDInIr4TXV8ZkzppQXv/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 4,
            "text": "4 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c5647fa114e7d395df4a53",
          "is_new": false,
          "last_visit": "2026-03-26T16:53:19Z",
          "preview": "https://avatars.wak.ie/VpcynQfj7qaVBO0PF8iG3A0bws9naHQE/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c563998b1e4ed0a6612714",
          "is_new": false,
          "last_visit": "2026-03-26T16:49:39Z",
          "preview": "https://avatars.wak.ie/FGKYd3KoaQ9uAAey2FLkbAlH7HLVr0wH/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 2,
            "text": "2 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c561c7537b7d25bdeeff9a",
          "is_new": false,
          "last_visit": "2026-03-26T16:41:43Z",
          "preview": "https://avatars.wak.ie/pB7JJdsVHL8RU4brzxGmIOmI0LPXJNhO/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c561a546c0cd29cab4a2f6",
          "is_new": false,
          "last_visit": "2026-03-26T16:41:09Z",
          "preview": "https://avatars.wak.ie/CK0KJQQitHSbct3JKljvz12n6VfRQU6W/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c55df29f88933ab9cc2dc7",
          "is_new": false,
          "last_visit": "2026-03-26T16:25:22Z",
          "preview": "https://avatars.wak.ie/DGXuqO3XFNo1LM1c6OPwRbxQzw3Jidwu/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c55d1aa114e7d2066736ae",
          "is_new": false,
          "last_visit": "2026-03-26T16:21:46Z",
          "preview": "https://avatars.wak.ie/Iw6TvBvpYnoy7o5o3ACtXyNXhUXyAdK2/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "694180e7a114e7942d4b86b9",
          "is_new": false,
          "last_visit": "2026-03-26T16:16:18Z",
          "preview": "https://avatars.wak.ie/1DjIjhsFbiYMCYRoptuTnA8ao88ORqkk/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 21,
            "text": "21 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c1b5bceef03092f53af887",
          "is_new": false,
          "last_visit": "2026-03-23T21:50:52Z",
          "preview": "https://avatars.wak.ie/k0aPZRTeUuIpmwJ9MqTdkFgWE5kWSmQW/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69bfa2bfa114e752c9f8a443",
          "is_new": false,
          "last_visit": "2026-03-22T08:05:19Z",
          "preview": "https://avatars.wak.ie/XCFdJNO9d0pMqAbH6PbUVU8TZvZ0YZJO/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69bfa2be2d705a0dc00d3895",
          "is_new": false,
          "last_visit": "2026-03-22T08:05:18Z",
          "preview": "https://avatars.wak.ie/dyUl5ChlvURfLLsZNZKBNjytozfXxQ6s/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        }
      ],
      "count": 29457,
      "new_count": 0
    },
    "ok": true,
    "request_id": "visitor.get_list_v2_PSGvwg3kJmar",
    "type": "response"
  }
}
```
- Last request/response:
```json
{
  "request": {
    "_index": 133,
    "action": "visitor.get_list_v2",
    "content": {
      "direction": "desc",
      "is_reset_new_counter": true,
      "limit": 20
    },
    "request_id": "visitor.get_list_v2_wQTYzC7TAZ83",
    "type": "request"
  },
  "response": {
    "_index": 134,
    "content": {
      "content": [
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "6092997e6d0ef338f77a2328",
          "is_new": false,
          "last_visit": "2026-03-29T07:24:03Z",
          "preview": "https://avatars.wak.ie/iiDURw7JHhsZGn7Hc6CV1v9O6vQJ6PMo/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 20,
            "text": "20 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "6984ce52a389bbfa6a8aa67c",
          "is_new": false,
          "last_visit": "2026-03-29T03:56:01Z",
          "preview": "https://avatars.wak.ie/JF9JFNVJlvbdXX5uHOKVnnpjhZS1Oix9/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 12,
            "text": "12 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "61121ab707919a7e6c7574b6",
          "is_new": false,
          "last_visit": "2026-03-27T01:22:55Z",
          "preview": "https://avatars.wak.ie/57lAusNOCW70IkuDAm4Af7yauYyd28nq/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 157,
            "text": "157 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "634d32d1ac6e828101948c25",
          "is_new": false,
          "last_visit": "2026-03-26T21:53:26Z",
          "preview": "https://avatars.wak.ie/ORiYS4FHcRgJpmXOyFW8ZvYr8QQ1ho3l/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 118,
            "text": "118 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "695a83509f8893dc2f5b9354",
          "is_new": false,
          "last_visit": "2026-03-26T19:23:30Z",
          "preview": "https://avatars.wak.ie/0sQjMR9dFmyUJIgaQdQjrjeIQ0E2Vbac/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 2,
            "text": "2 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "609e60b733bd2e20ae206d11",
          "is_new": false,
          "last_visit": "2026-03-26T19:13:50Z",
          "preview": "https://avatars.wak.ie/wRrWBBT4izQKyPrdbErM9CTcW1Gd1vGL/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 65,
            "text": "65 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c577248bd66755b990b378",
          "is_new": false,
          "last_visit": "2026-03-26T18:12:52Z",
          "preview": "https://avatars.wak.ie/AlxcFk3OVMopw3rinBc0NHEUAJukmBTD/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "61b327136d0ef30b79407b72",
          "is_new": false,
          "last_visit": "2026-03-26T16:57:25Z",
          "preview": "https://avatars.wak.ie/o658X1t6yKFQuJdMG6O1bwjLYxGc1u5K/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 3,
            "text": "3 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c565012d705a96e56aac89",
          "is_new": false,
          "last_visit": "2026-03-26T16:55:29Z",
          "preview": "https://avatars.wak.ie/X3gR63AkRMf3aiNT0sgph1cAVmyhmk2E/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "6911ddada114e72f0e645aaa",
          "is_new": false,
          "last_visit": "2026-03-26T16:53:53Z",
          "preview": "https://avatars.wak.ie/l0a4tWiDnPgnaTDInIr4TXV8ZkzppQXv/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 4,
            "text": "4 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c5647fa114e7d395df4a53",
          "is_new": false,
          "last_visit": "2026-03-26T16:53:19Z",
          "preview": "https://avatars.wak.ie/VpcynQfj7qaVBO0PF8iG3A0bws9naHQE/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c563998b1e4ed0a6612714",
          "is_new": false,
          "last_visit": "2026-03-26T16:49:39Z",
          "preview": "https://avatars.wak.ie/FGKYd3KoaQ9uAAey2FLkbAlH7HLVr0wH/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 2,
            "text": "2 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c561c7537b7d25bdeeff9a",
          "is_new": false,
          "last_visit": "2026-03-26T16:41:43Z",
          "preview": "https://avatars.wak.ie/pB7JJdsVHL8RU4brzxGmIOmI0LPXJNhO/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c561a546c0cd29cab4a2f6",
          "is_new": false,
          "last_visit": "2026-03-26T16:41:09Z",
          "preview": "https://avatars.wak.ie/CK0KJQQitHSbct3JKljvz12n6VfRQU6W/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c55df29f88933ab9cc2dc7",
          "is_new": false,
          "last_visit": "2026-03-26T16:25:22Z",
          "preview": "https://avatars.wak.ie/DGXuqO3XFNo1LM1c6OPwRbxQzw3Jidwu/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c55d1aa114e7d2066736ae",
          "is_new": false,
          "last_visit": "2026-03-26T16:21:46Z",
          "preview": "https://avatars.wak.ie/Iw6TvBvpYnoy7o5o3ACtXyNXhUXyAdK2/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "694180e7a114e7942d4b86b9",
          "is_new": false,
          "last_visit": "2026-03-26T16:16:18Z",
          "preview": "https://avatars.wak.ie/1DjIjhsFbiYMCYRoptuTnA8ao88ORqkk/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 21,
            "text": "21 visits"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69c1b5bceef03092f53af887",
          "is_new": false,
          "last_visit": "2026-03-23T21:50:52Z",
          "preview": "https://avatars.wak.ie/k0aPZRTeUuIpmwJ9MqTdkFgWE5kWSmQW/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69bfa2bfa114e752c9f8a443",
          "is_new": false,
          "last_visit": "2026-03-22T08:05:19Z",
          "preview": "https://avatars.wak.ie/XCFdJNO9d0pMqAbH6PbUVU8TZvZ0YZJO/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        },
        {
          "avatar_sizes": [
            "304",
            "80"
          ],
          "id": "69bfa2be2d705a0dc00d3895",
          "is_new": false,
          "last_visit": "2026-03-22T08:05:18Z",
          "preview": "https://avatars.wak.ie/dyUl5ChlvURfLLsZNZKBNjytozfXxQ6s/{size}.jpg",
          "price": 20,
          "user": null,
          "visits": {
            "count": 1,
            "text": "1 visit"
          }
        }
      ],
      "count": 29457,
      "new_count": 0
    },
    "ok": true,
    "request_id": "visitor.get_list_v2_wQTYzC7TAZ83",
    "type": "response"
  }
}
```
- Note: There are more `visitor.get_list_v2` response pairs of the same kind between first and last.
