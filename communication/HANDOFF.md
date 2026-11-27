# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v16)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `11e44cbe437b627f65063a401ffb61b1ba2445a5`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v16)
- `communication/app.js?v=16`, `styles.css?v=16`, `index.html?v=16`, `sw.js` (`sousi-comm-a1-v16`) — Warm Obsidian + Ivory Apple aesthetic with `Cairo` typography (`15.5px/1.78`), 1-to-1 side-by-side paired `.vocabRow` dictionary layout in Stage 1 (`الكلمات`) grouped by Arabic/French category, `.wordChips` for grouped grammar lists via `renderBookItem`, calm `.todayHero` Home + `.quickGrid`, airy 2-row lesson header (`.lessonPills` + underline `.stageTabs`), and smooth directional navigation transitions.
- `communication/data/full_g1.js?v=16` — 1-to-1 decomposed `vocabBoxes` (`arTitle` + individual `{ fr, ar }` entries), audited monotonic turn-level `[start, end]` human MP3 clips across all 9 Units 1–5 tracks, and `dlgIdx` scoping across all 5 textbook stages.

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live HTTP check: `index.html`, `app.js?v=16`, `styles.css?v=16`, `data/full_g1.js?v=16`, and `/a1/` all returned `HTTP 200`.

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), dark 16:9 scenes, and native MP3 + turn-clip extraction from remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10) into `data/full_g2.js` with MP3s & turn clips from `Compilation 2 Unité (6 _10).mp4` and dark 16:9 scene JPEGs.
