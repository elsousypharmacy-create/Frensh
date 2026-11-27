# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v13)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `c136b12edd7e4ee963a982157a8c843843c36b46`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v13)
- `communication/app.js?v=13`, `styles.css?v=13`, `index.html?v=13`, `sw.js` (`sousi-comm-a1-v13`) — Independent per-situation 5-stage sequence (`الحوار` 60fps synced karaoke chat with pinned audio bar + auto-scroll → `الكلمات` scoped `Vocabulaire` → `التعبيرات` scoped `Manières de dire` + `Remarque culturelle` → `القواعد` scoped `Grammaire` → `التمرين` scoped `Activités`), with `#review` keeping spaced-repetition flashcards + syllables + mic shadowing and `#verbs` keeping the 40-day conjugation schedule.
- `communication/data/full_g1.js?v=13` — Audited, monotonic turn-level `[start, end]` human MP3 clips across all 9 Units 1–5 tracks (`u1_d1.mp3`–`u5_d2.mp3`) plus `dlgIdx` scoping on every `grammarBoxes`, `vocabBoxes`, `manieres`, `culturalNotes`, and `activities` entry.

## Test results
- `node --check` + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live HTTP check: `index.html`, `app.js?v=13`, `styles.css?v=13`, `data/full_g1.js?v=13`, and `/a1/` all returned `HTTP 200`.

## Known issues
- Units 6–40 await verbatim transcription (`full_g2.js`..`full_g8.js`), dark 16:9 scenes, and native MP3 + turn-clip extraction from remaining Compilation MP4s.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10) into `data/full_g2.js` with MP3s & turn clips from `Compilation 2 Unité (6 _10).mp4` and dark 16:9 scene JPEGs.
