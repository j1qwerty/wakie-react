# Wakie WebSocket Actions Map (Traffic-Derived)

Source files: `har/wizdom.wakie.com - websocket messages.txt`, `har/websocket-HTTPToolkit_2026-03-10_23-57-v2.har`, `har/websocket-HTTPToolkit_2026-03-11_00-03-v2.har`.

## Priority flows

### 1) Live Feed + My Feed topics

#### Initial requests
- `feed.carousel.get` → live feed cards.
- `feed.get` with `{"is_history": true, "direction": "desc", "limit": 20}` → secondary feed stream.
- `feed.personal.get` with `{"direction": "desc", "limit": 20}` → "My feed".
- `topic.get_list` with `{"is_history": true, "direction": "desc", "limit": 20}` → own/profile topic list.

#### Pagination / next actions
- `feed.carousel.next` with `content_id` + `content_type: topic` (+ optional `reason: card_removed`) to fetch more cards.
- `feed.next` with `content_id` + `content_type: topic` to paginate non-carousel feed.
- `topic.get_list` with same params and a moving cursor (`last_id` when present in captures) to continue older topics.

#### Real-time topic changes (bulk stream)
- `topic.created`
- `topic.updated`
- `topic.removed`
- `feed.card.removed`
- `feed.carousel.counter.updated`

#### Returned topic shape (observed)
- `id` (topic id)
- `title` or `text`
- `created`
- `comments`
- `likes.count`
- `author.id`, `author.name`, `author.avatar`, `author.country`, `author.age`
- `language`, `voice_mode`, `rocket`, `is_boosted`

---

### 2) Visitors + avatars

#### Requests
- WebSocket: `visitor.get_list_v2`
  - Typical content: `{"is_reset_new_counter": true, "direction": "desc", "limit": 20}`
- REST preview: `POST /api/visitor/preview` (empty body, auth header required)

#### Real-time updates
- `visitor.counter.updated` (bulk) with:
  - `total`
  - `avatars` (array of `https://avatars.wak.ie/.../{size}.jpg`)
  - `counter`

#### Visitor payload shape
- `id`
- `name`
- `avatar`
- `country`
- `is_online`
- `last_seen`

---

### 3) Full chat history (including scroll up)

#### Requests
- `chat.get_list` for chat list / latest chunk.
- `chat.get_list` with `last_id` to fetch older messages (scroll-up pagination).

#### Real-time updates
- `chat.counter.updated`

#### Message shape
- `id`
- `text`
- `author_id` / author object
- `created`
- `topic_id`
- attachments/reactions fields may appear depending on message type.

---

## Important socket sequencing
1. `auth.login`
2. initial subscriptions & navigation actions (`navigation.update`, feed requests)
3. fetch one of feeds (`feed.carousel.get`, `feed.get`, or `feed.personal.get`)
4. for profile topics: `topic.get_list`
5. for chat history: `chat.get_list` repeatedly with `last_id`
6. listen continuously to `bulk_request` for live increments and created/removed events.

## Practical extraction strategy
- Keep a local dedupe set by `topic.id`, `visitor.id`, `message.id`.
- For avatars, replace `{size}` with `304` (or `80`/`660`) before download.
- Persist both request and response payloads to raw JSON for replay/debug.
- Track `request_id` correlation to map each response to the originating action.
