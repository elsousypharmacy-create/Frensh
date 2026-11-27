# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v7)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `f6877738a7a9e8993911a620f0b535e2bf15b5a2`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v7)
- `communication/img/` — 10 textbook illustrations (`u1_d1.jpg`, `u1_d2.jpg`, `u2_d1.jpg`, `u2_d2.jpg`, `u2_ex3.jpg`, `u3_d1.jpg`, `u4_d1.jpg`, `u4_d2.jpg`, `u5_d1.jpg`, `u5_d2.jpg`) extracted cleanly at 200 DPI from the textbook PDF (with watercolor/ink-matched illustrations for `u4_d1.jpg` & `u5_d1.jpg`).
- `communication/audio/u{1..5}_d{1..2}.mp3` — 9 native dialogue MP3 tracks (22.05 kHz mono, 64 kbps, 3.43 MB total) cut from `Compilation 1 Unité (1_5).mp4`.
- `communication/styles.css?v=7` & `communication/app.js?v=7` — Decluttered Apple OLED Focus UI (`body.focus` hides `.topbar` & `.tabbar`, single-row `.nativeAudioBar`, `.ctrlStrip`, on-demand `#videoModal`, `.sceneImg`, and Stage 3 `.lessonBanner`).
- `communication/data/full_g1.js?v=7` — Verbatim Units 1–5 with `image` scenes, `audio` paths, and `ar` translations across every exercise item.
- `communication/sw.js` — Service worker `sousi-comm-a1-v7` strictly scoped to `./` precaching `?v=7` assets.

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live browser QA (`428×926`): 0 HTTP >= 400 errors, 0 JS errors, `428px` max width (zero horizontal overflow); verified Unit 1 Stage 1 (`#unit/1/0`), Unit 1 Stage 3 (`#unit/1/2`), Unit 2 Stage 5 (`#unit/2/4` Ex 3), single-row audio bar (`#nativePlayBtn`, `#nativeSpeedBtn`), `#videoModal`, and all rendered scene images.

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), textbook scene crops (`img/`), and audio splitting from the remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10) into `data/full_g2.js`, add Unit 6–10 scene crops to `communication/img/`, and extract `u6_d1.mp3`..`u10_d*.mp3` from `Compilation 2 Unité (6 _10).mp4`.
