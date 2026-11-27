# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v18 — Complete 40-Unit Verbatim Book, Calibrated Native MP3s & Dark Obsidian Scenes)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `e94a38294a02ca45f34d2cb49bab0e70aefb3c48`
- **Scope (`v18`)**:
  - **All 40 Units Complete (`data/full_g1.js`..`data/full_g8.js`, Book pp. 8–121)**:
    - Added Groups 2–8 (`full_g2.js`–`full_g8.js`), bringing **all 40 units** to `fullBook: true`: **57 dialogues**, **480 synced turns**, **751 1-to-1 `{ fr, ar }` vocabulary items**, **299 `Manières de dire` expressions**, **58 `Grammaire` boxes**, and **270 book `Activités`** (+ 420 SRS cards and 165 base exercises).
    - **57 Native Human French MP3s** cut cleanly from Compilation 1–8 MP4s (`audio/u1_d1.mp3`–`u40_d1.mp3`), each calibrated via RMS speech analysis + direct listening for `introEnd` and monotonic `[start, end]` turn timestamps.
    - **58 Dark-Obsidian 16:9 JPG Scenes** (`800x450`): AI-generated dark editorial scenes on `u1_d1..u5_d2`, `u2_ex3`, `u6_d1`, `u11_d1..u15_d1`, `u16_d1..u20_d1` (21 images), and smooth-glow nocturnal editorial SVG renders on `u15_d2`, `u15_d3`, `u6_d2..u10_d1`, `u21_d1..u40_d1` (37 images) after `image-generator` hit HTTP 429 quota exhaustion.
    - Wired `full_g2.js?v=18`..`full_g8.js?v=18` into `index.html`, `sw.js` (`sousi-comm-a1-v18`), `app.js` (`?v=18`), and upgraded `tests/verify.mjs` to validate all 40 full-book units.

## Test results
- **Automated (`node --check` all 14 JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- **Live HTTP Rollout**: Verified `HTTP 200` (`READY at attempt=1`) on `communication/`, `app.js?v=18`, `styles.css?v=18`, `data/full_g2.js?v=18`..`full_g8.js?v=18`, sample assets (`u6_d1`, `u20_d1`, `u30_d1`, `u40_d1` MP3/JPG), and `/a1/`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Scenes generated after HTTP 429 quota exhaustion (`u6_d2..u10_d1`, `u15_d2..u15_d3`, `u21_d1..u40_d1`) use dark nocturnal editorial vector art (`800x450`, >40KB) and can optionally be upgraded to AI illustrations once `image-generator` quota resets.

## Next steps
- Enjoy studying any of the 40 complete units at `https://elsousypharmacy-create.github.io/Frensh/communication/`, or optionally upgrade Units 6–10 / 21–40 vector scenes to AI-generated art after quota reset if desired.
