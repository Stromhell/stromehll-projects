# HANDOVER: 13 Naruto Live Action (Stormi Knows Anime), 10 Dec 2026

**BOOKED** Sun 13 Dec 2026 23:00 UTC, Zernio post 6b1b3972a604b8e4d22ddca8 (YouTube account 6b00ba86a42f4cf9f57677a1).
Title: NARUTO LIVE ACTION | ¿El actor de SHŌGUN será el HOKAGE? Todo lo CONFIRMADO de la PELÍCULA. Thumb 06 Launch/thumb/NLA_thumb_ES_v3.jpg. Kit 06 Launch/NLA_launch_ES_v3.md.
Final file: Renders/NLA_ES_v12b.mp4 (7:38, Chatterbox ES voice, -15.3 LUFS, -1.6 dBTP). Gate 06 Launch/GATE_NLA_video_v1.json: 85/100, video viral 8.04 (narrow; v11 was 7.7), script 8.42.

Shorts (GATE_NLA_shorts_v1.json, all >8): S1 Sanada 14 Dec 20:10 UTC (6b1b3b59c1b6847b3fa56043), S2 Kakashi 15 Dec (6b1b3b5d1cb8ee601eb0ca72), S3 12-year-old problem 16 Dec (6b1b3b60d36b9da96ce086d6). Files in Reels/. Scheduled task 14 Dec 00:15 UTC (trig_01F56K8GHdLP6YE5b67xbkNY) swaps the channel URL for the long's URL in their description + first comment.

## Pipeline (04 Build Files)
script_nla_es_v12.txt -> build_nla_v7.py (NLA_VER=v12 NLA_VODIR=voice_cbx NLA_TRIM=1) -> shots json -> Tools/mangacut/mangacut_v5.py -> mix_nla_v1.py (music 0.24) -> master (afade out 2.5 s, +2.6 dB, alimiter 0.63).
Voice: `--cbx PART/N` = Chatterbox Multilingual (venv /tmp/claude-0/cbx, ref chatterbox_es/ref_exploradores_librivox_PD.wav, exag 0.6, cfg 0.4). Whisper check per line: wcheck7.py.
Spanish caption cards: caps_nla_v1.json -> 03 Frames/es/*.png (PatrickHand font), used with es=KEY. Every shot split into chunks of <=4 s.
Shorts: shorts_spec_nla_v6.json, make_short_v7 (coldwav) + fix_endaudio_v11 (CTA_WAV) + book_shorts_nla.py.

## Lessons
- Spanish voices read "Hokage" as "Okaje": write Jokague in narration (stamps keep Hokage). Kokoro also needs sh phoneme fix for Kakashi/Kishimoto.
- Sub-zooms on small manga crops look pixelated: only sub-crop when the window stays >= 700x450 source px.
- Caption cards must sit inside the frame (margin 0.78) or they run under the logo.
- The viral panel moved 7.7 -> 8.04 only when the first second opened on the freshest report instead of month-old "es oficial" news.
- gemini flash-lite listen scores swing 4-9 on the same voice; confirm every HIGH with whisper.
- /mnt/project-files was full (ENOSPC): all work in /tmp/claude-0/nla, uploaded to Drive.
