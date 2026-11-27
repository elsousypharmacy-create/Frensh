# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v19)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `42e3fc86d4f7f135e606b3c7a4896116dd78be0b`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v19)
- `communication/app.js?v=19`, `styles.css?v=19`, `index.html?v=19`, `sw.js` (`sousi-comm-a1-v19`) — Softer charcoal `#0b0c0f`/`#15171c` Apple UI with enlarged scaled `Cairo` typography (`--fs` controlled via Settings -> حجم الخط: عادي / كبير / كبير جدًا) and responsive tablet/desktop breakpoints (`--shell-max` `520px` -> `780px` at `>=720px` -> `860px` at `>=1080px`).
- `communication/data/full_g1.js`..`full_g8.js` — All **40 textbook units** (`pp. 8–121`) transcribed verbatim with `57` synced dialogues (`480` calibrated turns), `751` 1-to-1 `{ fr, ar }` vocabulary pairs, `299` `Manières de dire`, `58` `Grammaire` boxes, `270` `Activités`, `57` native human MP3 tracks (`audio/u1_d1..u40_d1.mp3`), and `58` `800x450` dark-obsidian scene JPGs (`21` AI-generated + `37` nocturnal editorial vector renders).

## Test results
- `node --check` (all 14 JS files) + `node communication/tests/verify.mjs`: `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- Live HTTP check: `communication/`, `styles.css?v=19`, `app.js?v=19`, and `/a1/` all returned `HTTP 200` (`READY at attempt=10`).

## Known issues
- Scenes created after `image-generator` HTTP 429 quota exhaustion (`u6_d2..u10_d1`, `u15_d2..u15_d3`, `u21_d1..u40_d1`) use dark editorial vector art and can be optionally regenerated as AI illustrations once quota resets.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- App covers 100% of the 40-unit *Communication Progressive A1* coursebook; optional future enhancement: upgrade vector scenes in Units 6–10 & 21–40 to AI art or run mobile Playwright QA on `v18`.
