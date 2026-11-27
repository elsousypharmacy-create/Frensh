# ElevenLabs
- Voice: Rose (J98ihvzfUhntVxCl0jCF) · model eleven_multilingual_v2
- seance-N.txt = one French line per row (Séance 1 ≈ 6.3k chars, Séance 2 ≈ 9.7k chars)
- Generate the whole file as one mp3, upload it, then: Scribe timestamps -> cut by ids-N.json -> seances/audio/<id>.mp3
- Re-run `python build_web.py`: pages switch from the device voice to the ElevenLabs audio automatically.
