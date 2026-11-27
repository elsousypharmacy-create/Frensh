# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v14 — Apple Obsidian/Ivory UI, Calm Home, Airy Header & Smooth Transitions)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `59cec4716b4871008fa033309df067677855f6f9`
- **Scope (`v14`)**:
  - **Apple Warm Obsidian + Ivory Design System (`styles.css?v=14`, `index.html?v=14`)**:
    - Pure OLED `#000000` canvas, `#111113` / `#1a1a1e` subtle surfaces, crisp Ivory primary CTAs (`#f5f5f7` on `#09090b`), muted Apple iOS semantic colors (`#0a84ff`, `#64d2ff`, `#30d158`, `#f5b942`, softened `.sl` silent coral), zero rainbow gradients.
    - **Bilingual Editorial Typography**: `IBM Plex Sans Arabic` for Arabic UI/explanations paired with native Apple `SF Pro` stack (`-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display"`) for French sentences.
  - **Calm, Minimalist Home Screen (`renderHome`)**:
    - Replaced metric ring clutter & redundant nav list with an editorial `.todayHero` cover card (unit artwork vignette, direct links per situation, crisp Ivory CTA, clean 40-day progress bar) plus a 2-tile `.quickGrid` (`فعل اليوم` and `المراجعة`).
  - **De-cluttered Airy Lesson Header & Smooth Directional Transitions (`app.js?v=14`)**:
    - Replaced chunky nested pill boxes with hairline `.lessonPills` + flat Apple underline `.stageTabs` (`الحوار · الكلمات · التعبيرات · القواعد · التمرين`) and ghost header controls (`.backGhost`, `.iconGhost`).
    - Added route-aware directional animations (`.animNext`, `.animPrev`, `.animView`) exclusively on real navigation changes (`render()`), keeping in-stage clicks completely jitter-free.
  - Preserved 100% of `v13` 60fps synced karaoke chat (`syncChatToAudio` + `requestAnimationFrame`), audited timestamps across all 9 MP3s, and per-lesson `dlgIdx` scoping.

## Test results
- **Automated (`node --check` + `node communication/tests/verify.mjs`)**: PASS — 40 units, 402 cards, 165 base exercises, 445 pron entries, `?v=14` refs, `IBM+Plex+Sans+Arabic`, `.stageTabs`/`.todayHero`, monotonic turn `clip` timestamps across all 9 MP3s, per-lesson `dlgIdx` coverage, manifest/SW scope `./`, zero secrets.
- **Live HTTP Rollout**: Verified `HTTP 200` on `index.html`, `app.js?v=14`, `styles.css?v=14`, and `/a1/` (`attempt=9`).

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Units 6–40 remain in fast-track summary mode until transcribed verbatim from PDF pages 26–121.

## Next steps
- Study Units 1–5 with the Apple-polished UI, synced chat, and 5-step per-lesson flow (`الحوار ← الكلمات ← التعبيرات ← القواعد ← التمرين`); next content milestone is transcribing Group 2 (Units 6–10) into `data/full_g2.js`.
