# TODO (Temporary — delete once completed!)

> **Reminder:** Delete this `TODO.md` file once all items below are done and before merging the branch.

## 1. Valence Precision Slider (Frontend + Backend)
- [ ] Add a slider in `frontend/generar.html` / `frontend/scripts/generar.js` letting the user pick how strict or varied the mood match should be:
  - Discrete notches between **`0.03` (Preciso)** and **`0.15` (Variado)** (e.g., `0.03`, `0.06`, `0.10`, `0.15`).
- [ ] Send the chosen tolerance in `createPlaylist` (`POST /playlists`) and `rerollPlaylist` (`PUT /playlists/:id`) in `frontend/scripts/fetch.js`.
- [ ] Read and validate/clamp the parameter (default `0.03`) in `backend/playlist/router.js` and `backend/playlist/service.playlist.js`.
- [ ] Parameterize the valence range (`$4`) in `INSERT_PLAYLIST` and `REROLL_PLAYLIST` inside `backend/db/queries/playlistsQueries.js`.

## 2. Deezer 5s Retry for Failed / Expired Previews
- [ ] Keep it simple inside `completarDeezer` (`backend/playlist/service.playlist.js`):
  - Track songs where `getDeezerDetail` returned `null` (e.g., Deezer rate-limit errors when refreshing multiple expired playlists at once).
  - Wait `5000ms` (matches Deezer's 50 req / 5s quota window) and re-ping Deezer only for those failed songs, capped at 2–3 retry rounds so it self-heals without looping forever.

## 3. Cleanup
- [ ] Rebuild `moodsic_back` (`docker compose up -d --build backend`) and test on the site.
- [ ] **Delete `TODO.md`** once everything above is done.
