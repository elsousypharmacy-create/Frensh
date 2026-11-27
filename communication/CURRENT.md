# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v26 — 611 Precision-Sliced iOS-Safe MP3 Clips for Séance 2)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `c1298013b750a20b69505689ab24698744bea7f3`
- **Scope (`v26`)**:
  - **611 Direct iOS-Safe MP3s for Séance 2 (`audio/s2/*.mp3`, `data/seance_audio.js?v=26`)**:
    - Aligned all phrases from `uploaded_media_1795809021887.mp3` (`688.118s`, `24 kHz` mono PCM) across `seances/elevenlabs/ids-2.json` (`611 / 611` items), discovering **16** exact shared-hash deduplications with `ids-1.json` (`nous`, `je parle`, `vous`, `ils`, `elles`, `je fais`, `Je suis étudiant.`, `mon`, `les`, `aux`, `des`, `l'`, `être`, `étudiant`, `avoir`, `Elle`) copied 1-to-1 from same-voice `audio/s1/<id>.mp3` clips so all `611` phrases play with native human audio (zero robotic TTS fallback).
    - Corrected the swapped possessive table order (`350/351` & `354/355`), `566..573` slide shift, and rapid final table pairs (`574..605`) at sub-50ms RMS breath valleys, plus click-free fade-in/fade-out encoding (`~4.88 MB` across 611 files), verified end-to-end by direct audio inspection (`verify_reel_s2_a.mp3`, `verify_reel_s2_b.mp3`, `s2_fix6.mp3`).
    - Auto-activated the «صوت بشري» badge and instant tap playback in `app.js` for Séance 2 alongside Séance 1 (`366` + `611` = `977` sliced clips total), bumped cache/SW to `v26`.
  - Preserved all **40 complete full-book units**, **35 / 58 Gemini AI scenes**, native Séance viewer (`v23`/`v25`), scrollable exercises (`v21`), and phone/tablet balance.

## Test results
- **Automated (`node --check` all JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.` (validates existence and `> 1 KB` size of all **366** `audio/s1/*.mp3` and **611** `audio/s2/*.mp3` files).
- **Live HTTP Rollout**: Verified `READY at attempt=1 communication=200 styles=200 app=200 seance_audio=200 clip_start=200 clip_end=200 seances=200 a1=200`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) can be regenerated with `image-generator` once the ~4h57m `HTTP 429` quota cooldown resets.

## Next steps
- Study all 40 *Communication Progressive* units and «حصص A1» together at `https://elsousypharmacy-create.github.io/Frensh/communication/`, and optionally regenerate the final 23 scenes (`u23_d1`, `u24_d1`–`u40_d1`) once Gemini image quota resets.
