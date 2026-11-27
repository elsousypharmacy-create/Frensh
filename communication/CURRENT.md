# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v25 — Fixed Duplicate Header + 366 Exact iOS-Safe MP3 Clips for Séance 1)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `78a73659e30e2b8eb12caf552fec778179a9e78b`
- **Scope (`v25`)**:
  - **Removed Duplicate Slide Heading (`app.js?v=25`)**:
    - Removed `.hd` (`<h2>` slide title block) from content slides inside `loadSeanceContent()` because `.seanceTopbar` already renders the slide title cleanly without duplication.
  - **Fixed Alignment Outliers & Switched to 366 Direct iOS-Safe MP3s (`audio/s1/*.mp3`, `data/seance_audio.js?v=25`, `app.js?v=25`)**:
    - Eliminated iOS Safari CoreMedia `currentTime` seek glitches by slicing all **366 phrases** directly from clean decoded `24 kHz` PCM into individual click-free faded MP3s (`communication/audio/s1/<id>.mp3`, ~2.78 MB total) that play synchronously inside tap handlers via `seancePlayOne()`.
    - Fixed the two edge alignment clusters detected during deep inspection: `l'hôpital / la gare / l'aéroport` (`327..330`), `Étudiant / à Montréal / Elle étudie à l / Bonjour, je m'appelle . / J'ai ans.` (`348..361`), verified via bimodal RMS energy checks across all 366 sliced MP3s (`0` suspicious overlaps) and multimodal listening of `verify_reel.mp3` + `tail_359_383.mp3`.
  - Preserved all **40 complete full-book units**, **35 / 58 Gemini AI scenes**, native Séance viewer (`v23`), scrollable exercises (`v21`), and phone/tablet balance.

## Test results
- **Automated (`node --check` all 15 JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.` (validates existence and `> 1 KB` size of all **366** `communication/audio/s1/<id>.mp3` files).
- **Live HTTP Rollout**: Verified `READY at attempt=9 communication=200 styles=200 app=200 seance_audio=200 clip=200 seances=200 a1=200`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) can be regenerated with `image-generator` once the ~4h57m `HTTP 429` quota cooldown resets.

## Next steps
- Study all 40 *Communication Progressive* units and «حصص A1» together at `https://elsousypharmacy-create.github.io/Frensh/communication/`, and optionally regenerate the final 23 scenes (`u23_d1`, `u24_d1`–`u40_d1`) once Gemini image quota resets.
