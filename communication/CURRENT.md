# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v29 — Clean Sleek Image-Free Séances UI + Favorites + Memory Hooks + Active Recall Sprint)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `a58097ba6da424abaff8ce59935baddaf61073b5`
- **Scope (`v29`)**:
  - **Restored Sleek, Image-Free Séances UI (`app.js?v=29`, `styles.css?v=29`, `data/seance_memory.js?v=29`)**:
    - Removed the 6 added Seance images (`img/s1_*.jpg`, `img/s2_*.jpg`) and cover banner blocks so `#seances` and slide headers keep the crisp, clean Apple-style typography and layout while subtly tinting each slide (`coral`, `amber`, `sky`, `emerald`, `violet`, `rose`).
  - **Preserved Full Favorites (★), Memory Hooks & Reverse Recall Sprint**:
    - Kept **«خيط الذاكرة»** concise text cards & key-phrase chips at the top of each Seance slide (9 Séance 1 slides + 15 Séance 2 slides) and **68 curated Egyptian-Arabic phrase hooks** (`COMM_SEANCE_MEMORY.phraseHooks`) + personal **«رابط في دماغك»** editor on any Seance phrase, Favorite card, or Recall card.
    - Kept **★ المفضلة** across Seances, Units, and Verbs (with human voice playback, search, filters, JSON export/import, and `#favs` / `#review` tab), plus **«تسميع سريع» (`عربي ← فرنساوي`)** with 4s timer pulse & automatic re-queueing for slow/forgotten items.
  - Preserved **611 / 611** native human Séance 2 MP3s, **366 / 366** Séance 1 MP3s, all **40 complete full-book units**, scrollable exercises, and phone/tablet responsiveness.

## Test results
- **Automated (`node --check` all JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- **Live HTTP Rollout**: Verified `READY at attempt=6 communication=200 styles=200 app=200 seance_memory=200 seances=200 a1=200`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) can be regenerated with `image-generator` once the ~4h57m `HTTP 429` quota cooldown resets.

## Next steps
- Study all 40 *Communication Progressive* units and «حصص A1» together at `https://elsousypharmacy-create.github.io/Frensh/communication/`, and optionally regenerate the final 23 scenes (`u23_d1`, `u24_d1`–`u40_d1`) once Gemini image quota resets.
