# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `a37cfbff5e11a3e9698376b7c0dbd1b79f3e8ff1` (initial deploy `cc470c1722af322d504f4d90cc384b0db9066bad`)
- **Scope**: Complete interactive 40-unit fast-track app built from *Communication Progressive du Français A1* (all 40 units / 8 chapters / 400 cards / 165 auto-graded exercises / 8 YouTube playlist embeds / pronunciation highlighting / Shadowing recorder / SRS spaced repetition / local PDF book viewer).

## Test results
- **Automated (`node communication/tests/verify.mjs`)**: PASS — 40 units, 400 cards, 165 exercises (MCQ + word-order across all 40 units), 445 pronunciation entries verified with exact spacing preservation, manifest & Service Worker scoped strictly to `./`, zero secrets.
- **Live Browser & Mobile QA (`428×926` iPhone 12 Pro Max)**: PASS — 0 failed/404 requests, 0 JS console/page errors, no horizontal overflow (`<= 428px`). Verified Home sprint ring & pace switcher (10/20/40 days), 40-unit catalog + Arabic/French search, Unit 1 Stage 1 dialogue bubbles + TTS + YouTube embed, Stage 2 flashcard flip & SRS grading, Stage 3 grammar summary, Stage 4 Shadowing mic recording & playback, Stage 5 MCQ + word-order grading + model answer + unit completion, SRS Review tab, and `localStorage` persistence across page reload.

## Known issues
- Pre-existing `/a1/` app logs `Uncaught ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` still loads HTTP 200).
- GitHub Pages caches static assets for up to 10 minutes (`max-age=600`), and `index.html` links unhashed relative files (`styles.css`, `app.js`, `data/*.js`), so browsers that visited an earlier commit may require a refresh after the SW cache updates (`sousi-comm-a1-v3`).
- Dialogues & exercises for Units 6–40 are generated from the structured 40-unit curriculum cards & `formDrills`; Units 1–5 have hand-crafted multi-speaker dialogues and extra book drills.
- Local PDF book viewing (`#book`) requires selecting `Communication_progressive_A1_Livre_compressed.pdf` once on the device (stored locally in IndexedDB) because copyrighted book PDFs are not hosted inside the repository.

## Next steps
- Select your local `Communication_progressive_A1_Livre_compressed.pdf` once in the **الكتاب** (`#book`) tab to bind book pages directly to each unit.
- Optionally enrich Units 6–40 dialogues with verbatim multi-speaker book transcripts if desired later, and add cache-busting query versions if making frequent live updates.
