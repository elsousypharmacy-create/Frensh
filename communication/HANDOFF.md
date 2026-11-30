# HANDOFF — Communication Progressive A1

Updated: 2026-11-28

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v28)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `d725b6d5d91429d63f27215b82db79d92fe38530`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/seances/`, `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v28)
- `communication/data/seance_memory.js?v=28` + `img/s1_*.jpg`, `img/s2_*.jpg` — Luminous slide themes, visual Parisian artwork, slide-level «خيط الذاكرة» summary cards with key-phrase chips across all 9 Séance 1 + 15 Séance 2 slides, and 68 curated Egyptian-Arabic phrase hooks (`COMM_SEANCE_MEMORY.phraseHooks`).
- `communication/app.js?v=28`, `styles.css?v=28`, `index.html?v=28`, `sw.js` (`sousi-comm-a1-v28`) — Illustrated Seance list cards, ★ Favorites across Seances/Units/Verbs, inline personal memory-hook editor (`state.favorites`, `state.hooks` backed up in JSON export/import), and Reverse Active Recall Speed Sprint (`renderActiveRecallSprint`, `عربي ← فرنساوي` with 4s speed bar & auto re-queue for slow/forgotten cards).
- `communication/audio/s1/<id>.mp3` (`366` clips) + `communication/audio/s2/<id>.mp3` (`611` clips) + `communication/data/seance_audio.js?v=28` — Instant native human MP3 playback in Seances, Favorites, and Speed Sprint.
- `communication/data/full_g1.js`..`full_g8.js` — All **40 textbook units** (`pp. 8–121`) transcribed verbatim with `57` synced dialogues (`480` calibrated turns), `751` 1-to-1 `{ fr, ar }` vocabulary pairs, `299` `Manières de dire`, `58` `Grammaire` boxes, `270` `Activités`, `57` native human MP3 tracks (`audio/u1_d1..u40_d1.mp3`), and `58` `800x450` dark-obsidian scene JPGs (**35 AI-generated**, 23 vector remaining in `u23_d1`, `u24_d1`–`u40_d1`).

## Test results
- `node --check` (all JS files) + `node communication/tests/verify.mjs`: `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- Live HTTP check: `READY at attempt=1 communication=200 styles=200 app=200 seance_audio=200 clip_start=200 clip_end=200 seances=200 a1=200`.

## Known issues
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) hit Gemini `HTTP 429` (`~4h57m` cooldown) and can be upgraded once quota resets.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- App covers 100% of the 40-unit *Communication Progressive A1* coursebook plus live-discovered *Séances A1* inside one unified shell; optionally regenerate the final 23 scenes after quota reset.
