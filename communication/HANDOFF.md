# HANDOFF — Communication Progressive A1

Updated: 2026-11-28

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v29)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `a58097ba6da424abaff8ce59935baddaf61073b5`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/seances/`, `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v29)
- `communication/data/seance_memory.js?v=29` — Clean text-only «خيط الذاكرة» slide summaries with key-phrase chips across all 9 Séance 1 + 15 Séance 2 slides, subtle per-slide accent theme tags, and 68 curated Egyptian-Arabic phrase hooks (`COMM_SEANCE_MEMORY.phraseHooks`) — zero Seance cover images per user preference.
- `communication/app.js?v=29`, `styles.css?v=29`, `index.html?v=29`, `sw.js` (`sousi-comm-a1-v29`) — Restored crisp `.iosList` / `.seanceRow` layout while preserving ★ Favorites across Seances/Units/Verbs, inline personal memory-hook editor (`state.favorites`, `state.hooks`), and Reverse Active Recall Speed Sprint (`renderActiveRecallSprint`, `عربي ← فرنساوي`).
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
