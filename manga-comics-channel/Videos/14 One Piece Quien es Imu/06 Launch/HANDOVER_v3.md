# HANDOVER: One Piece "¿Quién es Imu?" (Stormi Knows Anime), 10 Dec 2026

UPDATE 11 Dec 16:40 UTC (gate v7: music 18 dB under voice, no repeated frames): v9 swapped into the long booking (music now 20 dB under, 0 repeated frames, script v6), Shorts v8 swapped in too. GATE_IMU_v2.json, zernio_swap_IMU_v2.json. To rebuild: build_imu_v4.py with OP_SCRIPT=script_imu_es_v6.txt, then normalise the VO to -16 LUFS BEFORE mix.py.

STATUS (11 Dec 04:55 UTC): BOOKED AS A TEST BELOW THE VIRAL GATE (Pushpam picked "Post it anyway as a test" on the decision card). Long: Zernio post 6b1b8136be1c4ef8beaeb14a, Mon 14 Dec 23:00 UTC, kit IMU_launch_ES_v3.md, thumb v3 (zernio_booked_IMU_v1.json). Shorts IMU1/2/3 (v7e): 15/16/17 Dec 18:30 UTC, posts 6b1b814d9b0dc8d2cbe92df3 / 6b1b8151be1c4ef8beaeb1c2 / 6b1b81559b0dc8d2cbe92e1e (zernio_shorts_IMU_v1.json); their link points to the channel until the 15 Dec 00:15 UTC check swaps in the long link (scheduled task trig_01XseGRnfDGF6YRUAmenYSzQ). Related video on the Shorts still needs YT Studio.
Original gate result: Gate v5: video 85/100 (pass) but viral video 7.44 and script 7.86 (need > 8). Files: GATE_IMU_script_v1.json, GATE_IMU_v1.json, 00 Channel/GATE-LOG.md.

## Final files
- Video: IMU_ES_v8.mp4 (8:15) on Drive AI/Stormi Knows Anime/14 One Piece Quien es Imu/Renders (id 1w2sbVLHzxaa-8l8Ye7X4B4h1tkZt_WoW). v5, v6 there too. Not in project files (disk full on /mnt for big files).
- Shorts (not booked, need a live long first): Renders/Shorts/SKA_IMU1/2/3_v7e.mp4 + covers. Spec 04 Build Files/shorts_spec_imu_v2.json (body times match v8 = v6 audio).
- Thumb: 06 Launch/thumb/IMU_thumb_ES_v3.jpg (one face + "¿DIOS O DEMONIO?"). Kit: IMU_launch_ES_v2.md (chapters there are v5; use 01 Script/IMU_chapters_ES_v8.txt for v8).
- Audio: 05 Production (Drive) IMU_vo_full_v8_cbx.wav, IMU_music_v2.wav (Kevin MacLeod CC BY, credits in kit).

## Rebuild
1. Pages: scans-hot.planeptune.us -> /tmp/claude-0/op/p{ch}/c{ch}-{ppp}.jpg; clean balloons: 04 Build Files/bubble_clean_v1.py -> /tmp/claude-0/opc/...
2. VO: Chatterbox venv (python3 -m venv cbx; pip install chatterbox-tts "setuptools<81"), vo_chatterbox_imu_v2.py SCRIPT OUTDIR (respell map, sentence split), then vo_tighten_v1.py IN OUT. Check each line with faster-whisper (initial_prompt with names).
3. build_imu_v4.py with env OP_PAGEROOT OP_VODIR OP_VOFULL OP_SCRIPT=script_imu_es_v5.txt OP_SHOTS OP_CHAP OP_MD; render Tools/mangacut/mangacut_v5.py (run from /tmp, not from /mnt cwd), mix.py with music v2, then alimiter 0.84 + 3.5 s fade + faststart.
4. Shorts: 11 Shorts Growth Dec/04 Build Files/make_short_v7.py (coldwav = same voice) + fix_endaudio_v11.py (CTA_WAV).

## Lessons
- Chatterbox truncates or adds 10 s of junk on lines > 150 chars: speak sentence by sentence. "Joy Boy" -> respell "Yói Bói"; "Mary Geoise" -> "Mari Yois". Comma respell "Imu, no" sounds like "humo": don't.
- qa_listen on flash-lite flagged "abrupt ending" twice; whisper showed the ending complete. Verify HIGHs by transcript.
- Balloon blanking removes English but leaves many empty white bubbles; panel still docks for static B&W + AI voice.
- Next lever to pass > 8: a human-sounding Spanish voice and coloured/animated visuals, not more script edits.
