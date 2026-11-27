# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v6 — Apple Focus UX + Native Human Audio)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `d230e0e1c9f0a8cc139fcffbbc8a60154db01c6f`
- **Scope**:
  - **Apple-Grade Focus UX (`styles.css?v=6`, `app.js?v=6`)**: Pure OLED obsidian `#08090C` ground, matte elevated `24–28px` cards, `0.5px` hairline dividers, frosted glass topbar & bottom navigation (`body.focus` hides bottom nav during study), iOS segmented controls, circular audio/record controls, and One-Card-at-a-Time Focus decks for Dialogues, Phrases, Shadowing, and Exercises.
  - **Native Human French Audio (Units 1–5)**: 9 real MP3 tracks (`communication/audio/u1_d1.mp3` .. `u5_d2.mp3`, 3.43 MB total) extracted from `Compilation 1 Unité (1_5).mp4` with persistent audio bar (`▶/⏸`, scrubber, `0.75×`/`0.9×`/`1.0×`, `↺ 5ث`).
  - **Full Arabic Translations**: Every dialogue turn, Manières de dire / Grammaire / Vocabulaire item, and every exercise item (`tf`, `fill`, `mcq_group`, `multi`, `order`) in Units 1–5 includes clear Arabic translation.

## Test results
- **Automated (`node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 9 native MP3 files (>10 KB each), full Arabic translations on Units 1–5 exercises, 445 pronunciation entries, manifest/SW scope `./`, zero secrets.
- **Live Browser & Mobile QA (`428×926` iPhone 12 Pro Max)**: PASS — 0 HTTP 404s, 0 JS console errors, `428px` width (zero horizontal overflow). Verified Home, Units, Stage 1 Focus Mode + `u1_d1.mp3` playback (`0:27`) + Card/Chat switch, Stage 2 flashcard, Stage 3 segmented tabs, Stage 4 Shadowing focus card, and Stage 5 One-Card-at-a-Time exercise deck with Arabic translations & instant grading.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121 (with their local MP4 audio ready in `Downloads` for Groups 2, 3, 5, 6, 7, 8).

## Next steps
- Enjoy Units 1–5 with native audio & Apple Focus cards; when ready, transcribe Group 2 (Units 6–10) into `data/full_g2.js` and extract its MP3s from `Compilation 2 Unité (6 _10).mp4`.
