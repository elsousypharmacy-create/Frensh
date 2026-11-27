# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v20 — Full-Bleed Portrait/Landscape Tablet Layout & Upcoming Units Home Section)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `69a4bcae0e351a904cfe497d59fb751634f81aca`
- **Scope (`v20`)**:
  - **Full-Bleed Tablet Layout (`styles.css?v=20`)**:
    - Expanded `--shell-max` from `520px` to `920px` (and `980px` at `>=1080px`) so portrait Android/iPad tablets (`~600–834px`) fill the viewport cleanly without narrow center-column margins.
    - Stretched `.topbar` and `.bottomNav` edge-to-edge (`width: 100%`) while centering inner content padding cleanly via `calc((100% - var(--shell-max)) / 2 + ...)`.
    - Lowered tablet breakpoint from `720px` to `@media (min-width: 580px)` so all portrait and landscape tablets receive scaled `18.5px` base body, taller cover (`220–300px`), 2-column lessons, 3-column verbs, and roomier cards.
  - **Balanced Tablet Home Screen (`app.js?v=20`, `styles.css?v=20`)**:
    - Added `.homeSecHead` + **«الوحدات التالية»** (next 3 upcoming units inside `.iosList`) below `.quickGrid`, eliminating empty lower whitespace on tall tablet screens.
  - Preserved all **40 complete full-book units** (`full_g1.js`..`full_g8.js`?v=20), 57 calibrated native MP3 tracks, 58 scene JPEGs, and `v19` font-size selector (`#fontSizeChips`).

## Test results
- **Automated (`node --check` all 14 JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- **Live HTTP Rollout**: Verified `HTTP 200` (`READY at attempt=11`) on `communication/`, `styles.css?v=20`, `app.js?v=20`, and `/a1/`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Scenes generated after HTTP 429 quota exhaustion (`u6_d2..u10_d1`, `u15_d2..u15_d3`, `u21_d1..u40_d1`) use dark nocturnal editorial vector art (`800x450`, >40KB) and can optionally be upgraded to AI illustrations once `image-generator` quota resets.

## Next steps
- Enjoy studying any of the 40 complete units at `https://elsousypharmacy-create.github.io/Frensh/communication/`, or optionally upgrade Units 6–10 / 21–40 vector scenes to AI-generated art after quota reset if desired.
