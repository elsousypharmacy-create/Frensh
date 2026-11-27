# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v13 — 60fps Synced Karaoke Chat + Per-Lesson 5-Stage Flow)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `c136b12edd7e4ee963a982157a8c843843c36b46`
- **Scope (`v13`)**:
  - **Exact 5-Stage Independent Lesson Flow (`الحوار ← الكلمات ← التعبيرات ← القواعد ← التمرين`)**:
    - Replaced in-lesson card decks with direct **per-situation independent lessons** (`#unit/uid/stage/dIdx`): multi-situation units (Units 1, 2, 4, 5) now separate Lesson 1 (`shortTitle` e.g. `1. المخبز · ص 8`) and Lesson 2 (`2. البريد · ص 10`) across all 5 stages via `dlgIdx` scoping in `data/full_g1.js?v=13`.
    - Stage 4 finishes with `التالي: الدرس 2 (...)` on multi-lesson units (`#nextLessonBtn`, seeding that lesson's dialogue turns & expressions into SRS) or `إنهاء اليوم X والانتقال للتالي` (`#completeUnitBtn`) on the final lesson.
    - Card-by-card active recall + syllable breakdowns + mic shadowing remain cleanly in `#review` (`مراجعة`).
  - **60fps Synced Karaoke Chat + Audited Audio Timestamps (`data/full_g1.js?v=13`, `app.js?v=13`)**:
    - Audited all 9 native French MP3 tracks (`u1_d1.mp3`–`u5_d2.mp3`) with RMS/F0 speech-burst detection (`silencedetect` + F0 speaker transitions) and human listening, fixing major turn-boundary drift (e.g., `u1_d2` intro/turn transitions, `u2_d1`, `u3_d1` turn splits, `u4_d1`/`u4_d2`, `u5_d2`).
    - Stage 0 pins the play/scrub/speed/translation bar inside `.focusHeader`, skips the narrator intro automatically so `0:00` starts directly on Turn 1, tracks `audio.currentTime` at 60fps via `requestAnimationFrame` (`syncChatToAudio`), highlights the active bubble with a glowing cyan border & 3-bar `.liveEq`, calls `scrollIntoView({ behavior: 'smooth', block: 'center' })`, and plays any individual line clip cleanly on tap.

## Test results
- **Automated (`node --check` + `node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 445 pron entries, `?v=13` refs, monotonic turn `clip` timestamps across all 9 MP3s, per-lesson `dlgIdx` coverage (`grammarBoxes`, `vocabBoxes`, `manieres`, `activities`), `syncChatToAudio`/`requestAnimationFrame`/`scrollIntoView`/`toggleDlgArBtn`, manifest/SW scope `./`, zero secrets.
- **Live HTTP Rollout**: Verified `HTTP 200` on `index.html`, `app.js?v=13`, `styles.css?v=13`, `data/full_g1.js?v=13`, and `/a1/` (`attempt=9`).

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121.

## Next steps
- Study Units 1–5 with the synced chat and 5-step per-lesson flow (`الحوار ← الكلمات ← التعبيرات ← القواعد ← التمرين`); next content milestone is transcribing Group 2 (Units 6–10) into `data/full_g2.js`.
