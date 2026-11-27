# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v9 — Single-Card Focus UI, Native Human Clips, Intro Card & A1 Verbs Lab)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `3bcbed99516e9c1efa74f091a869c789988100bd` (v9 core: `a8fc880628e6074304b477031275533b8d92aaca`)
- **Scope (`v9`)**:
  - **Unclipped Native MP3 Tracks & Per-Card Clips (`communication/audio/u1_d1.mp3`..`u5_d2.mp3`, `full_g1.js?v=9`)**: Re-extracted all 9 Units 1–5 dialogue MP3 tracks cleanly from `Compilation 1 Unité (1_5).mp4` (`u1_d1.mp3` now full `36.0s`) and aligned every turn with verified `[start, end]` timestamps (`clip: [s, e]`). Every Unit 1–5 dialogue card and SRS review card plays ONLY the authentic French voice actor (zero TTS on native dialogue cards).
  - **Apple Single-Card Focus UI (`index.html?v=9`, `styles.css?v=9`, `app.js?v=9`)**:
    - Simplified study stages to **3 calm pills (`الحوار · الشرح · التمارين`)**.
    - **Card 0 (`الانترو`)**: Cinematic 16:9 dark-matched scene with smooth Ken Burns slow zoom while playing + full dialogue human audio scrubber + transcript drawer toggle + video modal button.
    - **Turn Cards (`1..N`)**: Clean French sentence (`lang="fr"`), **syllable breakdown bar** (`COMM_PRON.syllables()` in `pronunciation.js?v=9` with blue nasals & strikethrough muted silent endings), Arabic translation, and the **5-button circular action dock (`1× · ✕ · ▶ · ✓ · 🎙`)** inside the card.
  - **40-Day Distraction-Free Plan + A1 Verbs Lab (`data/verbs.js?v=9`)**: Defaulted plan to **40 days (1 unit/day)**, removed the `#book` tab in favor of **`الأفعال` (`#verbs`)** covering 23 core A1 verbs (`-er` rules, top 16 irregulars, `Futur proche`, `Passé composé`) with conjugation tables + interactive quick drill, and removed `.brand` underline.

## Test results
- **Automated (`node --check` + `node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 23 A1 verbs, 9 full MP3 tracks + per-turn `clip: [s, e]`, `COMM_PRON.syllables()`, `10` `800×450` JPEGs, `?v=9` refs, `#verbs` tab (no `#book` in nav), zero raw UI emojis, manifest/SW scope `./`, zero secrets.
- **Live Browser & Mobile QA (`428×926` iPhone 12 Pro Max)**: PASS — 0 HTTP >= 400 errors, 0 JS console errors, max `428px` width (zero horizontal overflow). Verified `#home` (no underline on `.brand`, 4 nav tabs without `الكتاب`), `#verbs` (23 verb tables + `1/1` quick quiz drill), `#unit/1/0` (`الانترو` + `0:36` `u1_d1.mp3` + `#videoModal` + Card 1→2 with `.syllableBar`, proper LTR punctuation, Arabic, & 5-button circular dock), `#unit/1/1`, `#unit/1/2`, and `#unit/2/2` Ex `3 (ص 15)` (`u2_ex3.jpg?v=9`).

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121 (with local MP4 audio in `Downloads` for Groups 2, 3, 5, 6, 7, 8).

## Next steps
- Start Day 1 of the 40-day track on Units 1–5; next content milestone is transcribing Group 2 (Units 6–10) into `data/full_g2.js`, extracting its dialogue MP3s + turn clips from `Compilation 2 Unité (6 _10).mp4`, and generating its 16:9 dark scenes.
