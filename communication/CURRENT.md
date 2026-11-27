# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v16 — 1-to-1 Side-by-Side Paired Vocabulary Rows)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `11e44cbe437b627f65063a401ffb61b1ba2445a5`
- **Scope (`v16`)**:
  - **1-to-1 Paired Side-by-Side Vocabulary (`data/full_g1.js?v=16`, `styles.css?v=16`, `app.js?v=16`)**:
    - Decomposed all comma-packed `vocabBoxes` across Units 1–5 into clean category boxes (`arTitle` + `title`) with individual 1-to-1 `{ fr, ar }` entries.
    - Stage 1 (`الكلمات`) renders each word as a clean `.vocabRow` button (`vocabAr` on the right, `vocabFrSide` with French + audio icon on the left) — tapping any row speaks that exact French word. Applies cleanly to both Units 1–5 (`vocabBoxes`) and Units 6–40 (`cards`).
  - Preserved 100% of `v15` `Cairo` font & spacious layout, `v14` Apple Obsidian/Ivory palette & calm Home, and `v13` 60fps synced karaoke chat + per-lesson 5-stage scoping.

## Test results
- **Automated (`node --check` + `node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 445 pron entries, `?v=16` refs, `family=Cairo`, `.vocabRow`, `.wordChips`, `renderBookItem`, `.stageTabs`/`.todayHero`, monotonic turn `clip` timestamps across all 9 MP3s, per-lesson `dlgIdx` coverage, manifest/SW scope `./`, zero secrets.
- **Live HTTP Rollout**: Verified `HTTP 200` on `index.html`, `app.js?v=16`, `styles.css?v=16`, `data/full_g1.js?v=16`, and `/a1/` (`attempt=9`).

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121.

## Next steps
- Study Units 1–5 with the Apple-polished UI, synced chat, and 5-step per-lesson flow (`الحوار ← الكلمات ← التعبيرات ← القواعد ← التمرين`); next content milestone is transcribing Group 2 (Units 6–10) into `data/full_g2.js`.
