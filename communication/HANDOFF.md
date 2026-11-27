# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v5)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `9778c2e9b632a311bae6ec086dec740d7e8a0696`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v5)
- `communication/data/full_g1.js` — Unabridged Group 1 (Units 1–5, Book pp. 8–25) overriding `COMM_DATA.units[0..4]` with `fullBook: true`, multi-dialogue `dialogues[]`, `manieres[]`, `grammarBoxes[]`, `vocabBoxes[]`, `culturalNotes[]`, and numbered `activities[]` (`tf`, `fill`, `mcq_group`, `multi`, `order`, `open`).
- Modular pattern ready for `full_g2.js`..`full_g8.js`.
- `communication/app.js` + `styles.css` — Renders full-book units seamlessly in Stage 1 (multiple titled dialogues + play button), Stage 3 (Manières de dire / Grammaire / Vocabulaire with TTS), Stage 4 (Shadowing across all verbatim dialogue turns), Stage 5 (all interactive book *Activités* + French accent bar + instant scoring), and `الكتاب كامل` vs `ملخص` badges in `#units`.

## Test results
- `node --check` on all JS files + `node communication/tests/verify.mjs`: PASS (`40 units, 402 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live browser & mobile QA (`428×926`): 0 404s, 0 JS errors, no horizontal overflow across `#units`, `#unit/1/0`, `#unit/1/2`, `#unit/1/4`, `#unit/2/4`.

## Known issues
- Units 6–40 are currently summary-level (`ملخص`); Groups 2–8 need page-by-page transcription into `full_g2.js`..`full_g8.js`.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- Transcribe Group 2 (Units 6–10, PDF pages ~26–43) into `communication/data/full_g2.js` and add `<script defer src="./data/full_g2.js?v=6">` when ready.
