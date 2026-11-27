# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v18)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `e94a38294a02ca45f34d2cb49bab0e70aefb3c48`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v18)
- `communication/app.js?v=18`, `styles.css?v=18`, `index.html?v=18`, `sw.js` (`sousi-comm-a1-v18`) — Warm Obsidian `#000000`/`#111113` + Ivory `#f5f5f7` Apple aesthetic with `Cairo` typography, loading all 8 full-book modules (`full_g1.js`..`full_g8.js`).
- `communication/data/full_g1.js`..`full_g8.js` — All **40 textbook units** (`pp. 8–121`) transcribed verbatim with `57` synced dialogues (`480` calibrated turns), `751` 1-to-1 `{ fr, ar }` vocabulary pairs, `299` `Manières de dire`, `58` `Grammaire` boxes, `270` `Activités`, `57` native human MP3 tracks (`audio/u1_d1..u40_d1.mp3`), and `58` `800x450` dark-obsidian scene JPGs (`21` AI-generated + `37` nocturnal editorial vector renders).

## Test results
- `node --check` (all 14 JS files) + `node communication/tests/verify.mjs`: `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- Live HTTP check: `communication/`, `app.js?v=18`, `styles.css?v=18`, `data/full_g2.js?v=18`..`full_g8.js?v=18`, sample MP3/JPG assets (`u6_d1`, `u20_d1`, `u30_d1`, `u40_d1`), and `/a1/` all returned `HTTP 200` (`READY at attempt=1`).

## Known issues
- Scenes created after `image-generator` HTTP 429 quota exhaustion (`u6_d2..u10_d1`, `u15_d2..u15_d3`, `u21_d1..u40_d1`) use dark editorial vector art and can be optionally regenerated as AI illustrations once quota resets.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- App covers 100% of the 40-unit *Communication Progressive A1* coursebook; optional future enhancement: upgrade vector scenes in Units 6–10 & 21–40 to AI art or run mobile Playwright QA on `v18`.
