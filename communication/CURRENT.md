# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v11 — Clear Linear 4-Step Daily Flow)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `9bb17661f66196036af166367e2f11a71d6e83df`
- **Scope (`v11`)**:
  - **Linear 4-Step Daily Unit Flow (`app.js?v=11`, `styles.css?v=11`, `index.html?v=11`)**: Replaced all nested lesson tabs with one straightforward, step-by-step sequence:
    1. **`1. الحوار` (Full Dialogue First)**: Scene illustration + slim native audio player (`▶/⏸`, scrubber, `1×/0.75×`, `↺5`) + all dialogue lines with French & Arabic text (tapping any line plays its native MP3 clip directly).
    2. **`2. الكروت` (Cards for Every Line + Expressions)**: Fixed `100dvh` single-card focus deck (`.a1Card` + pinned 5-button `.actionDock`) walking through every dialogue line first (with human MP3 clip), followed directly by the unit's `Manières de dire` Expressions (`Expression · تعبير أساسي`). Grammar, Vocabulary, and Cultural Notes move cleanly into an on-demand `#notesModal` opened via `#openNotesBtn` (`book` icon).
    3. **`3. الفعل` (Today's Scheduled Verb — Inline)**: Shows `COMM_VERBS.forDay(uid)` colored conjugation table + tip + inline 6-question drill right on the same screen.
    4. **`4. التمارين` (Full Unabridged Book Exercises)**: Complete textbook activities + `"إنهاء اليوم X والانتقال للتالي"`.
  - **Fixed Mobile App-Shell Viewport**: Preserved `100dvh` locked header (`.focusHeader`) and pinned bottom action bars (`.a1CardFooter` / `.lessonFooter`).

## Test results
- **Automated (`node --check` + `node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 23 A1 verbs + 40-day `dailySchedule`, `Ma | dame ?` punctuation check, `?v=11` refs, `notesModal`, all 4 linear stage titles, manifest/SW scope `./`, zero secrets.
- **Live HTTP Rollout**: Verified `HTTP 200` on `index.html`, `app.js?v=11`, `styles.css?v=11`, and `/a1/`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121.

## Next steps
- Study Units 1–5 with the linear 4-step flow (`1. الحوار → 2. الكروت → 3. الفعل → 4. التمارين`); next content milestone is transcribing Group 2 (Units 6–10) into `data/full_g2.js`.
