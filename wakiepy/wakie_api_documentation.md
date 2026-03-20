# Wakie API & WebSocket Documentation

**Generated:** March 11, 2026  
**Source:** HAR files and WebSocket message captures from multiple user sessions

---

## 🔐 Authentication Data

### WebSocket Connection
- **URL:** `wss://wizdom.wakie.com/v2/`
- **Protocol:** WebSocket with custom headers

### Required Headers
```
X-AUTH-TOKEN: <user_auth_token>
X-UDID: <device_udid>
User-Agent: Wizdom/6.32.4; Android 11; sdk_gphone_x86
Accept-Encoding: gzip
Accept-Language: en-US
Sec-WebSocket-Extensions: permessage-deflate; client_max_window_bits
```

### Auth Tokens Found (Multiple Users)
1. **User 1 (Primary Config):**
   - Token: `04b068019bef049f57a86ddd766ca523efa06243b48cc2f69df23c29dd4a1f3f`
   - UDID: `32d84b6d96fa6822-32d84b6d96fa6822-32d84b6d96fa6822`

2. **User 2 (HAR Capture):**
   - Token: `fb472cb0e639d204edba115f7781ee42130c4f19416724be9aec1ecfbdc2428f`
   - UDID: `32d84b6d96fa6822-32d84b6d96fa6822-32d84b6d96fa6822`

### Login Request Payload Structure
```json
{
  "action": "auth.login",
  "content": {
    "auth_token": "<token>",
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
      "_internal_files_dir": "/data/user/0/com.wakie.android/files",
      "_m4": "315d04daee1583bbd8230b9218381cf562ca6280d666c9f4d78cac7fc3002f0d",
      "_osversion": "5.4.249-android11-2-00004-g212a7aaded26-ab10688362",
      "_product": "sdk_gphone_x86",
      "_release": "11",
      "_serial": "unknown",
      "brand": "google",
      "device": "generic_x86_arm",
      "hardware": "ranchu",
      "manufacturer": "Google",
      "mobile_operator": "Android",
      "model": "sdk_gphone_x86",
      "session_id": "n3Vw1ESl5HpMI698J3D12fIEVEmPQTQL"
    },
    "is_invisible": false,
    "is_return_paidfeatures": true,
    "is_return_profile": true,
    "mcc_country": "us",
    "now": "2026-03-10T23:44:56"
  },
  "request_id": "auth.login_nVtY4JscMchn",
  "type": "request"
}
```

### Login Response Contains
- User profile information
- Paid features status
- Talk request counter
- Visitor counter
- Chat counter
- Activity counter
- Club counter
- Badge information
- Settings and preferences

---

## 📡 REST API Endpoints

### 1. Visitor Preview API
**Endpoint:** `POST https://wizdom.wakie.com/api/visitor/preview`

**Headers:**
```
X-AUTH-TOKEN: <auth_token>
User-Agent: Mozilla/5.0 (Linux; Android 11; sdk_gphone_x86 Build/RSR1.240422.006; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/83.0.4103.106 Mobile Safari/537.36
Accept: */*
X-Requested-With: com.wakie.android
```

**Request Body:** Empty (POST with no body)

**Response:**
```json
{
  "content": {
    "visitors_new_count": 0,
    "subtitle": "29434 users visited your profile. Find out who they are!",
    "avatars": [
      "https://avatars.wak.ie/84HvqZOEfKoODHtpHnCR66SnkYjwVxZ9/{size}.jpg",
      "https://avatars.wak.ie/2LeVafEzDh2yan6wBSvxQVtk7OPGSmtn/{size}.jpg",
      "https://avatars.wak.ie/eWMMRItUooCig08f4coHCnuox4l6QzPE/{size}.jpg",
      "https://avatars.wak.ie/9TDYTPSX9iYXEdqEaGNnj1NscGOBUM0R/{size}.jpg",
      "https://avatars.wak.ie/o0VWNCy9ma6opCbIgUlPEN7KAuhnkP5s/{size}.jpg"
    ],
    "visitors_count": 29434
  },
  "ok": true
}
```

**Notes:**
- Avatar URLs contain `{size}` placeholder that should be replaced with actual size (e.g., "80", "304", "660")
- Returns total visitor count and recent visitor avatars

### 2. CORS Preflight
**Endpoint:** `OPTIONS https://wizdom.wakie.com/api/visitor/preview`

**Headers:**
```
Access-Control-Request-Method: POST
Access-Control-Request-Headers: x-auth-token
Origin: null
```

**Response Headers:**
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: POST
Access-Control-Allow-Headers: x-auth-token
```

---

## 🔌 WebSocket Actions

### Message Format
All WebSocket messages follow this structure:
```json
{
  "action": "<action_name>",
  "content": { ... },
  "request_id": "<unique_id>",
  "type": "request|response|bulk_request|bulk_response"
}
```

### Feed-Related Actions (Priority 1)

#### Get Carousel Feed
```json
{
  "action": "feed.carousel.get",
  "content": {
    "limit": 20
  },
  "request_id": "feed.carousel.get_<uuid>",
  "type": "request"
}
```

#### Get Secondary Feed
```json
{
  "action": "feed.get",
  "content": {
    "is_history": true,
    "direction": "desc",
    "limit": 20
  },
  "request_id": "feed.get_<uuid>",
  "type": "request"
}
```

#### Get Personal Feed
```json
{
  "action": "feed.personal.get",
  "content": {
    "direction": "desc",
    "limit": 20
  },
  "request_id": "feed.personal.get_<uuid>",
  "type": "request"
}
```

#### Load Carousel (Initial)
```json
{
  "action": "feed.carousel.load",
  "content": {},
  "request_id": "feed.carousel.load_<uuid>",
  "type": "request"
}
```

#### Next Topic in Carousel (Pagination)
```json
{
  "action": "feed.carousel.next",
  "content": {
    "content_id": "<last_topic_id>",
    "content_type": "topic",
    "reason": "card_removed"
  },
  "request_id": "feed.carousel.next_<uuid>",
  "type": "request"
}
```

#### Next Topic in Feed (Pagination)
```json
{
  "action": "feed.next",
  "content": {
    "content_id": "<last_topic_id>",
    "content_type": "topic"
  },
  "request_id": "feed.next_<uuid>",
  "type": "request"
}
```

#### Get User's Topics
```json
{
  "action": "topic.get_list",
  "content": {
    "limit": 20,
    "is_history": true,
    "direction": "desc"
  },
  "request_id": "topic.get_list_<uuid>",
  "type": "request"
}
```

#### Feed Counter Updates (Real-time via bulk)
```json
{
  "action": "feed.carousel.counter.updated",
  "content": {
    "counter": 2026
  },
  "request_id": "20260310181458886982ZRk9"
}
```

#### Topic Created (Real-time via bulk)
```json
{
  "action": "topic.created",
  "content": {
    "id": "<topic_id>",
    "title": "...",
    "text": "...",
    "author": {...}
  }
}
```

#### Topic Removed Notifications
```json
{
  "action": "topic.removed",
  "content": {
    "id": "<topic_id>"
  }
}
```

### Visitor-Related Actions (Priority 2)

#### Get Visitor List
```json
{
  "action": "visitor.get_list_v2",
  "content": {
    "is_reset_new_counter": true,
    "direction": "desc",
    "limit": 20
  },
  "request_id": "visitor.get_list_v2_<uuid>",
  "type": "request"
}
```

#### Visitor Counter Updates (Real-time via bulk)
```json
{
  "action": "visitor.counter.updated",
  "content": {
    "total": 29434,
    "avatars": [
      "https://avatars.wak.ie/9TDYTPSX9iYXEdqEaGNnj1NscGOBUM0R/{size}.jpg",
      "https://avatars.wak.ie/OMUCOUX5G3EioZnANtpexsVFzUGYhV0j/{size}.jpg",
      "https://avatars.wak.ie/84HvqZOEfKoODHtpHnCR66SnkYjwVxZ9/{size}.jpg",
      "https://avatars.wak.ie/eWMMRItUooCig08f4coHCnuox4l6QzPE/{size}.jpg",
      "https://avatars.wak.ie/2LeVafEzDh2yan6wBSvxQVtk7OPGSmtn/{size}.jpg"
    ],
    "counter": 1
  },
  "request_id": "202603101814589388372zNJ"
}
```

**Visitor Object Structure:**
```json
{
  "id": "<visitor_id>",
  "name": "<visitor_name>",
  "avatar": "https://avatars.wak.ie/.../{size}.jpg",
  "last_seen": "<timestamp>",
  "country": {"a2": "US", "title": "United States"},
  "is_online": false
}
```

### Chat/Messages Actions (Priority 3)

#### Get Chat List (Topics with chats)
```json
{
  "action": "chat.get_list",
  "content": {
    "direction": "desc",
    "limit": 20
  },
  "request_id": "chat.get_list_<uuid>",
  "type": "request"
}
```

#### Get Chat Messages for Topic (with pagination)
```json
{
  "action": "chat.get_list",
  "content": {
    "direction": "desc",
    "limit": 20,
    "last_id": "<last_message_id>"
  },
  "request_id": "chat.get_list_<uuid>",
  "type": "request"
}
```

**Notes:**
- Use `last_id` parameter to load older messages (scroll up in chat)
- Direction "desc" returns newest first
- Limit controls batch size (20 is standard)

#### Get Chat Suggestions
```json
{
  "action": "chat.get_suggestions",
  "content": {},
  "request_id": "chat.get_suggestions_<uuid>",
  "type": "request"
}
```

#### Chat Counter Updates (Real-time via bulk)
```json
{
  "action": "chat.counter.updated",
  "content": {
    "counter": 1
  },
  "request_id": "20260310181458895618Fvwh"
}
```

**Message Object Structure:**
```json
{
  "id": "<message_id>",
  "text": "<message_text>",
  "author_id": "<author_id>",
  "author_name": "<author_name>",
  "created": "<timestamp>",
  "topic_id": "<topic_id>"
}
```

### Interaction Actions

#### Send Like/Reaction
```json
{
  "action": "like.set",
  "content": {
    "content_id": "<topic_id>",
    "content_type": "topic",
    "reaction_type": "thumbs_up"
  },
  "request_id": "like.set_<uuid>",
  "type": "request"
}
```

**Available Reaction Types:**
- `thumbs_up` 👍
- `folded_hands` 🙏
- Custom reactions can be added dynamically

#### Send Comment
```json
{
  "action": "topic.comment.create",
  "content": {
    "topic_id": "<topic_id>",
    "text": "<comment_text>"
  },
  "request_id": "comment_<uuid>",
  "type": "request"
}
```

### User & Profile Actions

#### Get User Mentions
```json
{
  "action": "user.mention.get_list",
  "content": {},
  "request_id": "user.mention.get_list_<uuid>",
  "type": "request"
}
```

#### Update User Permissions
```json
{
  "action": "user.update_permissions",
  "content": {
    "push": true,
    "push_details": {
      "importance": -1000
    }
  },
  "request_id": "user.update_permissions_<uuid>",
  "type": "request"
}
```

#### Update Push Token
```json
{
  "action": "user.update_push_token",
  "content": {
    "token": "<firebase_push_token>"
  },
  "request_id": "user.update_push_token_<uuid>",
  "type": "request"
}
```

### Navigation & System Actions

#### Update Navigation Stack
```json
{
  "action": "navigation.update",
  "content": {
    "stack": ["feed"]
  },
  "request_id": "navigation.update_<uuid>",
  "type": "request"
}
```

#### Save Location
```json
{
  "action": "geo.save_location",
  "content": {
    "geolocation_access": false
  },
  "request_id": "geo.save_location_<uuid>",
  "type": "request"
}
```

#### Update AppsFlyer ID
```json
{
  "action": "appsflyer.update_id",
  "content": {
    "appsflyer_id": "<appsflyer_id>"
  },
  "request_id": "appsflyer.update_id_<uuid>",
  "type": "request"
}
```

#### Update Ads Identifier
```json
{
  "action": "ads.update_identifier",
  "content": {
    "identifier": "<advertising_id>",
    "is_tracking_enabled": true
  },
  "request_id": "ads.update_identifier_<uuid>",
  "type": "request"
}
```

### Moderation Actions

#### Get Moderation Reasons List
```json
{
  "action": "moderation.get_reasons_list",
  "content": {},
  "request_id": "moderation.get_reasons_list_<uuid>",
  "type": "request"
}
```

**Response includes moderation categories for:**
- comment
- username
- profile_avatar
- topic
- profile_bio
- profile_background
- club_chat_message

Each category has violation reasons like:
- `porno` - Pornography
- `sexually_suggestive` - Suggestive content
- `harassment` - Bullying/hate
- `wrong_language` - Language mismatch
- `spam` - Spam/advertising
- `privacy` - Privacy invasion
- `illegal` - Promoting illegal acts
- `provocative_content` - Provocative material

### Talk/Call Actions

#### Get Talk Request List
```json
{
  "action": "talk.request.get_list",
  "content": {},
  "request_id": "talk.request.get_list_<uuid>",
  "type": "request"
}
```

#### Get Attached Gift
```json
{
  "action": "talk.request.get_attached_gift",
  "content": {},
  "request_id": "talk.request.get_attached_gift_<uuid>",
  "type": "request"
}
```

#### Talk Request Counter Updated
```json
{
  "action": "talk.request.counter_updated",
  "content": {
    "is_exceeded": false,
    "is_call_available": false,
    "counter": 0,
    "user_id": "<user_id>",
    "title": "0"
  },
  "request_id": "20260310181458780456CVK4"
}
```

### Club Actions

#### Get Discovery Airs List
```json
{
  "action": "club.get_discovery_airs_list",
  "content": {
    "direction": "desc",
    "limit": 20
  },
  "request_id": "club.get_discovery_airs_list_<uuid>",
  "type": "request"
}
```

#### Get Unified Clubs List
```json
{
  "action": "club.get_unified_clubs_list",
  "content": {
    "direction": "desc",
    "limit": 20
  },
  "request_id": "club.get_unified_clubs_list_<uuid>",
  "type": "request"
}
```

#### Club Counter Updates
```json
{
  "action": "club.counter.updated",
  "content": {
    "counter": 0
  },
  "request_id": "20260310181458938758enqg"
}
```

#### Club Wave Updates
```json
{
  "action": "club.wave.updated",
  "content": {
    "is_wave": false
  },
  "request_id": "20260310181458938793uAdz"
}
```

### Activity Actions

#### Activity Counter Updated
```json
{
  "action": "activity.counter.updated",
  "content": {
    "counter": 0
  },
  "request_id": "20260310181458938686WxZm"
}
```

### Gift Actions

#### Get New Gift Counter
```json
{
  "action": "gift.new_counter.updated",
  "content": {
    "new_count": 0
  },
  "request_id": "2026031018145895044284qM"
}
```

### Rocket/Promotion Actions

#### Get Background List
```json
{
  "action": "rocket.get_background_list",
  "content": {},
  "request_id": "rocket.get_background_list_<uuid>",
  "type": "request"
}
```

---

## 🔄 Bulk Request/Response Pattern

The API uses a bulk pattern for real-time updates:

### Bulk Request Format
```json
{
  "bulk": [
    {
      "action": "visitor.counter.updated",
      "content": {...},
      "request_id": "<id>"
    },
    {
      "action": "chat.counter.updated", 
      "content": {...},
      "request_id": "<id>"
    }
  ],
  "request_id": "20260310181459118185o14L",
  "type": "bulk_request"
}
```

### Bulk Response Format
```json
{
  "bulk": [
    {
      "content": {},
      "ok": true,
      "request_id": "<id>",
      "type": "response"
    }
  ],
  "request_id": "20260310181459118185o14L",
  "type": "bulk_response"
}
```

---

## 📊 Data Structures

### Topic/Card Object
```json
{
  "id": "<topic_id>",
  "title": "<topic_title>",
  "text": "<topic_text>",
  "author": {
    "id": "<author_id>",
    "name": "<author_name>",
    "avatar": "https://avatars.wak.ie/.../{size}.jpg",
    "country": {"a2": "US", "title": "United States"},
    "age": 25,
    "gender": "male",
    "is_online": true
  },
  "likes": {
    "count": 42,
    "user_reaction": null
  },
  "comments": 15,
  "created": "2026-03-10T18:14:58Z",
  "language": "en",
  "type": "text"
}
```

### User Profile Object
```json
{
  "id": "<user_id>",
  "name": "<display_name>",
  "avatar": "https://avatars.wak.ie/.../{size}.jpg",
  "avatar_sizes": ["80", "304", "660"],
  "country": {"a2": "IN", "title": "India"},
  "age": 94,
  "gender": "male",
  "status": "offline",
  "is_bot": false,
  "is_banned": false,
  "is_private": false,
  "about": "",
  "birthday": "1931-12-17",
  "company_role": "",
  "expertise": "",
  "languages": [
    {
      "code": "hi",
      "title": "Hindi",
      "level": "native"
    }
  ],
  "stats": {
    "topics": 12302,
    "topics_answered": 6,
    "topics_requested": 12490,
    "faves": 19,
    "clubs": 2,
    "talks": 8
  },
  "rating": {
    "count": 6,
    "value": 0.0,
    "talks_to_rating": 0
  },
  "contacts": [
    {
      "type": "phone",
      "value": "+916394848987",
      "is_verified": true
    }
  ]
}
```

### Paid Features Object
```json
{
  "coins_balance": 0,
  "special_offer": {
    "status": "disabled",
    "features_keys": ["visitors", "filter", "profile_decor", "polls", "rollback", "swipes"]
  },
  "visitors": {
    "status": "payment_required",
    "features_keys": ["visitors", "profile_decor", "filter", "polls", "rollback", "swipes"]
  },
  "carousel_swipe": {
    "status": "enabled",
    "current_amount": 500,
    "maximum_amount": 500,
    "will_increase": 100,
    "increase_interval": 7200
  }
}
```

---

## 🎯 Implementation Priorities

### Priority 1: Feed Topics (All Types)
✅ **Actions:**
- `feed.carousel.get` - Main carousel feed
- `feed.get` - Secondary feed
- `feed.personal.get` - Personal feed
- `topic.get_list` - User's own topics
- `feed.carousel.next` / `feed.next` - Pagination
- Real-time: `topic.created`, `topic.removed`, `feed.carousel.counter.updated`

**Implementation:**
- Fetch 20 topics at a time
- Support infinite scroll with `next` actions
- Store all topics in local database
- Listen for real-time created/removed notifications

### Priority 2: Visitors & Images
✅ **Actions:**
- `visitor.get_list_v2` - Get detailed visitor list
- `visitor.counter.updated` - Real-time visitor updates
- REST API: `POST /api/visitor/preview` - Quick preview

**Implementation:**
- Poll visitor endpoint periodically
- Cache avatar images locally
- Display visitor count badge
- Show last N visitors with avatars

### Priority 3: Chat Messages
✅ **Actions:**
- `chat.get_list` - Get chat topics
- `chat.get_list` with `last_id` - Paginate messages
- `chat.counter.updated` - New message notifications

**Implementation:**
- Load 20 messages at a time
- Infinite scroll upward loads older messages
- Auto-scroll to bottom on new messages
- Group by topic_id

### Priority 4: Live Feed Updates
✅ **Actions:**
- Monitor bulk stream for `topic.created`
- Update counters in real-time
- Add new topics to UI immediately

**Implementation:**
- WebSocket listener thread
- Queue for incoming topics
- UI refresh timer (2 seconds)
- Deduplication by topic ID

---

## 🔧 Common Patterns

### Request ID Generation
Format: `<action>_<random_hex>`
Example: `feed.carousel.get_a3f8b2c1d4e5`

### Avatar URL Pattern
Base: `https://avatars.wak.ie/<hash>/{size}.jpg`
Sizes: `80`, `304`, `660`

### Timestamp Format
ISO 8601: `2026-03-10T18:14:58` (no microseconds)

### Topic ID Format
MongoDB ObjectId: 24-character hex string
Example: `608727316d0ef37b19794c8d`

---

## 🚨 Error Handling

### Authentication Errors
- Invalid token → `ok: false` with error message
- Timeout → No response within 5 seconds

### Rate Limiting
- Not explicitly observed in HAR files
- Recommend 1-2 second delays between requests

### Network Errors
- WebSocket disconnection → Reconnect with auth
- HTTP errors → Retry with exponential backoff

---

## 📝 Notes

1. **Multiple User Sessions:** This documentation combines data from different user tokens found in HAR files
2. **Avatar Placeholders:** Always replace `{size}` in avatar URLs with actual dimensions
3. **Bulk Responses:** Many real-time updates come bundled in bulk responses
4. **Keepalive:** WebSocket connection uses 30-second ping interval
5. **Device Fingerprint:** The device_meta contains unique identifiers that should be preserved per session

---

## 🎮 Future Enhancements

- Club management features
- Voice call initiation (talk requests)
- Gift sending system
- Profile customization (backgrounds, decorations)
- Advanced filtering (paid features)
- AI bot interactions
- Minigames and voice games

---

**End of Documentation**
