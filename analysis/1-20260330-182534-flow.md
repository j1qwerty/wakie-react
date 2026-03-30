# Flow Analysis (round-1 @ 20260330-182534)

## Inferred User Actions in This Set

- App launch + login.
- One Profile click (inferred from `user.get_own_profile` + gift/profile companion calls).
- Two Visitors clicks (inferred from two `visitor.get_list_v2` actions).

## High-Level Flow

1. `auth.login` request is sent with device metadata and auth token.
2. Server sends initialization and push counters (`talk.request.counter_updated`, bulk pushes).
3. Client sends startup capability/config actions (`moderation`, `mention`, `geo`, `appsflyer`, `permissions`, `ads`, push token).
4. Client opens feed stack (`navigation.update`, `feed.carousel.load`, `feed.get`, `feed.personal.get`).
5. Continuous push loop starts (bulk events: `feed.card.created/removed`, `topic.removed`, `author.updated`, `visitor.counter.updated`, `club.item.updated`).
6. Profile interaction window appears (`user.get_own_profile`, `paidfeatures.gifts.get_user_list`, `paidfeatures.gifts.get_wishlist`, navigation updates, analytics event).
7. Visitors interaction happens twice (`visitor.get_list_v2` appears twice) with corresponding `visitor.counter.updated` updates.
8. Feed carousel keeps updating with `feed.carousel.counter.updated`, `feed.carousel.next`, and card remove/create events.

## Ordered Request Timeline

- Note: only request envelopes are listed below; each has a matched response in this set.

- `#1` `auth.login` (`request_id=auth.login_H3RAjmhNeLUq`)
- `#2` `talk.request.counter_updated` (`request_id=202603301244279635964oxA`)
- `#6` `moderation.get_reasons_list` (`request_id=moderation.get_reasons_list_1RCE8KTxC4DB`)
- `#7` `user.mention.get_list` (`request_id=user.mention.get_list_WT2lE4Xq0TiT`)
- `#8` `geo.save_location` (`request_id=geo.save_location_mK5ktO6i7jIJ`)
- `#9` `appsflyer.update_id` (`request_id=appsflyer.update_id_PAR8uF8lCs8x`)
- `#10` `user.update_permissions` (`request_id=user.update_permissions_PBA48obukxgk`)
- `#13` `navigation.update` (`request_id=navigation.update_UYNp4H7kuXwl`)
- `#19` `talk.request.get_attached_gift` (`request_id=talk.request.get_attached_gift_hhzisNkD4YVm`)
- `#20` `feed.carousel.cards.removed` (`request_id=20260330124429085214JEei`)
- `#21` `feed.carousel.load` (`request_id=feed.carousel.load_12RzLHJSCTSJ`)
- `#23` `talk.request.get_list` (`request_id=talk.request.get_list_n45r8b58D3kJ`)
- `#25` `navigation.update` (`request_id=navigation.update_iGPDtGVo9Bkp`)
- `#26` `feed.get` (`request_id=feed.get_0UcFTPMalD99`)
- `#29` `rocket.get_background_list` (`request_id=rocket.get_background_list_yrFk8yQ52cHh`)
- `#31` `feed.personal.get` (`request_id=feed.personal.get_tKq8kHu7rdbi`)
- `#32` `talk.request.counter_updated` (`request_id=20260330124429767347GQNo`)
- `#34` `rocket.get_background_list` (`request_id=rocket.get_background_list_j35tcAdgqGaG`)
- `#35` `club.get_discovery_airs_list` (`request_id=club.get_discovery_airs_list_Jf2NEZzAY2HG`)
- `#36` `club.get_unified_clubs_list` (`request_id=club.get_unified_clubs_list_Q2kyN87b4h5e`)
- `#39` `ads.update_identifier` (`request_id=ads.update_identifier_vT96yTarFUue`)
- `#40` `user.update_push_token` (`request_id=user.update_push_token_fBWjXy1yBtYX`)
- `#46` `feed.carousel.next` (`request_id=feed.carousel.next_Aql68gH9XT61`)
- `#50` `feed.carousel.counter.updated` (`request_id=20260330124430714659hOKe`)
- `#55` `navigation.topics_window` (`request_id=navigation.topics_window_R7iYuJ6VdEQQ`)
- `#56` `feed.carousel.next` (`request_id=feed.carousel.next_Ev7hSXyhxZE1`)
- `#57` `club.item.updated` (`request_id=20260330124431922049gzIH`)
- `#63` `feed.card.created` (`request_id=20260330124433112537HegF`)
- `#65` `feed.carousel.counter.updated` (`request_id=202603301244337280289pNG`)
- `#67` `club.item.updated` (`request_id=20260330124434919020wMmD`)
- `#69` `author.updated` (`request_id=20260330124435902395TDsT`)
- `#75` `feed.card.created` (`request_id=20260330124437250219prNM`)
- `#77` `feed.carousel.counter.updated` (`request_id=202603301244373374076zpq`)
- `#79` `talk.request.counter_updated` (`request_id=20260330124437970782cjNF`)
- `#81` `author.updated` (`request_id=202603301244394621991Au4`)
- `#83` `paidfeatures.gifts.get_user_list` (`request_id=paidfeatures.gifts.get_user_list_pCRKM4oG61fA`)
- `#84` `feed.carousel.counter.updated` (`request_id=20260330124440403770vKpY`)
- `#85` `user.get_own_profile` (`request_id=user.get_own_profile_Eb1eh8BqF07l`)
- `#86` `paidfeatures.gifts.get_wishlist` (`request_id=paidfeatures.gifts.get_wishlist_SbnlVfXrudwV`)
- `#88` `navigation.update` (`request_id=navigation.update_uu2En5LOefZ3`)
- `#93` `visitor.counter.updated` (`request_id=202603301244408654581Rg8`)
- `#95` `feed.carousel.cards.removed` (`request_id=20260330124442485845uzfV`)
- `#97` `feed.carousel.counter.updated` (`request_id=20260330124443454420pszC`)
- `#99` `visitor.get_list_v2` (`request_id=visitor.get_list_v2_PSGvwg3kJmar`)
- `#101` `visitor.counter.updated` (`request_id=20260330124443793999HzKR`)
- `#103` `navigation.update` (`request_id=navigation.update_1rhyN9B8h754`)
- `#107` `navigation.update` (`request_id=navigation.update_3Dh88q6g0R6M`)
- `#108` `feed.carousel.counter.updated` (`request_id=20260330124446498247tsxp`)
- `#115` `navigation.update` (`request_id=navigation.update_psAG0CjYECbo`)
- `#116` `navigation.topics_window` (`request_id=navigation.topics_window_I5SJs7hwFnCc`)
- `#117` `club.subscribe_club_events` (`request_id=club.subscribe_club_events_hZGtG7J1SdO3`)
- `#118` `user.get_own_profile` (`request_id=user.get_own_profile_sE6EJcw0l2Lk`)
- `#119` `paidfeatures.gifts.get_wishlist` (`request_id=paidfeatures.gifts.get_wishlist_CokAQGhGXbre`)
- `#120` `paidfeatures.gifts.get_user_list` (`request_id=paidfeatures.gifts.get_user_list_K4IygK69mbNH`)
- `#129` `navigation.update` (`request_id=navigation.update_1G7MHLTDMFH0`)
- `#131` `feed.carousel.counter.updated` (`request_id=20260330124449549780tIfL`)
- `#133` `visitor.get_list_v2` (`request_id=visitor.get_list_v2_wQTYzC7TAZ83`)
- `#135` `visitor.counter.updated` (`request_id=2026033012445032546283cb`)
- `#137` `feed.carousel.cards.removed` (`request_id=20260330124450853308ccyL`)
- `#139` `navigation.update` (`request_id=navigation.update_YjmC2hYnDE7A`)
- `#143` `navigation.update` (`request_id=navigation.update_VqHC3UHRG6Kr`)
- `#145` `feed.card.created` (`request_id=20260330124451540992199f`)
- `#147` `analytics.event` (`request_id=analytics.event_1ASOYOx9QaB8`)
- `#151` `feed.carousel.counter.updated` (`request_id=20260330124452600770hgYi`)
- `#155` `analytics.event` (`request_id=analytics.event_LzRH4I0dpKXD`)
- `#157` `club.subscribe_club_events` (`request_id=club.subscribe_club_events_22tnNLCaiFB0`)
- `#158` `navigation.topics_window` (`request_id=navigation.topics_window_thjUtzMFmUpE`)
- `#159` `user.get_own_profile` (`request_id=user.get_own_profile_UdEnhxqqIWfQ`)
- `#160` `paidfeatures.gifts.get_user_list` (`request_id=paidfeatures.gifts.get_user_list_xWx3zjDhmwy4`)
- `#161` `paidfeatures.gifts.get_wishlist` (`request_id=paidfeatures.gifts.get_wishlist_XIbUZ4rWHHci`)
- `#162` `navigation.update` (`request_id=navigation.update_XSpEVvtrRc6B`)
- `#166` `navigation.update` (`request_id=navigation.update_vfZnM86c7OUR`)
- `#175` `feed.carousel.counter.updated` (`request_id=20260330124455655613CUP4`)

## Unique Actions in This Set

- `ads.update_identifier`
- `analytics.event`
- `appsflyer.update_id`
- `auth.login`
- `author.updated`
- `club.get_discovery_airs_list`
- `club.get_unified_clubs_list`
- `club.item.updated`
- `club.subscribe_club_events`
- `feed.card.created`
- `feed.carousel.cards.removed`
- `feed.carousel.counter.updated`
- `feed.carousel.load`
- `feed.carousel.next`
- `feed.get`
- `feed.personal.get`
- `geo.save_location`
- `moderation.get_reasons_list`
- `navigation.topics_window`
- `navigation.update`
- `paidfeatures.gifts.get_user_list`
- `paidfeatures.gifts.get_wishlist`
- `rocket.get_background_list`
- `talk.request.counter_updated`
- `talk.request.get_attached_gift`
- `talk.request.get_list`
- `user.get_own_profile`
- `user.mention.get_list`
- `user.update_permissions`
- `user.update_push_token`
- `visitor.counter.updated`
- `visitor.get_list_v2`

## Notes for App Update

- Keep a strict request/response correlation using `request_id`; this log has complete pairing.
- Treat `bulk_request` as server push bundles that still require immediate `bulk_response` ack.
- Profile and Visitors screens should be modeled as navigation windows with extra fetch actions layered on top of real-time pushes.
- This set does not include every app action, but it establishes baseline launch + profile + visitors behavior.