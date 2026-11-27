# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v22 — Integrated & Upgraded «حصص A1» Tab + 13 New Gemini Scenes)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `01c9528f469b91e8ec7c6a14e158cc351d534638`
- **Scope (`v22`)**:
  - **«حصص A1» Dynamic Integration & Visual Overhaul (`index.html?v=22`, `styles.css?v=22`, `app.js?v=22`, `sw.js`)**:
    - Added a 5th bottom-nav tab (`href="#seances"`) and a `.seanceBanner` shortcut card on Home (`درسك اليوم`), plus automatic live discovery from `../seances/index.html` (`loadSeancesIndex()`) so new séances (`seance-3.html`+) appear automatically without editing code.
    - Shared `localStorage['a1-done']` synchronization (`getSeanceDoneMap()` / `toggleSeanceDone()`) between `#seances`, the Home banner, `../seances/index.html`, and the embedded séance topbar pill.
    - Embedded full-screen `.seanceFrame` viewer (`renderSeanceViewer()`, `enhanceSeanceIframe()`) that skins the HTML séances at load with obsidian frosted glass `.pl` controls, clean obsidian `.c` cards, hidden distracting icons, in-app back navigation (`#seances`), synced `--fs` font scale (`#fontSizeChips`), and `< 580px` / `>= 580px` phone & tablet typography. Zero edits made inside `/seances/`.
  - **13 New Gemini AI Scene Illustrations (`800x450` JPEG, 57–95 KB)**:
    - Regenerated `u6_d2.jpg`, `u7_d1.jpg`, `u8_d1.jpg`, `u8_d2.jpg`, `u9_d1.jpg`, `u9_d2.jpg`, `u9_d3.jpg`, `u10_d1.jpg`, `u15_d2.jpg`, `u15_d3.jpg`, `u21_d1.jpg`, `u22_d1.jpg`, and `u23_d2.jpg` (`13` upgraded -> now **35 / 58** scenes AI-illustrated; remaining 23 hit Gemini `HTTP 429` ~4h57m cooldown).
  - Preserved all **40 complete full-book units** (`full_g1.js`..`full_g8.js`?v=22), 57 calibrated native MP3 tracks, scrollable Stage 4 exercises, and v21 phone/tablet balance.

## Test results
- **Automated (`node --check` all 14 JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- **Live HTTP Rollout**: Verified `READY at attempt=1 communication=200 styles=200 app=200 seances=200 a1=200`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) can be regenerated with `image-generator` once the ~4h57m `HTTP 429` quota cooldown resets.

## Next steps
- Study all 40 *Communication Progressive* units and «حصص A1» together at `https://elsousypharmacy-create.github.io/Frensh/communication/`, and optionally regenerate the final 23 scenes (`u23_d1`, `u24_d1`–`u40_d1`) once Gemini image quota resets.
