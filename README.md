# WakeUp — Wakie Tracker

Full-stack tracker for Wakie (wss://wizdom.wakie.com/ws): Node.js backend (WS client + Express API + SQLite) and React + Vite + Tailwind frontend.

## Run
```bash
npm run install:all   # installs back/ and front/ dependencies
npm start             # backend on :8765 + Vite dev server
```
Backend: `cd back && npm start` · Frontend: `cd front && npm run dev` (Vite proxies `/api` → :8765).
The backend loads/creates `back/wakie_tracker.db` (SQLite via sql.js) and an avatar cache in `back/avatars/`.

## What's inside
- **Discover**: swipe-style carousel (feed.carousel.load/next) + Let's talk requests.
- **Clubs**: live club browsing (unified list), club detail with rules/stats/owner + club group chats; join/leave via Wakie link.
- **Feeds**: live/personal/my/saved topics, post & delete (tombstoned locally), comments, replies, 6 reactions, bookmarks, keyword alerts, sort/date filters + saved filter presets.
- **Users**: directory + History tab (expandable cards, no profile visits needed), avatar/username/bio history, private notes & tags, watch feed (passive tracking), activity pattern ("usually active X–Y"), stealth mode.
- **Chats**: list + full history load (Load All + Stop), image gallery per chat, drafts, deleted/edited retention, copy actions.
- **Chats mechanics**: mark-read receipts + hide-thread (Wakie-side), plus block/unblock users from profiles; gifts card (received gifts + wishlist).
- **Session**: WS auto-reconnect with backoff, auth-expiry detection, session status pill.
- **Data**: JSON/CSV export, scheduled posts (+ JSON import), visitor archive, fave/unfave tracker, global offline search, storage breakdown, sync pause + rate-limit guard, failed-API log, edit own profile.
- **Developer**: WS traffic panel lives in Settings only.

## Docs
- FEATURES.md — feature inventory (core vs addons)
- WS_FINDINGS.md — live WS action research (Goal 4; updated as features are discovered)
- USER_PROFILES.md / FAVES.md / PROFILE.md / ACCOUNTS.md — data & protocol notes
- useful.md — avatar/history internals

## Git note
Commit while the backend is STOPPED (it holds wakie_tracker.db open and `git add .` will SIGBUS):
`pkill -f "node src/index.js" && git add . && git commit -m "…" && cd back && node src/index.js`
