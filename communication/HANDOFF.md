# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v21)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `c997ba9adb3d3dfcf2b740b5d1b402f9813a8fa4`
- **Restrictions upheld**: Zero edits outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched.

## Architecture (v21)
- `communication/app.js?v=21`, `styles.css?v=21`, `index.html?v=21`, `sw.js` (`sousi-comm-a1-v21`) — Scrollable exercise stream (`.actStream` / `.actCard`) grouped by textbook activity with `[data-scroll-act]` jump pills, scroll-position preservation (`prevFocusScroll`) on re-render, batch fill checking/reveal (`checkFillAll`, `data-fill-check-all`, `data-fill-reveal-all`), balanced mobile (`< 580px`: `15.5px` base) vs tablet (`>= 580px`: `18px` base, full-bleed `--shell-max: 920px`/`980px`) responsive CSS, upcoming units section in `renderHome()`, plus `--fs` font-size selector (`عادي / كبير / كبير جدًا`).
- `communication/data/full_g1.js`..`full_g8.js` — All **40 textbook units** (`pp. 8–121`) transcribed verbatim with `57` synced dialogues (`480` calibrated turns), `751` 1-to-1 `{ fr, ar }` vocabulary pairs, `299` `Manières de dire`, `58` `Grammaire` boxes, `270` `Activités`, `57` native human MP3 tracks (`audio/u1_d1..u40_d1.mp3`), and `58` `800x450` dark-obsidian scene JPGs.

## Test results
- `node --check` (all 14 JS files) + `node communication/tests/verify.mjs`: `PASS: 40 units, 420 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`
- Live HTTP check: `READY at attempt=6 communication=200 styles=200 app=200 a1=200`.

## Known issues
- Scenes created after `image-generator` HTTP 429 quota exhaustion (`u6_d2..u10_d1`, `u15_d2..u15_d3`, `u21_d1..u40_d1`) use dark editorial vector art and can be optionally regenerated as AI illustrations once quota resets.
- Existing `/a1/` app has pre-existing `ReferenceError: dayIdx is not defined` at `a1/:2033` (untouched).

## Next steps
- App covers 100% of the 40-unit *Communication Progressive A1* coursebook; optional future enhancement: upgrade vector scenes in Units 6–10 & 21–40 to AI art or run mobile Playwright QA on `v18`.
