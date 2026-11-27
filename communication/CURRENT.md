# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v17 — Comprehensive UX Polish, Bug Fixes & Apple Obsidian Unification)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `04c7c117eaf13ad277d1dcaebbe4f8330cc30526`
- **Scope (`v17`)**:
  - **Bug Fixes (`app.js?v=17`)**:
    - Per-item state (`checked-N`, `revealed-N`) for fill-in-the-blank (`fill`) activities + `Enter` key submit + fallback target for French accent character keys.
    - Fixed RTL scrubber & time display (`direction: ltr` on `.audioScrub`/`.audioTime`), paused `.liveEq` equalizer bars when audio pauses, and fixed `#reviewPlayBtn` icon sizing (`24px` vs `17px`).
    - Fixed `#review` session completion tracking (`reviewSessionDone` + `#restartReviewBtn`), rendered `frHtml()` pronunciation coloring on review cards, surfaced `ui.shadowStatus`, and refreshed `#videoModalBody` immediately via `showVideoModal()` when uploading local MP4.
  - **UX & Visual Unification (`styles.css?v=17`, `app.js?v=17`)**:
    - Unified all legacy blue-slate `#0d0f15` / `#181c28` / `#12141b` surfaces to Obsidian `#0c0c0e` / `var(--card-2)` with `0.5px solid var(--line)` borders and removed unused legacy CSS/handlers.
    - Fixed bidi mixing in `#units` via `.iosRowMeta` + `.fullBadge`; moved `+ مراجعة` into `.bookItemFoot` and stripped redundant `Remarque culturelle` prefixes; highlighted `.bookCatTitle`; added `lang="fr"` on exercise prompts, wired `.jumpChip.ok`, semantic `.feedbackBox.ok/.bad`, compact `#nextLessonBtn`, and clickable `.verbCell` pronunciation buttons.

## Test results
- **Automated (`node --check` + `node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 exercises, 445 pron entries, `?v=17` refs, `family=Cairo`, `.vocabRow`, `.wordChips`, `.fullBadge`, `.iosRowMeta`, `.bookItemFoot`, `.audioScrub { direction: ltr }`, zero legacy `#0d0f15` colors, manifest/SW scope `./`, zero secrets.
- **Live HTTP Rollout**: Verified `HTTP 200` on `communication/`, `app.js?v=17`, `styles.css?v=17`, and `/a1/` (`READY at attempt=6`).

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121.

## Next steps
- Study Units 1–5 with the v17 Apple-polished UI, synced chat, and 5-step per-lesson flow (`الحوار ← الكلمات ← التعبيرات ← القواعد ← التمرين`); next content milestone is transcribing Group 2 (Units 6–10) into `data/full_g2.js`.
