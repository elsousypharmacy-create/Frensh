# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v5 — Unabridged Group 1)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `9778c2e9b632a311bae6ec086dec740d7e8a0696`
- **Scope**:
  - **Units 1–5 (Group 1, Book pp. 8–25) — 100% Unabridged (`fullBook: true`)**: Every dialogue verbatim (`data/full_g1.js`), every *Manières de dire*, *Grammaire*, *Vocabulaire*, and *Remarques* box with French TTS, and all numbered *Activités* exercises (Vrai/Faux, Fill-in-the-blank with accent bar, MCQ groups, Multi-select, Dialogue Ordering, and *À vous !*).
  - **Units 6–40 (Groups 2–8)**: Structured fast-track summaries (`ملخص`) + 10 cards + 4 exercises + local MP4/PDF support, ready to be upgraded group-by-group (`full_g2.js`..`full_g8.js`).

## Test results
- **Automated (`node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises + full Group 1 activities (`tf`, `fill`, `mcq_group`, `multi`, `order`, `open`), 445 pronunciation entries + exact-spacing verified on all verbatim Group 1 dialogue turns, zero secrets.
- **Live Browser & Mobile QA (`428×926` iPhone 12 Pro Max)**: PASS — 0 HTTP 404s, 0 JS errors, no horizontal overflow. Verified `الكتاب كامل` badges on Units 1–5, both Unit 1 dialogues, full Stage 3 boxes + 26 TTS buttons, Stage 5 Vrai/Faux + Fill + Multi-select grading, and Unit 2 dialogue ordering.

## Known issues
- Pre-existing `/a1/` app logs `Uncaught ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` returns HTTP 200).
- Units 6–40 remain in fast-track summary mode (`ملخص`) until transcribed verbatim from PDF pages 26–121 in subsequent batches (`full_g2.js`..`full_g8.js`).

## Next steps
- Study Units 1–5 completely verbatim right now, then transcribe **Group 2 (Units 6–10, Book pp. 26–43)** into `data/full_g2.js`.
