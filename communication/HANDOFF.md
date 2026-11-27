# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v24)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `8c80f9f51a81ae370d7ca1549c2fd27c2d6c21c3`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/seances/`, `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v24)
- `communication/audio/seance_1.mp3?v=24` (`3.06 MB`), `communication/data/seance_audio.js?v=24` (`366` exact `[start, end]` timestamps) — Single-file preloaded MP3 sprite aligned via punctuation-aware Dynamic Programming (`max anchor deviation 0.68s`) covering 100% of `seance-1.html` clickable sentences and dialogues (`watchSeanceClip` `requestAnimationFrame` + `timeupdate` cutoff).
- `communication/app.js?v=24`, `styles.css?v=24`, `index.html?v=24`, `sw.js` (`sousi-comm-a1-v24`) — Native DOM Seance viewer (`loadSeanceContent`, `renderSeanceViewer`, `playSeanceAudio`, `watchSeanceClip`) with safe-area `.seanceTopbar`, pure Arabic headers, collapsible **`i`** explanation buttons, Intro Slide (`مقدمة الحصة`), `v21` scrollable exercises, and phone/tablet balance.
- `communication/data/full_g1.js`..`full_g8.js` — All **40 textbook units** (`pp. 8–121`) transcribed verbatim with `57` synced dialogues (`480` calibrated turns), `751` 1-to-1 `{ fr, ar }` vocabulary pairs, `299` `Manières de dire`, `58` `Grammaire` boxes, `270` `Activités`, `57` native human MP3 tracks (`audio/u1_d1..u40_d1.mp3`), and `58` `800x450` dark-obsidian scene JPGs (**35 AI-generated**, 23 vector remaining in `u23_d1`, `u24_d1`–`u40_d1`).

## Test results
- `node --check` (all 15 JS files) + `node communication/tests/verify.mjs`: `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- Live HTTP check: `READY at attempt=8 communication=200 styles=200 app=200 seance_audio=200 mp3=200 seances=200 a1=200`.

## Known issues
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) hit Gemini `HTTP 429` (`~4h57m` cooldown) and can be upgraded once quota resets.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- App covers 100% of the 40-unit *Communication Progressive A1* coursebook plus live-discovered *Séances A1* inside one unified shell; optionally regenerate the final 23 scenes after quota reset.
