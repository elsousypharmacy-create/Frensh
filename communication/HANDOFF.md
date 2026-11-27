# HANDOFF — Communication Progressive A1

Updated: 2026-11-28

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v27)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `91e917085dc47ae83f48c287526d14c0341b19ab`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/seances/`, `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v27)
- `communication/audio/s1/<id>.mp3` (`366` clips, ~2.78 MB) + `communication/audio/s2/<id>.mp3` (`611` clips, `~4.90 MB`) + `communication/data/seance_audio.js?v=27` (`"2".v = 27`) — Precision-aligned `24 kHz` mono MP3 clips covering **100%** of Séance 1 (`366/366`) and Séance 2 (`611/611`, `595` aligned/RMS-valley-split + `16` shared-hash `s1/` copies). In `v27`, fixed all 4 remaining Séance 2 boundary regions (`8..19`, `141..158`, `540..565`, and `574..605`) after a 123-point grid ear audit and 74-clip dedicated verification across 5 reels.
- `communication/index.html?v=27`, `sw.js` (`sousi-comm-a1-v27`), `tests/verify.mjs`, `app.js` — Cache-busted to `v27` so both `seance_audio.js` and individual `s2/*.mp3?v=27` URLs refresh cleanly on mobile devices.
- `communication/data/full_g1.js`..`full_g8.js` — All **40 textbook units** (`pp. 8–121`) transcribed verbatim with `57` synced dialogues (`480` calibrated turns), `751` 1-to-1 `{ fr, ar }` vocabulary pairs, `299` `Manières de dire`, `58` `Grammaire` boxes, `270` `Activités`, `57` native human MP3 tracks (`audio/u1_d1..u40_d1.mp3`), and `58` `800x450` dark-obsidian scene JPGs (**35 AI-generated**, 23 vector remaining in `u23_d1`, `u24_d1`–`u40_d1`).

## Test results
- `node --check` (all JS files) + `node communication/tests/verify.mjs`: `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- Live HTTP check: `READY at attempt=1 communication=200 styles=200 app=200 seance_audio=200 clip_start=200 clip_end=200 seances=200 a1=200`.

## Known issues
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) hit Gemini `HTTP 429` (`~4h57m` cooldown) and can be upgraded once quota resets.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- App covers 100% of the 40-unit *Communication Progressive A1* coursebook plus live-discovered *Séances A1* inside one unified shell; optionally regenerate the final 23 scenes after quota reset.
