# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v17)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `04c7c117eaf13ad277d1dcaebbe4f8330cc30526`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v17)
- `communication/app.js?v=17`, `styles.css?v=17`, `index.html?v=17`, `sw.js` (`sousi-comm-a1-v17`) — Warm Obsidian `#000000`/`#111113` + Ivory `#f5f5f7` Apple aesthetic with `Cairo` typography (`15.5px/1.78`), unified `#0c0c0e`/`var(--card-2)` inputs & hairline `0.5px` borders, LTR `.audioScrub`/`.audioTime`, per-item `fill` checking + `Enter` submit + `lang="fr"` prompts, `.jumpChip.ok` & `.feedbackBox.ok/.bad`, `#review` completion flow (`reviewSessionDone`) + `frHtml` coloring + `shadowStatus`, clickable `.verbCell` audio, and immediate `showVideoModal` MP4 preview.
- `communication/data/full_g1.js?v=17` — 1-to-1 decomposed `vocabBoxes` (`arTitle` + individual `{ fr, ar }` entries), audited monotonic turn-level `[start, end]` human MP3 clips across all 9 Units 1–5 tracks, and `dlgIdx` scoping across all 5 textbook stages.

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live HTTP check: `communication/`, `app.js?v=17`, `styles.css?v=17`, and `/a1/` all returned `HTTP 200` (`READY at attempt=6`).

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), dark 16:9 scenes, and native MP3 + turn-clip extraction from remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10) into `data/full_g2.js` with MP3s & turn clips from `Compilation 2 Unité (6 _10).mp4` and dark 16:9 scene JPEGs.
