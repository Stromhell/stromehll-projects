# HANDOVER: One Piece 1202 SPOILERS (Stormi Knows Anime), 15 Dec 2026

STATUS: BOOKED. Long: Zernio 6b21ab5c81bcbb93f92c58b3, Tue 15 Dec 23:00 UTC, title "ONE PIECE 1202 SPOILERS | ¡SHURI MATÓ A SU PADRE y BROOK la salva de IMU!", thumb thumb/OP1202S_thumb_ES_v3_adobe.jpg, kit OP1202S_launch_ES_v2.md. Gate v8: 90/100, viral 7.6 (script 89 / 7.7), listen 8.4 no HIGH (GATE_OP1202S_v1.json, GATE-LOG line).
To free the slot, God Valley -> 16 Dec, Naruto sellado TBV -> 17 Dec, Sarada Mangekyo -> 18 Dec (all 23:00 UTC; zernio_shift_for_OP1202S_v1.json). Growth thread told.
Shorts SP1202A/B/C booked 16/17/18 Dec 01:00 UTC (zernio_booked_SP1202*_v1.json); links point to the channel until the long is live (growth thread swaps).
Sources (text spoilers, agreed): El Comercio 15 Dec 09:32, Anime Explained 15 Dec, Otakukart, Fandomwire. No leaked raws used.

## Files
- Render OP1202S_ES_v3.mp4 (6:17, -14.9 LUFS, TP -2.2): Drive Stormi Knows Anime/18 One Piece 1202 Spoilers/Renders (id 1L5WX_7FnY8yYFIZHDrwQ2UnnWVpoJcnD); v2 there too (SFX too loud).
- Script 04 Build Files/script_op1202s_es_v2.txt; build build_op1202s_v1.py (env OP_VODIR/OP_SCRIPT/OP_SHOTS...); VO Chatterbox vo_chatterbox_op1202s_v2.py; transcript check vo_check_op1202s_v1.py.
- Mix: mix.py with SFX copies at -7 dB, then audio: alimiter limit 0.3 -> volume +7.8 dB -> 192k alimiter 0.7 -> 48k -> AAC 256k. Clips: anime_clips_v2.py elbaph 8.45-9.4@52.4, ep1000 11.0-12.2@288.6.

## Lessons
- Chatterbox + Animagine + whisper together OOM a 15 GB box: art runs died silently (no 'saved'). Run art alone after VO.
- Chatterbox (no other load) ~13 it/s: 45 lines in ~25 min. Whisper per-line check caught 9 bad lines (One Piece -> 'en el PS', 'frenando' -> 'Fernando').
- qa_listen claimed 'voice ends 5:44, 33 s empty' on v2: false (whisper shows narration to 6:11). Verify HIGHs by transcript.
- ffmpeg alimiter + single-pass loudnorm missed -1 dBTP repeatedly; the chain above works.
- Next for 1202: release day 20 Dec (Sun) chapter video with real pages; the daily trigger handles it.
