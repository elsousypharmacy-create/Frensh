# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v8)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `4e15e8aeab837e2297ad3f299135ed9a45285a70`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v8)
- `communication/img/*.jpg` — 10 custom `800×450` 16:9 dark-matched Parisian editorial scenes & `u2_ex3` 1–6 studio grid generated via Google's Imagen/Gemini image engine.
- `communication/audio/u{1..5}_d{1..2}.mp3` — 9 native dialogue MP3 tracks (22.05 kHz mono, 64 kbps, 3.43 MB total) cut from `Compilation 1 Unité (1_5).mp4`.
- `communication/index.html?v=8`, `styles.css?v=8`, `app.js?v=8` — Apple OLED dark Focus UI with unified monochrome inline SVG icon set (`ICONS`/`ico()`), tinted `.iosRowIcon`, `.doneEmblem`, `.icoNum` LTR isolation, edge-to-edge `.sceneImg` / `.sceneImg.gridImg` / `.lessonHeroImg`, Focus Mode hiding `.topbar` & `.bottomNav` inside `#unit/*`, and on-demand `#videoModal`.
- `communication/sw.js` — Service worker `sousi-comm-a1-v8` strictly scoped to `./` precaching `?v=8` assets.
- `communication/tests/verify.mjs` — Validates 40 units, G1 audio + > 10 KB `img/*.jpg`, `?v=8` refs, SW/manifest scope, XSS escaping, secrets, and zero raw UI emojis in `index.html` & `app.js`.

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live browser QA (`428×926`): 0 HTTP >= 400 errors, 0 JS errors, `428px` max width (zero horizontal overflow); verified `#home`, `#unit/1/0`, `#unit/1/2`, `#unit/2/4` Ex 3, minimal SVG icons, LTR speed/rewind badges, `#videoModal`, and dark-matched scene photos.

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), scene generation (`img/`), and audio splitting from remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10) into `data/full_g2.js`, generate matching Unit 6–10 16:9 dark scenes in `communication/img/`, and extract `u6_d1.mp3`..`u10_d*.mp3` from `Compilation 2 Unité (6 _10).mp4`.
