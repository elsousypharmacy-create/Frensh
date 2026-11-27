# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v23 — Native Seance Viewer with Safe-Area Header, Clean Arabic Titles, `i` Tips & Intro Slide)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `e174e5b6d33ced752591279115cba4c746ef73c0`
- **Scope (`v23`)**:
  - **Native DOM Seance Viewer (`app.js?v=23`, `styles.css?v=23`, `index.html?v=23`, `sw.js`)**:
    - Replaced `<iframe>` viewer with a native DOM séance parser/renderer (`loadSeanceContent()`, `renderSeanceViewer()`, `playSeanceAudio()`), eliminating iOS notch/status-bar header overlap via native `env(safe-area-inset-top)`.
    - Replaced mixed-direction topbar labels with clean Arabic subtitles (`الحصة N · التاريخ`), moved slide counters into `.seanceBotNav` (`الفهرس · X/Y`), and wrapped RTL counters (`0 / 2`) in `.icoNum` (`direction: ltr; unicode-bidi: isolate;`) to fix digit reversal.
    - Collapsed inline amber `.tag` annotations into compact **`i`** buttons (`.seanceInfoBtn` / `.seanceTip`) inside `.rw` rows that expand/collapse on tap without interrupting audio or scrolling.
    - Generated a dedicated interactive **Intro Slide (`مقدمة الحصة`)** per séance featuring **هدف الحصة** (goal text moved cleanly off Slide 1), **طريقة الاستعمال** (listening, `i` tips, navigation), clickable **محاور الحصة** roadmap, and **ابدأ الحصة** CTA. Zero edits made inside `/seances/`.
  - Preserved all **40 complete full-book units**, **35 / 58 Gemini AI scene illustrations** (23 vector scenes pending ~4h57m `HTTP 429` quota reset), scrollable Stage 4 exercises (`v21`), and phone/tablet responsive balance.

## Test results
- **Automated (`node --check` all 14 JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- **Live HTTP Rollout**: Verified `READY at attempt=8 communication=200 styles=200 app=200 seances=200 a1=200`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) can be regenerated with `image-generator` once the ~4h57m `HTTP 429` quota cooldown resets.

## Next steps
- Study all 40 *Communication Progressive* units and «حصص A1» together at `https://elsousypharmacy-create.github.io/Frensh/communication/`, and optionally regenerate the final 23 scenes (`u23_d1`, `u24_d1`–`u40_d1`) once Gemini image quota resets.
