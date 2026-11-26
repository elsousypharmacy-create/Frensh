# HANDOFF — Communication Progressive A1

Updated: 2026-11-27

## Deployment status
- **Status**: Deployed and live on GitHub Pages (`main` branch, `/communication/`, v4)
- **Live URL**: `https://elsousypharmacy-create.github.io/Frensh/communication/`
- **App Commit SHA**: `9690edda7c4974db206656310f693432150b5263`
- **Restrictions upheld**: Zero modifications or deletions outside `/communication/`; `/a1/`, `/progressive/`, root `index.html`, and GitHub Pages settings untouched. No force push; no API keys.

## Latest upgrades (v4)
- **Visual identity**: Added user's 512×512 PNG logo (`communication/logo.png`), Google Fonts `Cairo` (`400;600;700;800`), and Antigravity-inspired dark obsidian/indigo/cyan-violet palette (`styles.css?v=4`).
- **Original Video Player (Stage 1)**: Added `IndexedDB` (`sousi-comm-media-v1`) storage per 5-unit group (`group-0`..`group-7`) with playback speed (`0.75×`/`0.9×`/`1.0×`), `±5s` skip, per-unit saved start timestamp (`state.unitTimes[uid]` in `localStorage`), and `A–B` sentence loop + collapsible YouTube embed fallback.
- **Listening & Pronunciation**: Fixed nasal lookahead in `pronunciation.js?v=4` so `madame`, `une`, `monsieur`, `pomme`, `semaine` are never falsely marked nasal; added `🎧 وضع الاستماع` blind-listening blur mode in Stage 1.
- **Cache busting**: Versioned CSS/JS assets (`?v=4`) in `index.html` and bumped Service Worker cache to `sousi-comm-a1-v4`.

## Test results
- `node --check` on `app.js`, `sw.js`, `data/units.js`, `data/pronunciation.js`, `tests/verify.mjs`: PASS.
- `node communication/tests/verify.mjs`: PASS (`40 units, 400 cards, 165 exercises, 445 pron entries, manifest/SW scope & security checks ok.`).
- Live browser & mobile QA (`428×926`): 0 404s, 0 JS errors, no horizontal overflow; verified `logo.png`, `Cairo`, Antigravity palette, non-nasal fixes, blind-listening toggle, video section, all 5 lesson stages, SRS, and `localStorage` persistence.

## Known issues
- Existing `/a1/` app has a pre-existing runtime console error (`Uncaught ReferenceError: dayIdx is not defined` at `a1/:2033`), left untouched per project restrictions.
- Local MP4 videos and PDF book require one-time device selection (`IndexedDB` is per-browser/device).

## Next steps
- Select your original MP4 compilation videos per group in Stage 1 and bookmark each unit's start timestamp.
- Optionally add verbatim multi-speaker dialogues for Units 6–40 later.
