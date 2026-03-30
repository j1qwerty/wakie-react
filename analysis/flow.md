# Flow Analysis (round-2 @ 20260330-182829)

## Inferred User Actions in This Set

- My Feed refresh/load cycle inferred (`feed.personal.get` seen `2` times).
- Feed carousel pagination/removal cycle inferred (`feed.carousel.next` seen `6` times).

## High-Level Flow

1. Personal feed fetch loop appears via `feed.personal.get`.
2. Carousel pagination/removal cycle runs (`feed.carousel.cards.removed` + `feed.carousel.next`).
3. New content/counter updates arrive (`feed.card.created`, `feed.carousel.counter.updated`).
4. Client updates visible topic window with `navigation.topics_window`.

## Ordered Request Timeline

- Note: only request envelopes are listed below; each has a matched response in this set.

- `#5` `feed.carousel.cards.removed` (`request_id=2026033012542575998151JQ`)
- `#7` `feed.carousel.next` (`request_id=feed.carousel.next_TEbGMY2WbEk3`)
- `#11` `feed.carousel.next` (`request_id=feed.carousel.next_ebpUnLqrQKTL`)
- `#12` `feed.personal.get` (`request_id=feed.personal.get_1BLVlLqymphg`)
- `#19` `feed.carousel.cards.removed` (`request_id=20260330125427993643tcyr`)
- `#21` `feed.carousel.next` (`request_id=feed.carousel.next_IVL6mF4rSY2P`)
- `#23` `feed.carousel.counter.updated` (`request_id=20260330125428358301GKi5`)
- `#25` `feed.personal.get` (`request_id=feed.personal.get_6WoNisYQ2gIt`)
- `#28` `feed.carousel.next` (`request_id=feed.carousel.next_tcI5HDhr9FUL`)
- `#29` `feed.carousel.next` (`request_id=feed.carousel.next_kAUffWzAghbJ`)
- `#33` `feed.card.created` (`request_id=20260330125429321081cNnH`)
- `#37` `feed.carousel.next` (`request_id=feed.carousel.next_CQuTiyEQznmY`)
- `#39` `club.item.updated` (`request_id=20260330125431022261xTym`)
- `#45` `navigation.topics_window` (`request_id=navigation.topics_window_QCWFcqRv6dAc`)

## Unique Actions in This Set

- `club.item.updated`
- `feed.card.created`
- `feed.carousel.cards.removed`
- `feed.carousel.counter.updated`
- `feed.carousel.next`
- `feed.personal.get`
- `navigation.topics_window`

## Notes for App Update

- Keep a strict request/response correlation using `request_id`; this log has complete pairing.
- Treat `bulk_request` as server push bundles that still require immediate `bulk_response` ack.
- Profile and Visitors screens should be modeled as navigation windows with extra fetch actions layered on top of real-time pushes.
- This set does not include every app action, but it establishes baseline launch + profile + visitors behavior.