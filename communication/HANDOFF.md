# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v9)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `3bcbed99516e9c1efa74f091a869c789988100bd` (v9 core: `a8fc880628e6074304b477031275533b8d92aaca`)
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v9)
- `communication/audio/u{1..5}_d{1..2}.mp3` — 9 full unclipped native MP3 tracks extracted from `Compilation 1 Unité (1_5).mp4`.
- `communication/data/full_g1.js?v=9` — Verbatim Units 1–5 with `introEnd`, per-turn `clip: [start, end]` timestamps, `image` scenes, and full Arabic translations across all dialogues, grammar, vocab, and exercises.
- `communication/data/pronunciation.js?v=9` — Annotated & heuristic French pronunciation highlighter plus `COMM_PRON.syllables()` generating `Mer | ci | ...` syllable bars with blue nasals and strikethrough muted silent letters.
- `communication/data/verbs.js?v=9` — 23 A1 verbs (`-er`, 16 essential irregulars, `Futur proche`, `Passé composé`) powering `#verbs` conjugation tables and quick drills.
- `communication/img/*.jpg` — 10 custom `800×450` dark-matched Parisian scenes & `u2_ex3` 1–6 dark-slate grid.
- `communication/index.html?v=9`, `styles.css?v=9`, `app.js?v=9`, `sw.js` (`sousi-comm-a1-v9`) — Full-height `.a1Card` Single-Card Focus UI (`الانترو` + turn cards + 5-button circular action dock + native MP3 clip engine + SRS integration + 40-day default plan + `#verbs` tab replacing `#book`).

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live browser QA (`428×926`): 0 HTTP >= 400 errors, 0 JS errors, max `428px` width; verified `#home`, `#verbs` tables & quick drill, `#unit/1/0` (`الانترو` + full `u1_d1.mp3` + `#videoModal` + Card 1/2 `.syllableBar` + 5-button dock + LTR punctuation), `#unit/1/1`, `#unit/1/2`, and `#unit/2/2` Ex 3 (`u2_ex3.jpg?v=9`).

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), dark 16:9 scenes, and native MP3 + turn-clip extraction from remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Begin Group 2 (Units 6–10): transcribe `data/full_g2.js` from PDF pages 26–43, extract `u6_d*.mp3`..`u10_d*.mp3` + turn `clip` arrays from `Compilation 2 Unité (6 _10).mp4`, and generate dark 16:9 scene JPEGs.
