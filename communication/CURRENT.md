# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v4 build)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `9690edda7c4974db206656310f693432150b5263` (theme/logo/video/pronunciation release `27da43b1084a0578a6f98c0431c92153881b8e47`)
- **Scope**: Complete interactive 40-unit fast-track app with user's French rooster logo (`logo.png`), Cairo typography, Antigravity dark obsidian/indigo/cyan-violet theme, local original MP4 video player per 5-unit group (with saved start timestamp per unit, speed, ±5s seek, and A-B loop), blind-listening toggle, corrected French nasal/silent pronunciation highlighting, Shadowing recorder, SRS spaced repetition, and local PDF book viewer.

## Test results
- **Automated (`node communication/tests/verify.mjs`)**: PASS — 40 units, 400 cards, 165 exercises, 445 pron entries, non-nasal regression checks (`madame`, `une`, `monsieur`, `pomme`, `semaine`), Cairo font + `./logo.png` + `?v=4` cache-busting checks, manifest & SW scope (`./`), zero secrets.
- **Live Browser & Mobile QA (`428×926` iPhone 12 Pro Max)**: PASS — 0 HTTP 404s, 0 JS console errors, 428px width (no horizontal overflow). Verified `logo.png`, Cairo font, Antigravity dark theme, corrected nasal highlights in Unit 1 Stage 1, blind-listening mask toggle, local MP4 selector + YouTube fallback, and full 5-stage + SRS + refresh persistence flow.

## Known issues
- Pre-existing `/a1/` app logs `Uncaught ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` still loads HTTP 200).
- Local MP4 videos and PDF book pages must be selected once on the device (stored locally in IndexedDB) so copyrighted media stays out of the public repository.
- Units 6–40 dialogues are built from the unit's 10 core cards; Units 1–5 have enriched multi-speaker dialogues.

## Next steps
- Link `Compilation 1 Unité (1_5).mp4` once inside Unit 1 (`🎥 الفيديو الأصلي`) and save each unit's exact starting timestamp with `📍 احفظ بداية الوحدة`.
- Link `Communication_progressive_A1_Livre_compressed.pdf` once inside the **الكتاب** (`#book`) tab.
