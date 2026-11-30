# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v28 — Luminous Illustrated Séances UI, Memory Hooks, Favorites & Active Recall Sprint)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `d725b6d5d91429d63f27215b82db79d92fe38530`
- **Scope (`v28`)**:
  - **Visual & Color Overhaul for «الحصص» (`styles.css?v=28`, `img/s1_*.jpg`, `img/s2_*.jpg`, `data/seance_memory.js?v=28`)**:
    - Replaced plain gloomy Seance rows with illustrated `.seanceHeroCard` covers featuring sunlit Parisian artwork (`s1_greet.jpg`, `s1_words.jpg`, `s2_life.jpg` newly generated + `s1_intro.jpg`, `s2_lucas.jpg`, `s2_verbs.jpg` AI scenes), 6 luminous per-slide accent themes (`coral`, `amber`, `sky`, `emerald`, `violet`, `rose`), and warm `.seanceMemoryCard` visual hooks (`khait el zakira`) with clickable key-phrase chips at the top of every Seance slide (9 Séance 1 slides + 15 Séance 2 slides).
  - **Favorites (★) + Personal & Curated Memory Hooks (`app.js?v=28`, `data/seance_memory.js?v=28`)**:
    - Added one-tap ★ bookmark toggles on every Seance phrase (playing original human voice MP3s when replayed), Unit vocabulary & expression rows, and Verbs cards, persisted in `localStorage` + included in JSON export/import.
    - Added **68 curated Egyptian-Arabic memory hooks** (`COMM_SEANCE_MEMORY.phraseHooks`) plus an inline **«رابط في دماغك»** editor on any Seance phrase, Favorite card, or Recall Sprint card, plus dedicated **المفضلة** management inside `#review` / `#favs` and `#seances`.
  - **Reverse Active Recall Speed Sprint (`عربي ← فرنساوي`)**:
    - Built `renderActiveRecallSprint()` inside Seance slides (`تسميع سريع` mode bar) and Favorites: prompts with Arabic + 4s speed timer pulse, optional memory-hook hint toggle, instant reveal + native human audio playback, and 3 speed ratings (`سريعة وفورية`, `افتكرتها ببطء`, `نسيتها / وقفت` which re-queues 2 cards later in the same session).
  - Preserved **611 / 611** native human Séance 2 MP3s, **366 / 366** Séance 1 MP3s, all **40 complete full-book units**, scrollable exercises, and phone/tablet responsiveness.

## Test results
- **Automated (`node --check` all JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.` (validates `COMM_SEANCE_MEMORY`, all 6 Seance cover/slide illustrations, 977 MP3 clips, zero emojis, SW/manifest scope).
- **Live HTTP Rollout**: Verified `v28` HTTP 200 across `communication/`, `styles.css?v=28`, `app.js?v=28`, `seance_memory.js?v=28`, `img/s1_greet.jpg`, `img/s2_lucas.jpg`, `seances/index.html`, and `a1/`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) can be regenerated with `image-generator` once the ~4h57m `HTTP 429` quota cooldown resets.

## Next steps
- Study all 40 *Communication Progressive* units and «حصص A1» together at `https://elsousypharmacy-create.github.io/Frensh/communication/`, and optionally regenerate the final 23 scenes (`u23_d1`, `u24_d1`–`u40_d1`) once Gemini image quota resets.
