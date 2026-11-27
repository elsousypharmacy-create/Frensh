# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v12)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `e43525e2ce4dc52573941052e7b53edc310f49c9`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v12)
- `communication/app.js?v=12`, `styles.css?v=12`, `index.html?v=12`, `sw.js` (`sousi-comm-a1-v12`) — Exact 5-stage physical textbook sequence inside every unit: `الحوار` (full dialogue default + `كارت بكارت` toggle with `.a1Card` & native MP3 turn clips) → `القواعد` (`Grammaire` boxes) → `الكلمات` (`Vocabulaire` boxes) → `التعبيرات` (`Manières de dire` with SRS saving + `Remarque culturelle`) → `التمارين` (unabridged book `Activités`). Daily 40-day verbs remain cleanly on `#home`, `#units`, and `#verbs` without interrupting the lesson page.
- `communication/data/verbs.js?v=12` & `data/full_g1.js?v=12` & `data/pronunciation.js?v=12` — 40-day verb schedule, per-turn `[start, end]` human MP3 clips, and clean syllable breakdowns (`Ma | dame ?`).

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live HTTP check: `index.html`, `app.js?v=12`, `styles.css?v=12`, and `/a1/` all returned `HTTP 200`.

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), dark 16:9 scenes, and native MP3 + turn-clip extraction from remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10) into `data/full_g2.js` with MP3s & turn clips from `Compilation 2 Unité (6 _10).mp4` and dark 16:9 scene JPEGs.
