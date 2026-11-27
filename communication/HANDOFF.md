# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v6)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `d230e0e1c9f0a8cc139fcffbbc8a60154db01c6f`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v6)
- `communication/audio/u{1..5}_d{1..2}.mp3` — 9 native dialogue MP3 tracks (22.05 kHz mono, 64 kbps, 3.43 MB total) cut from `Compilation 1 Unité (1_5).mp4`.
- `communication/styles.css?v=6` & `communication/app.js?v=6` — Apple OLED dark Focus UI (`#08090C` ground, `#12141B` matte cards, `0.5px` dividers, frosted glass nav, Focus Mode hiding bottom nav inside `#unit/*`, One-Card-at-a-Time exercise deck with jump pills & Arabic toggle, persistent `Audio()` player singleton).
- `communication/data/full_g1.js?v=6` — Verbatim Units 1–5 with `audio` paths and `ar` translations across every exercise item.

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live browser QA (`428×926`): 0 404s, 0 JS errors, no horizontal overflow; all 9 functional checks across `#home`, `#units`, `#unit/1/0`..`#unit/1/4` passed.

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`) and audio splitting from the remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10) into `data/full_g2.js` and extract `u6_d1.mp3`..`u10_d*.mp3` from `Compilation 2 Unité (6 _10).mp4`.
