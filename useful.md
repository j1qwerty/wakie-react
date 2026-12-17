# Useful notes & discovered issues

## Avatar / picture tracking feature

- **Tracking is centralized in `WakieDB`** via `_resolveAvatarUpdate`, `_recordAvatarVersion`, and `_touchAvatarVersion`. All user upsert paths (`upsertUser`, `upsertUserProfile`, `syncFaves`, and the `setUserFavorite` fallback insert) go through it, so picture changes are recorded for every seen user without relying on one feed path.
- **Per-user history is in `avatar_history`**: one row per distinct picture key per account/user, with `first_seen`, `last_seen`, `is_current`, download status (`pending`/`downloaded`/`failed`), local file path, and last error. Reverting to an older picture reuses the existing cached version instead of creating a duplicate history row.
- **Persistent keep-list is in `avatar_keep_users`**: not tied to accounts being re-marked. Keep list can be edited from Settings (add/search by all users, optional note, remove) or from a user's profile page.
- **Clear image data (`POST /clear_image_data`)**:
  - Deletes avatar history rows and cached files only for users not in the saved keep-list.
  - Preserves kept users, their history, and their cached files.
  - Records the cleared current picture key in `avatar_clear_state` for unkept users, so the same current picture is not immediately re-recorded or re-downloaded. A different/new picture key clears the suppression and resumes tracking.
  - Cleared users remain as baseline "tracked" users in the summary (with 0 saved versions) because their current `avatar_url` is still used to detect future changes.
- **Cached files** live under `back/avatars/<accountSlug>/<userId>/<avatarKey>.<ext>` (ignored by git). API responses expose them as `/api/avatar_files/...`; the frontend reaches them through the Vite `/api` proxy. The backend serves them directly at `/avatar_files/...`.
- **Avatar download worker** runs in the tracker only for the active account (every 2.5s, batches of 6 with concurrency 3), validates image MIME/size, writes atomically, and only updates `users.avatar_path` if the downloaded version still matches `users.avatar_key`. Downloads still in flight during a clear delete their own file if the history row disappears.
- **Optional env overrides for isolated testing**: `WAKIE_AVATAR_DIR` changes the cache directory for both `database.js` and `avatars.js`; `WakieDB` accepts a custom DB path in its constructor.
- **API additions**:
  - `GET /avatar_history` (summary + stats) and `GET /avatar_history?user_id=...` (per-user versions)
  - `GET /avatar_keep_list`
  - `POST /avatar_keep_list` (`user_id`, `keep`, optional `name`, `avatar_url`, `note`)
  - `POST /avatar_keep_list/update` (`user_id`, `note`)
  - `POST /clear_image_data`
- **UI additions**:
  - `Settings` page: image-data stats, clear-unkept-data confirmation/result, editable saved keep-list, tracked-users filter/list with history links and keep toggles.
  - User detail page: Picture history card with thumbnails, current/cached status, first/last seen times, preview modal, refresh, and keep toggle.

## Existing issues / observations found while working

- `users.avatar_path` already existed but was largely unused before this feature; it is now used for valid local cached avatar URLs and validated before display.
- `_run` saves the full SQLite export on every mutation; avatar internals mostly call raw `this.db.run` and save once in the public method to keep bulk operations from writing repeatedly.
- Many older topic/fave/chat/comment rows still store remote avatar URLs. Server responses now decorate those rows with the current local avatar from `users` where available, so old stored snapshots don't need a mass rewrite.
- `ImageModal`'s download helper previously sent all image URLs through `/download_image`; local `/api/avatar_files/...` URLs are now returned directly for same-origin download/preview.
- `_seedDefaultAccounts` previously force-overwrote the active account on every restart. It now seeds a default only when no active account is stored, so the selected active account (e.g. Account 2) persists.
- `back/src/database.js` still has some older mojibake comments in legacy sections from earlier encoding issues; functionality is unaffected.

## Open item / blocker seen during work

- `POST /connect` with Account 2 token `04b068...a1f3f` and UDID `062123a9-a0f2-3874-89a8-61ed044b7921` returned `error: auth_invalid` (`Invalid auth data.`) after backend restart, even though the active account/token persisted and cached avatar backfill/downloads worked. It may need a fresh Account 2 auth token to test live WebSocket picture-change detection; do not switch accounts without approval.

## Possible future ideas

- Single-user history clear (without clearing all unkept users).
- Background worker/job status panel (last run, processed/failed counts) in Settings.
- Account-scoped Settings labels/stats if multiple accounts have image data.
- Optional periodic cleanup of orphaned cache files not referenced by any `avatar_history` row (clear/delete paths already clean up their known files and account deletion removes the account cache directory).
