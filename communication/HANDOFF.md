# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `a37cfbff5e11a3e9698376b7c0dbd1b79f3e8ff1` (initial deployment commit: `cc470c1722af322d504f4d90cc384b0db9066bad`)
- **Restrictions upheld**: Zero modifications or deletions outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings left untouched. No force push used; no API keys committed.

## Architecture
- `communication/index.html` — Mobile-first RTL/LTR PWA shell (`./manifest.json`, `./styles.css`, `./icon.svg`).
- `communication/styles.css` — Dark Pas de Sousi theme (`#18181b` / `#242426`, `#dfc197` gold, `#a2dfc5` mint, `#f48b94` silent letters, `#7cc4fa` nasal vowels), verified at `428×926` iPhone 12 Pro Max width.
- `communication/app.js` — Hash router (`#home`, `#units`, `#unit/<id>/<stage>`, `#review`, `#book`), 10/20/40-day sprint planner, 5-step lesson runner, Web Speech French TTS (`0.75×`/`0.9×`/`1.0×`), `MediaRecorder` Shadowing studio, auto-graded MCQ & word-order exercises, SM-like SRS (`[0,1,3,7,16,35,80]` days), `localStorage` key `sousi_comm_a1_v2`, JSON export/import, and `IndexedDB` (`sousi-comm-pdf-v1`) local PDF viewer.
- `communication/data/units.js` — All 40 units across 8 chapters (`COMM_DATA`), 400 bilingual cards, 165 exercises, 8 YouTube compilation video IDs.
- `communication/data/pronunciation.js` — 445 exact phonetic entries (`COMM_PRON`) + safe HTML-escaping French phonetic fallback.
- `communication/manifest.json` & `communication/sw.js` — PWA manifest and network-first Service Worker (`sousi-comm-a1-v3`) strictly scoped to `./` (`/Frensh/communication/`).
- `communication/tests/verify.mjs` — Node.js verification suite.

## Test results
- `node --check` passed on `app.js`, `sw.js`, `data/units.js`, `data/pronunciation.js`.
- `node communication/tests/verify.mjs`: PASS (`40 units, 400 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live browser QA at `https://elsousypharmacy-create.github.io/Frensh/communication/` (`428×926` viewport):
  - 0 HTTP 404 errors, 0 JS console/page errors, no horizontal overflow.
  - Verified pace switching, 40-unit search/filter, Unit 1 dialogue bubbles + TTS + YouTube embed, flashcards + SRS grading, grammar notes, Shadowing microphone recording & playback, MCQ + word-order grading, unit completion, Review tab, and refresh persistence.
  - Verified `https://elsousypharmacy-create.github.io/Frensh/a1/` returns HTTP 200 and loads cleanly.

## Known issues
- Existing `/a1/` app has a pre-existing runtime console error (`Uncaught ReferenceError: dayIdx is not defined` at `a1/:2033`), left untouched per project restrictions.
- First-time users on `#book` must pick their local PDF copy once to view original book pages inside the app.
- Audio playback uses browser Web Speech API (`fr-FR`) + YouTube embeds; on iOS/mobile devices, TTS voices depend on OS French voice availability and audio requires a tap gesture.

## Next steps
- Link `Communication_progressive_A1_Livre_compressed.pdf` once in `#book` on your device.
- Optionally add cache-busting query params to asset URLs in `index.html` before future updates, and expand Units 6–40 with custom multi-speaker dialogues if needed.
