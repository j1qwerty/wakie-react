# USEFUL FINDINGS — WakeUp (frida/temp)

## Critical / fixed this session
| ID | Priority | Finding | Status |
| --- | --- | --- | --- |
| F1 | High | **git add . crashes with SIGBUS while the backend has `back/wakie_tracker.db` open** (backend rewrites it constantly via sql.js). Fixed procedure: `pkill -f "node src/index.js"` → `git add . && git commit` → restart backend → `POST /connect`. Documented in TASK_TRACKER. | Fixed (procedure) |
| F2 | High | `Sidebar.jsx` existed but was never imported by `Layout` — every feature was crammed into the Header nav row ("features are scattered" complaint). | Fixed: Sidebar enabled (lg+) with grouped nav (Social / Activity / Data & app); Header nav now mobile-only. |
| F3 | High | WS raw traffic panel was rendered globally on every page (`Layout` → `TrafficPanel`), cluttering the social UI. | Fixed: moved into Settings → "Developer: WebSocket traffic" card. |
| F4 | Medium | No auto-reconnect: any WS drop left the app Offline until manual reconnect. | Fixed: exponential-backoff auto-reconnect + session pill (#32), live-tested. |
| F5 | Medium | apiRequest had no throttle; "Load All" loops could hammer Wakie. | Fixed: serialized sends with configurable min interval (#25) + failed-API log. |

## Confirmed issues / risks
| ID | Priority | Finding | Recommendation |
| --- | --- | --- | --- |
| R1 | High | Account 2 token (`04b068…`) previously returned `auth_invalid`; only the primary account is usable for live tests. | Keep multi-account UI, but validate tokens on connect. |
| R2 | Medium | ChatDetailPage is read-only (no message sending yet) — #14 needs `chat.message.create` confirmation (see WS_FINDINGS). | Re-probe with real chat_id next session. |
| R3 | Medium | Activity heatmap shifts UTC hours to viewer tz; whole-hour timezones only. | Acceptable; document. |
| R4 | Low | `back/src/database.js` has legacy mojibake comments in older sections (pre-existing). | Cosmetic cleanup later. |
| R5 | Low | `moderation.get_reasons_list` timed out on one probe while connected — response may be slow or intermittent; the app's own /moderation/reasons path worked historically. | Re-verify when implementing #17 reporting UI. |

## Improvements made this session (summary)
- #29 Quick-Copy, #28 Drafts auto-save, #30 Scroll/Jump buttons, #31 Storage breakdown,
  #32 Session indicator + auto-reconnect, #35 Activity pattern, #36 Filter presets,
  #25 Sync pause + rate-limit guard + failed-API log, #26 Edit own profile (name/about).
- UI shell: WakeUp branding, grouped Sidebar (desktop), compact Header, traffic panel isolated in Settings.

## Session 2 additions
| ID | Priority | Finding | Status |
| --- | --- | --- | --- |
| F6 | High | WS action discovery by name-guessing mostly returns action_404; the REAL names came from the captured traffic files (msg/, ws/). | Method documented in WS_FINDINGS.md |
| F7 | Medium | club/gift WS actions take 20-40s to respond — endpoints use 45s timeout + in-memory cache (5 min clubs/gifts, 2 min carousel). | Implemented |
| F8 | Medium | Parallel ws_probe bursts cause flaky timeouts; unknown actions 404 fast. Probe sequentially with real IDs. | Method note |
| F9 | Medium | No chat-send WS action exists under any probed name (chat.message.create/send/new, chat.send, message.create all 404) — message sending is likely HTTP-based or undocumented. Chat send + fave requests list remain open. | Open |
| F10 | Low | Backend event loop stalls for seconds when sql.js writes the 23 MB DB during background polls — /health can time out briefly. | Known risk; DB compaction/export could help |

## Session 3 additions (wrap-up run)
| ID | Priority | Finding | Status |
| --- | --- | --- | --- |
| F11 | High | **Complaint payload schema confirmed live**: all complaint actions (`topic.complaint`, `topic.comment.complaint`, `user.complaint`, `club.chat.complaint`) only accept `reason:"other"` — violate-list names (`spam`, `violate`, `porno`…) return `reason_bad_value`. `user.complaint` also requires `content_type` (`username`/`profile_bio`/`profile_avatar`); `club.chat.complaint` requires `message_id`. The category text goes in the `text` field. | Verified & wired |
| F12 | High | `activity.mark_read` takes exactly ONE id per call (`{id}`); arrays → `id_bad_type`. Mark-all-read loops unread ids locally with rate-limit-friendly sequential calls. | Implemented |
| F13 | High | **`/users` rendered 3314 UserCards at once (3.6 MB JSON) and wedged the browser tab.** Same pattern on Faves (839 cards). Fixed with incremental rendering (60 + Load more) + memoized TopicCard/MessageBubble. | Fixed |
| F14 | Medium | Wakie WS drops every 30–60s with code 1000 (duplicate connection from another client) — auto-reconnect recovers it, but live probes must retry around drops. | Known |
| F15 | Low | Avatar upload has no WS action (not implementable client-side); profile name/bio/privacy edit via `user.update` works. | Documented |

## Final verification summary (Session 3)
- All 17 routes render without errors (headless browser walk).
- Mark-all-read, blocked-users fetch, hidden-users flow, Send Gift modal verified in-browser.
- `vite build` clean after every change.
