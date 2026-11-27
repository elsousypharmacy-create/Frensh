# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v8 — Google-Generated Dark Scenes & Unified Minimal SVG Icons)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `4e15e8aeab837e2297ad3f299135ed9a45285a70`
- **Scope (`v8`)**:
  - **Cinematic 16:9 Dark-Matched Scenes (`communication/img/*.jpg`, `800×450`)**: Replaced all 10 textbook-scan images across Units 1–5 (`u1_d1`..`u5_d2`) plus the dark-slate 1–6 numbered studio grid (`u2_ex3`) using Google's Imagen/Gemini image engine (same model family powering Google Flow). Updated `.sceneImg`, `.sceneImg.gridImg`, and `.lessonHeroImg` to blend seamlessly into the OLED dark cards (`border: 0.5px solid var(--line)`, no white paper borders).
  - **Unified Minimal Monochrome SVG Icon System (`index.html?v=8`, `styles.css?v=8`, `app.js?v=8`, `sw.js`)**: Replaced all UI emojis (`🔥`, `⚙`, `📖`, `🔊`, `🎧`, `🎬`, `🎙`, `✨`, `🎉`, `📚`, `⚡`, `📂`, `💡`, `📘`) and directional glyphs with a clean Lucide / SF-Symbols-inspired inline SVG icon set (`stroke-width: 1.85`), added tinted `.iosRowIcon` badges (`.blue`, `.violet`, `.mint`), `.doneEmblem`, and `.icoNum` LTR isolation so `0.75×`, `1×`, and rewind `5` never reverse in RTL.
  - **Native Human Audio & Full Arabic Translations**: 9 MP3 tracks (`audio/u1_d1.mp3`..`u5_d2.mp3`) + full Arabic translations across all Unit 1–5 dialogues, rules, and exercises.

## Test results
- **Automated (`node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 9 native MP3 files, 10 `800×450` JPEGs (> 10 KB each), `?v=8` refs, zero raw UI emojis in `index.html` & `app.js`, 445 pronunciation entries, manifest/SW scope `./`, zero secrets.
- **Live Browser & Mobile QA (`428×926` iPhone 12 Pro Max)**: PASS — 0 HTTP >= 400 errors, 0 JS console errors, `428px` max width (zero horizontal overflow). Verified `#home` topbar/row/bottomNav SVG icons, `#unit/1/0` Focus Mode + single-row audio bar SVG play/pause + `.icoNum` (`1×`/`0.9×`/`0.75×`, `5`) + dark-framed bakery scene `u1_d1.jpg?v=8` + `#videoModal`, `#unit/1/2` hero banner + 9 SVG speaker icons, and `#unit/2/4` Ex 3 dark-slate numbered grid `u2_ex3.jpg?v=8`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121 (with local MP4 audio in `Downloads` for Groups 2, 3, 5, 6, 7, 8).

## Next steps
- Enjoy Units 1–5 with cinematic Google-generated scenes, unified minimal SVG icons, and native audio; when ready, transcribe Group 2 (Units 6–10) into `data/full_g2.js`.
