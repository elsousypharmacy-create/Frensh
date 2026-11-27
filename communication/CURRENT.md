# CURRENT — Communication Progressive A1

- **Deployment status**: Live on GitHub Pages (`200 OK`, v24 — Anchor-Locked 366-Phrase Native Audio Sprite for Séance 1)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `8c80f9f51a81ae370d7ca1549c2fd27c2d6c21c3`
- **Scope (`v24`)**:
  - **Precision 366-Phrase Native Audio Sprite for Séance 1 (`audio/seance_1.mp3?v=24`, `data/seance_audio.js?v=24`, `app.js?v=24`)**:
    - Transcoded full 382.67s ElevenLabs recording to mono 24kHz MP3 (`3.06 MB`, `-write_xing 1` exact seeking).
    - Ran punctuation-aware anchor-locked Dynamic Programming over 611 speech islands on the final transcoded MP3 waveform (`max anchor deviation = 0.68s`, most `0.01s–0.10s`) mapping **100% (`366 / 366`)** of `seances/elevenlabs/ids-1.json` phrases to exact non-overlapping `[start, end]` timestamps.
    - Added preloading (`ensureSeanceSpriteLoaded`), frame-accurate `requestAnimationFrame` + `timeupdate` clip termination (`watchSeanceClip`) in `app.js` with `0.7× / 1×` speed support and «صوت بشري» badge in `#seances`.
  - Preserved all **40 complete full-book units**, **35 / 58 Gemini AI scenes**, native Séance viewer (`v23`), scrollable exercises (`v21`), and phone/tablet balance.

## Test results
- **Automated (`node --check` all 15 JS files + `node communication/tests/verify.mjs`)**: PASS — `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- **Coverage Check**: `366 / 366` phrases matched in `seance-1.html` (`0` missing).
- **Live HTTP Rollout**: Verified `READY at attempt=8 communication=200 styles=200 app=200 seance_audio=200 mp3=200 seances=200 a1=200`.

## Known issues
- Pre-existing `/a1/` app logs `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched per restrictions; `/a1/` loads HTTP 200).
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) can be regenerated with `image-generator` once the ~4h57m `HTTP 429` quota cooldown resets.

## Next steps
- Study all 40 *Communication Progressive* units and «حصص A1» together at `https://elsousypharmacy-create.github.io/Frensh/communication/`, and optionally regenerate the final 23 scenes (`u23_d1`, `u24_d1`–`u40_d1`) once Gemini image quota resets.
