# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v25)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `78a73659e30e2b8eb12caf552fec778179a9e78b`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/seances/`, `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v25)
- `communication/audio/s1/<id>.mp3` (`366` faded `24 kHz` mono MP3 clips, ~2.78 MB total) + `communication/data/seance_audio.js?v=25` — Replaced single-file seeking sprite with 366 direct per-phrase MP3s aligned via tightened anchor-locked Dynamic Programming (`max anchor deviation 0.67s`) + explicit RMS-valley fixes (`Étudiant / à Montréal`, `l'hôpital / la gare`, `Bonjour, je m'appelle . / J'ai ans.`, `Elle étudie à`), eliminating iOS CoreMedia seeking issues.
- `communication/app.js?v=25`, `styles.css?v=25`, `index.html?v=25`, `sw.js` (`sousi-comm-a1-v25`) — Native DOM Seance viewer without duplicate `.hd` slide headings, pure Arabic headers in safe-area `.seanceTopbar`, collapsible **`i`** explanation buttons, Intro Slide (`مقدمة الحصة`), synchronous tap-gesture `seancePlayOne()` audio, `v21` scrollable exercises, and phone/tablet balance.
- `communication/data/full_g1.js`..`full_g8.js` — All **40 textbook units** (`pp. 8–121`) transcribed verbatim with `57` synced dialogues (`480` calibrated turns), `751` 1-to-1 `{ fr, ar }` vocabulary pairs, `299` `Manières de dire`, `58` `Grammaire` boxes, `270` `Activités`, `57` native human MP3 tracks (`audio/u1_d1..u40_d1.mp3`), and `58` `800x450` dark-obsidian scene JPGs (**35 AI-generated**, 23 vector remaining in `u23_d1`, `u24_d1`–`u40_d1`).

## Test results
- `node --check` (all 15 JS files) + `node communication/tests/verify.mjs`: `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- Live HTTP check: `READY at attempt=9 communication=200 styles=200 app=200 seance_audio=200 clip=200 seances=200 a1=200`.

## Known issues
- Remaining 23 placeholder vector scenes (`u23_d1`, `u24_d1`–`u40_d1`) hit Gemini `HTTP 429` (`~4h57m` cooldown) and can be upgraded once quota resets.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- App covers 100% of the 40-unit *Communication Progressive A1* coursebook plus live-discovered *Séances A1* inside one unified shell; optionally regenerate the final 23 scenes after quota reset.
