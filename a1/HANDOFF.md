# French A1 app — handoff notes

Live: https://elsousypharmacy-create.github.io/Frensh/a1/

## Files
- `a1/index.html` — the whole app (vanilla JS, RTL Arabic, Cairo font). localStorage key `frA1app_v1`.
- `a1/program.js` — 40-day program (`PROGRAM`): t, src/p, g (grammar notes), c ([fr, ar, emoji] cards), bank, sp, k (review/final).
- `a1/audio/{id}.mp3` — ElevenLabs clips. Ids covered are listed in `AUD` inside index.html: [[0,104],[190,219],[275,275],[400,459]]. Others fall back to the device's French TTS.
- `tools/` — audio cutting scripts (`cut3.py src spec ids outdir`) and the Scribe timestamp spans used (`tools/spans`).

## Features
- Spaced repetition: LV=[0,1,3,7,16,35,80] days, grades L/U/R on card back. Reverse cards (Arabic front) from box ≥ 2.
- Silent letters red (`.sl`), nasal sounds blue (`.na`).
- Home dashboard: level card + 4 stats, today's lesson card (animated emoji per day `DEMO`, progress ring), swipe left → 40-day map.
- Card back: normal/slow audio, record & compare, inline YouGlish video (on tap), grade buttons.

## Audio workflow (ElevenLabs)
1. Generate speech: model eleven_multilingual_v2, voice Rose `J98ihvzfUhntVxCl0jCF`, one take.
2. Ahmed downloads the file and uploads it to the chat (the sandbox proxy blocks the download).
3. Transcribe with Scribe (free) → word timestamps → spans JSON.
4. `python3 tools/cut3.py <src.mp3> <spans.json> <ids> a1/audio/`, then extend `AUD`.
Remaining: week 2 onward.

## Open items
- YouGlish: free embed has a daily quota and non-commercial terms. Before selling, either remove it or get a license; alternative = curated YouTube clips (videoId + start/end) per sentence, or multi-voice ElevenLabs.
- Book content belongs to CLE: permission needed before selling.

## YouTube clips (replacing YouGlish)
- `a1/yt/batch1..4.txt` = 638 sentences (`id|french`), one batch per Gemini account.
- Gemini returns lines `id|videoId|start|end` (seconds). Merge into `a1/yt.js` as `window.YT_CLIPS={id:["videoId",start,end],...}`.
- Card back plays the clip if the id is in YT_CLIPS, else falls back to YouGlish.
