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
- 8 Dec scoring loop (qa_listen.py, gemini-3.5-flash, strict producer prompt): v3 5.1/5.3; raw AI singer (no conversion) 6.7; v4a 5.3 (4-stem arrangement dynamics: drums out in bridge, softer verses; cleaner vocal chain); v4b 5.8 (+30% AI singer blended under converted vocal); v5a 5.7 / v5b 5.9 (listener's fix list: carve 280 Hz in music, de-ess 6.5k, air shelf, doubles hard-panned and de-harshed, chorus vocal +1.5 dB; 45% blend). v5b saved as ritual_pushpam-voice_v4.mp3. Plateau ~6: limit = source vocal quality + voice conversion artefacts, not the mix.

## 8 Dec, AI vocals only (Pushpam: drop his voice, reach 9, try free models)
Judge = qa_listen.py --kind song. g35 = gemini-3.5-flash (main), g38 = gemini-3.8-flash (fallback, kinder).
- ai-vocal_v3 (raw Mureka V9.5): 6.7 g35, 6.5 g38. Still the best.
- ai-vocal_v5_mastered (light EQ/de-ess/section automation on the master): 6.5 g35, rerun 5.8.
- ai-vocal_v6_mastered-doubles (v5 + chorus drums/bass lift + panned doubles): 8.1 g38 but 6.0 g35. Same file, judge spread about 2 points.
- ai-vocal_v4_acestep (free ACE-Step 1.5 turbo, local CPU, no LM, 8 steps, config acestep_full1_v1.toml): 5.8 g38; 30 s test 4.2 g35. Robotic pitch snapping, monotone dynamics.
- CPU notes: ACE-Step needs ACESTEP_VAE_DECODE_CHUNK_SIZE=48 and LM off (1.7B LM and default decode OOM at 15 GB). 4-min take about 35 min.
- Conclusion: no free CPU path beats Mureka. 9 needs better source takes (HF token for GPU Spaces, or Creative Claw credits for several takes and pick best).
- 8 Dec 13:50 UTC, HF token (secrets/hf_token.txt): ACE-Step v1.5 official Space broken ("model not initialized"); ACE-Music/ACE-Step v1 RepositoryNotFoundError; YuE2 (mrfakename/yue2-3b) needs 450 s GPU, over the free limit; tencent/SongGeneration only exposes transcribe. Working: ASLP-lab/DiffRhythm2 (ai-vocal_v7_diffrhythm2, 4:00) and victor/ace-step-jam (ACE-Step, ran out of quota mid-take). Free ZeroGPU quota is a few minutes a day (resets ~24 h). Gemini 3.5/3.8-flash free quota also hit (429), so v7 was only judged by flash-lite: 7/10, not comparable. Scripts in 04 Build Files/hf-spaces/.
- 8 Dec 14:40-16:20 UTC: Suno refused v1 lyrics ("contain copyrighted material"); Pushpam chose all-new lyrics. Lyrics v3 "Out of Service (Ritual)" after 12 rewrites scored by a strict virality judge (5 -> 7/10, plateau); iterations in 04 Build Files/lyric-iterations. Suno v6-mini (free plan, Pushpam's Chrome) takes: v8_suno-a 2:46 = 6.2, v9_suno-b 3:02 = 6.0 on gemini-3.5-flash. Judge flags pitch-snap/phase artefacts on every AI singer (Mureka, ACE, DiffRhythm, Suno); none above 6.7.
- 9 Dec 05:20-05:45 UTC: Pushpam said AI vocals still sound robotic. Built humanize chain (04 Build Files/humanize/). v10_suno-a-humanized = 7/10 flash-lite (main judge quota out until ~08:00 UTC).

## 9 Dec 2026: Suno "human take" prompt (v11, v12)
- Suno v6-mini, style: dry close-mic, no autotune, natural drift + vibrato, audible breaths, live take, Rhodes/upright/brushes. Pushpam uploaded 3 files: 2 unique takes (A 3:13 = v11, B 3:06 = v12; "take 1" and "take 2" files are identical).
- gemini-3.5-flash overloaded ("high demand") all evening -> scores below are flash-lite (noisy, same file scored 7 then 5).
- Raw A 7 / 5, raw B 7. Humanized (WORLD 25/16 + breaths + mix): A 5.2, B 6.0 -> the WORLD resynth adds metallic tone to these already-natural vocals. Breaths-only light polish: A 6, B 6.5.
- Lesson: the prompt ("raw human vocal, no autotune...") helped more than DSP. On natural takes, skip humanize.py; at most breaths + light de-ess.
- Re-score v11/v12 raw on gemini-3.5-flash when demand eases.

## 11 Dec 2026: main-judge result + belt fix test
- v11 raw (Suno human take A) on gemini-3.5-flash: **7.8/10**, vocal naturalness 8.5 (best ever; before 6.8). Only HIGH: strained, slightly sharp belt ad-lib "Out of service, baby!" at 2:28-2:34; MEDIUM slurred 0:47-0:55, run loses pitch 1:23.
- v13_belt-fix-test: rubberband -25 c + EQ + -2.5 dB on that 7 s, spliced into the original mix. Lite judge now flags that spot as phasey/distorted -> processing the vocal hurts again. Keep v11 raw.
- Next route to 9: new Suno takes with the same human prompt plus "no belting, soft head-voice ad-libs, clear diction".

## 12 Dec 2026: Suno "soft take" (v14, v15)
- Same human prompt + "crisp clear diction, relaxed controlled delivery, no belting, soft head-voice and falsetto ad-libs, steady in-tune runs"; lyrics suno_v14 (final chorus tag soft/falsetto, no key change). Suno made 3:14 + 3:39 (+2 one-minute previews); Pushpam uploaded 3:14 (v14) and a 3:08 file (v15). Suno free downloads left: 1.
- gemini-3.5-flash overloaded again; flash-lite repeated 7x per file swings 3.5-8. Averages: v14 6.1, v15 6.1, v11 ~5.9 (same judge) = a tie within noise. v11 keeps its 7.8 main-judge score until re-scored.
- Flash-lite flags on soft takes: sibilance on "service", pitch on high "last time" (2:16), phasey chorus. The belt strain is gone.

## 12 Dec 09:30 UTC: real gemini-3.5-flash scores
- Raw: v14 7.7, v15 7.5, v11 6.5 (v11 got 7.8 on 11 Dec: the main judge also swings about ±1).
- v14's HIGH flags were mix-only (lead buried at 0:56 and 2:05-2:25). v14b = demucs, vocal x1.12 overall and x1.33 at 55-60 s and 124-147 s, +1.5 dB at 3 kHz on the vocal, backing -2 dB at 300 Hz and -1 dB at 124-147 s, loudnorm -14. No pitch processing. Scores 8.5 / 7.2 / 8.2 = **avg 8.0, best yet**; no HIGH flags left.
- v14c (backing -3.5 dB at 300 Hz) scored 7.1 once: noise or slightly worse. Keep v14b.
- Remaining MEDIUM flags: run at 0:49 snaps a bit, vocal cuts off dry at the phone sfx (1:03, 1:49), final chorus vocal not louder than verse 2.
