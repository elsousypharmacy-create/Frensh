# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v11)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `9bb17661f66196036af166367e2f11a71d6e83df`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v11)
- `communication/app.js?v=11`, `styles.css?v=11`, `index.html?v=11`, `sw.js` (`sousi-comm-a1-v11`) — Crystal-clear linear 4-step unit sequence (`1. الحوار` full readable dialogue + tap-to-play human clips → `2. الكروت` single-card focus deck uniting dialogue lines + `Manières de dire` Expressions → `3. الفعل` scheduled daily verb table + inline drill → `4. التمارين` unabridged book exercises), with `#notesModal` (`#openNotesBtn`) holding Grammar, Vocab, and Cultural Notes on demand.
- `communication/data/verbs.js?v=10` & `data/full_g1.js?v=9` & `data/pronunciation.js?v=10` — 40-day verb schedule, per-turn `[start, end]` human MP3 clips, and clean syllable breakdowns (`Ma | dame ?`).

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live HTTP check: `index.html`, `app.js?v=11`, `styles.css?v=11`, `/communication/`, and `/a1/` all returned `HTTP 200`.

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), dark 16:9 scenes, and native MP3 + turn-clip extraction from remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10) into `data/full_g2.js` with MP3s & turn clips from `Compilation 2 Unité (6 _10).mp4` and dark 16:9 scene JPEGs.
