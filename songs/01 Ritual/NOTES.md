# 01 Ritual — production notes
- Lyrics: Pushpam original -> sensual rewrite v1 (01 Lyrics).
- Music: Creative Claw, music/mureka-v9.5, custom lyrics (30 credits), job ddb4dd69-407b-4c3b-984d-740c3cfa1860, 4:34. Prompt in 02 Prompts.
- Vocal split: Demucs htdemucs --two-stems vocals (local, free).
- Voice: Seed-VC singing model (f0-condition True, 15 diffusion steps, no pitch shift), target = Pushpam voice kit voice/pushpam.wav. CPU, RTF ~11 (~50 min).
- Mix: vocal HPF 90 Hz, comp 3:1, +2 dB 3.5 kHz, short echo/room, over instrumental, loudnorm -14 LUFS, TP -1.
- Renders: ritual_ai-vocal_v1.mp3 (AI singer), ritual_pushpam-voice_v1.mp3 (Pushpam voice). Stems in 03 Renders/stems.
- No ElevenLabs used.
- v2 (7 Dec): Pushpam sent his own voice sample (voice/pushpam-sample-2026-12-07, Drive AI/Songs/Voice samples). Seed-VC target = 15 s cleaned clip of it. Vocal raised ~+6 dB vs music (vocal x2.4 + comp makeup, music -2 dB), loudnorm -14. File ritual_pushpam-voice_v2.mp3.
- v3 (8 Dec): Pushpam's review (pitch warble, flat dynamics, clipped endings/sibilance, needs doubles/harmonies/ad-libs, polished mix) logged as QA lessons L107-L111. New Mureka take (job 21d35623-e324-4ab1-8aaa-1d3afa838964) with directed performance (natural untuned baritone, soft verses, chest-mix chorus, airy bridge, harmonies, sparse ad-libs). Seed-VC 25 steps (was 15). Mix: 04 Build Files/mix_v3.sh = HPF 90, -2.5 dB @280 (mud), de-esser, 2.5:1 comp, light exciter saturation, presence/air EQ, section automation (verses 0.82, choruses 1.15, final chorus 1.30, bridge 0.95), chorus-only ADT doubles L/R + low octave double, plate-style reverb + 441 ms ping delay lanes, music -2 dB, loudnorm -14. File ritual_pushpam-voice_v3.mp3 (4:12).
