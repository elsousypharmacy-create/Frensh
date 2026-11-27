# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v27 — Fixed All 4 Séance 2 Audio Regions & Verified End-to-End Across 611 Clips)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `91e917085dc47ae83f48c287526d14c0341b19ab`
- **Scope (`v27`)**:
  - **Audited & Fixed All 4 Misaligned Regions in Séance 2 (`audio/s2/*.mp3`, `data/seance_audio.js?v=27`)**:
    - Performed a 123-point grid ear audit (`audit_grid_1..3` + `audit_odd_1..3`) across all `611` items, confirming `20..140` and `159..539` match word-for-word and isolating & fixing all 4 defective clusters:
      1. **`8..19` (`toujours / souvent / nous ...issons ... finir, nous finissons`)**: fixed off-by-one merge between `toujours` and `souvent`.
      2. **`141..158` (`subir / accomplir / approfondir / mincir` + `aller` + `venir`)**: fixed missing `"nous subissons"` and cleanly split `"ils viennent | venir"` at the `188.25s` RMS valley so all `aller` and `venir` rows match verbatim.
      3. **`540..565` (Possessive exercise `"..., c'est" / "..., ce sont"` + noun pairs)**: fixed all 10 pairs split at `"c'est"`/`"ce sont"` instead of at the comma.
      4. **`574..605` (Final verb table micro-splits)**: separated `Je mange au restaurant | seulement une fois par mois`, `suis | un chien`, `veux | la réponse`, `voit | de France`, `le bus | prennent | du café` with proportional click-free fades on `<0.30s` clips.
    - Verified all 74 clips across those 4 fixed regions by ear (`fix_reel_r1.mp3`, `fix_reel_r2.mp3`, `fix_reel_r3a.mp3`, `fix_reel_r3b.mp3`, `fix_reel_r4.mp3`), bumped SW/index cache to `v27` and `"2".v = 27`.
  - Preserved **611 / 611** native human Séance 2 MP3s (~4.90 MB), **366 / 366** Séance 1 MP3s (~2.78 MB), all **40 complete full-book units**, **35 / 58 Gemini AI scenes**, scrollable exercises, and phone/tablet balance.

## Test results
- **Automated (`node --check` all JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.` (validates existence and `> 1 KB` size of all **366** `audio/s1/*.mp3` and **611** `audio/s2/*.mp3` files).
- **Live HTTP Rollout**: Verified `v27` HTTP 200 across `communication/`, `styles.css?v=27`, `app.js?v=27`, `seance_audio.js?v=27`, fixed `audio/s2/*.mp3?v=27`, `seances/`, and `a1/`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) can be regenerated with `image-generator` once the ~4h57m `HTTP 429` quota cooldown resets.

## Next steps
- Study all 40 *Communication Progressive* units and «حصص A1» together at `https://elsousypharmacy-create.github.io/Frensh/communication/`, and optionally regenerate the final 23 scenes (`u23_d1`, `u24_d1`–`u40_d1`) once Gemini image quota resets.
