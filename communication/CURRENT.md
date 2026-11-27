# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v10 — Fixed Mobile Viewport App-Shell & 40-Day Integrated Verb Schedule)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `6d9c5b1ef602d87de4e7fe7a0e646968e373d1c7`
- **Scope (`v10`)**:
  - **Fixed Mobile App-Shell Viewport (`styles.css?v=10`, `app.js?v=10`)**: Locked `body.focus` and `body.reviewShell` to `height: 100dvh; overflow: hidden; display: flex; flex-direction: column;` with `.focusHeader` pinned at top, `.a1CardFooter` / `.actionDock` (and `.lessonFooter` on `الشرح`/`التمارين`) pinned at bottom, internal scrolling on `.a1CardBody` / `.focusScroll`, and responsive `clamp(102px, 18dvh, 148px)` compact scene heights so all 5 dock buttons remain visible on short mobile Safari viewports.
  - **40-Day Integrated Verb Schedule (`data/verbs.js?v=10`)**: Added `dailySchedule` (40 entries pairing every Unit/Day `1..40` with an A1 verb: Days 1–23 introduce all 23 verbs; Days 24–40 spaced review), `forDay(day)`, and `daysForVerb(id)`. Surfaced daily verbs in `#home` (`فعل اليوم: vouloir`), `#units` rows, `#unit/:uid/1` (`الشرح`), and deep-link `#verbs/:verbId`.
  - **Syllable Punctuation Polish (`data/pronunciation.js?v=10`)**: Fixed `COMM_PRON.syllables()` so standalone punctuation tokens (`?`, `!`, etc.) attach without an extra `|` (`Ma | dame ?`).

## Test results
- **Automated (`node --check` + `node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 23 A1 verbs + 40-day `dailySchedule` validation, `Ma | dame ?` punctuation check, CSS `100dvh` / `overflow: hidden` / `.a1CardFooter` check, `?v=10` refs, manifest/SW scope `./`, zero secrets.
- **Live HTTP Rollout**: Verified `HTTP 200` on `index.html`, `app.js?v=10`, `styles.css?v=10`, and `data/verbs.js?v=10`. *(Interactive Chrome DevTools pass could not attach in this turn because local Chrome `DevToolsActivePort` was unavailable.)*

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121.

## Next steps
- Test `v10` directly on iPhone Safari (`https://elsousypharmacy-create.github.io/Frensh/communication/`); next content step is transcribing Group 2 (Units 6–10) into `data/full_g2.js`.
