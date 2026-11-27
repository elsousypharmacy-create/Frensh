# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v21 — Scrollable Exercise Cards & Balanced Phone vs Tablet Responsive Sizing)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `c997ba9adb3d3dfcf2b740b5d1b402f9813a8fa4`
- **Scope (`v21`)**:
  - **Scrollable Grouped Exercises (`app.js?v=21`, `styles.css?v=21`)**:
    - Replaced one-card-at-a-time pagination in Stage 4 (`التمرين`) with vertical scrollable `.actStream` / `.actCard` cards grouped by textbook activity (`renderScrollActivityCard()` + `renderLegacyExercisesScroll()`).
    - Converted top jump chips (`[data-scroll-act]`) into smooth in-container anchors scrolling cleanly to `#act-<id>`, preserved `.focusScroll.scrollTop` across `sameRoute` re-renders (`prevFocusScroll`) so answers never jump scroll position, added batch fill grading (`checkFillAll()`, `[data-fill-check-all]`, `[data-fill-reveal-all]`), smart Enter-to-next-input focus, and card-scoped `.accentBar` insertion.
  - **Phone vs Tablet Responsive Balance (`styles.css?v=21`)**:
    - Restored sleek, uncrowded base mobile typography/spacing for phones (`< 580px`: `15.5px` base body, `21px` h1, `144px` hero cover, `46px` exercise controls, compact book/vocab/dialogue spacing) while preserving the charcoal eye-friendly palette and `--fs` font selector (`#fontSizeChips`).
    - Kept full-bleed `--shell-max: 920px` (`980px` at `>= 1080px`) and generous `@media (min-width: 580px)` tablet overrides scaled across home, lessons, scrollable exercises, and modals.
  - Preserved all **40 complete full-book units** (`full_g1.js`..`full_g8.js`?v=21), 57 calibrated native MP3 tracks, and 58 scene JPEGs.

## Test results
- **Automated (`node --check` all 14 JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- **Live HTTP Rollout**: Verified `HTTP 200` (`READY at attempt=6 communication=200 styles=200 app=200 a1=200`) on `communication/`, `styles.css?v=21`, `app.js?v=21`, and `/a1/`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Scenes generated after HTTP 429 quota exhaustion (`u6_d2..u10_d1`, `u15_d2..u15_d3`, `u21_d1..u40_d1`) use dark nocturnal editorial vector art (`800x450`, >40KB) and can optionally be upgraded to AI illustrations once `image-generator` quota resets.

## Next steps
- Enjoy studying any of the 40 complete units at `https://elsousypharmacy-create.github.io/Frensh/communication/`, or optionally upgrade Units 6–10 / 21–40 vector scenes to AI-generated art after quota reset if desired.
