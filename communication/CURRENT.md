# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v15 — Cairo Typography, Generous Whitespace & Tappable Word Chips)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `ea99d773d2b3b387038940f52661ca7d96384f67`
- **Scope (`v15`)**:
  - **Restored `Cairo` Font Everywhere (`index.html?v=15`, `styles.css?v=15`)**: Switched both Arabic body UI (`15.5px/1.78`) and `[lang="fr"], .fr` back to `Cairo` (`400;500;600;700;800`), keeping the Apple Warm Obsidian `#000000` / `#111113` + Ivory `#f5f5f7` palette.
  - **Eliminated Crammed Text (`styles.css?v=15`, `app.js?v=15`)**:
    - Added `renderBookItem(fr, ar, extraBtnHtml)` which automatically converts `"category : item1, item2, ..."` book entries into clean vertical sections with **tappable individual `.wordChipBtn` pills** (tapping any single French word plays just that word, while the row button plays the full line).
    - Increased breathing room, padding, and line-heights across `.todayHero`, `.quickGrid`, `.chatStream`, `.dlgLine`, `.bubbleFr`/`.bubbleAr`, `.bookBox`, and `.bookItem`.
  - Preserved 100% of `v14` calm Home + airy header + directional transitions and `v13` 60fps synced karaoke chat + per-lesson 5-stage scoping.

## Test results
- **Automated (`node --check` + `node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 445 pron entries, `?v=15` refs, `family=Cairo`, `.wordChips`, `renderBookItem`, `.stageTabs`/`.todayHero`, monotonic turn `clip` timestamps across all 9 MP3s, per-lesson `dlgIdx` coverage, manifest/SW scope `./`, zero secrets.
- **Live HTTP Rollout**: Verified `HTTP 200` on `index.html`, `app.js?v=15`, `styles.css?v=15`, and `/a1/` (`attempt=9`).

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121.

## Next steps
- Study Units 1–5 with the Apple-polished UI, synced chat, and 5-step per-lesson flow (`الحوار ← الكلمات ← التعبيرات ← القواعد ← التمرين`); next content milestone is transcribing Group 2 (Units 6–10) into `data/full_g2.js`.
