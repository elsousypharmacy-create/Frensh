# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v19 — Eye-Friendly Typography, In-App Font Scale & Tablet/Desktop Layout)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `42e3fc86d4f7f135e606b3c7a4896116dd78be0b`
- **Scope (`v19`)**:
  - **Eye-Friendly Charcoal Palette & Scaled Reading Typography (`styles.css?v=19`, `app.js?v=19`, `index.html?v=19`)**:
    - Softened OLED black `#000000` to warm dark charcoal (`--bg: #0b0c0f`, `--card: #15171c`, `--card-2: #1e2128`, `--ink: #eceef2`, `--mut: #a3a8b4`, `--mut-2: #cdd2dc`) to eliminate harsh white-on-black eye strain while improving Arabic translation legibility.
    - Enlarged base and reading typography across dialogues, vocabulary rows, grammar/expression boxes, tabs, buttons, and exercises (`17px` base body, `19.5px` French bubbles, `16–16.5px` Arabic translations, scaled via `--fs`).
    - Added a persistent **حجم الخط** setting (`عادي` / `كبير` / `كبير جدًا` -> `html[data-font="md|lg|xl"]` synced via `applyPrefs()` + `#fontSizeChips`) inside `#settingsModal`.
  - **Tablet & Desktop Responsive Layout (`styles.css?v=19`)**:
    - Parameterized shell width with `--shell-max: 520px` (mobile), expanding to `780px` at `@media (min-width: 720px)` and `860px` at `@media (min-width: 1080px)` with larger scene heights, 2-column lesson links, 3-column verb grids, and roomier padding.
  - Preserved all **40 complete full-book units** (`full_g1.js`..`full_g8.js`?v=19), 57 calibrated native MP3 tracks, and 58 scene JPEGs.

## Test results
- **Automated (`node --check` all 14 JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- **Live HTTP Rollout**: Verified `HTTP 200` (`READY at attempt=10`) on `communication/`, `styles.css?v=19`, `app.js?v=19`, and `/a1/`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Scenes generated after HTTP 429 quota exhaustion (`u6_d2..u10_d1`, `u15_d2..u15_d3`, `u21_d1..u40_d1`) use dark nocturnal editorial vector art (`800x450`, >40KB) and can optionally be upgraded to AI illustrations once `image-generator` quota resets.

## Next steps
- Enjoy studying any of the 40 complete units at `https://elsousypharmacy-create.github.io/Frensh/communication/`, or optionally upgrade Units 6–10 / 21–40 vector scenes to AI-generated art after quota reset if desired.
