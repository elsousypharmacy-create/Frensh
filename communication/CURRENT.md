# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v7 — Decluttered Focus Mode + Illustrated Scenes)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `f6877738a7a9e8993911a620f0b535e2bf15b5a2`
- **Scope (`v7`)**:
  - **Decluttered Apple Focus UX (`styles.css?v=7`, `app.js?v=7`)**: Hides global `.topbar` inside Focus Mode (`body.focus`) to eliminate dual headers, moves Pronunciation (`Aa`) & Study Guide (`📖`) icons into `.studyHead`, compresses the native human audio bar to a single slim row (`▶/⏸`, scrubber, `1×/0.9×/0.75×`, `↺ 5s`), compacts dialogue controls into `.ctrlStrip`, and moves the compilation video player into an on-demand `#videoModal` (`🎬`).
  - **Illustrated Textbook Scenes (`communication/img/`)**: Added 10 scenes for Units 1–5 (`u1_d1.jpg`, `u1_d2.jpg`, `u2_d1.jpg`, `u2_d2.jpg`, `u2_ex3.jpg`, `u3_d1.jpg`, `u4_d1.jpg`, `u4_d2.jpg`, `u5_d1.jpg`, `u5_d2.jpg`) rendered inside Stage 1 Focus Cards & Chat, Stage 3 Explanations (`.lessonBanner`), and Unit 2 Exercise 3 (`u2_p15_3`).
  - **Native Human Audio & Full Arabic Translations**: 9 MP3 tracks (`audio/u1_d1.mp3`..`u5_d2.mp3`) plus full Arabic translations across all Unit 1–5 dialogues, rules, and exercises.

## Test results
- **Automated (`node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 9 native MP3 files, 10 scene images verified on disk (`> 5 KB` each) & referenced, `?v=7` cache busting, 445 pronunciation entries, manifest/SW scope `./`, zero secrets.
- **Live Browser & Mobile QA (`428×926` iPhone 12 Pro Max)**: PASS — 0 HTTP >= 400 errors, 0 JS console errors, `428px` width (zero horizontal overflow). Verified `.topbar` hidden in Focus Mode, single-row `#nativePlayBtn` + `#nativeSpeedBtn` cycling (`1× → 0.9× → 0.75×`), `#openVideoBtn` / `#closeVideoBtn` `#videoModal`, `u1_d1.jpg` in Stage 1 (`360 × 175 px`) and Stage 3 `.lessonBanner` (`360.8 × 145 px`), and `u2_ex3.jpg` (`360 × 175 px`) in Unit 2 Stage 5 Exercise 3.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121 (with local MP4 audio in `Downloads` for Groups 2, 3, 5, 6, 7, 8).

## Next steps
- Enjoy Units 1–5 with illustrated Focus cards & native audio; when ready, transcribe Group 2 (Units 6–10) into `data/full_g2.js`, crop its book scenes into `img/`, and extract MP3s from `Compilation 2 Unité (6 _10).mp4`.
