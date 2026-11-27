# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v15)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `ea99d773d2b3b387038940f52661ca7d96384f67`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v15)
- `communication/app.js?v=15`, `styles.css?v=15`, `index.html?v=15`, `sw.js` (`sousi-comm-a1-v15`) — Warm Obsidian + Ivory Apple aesthetic (`#000000` / `#111113` surfaces, `#f5f5f7` Ivory CTAs), restored `Cairo` font across Arabic and French (`15.5px/1.78`), spacious `.bookItem` layout with tappable individual French `.wordChipBtn` pills via `renderBookItem`, calm `.todayHero` Home + `.quickGrid`, airy 2-row lesson header (`.lessonPills` + underline `.stageTabs`), and smooth directional navigation transitions.
- `communication/data/full_g1.js?v=13` — Audited, monotonic turn-level `[start, end]` human MP3 clips across all 9 Units 1–5 tracks (`u1_d1.mp3`–`u5_d2.mp3`) plus `dlgIdx` scoping on every `grammarBoxes`, `vocabBoxes`, `manieres`, `culturalNotes`, and `activities` entry.

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live HTTP check: `index.html`, `app.js?v=15`, `styles.css?v=15`, and `/a1/` all returned `HTTP 200`.

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), dark 16:9 scenes, and native MP3 + turn-clip extraction from remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10) into `data/full_g2.js` with MP3s & turn clips from `Compilation 2 Unité (6 _10).mp4` and dark 16:9 scene JPEGs.
