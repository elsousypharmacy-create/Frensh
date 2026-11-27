# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v12 — 5-Stage Textbook-Exact Unit Flow)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `e43525e2ce4dc52573941052e7b53edc310f49c9`
- **Scope (`v12`)**:
  - **Exact 5-Stage Textbook Flow (`app.js?v=12`, `styles.css?v=12`, `index.html?v=12`, `sw.js` `sousi-comm-a1-v12`)**: Simplified every unit to match the physical textbook page sequence directly, removing `#notesModal` and moving verbs cleanly out of the lesson body (remaining on `#home`, `#units`, and `#verbs`):
    1. **`الحوار`** (`stage=0`): Opens by default on the full dialogue (`الحوار كامل`) with scene image, native MP3 player bar, and clickable French/Arabic lines; includes a 1-tap toggle (`كارت بكارت`) for the fixed `100dvh` single-card focus deck (`.a1Card` + pinned 5-button `.actionDock`) with native MP3 turn clips.
    2. **`القواعد`** (`stage=1`): Renders the unit's `Grammaire` boxes directly on screen with Arabic explanations and pronunciation audio.
    3. **`الكلمات`** (`stage=2`): Renders the unit's `Vocabulaire` boxes directly on screen with Arabic translations and pronunciation audio.
    4. **`التعبيرات`** (`stage=3`): Renders the unit's `Manières de dire` expressions with `+ مراجعة` / `في المراجعة` SRS saving, followed directly by `Remarque culturelle`.
    5. **`التمارين`** (`stage=4`): Full unabridged book `Activités` + `"إنهاء اليوم X والانتقال للتالي"`.
  - **Fixed Mobile App-Shell Viewport**: Preserved `100dvh` locked header (`.focusHeader`), single-row 5-tab `.stageSeg` (`white-space: nowrap`), and pinned bottom action bars (`.a1CardFooter` / `.lessonFooter`).

## Test results
- **Automated (`node --check` + `node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 445 pron entries, `?v=12` refs, `#notesModal` removed, all 5 textbook stage markers verified, manifest/SW scope `./`, zero secrets.
- **Live HTTP Rollout**: Verified `HTTP 200` on `index.html`, `app.js?v=12`, `styles.css?v=12`, and `/a1/` (`attempt=9`).

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121.

## Next steps
- Study Units 1–5 with the 5-stage book-exact flow (`الحوار ← القواعد ← الكلمات ← التعبيرات ← التمارين`); next content milestone is transcribing Group 2 (Units 6–10) into `data/full_g2.js`.
