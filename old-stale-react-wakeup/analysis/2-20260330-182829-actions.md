# Actions Analysis (round-2 @ 20260330-182829)

- Total websocket envelopes: `45`
- Total request actions: `14`
- Unique request actions: `7`

## Unique Actions Grouped

### navigation-state
- `navigation.topics_window` (`1` times)

### server-push-content
- `feed.card.created` (`1` times)
- `feed.carousel.cards.removed` (`2` times)
- `feed.carousel.counter.updated` (`1` times)

### server-push-state
- `club.item.updated` (`1` times)

### startup-auto
- `feed.personal.get` (`2` times)

### topic-window-interaction
- `feed.carousel.next` (`6` times)

## Action Details

### `club.item.updated`
- Classification: `server-push-state`
- Seen: `1`
- First index: `39`
- Last index: `39`
- First payload:
```json
{
  "_index": 39,
  "action": "club.item.updated",
  "content": {
    "air_participants": 9,
    "air_speakers": 5,
    "avatars": [
      "https://avatars.wak.ie/6SER9DiQCHGwytsJ7Xwl21VuDyiJvxsb/{size}.jpg",
      "https://avatars.wak.ie/NJwfskFxjhmhP1axsw34Rs1IeZtheBkA/{size}.jpg",
      "https://avatars.wak.ie/KIAs49iLTwn55mlxfeZcgHK6fOmf0JFA/{size}.jpg",
      "https://avatars.wak.ie/lgTOO1tnp6DbiDhYpKzEhXLw1IkgqAB2/{size}.jpg"
    ],
    "id": "68b71e5feef030ce98119481",
    "is_air_started": true,
    "sort_order": 1,
    "updated": "2026-03-30T12:35:49Z"
  },
  "request_id": "20260330125431022261xTym",
  "type": "request"
}
```

### `feed.card.created`
- Classification: `server-push-content`
- Seen: `1`
- First index: `33`
- Last index: `33`
- First payload:
```json
{
  "_index": 33,
  "action": "feed.card.created",
  "content": {
    "content": {
      "allow_comment": "all",
      "allow_edit": "allow",
      "attachments": null,
      "author": {
        "age": 22,
        "avatar": "https://avatars.wak.ie/aujXeeNntPmoClYI9JJV0LC0RINvawcT/{size}.jpg",
        "avatar_sizes": [
          "80",
          "304",
          "660"
        ],
        "average_avatar_color": 196609,
        "background_color": 0,
        "background_image": null,
        "badge": null,
        "company_role": "",
        "country": null,
        "expertise": "",
        "gender": "female",
        "id": "69bebe13a114e755487e9079",
        "in_faves": "no",
        "is_anon": false,
        "is_banned": false,
        "is_boost_mode": true,
        "is_bot": false,
        "last_seen": null,
        "minigame": {
          "min_good_rating": 70,
          "played": 0,
          "rating": 0
        },
        "name": "Amaira",
        "name_hidden": false,
        "rating": {
          "count": 38,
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
      "club": null,
      "comments": 20,
      "complaint": {
        "count": 0,
        "is_set": false
      },
      "created": "2026-03-21T15:50:49Z",
      "edited": false,
      "featuring": null,
      "id": "69bebe59a114e755487e94e4",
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
        "count": 24,
        "counters": {
          "thumbs_up": 24
        },
        "is_set": false,
        "reaction_type": null
      },
      "moderation": null,
      "preset_topic": null,
      "rocket": null,
      "title": "What does friendship mean to you?",
      "type": "default",
      "user_topic": {
        "can_comment": true,
        "gift": null,
        "giver_call_is_allowed": true,
        "giver_wants_call": false,
        "id": "608727316d0ef37b19794c8d69bebe59a114e755487e94e4",
        "is_commented": false,
        "is_subscribed": false
      },
      "voice_mode": "allowed"
    },
    "content_type": "topic",
    "created": "2026-03-30T12:54:29Z",
    "id": "69bebe59a114e755487e94e4",
    "is_pinned": false,
    "position": 0
  },
  "request_id": "20260330125429321081cNnH",
  "type": "request"
}
```

### `feed.carousel.cards.removed`
- Classification: `server-push-content`
- Seen: `2`
- First index: `5`
- Last index: `19`
- First payload:
```json
{
  "_index": 5,
  "action": "feed.carousel.cards.removed",
  "content": {
    "id": "675dd3efac6e82f84587e899",
    "is_force": false
  },
  "request_id": "2026033012542575998151JQ",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 19,
  "action": "feed.carousel.cards.removed",
  "content": {
    "id": "69ca6d79a114e76d8fe6dbe4",
    "is_force": false
  },
  "request_id": "20260330125427993643tcyr",
  "type": "request"
}
```
- Note: There are more `feed.carousel.cards.removed` payloads of the same kind between first and last.

### `feed.carousel.counter.updated`
- Classification: `server-push-content`
- Seen: `1`
- First index: `23`
- Last index: `23`
- First payload:
```json
{
  "_index": 23,
  "action": "feed.carousel.counter.updated",
  "content": {
    "counter": 1789
  },
  "request_id": "20260330125428358301GKi5",
  "type": "request"
}
```

### `feed.carousel.next`
- Classification: `topic-window-interaction`
- Seen: `6`
- First index: `7`
- Last index: `37`
- First payload:
```json
{
  "_index": 7,
  "action": "feed.carousel.next",
  "content": {
    "content_id": "675dd3efac6e82f84587e899",
    "content_type": "topic",
    "reason": "card_removed"
  },
  "request_id": "feed.carousel.next_TEbGMY2WbEk3",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 37,
  "action": "feed.carousel.next",
  "content": {
    "content_id": "69c6918746c0cdb2d35a8eef",
    "content_type": "topic",
    "reason": "card_removed"
  },
  "request_id": "feed.carousel.next_CQuTiyEQznmY",
  "type": "request"
}
```
- Note: There are more `feed.carousel.next` payloads of the same kind between first and last.

### `feed.personal.get`
- Classification: `startup-auto`
- Seen: `2`
- First index: `12`
- Last index: `25`
- First payload:
```json
{
  "_index": 12,
  "action": "feed.personal.get",
  "content": {
    "direction": "desc",
    "last_id": "69c6e07f8bd667f69a2a61a7",
    "limit": 20
  },
  "request_id": "feed.personal.get_1BLVlLqymphg",
  "type": "request"
}
```
- Last payload:
```json
{
  "_index": 25,
  "action": "feed.personal.get",
  "content": {
    "direction": "desc",
    "last_id": "69c4ea2846c0cd474033791c",
    "limit": 20
  },
  "request_id": "feed.personal.get_6WoNisYQ2gIt",
  "type": "request"
}
```
- Note: There are more `feed.personal.get` payloads of the same kind between first and last.

### `navigation.topics_window`
- Classification: `navigation-state`
- Seen: `1`
- First index: `45`
- Last index: `45`
- First payload:
```json
{
  "_index": 45,
  "action": "navigation.topics_window",
  "content": {
    "is_top": false,
    "topic_ids": [
      "69ca3069537b7dc1932ad9af",
      "69ca18962d705a9e07c70b03",
      "69ca15c52d705a9d6ee389eb",
      "69c9e66ea389bb1eb8184109",
      "69c9dac48bd667f815ff30ab",
      "69c9a6c4a389bb1ed861b37a",
      "69c99419537b7dc0f71382e2",
      "69c98c58a389bb219c77f3f3",
      "69c980e72d705a9a7058cc76",
      "69c97ef6a114e76dd113c0bf",
      "69c97e41a114e76c3f297144",
      "69c916eca389bb1e9f7cf872"
    ],
    "users_ids": [
      "692dba3e9f88936241f3d0a9",
      "61c2f3ba5c002c75b5846fbf",
      "67cf24c8128a2ca5dad8bb50",
      "692dba3e9f88936241f3d0a9",
      "692dba3e9f88936241f3d0a9",
      "61c2f3ba5c002c75b5846fbf",
      "61c2f3ba5c002c75b5846fbf",
      "61c2f3ba5c002c75b5846fbf",
      "58037f0e155f6f5da1b87f33",
      "58037f0e155f6f5da1b87f33",
      "58037f0e155f6f5da1b87f33",
      "67cf24c8128a2ca5dad8bb50"
    ]
  },
  "request_id": "navigation.topics_window_QCWFcqRv6dAc",
  "type": "request"
}
```
