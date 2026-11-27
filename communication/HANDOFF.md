# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v10)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `6d9c5b1ef602d87de4e7fe7a0e646968e373d1c7`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v10)
- `communication/styles.css?v=10` & `communication/app.js?v=10` — Fixed `100dvh` mobile app-shell layout (`body.focus` & `body.reviewShell` lock `.focusHeader` / `.topbar` at top and `.a1CardFooter` / `.lessonFooter` / `.bottomNav` at bottom; `.a1CardBody` / `.focusScroll` scroll internally; `#verbs/:verbId` deep linking).
- `communication/data/verbs.js?v=10` — 23 A1 verbs + `dailySchedule` (40 days), `forDay(day)`, and `daysForVerb(id)`.
- `communication/data/pronunciation.js?v=10` — `syllables()` updated to keep standalone punctuation cleanly attached (`Ma | dame ?`).
- `communication/index.html?v=10`, `sw.js` (`sousi-comm-a1-v10`), `tests/verify.mjs` — Updated `?v=10` cache busting & automated assertions.

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live HTTP check: `index.html`, `app.js?v=10`, `styles.css?v=10`, `data/verbs.js?v=10` returned `HTTP 200`. Live browser QA skipped due to unavailable local `DevToolsActivePort`.

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), dark 16:9 scenes, and native MP3 + turn-clip extraction from remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Verify visually on mobile Safari, then transcribe Group 2 (Units 6–10) into `data/full_g2.js` with MP3s & turn clips from `Compilation 2 Unité (6 _10).mp4`.
