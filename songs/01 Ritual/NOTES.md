# 01 Ritual — production notes
- Lyrics: Pushpam original -> sensual rewrite v1 (01 Lyrics).
- Music: Creative Claw, music/mureka-v9.5, custom lyrics (30 credits), job ddb4dd69-407b-4c3b-984d-740c3cfa1860, 4:34. Prompt in 02 Prompts.
- Vocal split: Demucs htdemucs --two-stems vocals (local, free).
- Voice: Seed-VC singing model (f0-condition True, 15 diffusion steps, no pitch shift), target = Pushpam voice kit voice/pushpam.wav. CPU, RTF ~11 (~50 min).
- Mix: vocal HPF 90 Hz, comp 3:1, +2 dB 3.5 kHz, short echo/room, over instrumental, loudnorm -14 LUFS, TP -1.
- Renders: ritual_ai-vocal_v1.mp3 (AI singer), ritual_pushpam-voice_v1.mp3 (Pushpam voice). Stems in 03 Renders/stems.
- No ElevenLabs used.
- v2 (7 Dec): Pushpam sent his own voice sample (voice/pushpam-sample-2026-12-07, Drive AI/Songs/Voice samples). Seed-VC target = 15 s cleaned clip of it. Vocal raised ~+6 dB vs music (vocal x2.4 + comp makeup, music -2 dB), loudnorm -14. File ritual_pushpam-voice_v2.mp3.
