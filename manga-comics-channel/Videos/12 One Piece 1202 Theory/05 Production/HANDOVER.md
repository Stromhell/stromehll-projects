# HANDOVER: One Piece 1202 theory (ES), 11 Dec 2026

**Status: BOOKED AS A TEST below the gate (Pushpam's decision card, 11 Dec 15:37 UTC).** Zernio post 6b1c1f77e0f59c593be5a30a, Fri 11 Dec 23:00 UTC, Stormi Knows Anime YouTube (account 6b00ba86a42f4cf9f57677a1).
- Title: ONE PIECE 1202 | IMU no vino por los niños, vino por LUFFY (y SHURI es la trampa)
- Thumbnail: 06 Launch/thumb/OPT1202_thumb_ES_v4.jpg ("¿TÍTERE DE IMU?"). Launch kit: 06 Launch/OPT1202_launch_ES_v4.md.
- Video: OPT1202_ES_v12e.mp4 (7:47, -14.7 LUFS, -1.3 dBTP) on Drive AI/Stormi Knows Anime/12 One Piece 1202 Theory/Renders (renders not in git).
- Last judged: v11d gate 65/100, viral panel 4.2/10 (GATE_OPT1202_video_v3.json). v12 adds gate v7 fixes: music_gap_db 18.9, repeat_frames 0, listen 8.6 (GATE_OPT1202_video_v4.json). Track its views against the gate score (growth thread).
- Shorts OP2T1 (Imu/títeres) and OP2T2 (humanos disfrazados) scored 5.4 / 5.0 -> DRAFT, not booked (06 Launch/shorts/VIRAL_OP1202_shorts_v1.json). Shorts need >8.

## Pipeline (reuse for the next anime long)
1. Script `04 Build Files/script_opt1202_es_v9.txt` (PAGE | opts | text, `@` section lines). Captions `caps_opt1202_v9.json` (by line number).
2. Voice: Chatterbox Multilingual, `Tools/mangacut/vo_chatterbox_v3.py SCRIPT OUTDIR` (venv /tmp/claude-0/cbx, setuptools<81, ref 00 Channel/Voice/chatterbox_es/ref_exploradores_librivox_PD.wav, exaggeration 0.6, cfg 0.4). ~1.5 min per line on CPU; run one process only.
3. Spanish re-lettering: `Tools/mangacut/balloon_ocr_v2.py OUT.json pages...` -> translate to {page:id: text} JSON -> `letter_es_v4.py SRC_ROOT DST_ROOT balloons.json es.json ComicNeue-Bold.ttf` (keys `page:#x,y,w,h` for balloons OCR misses). JSONs in 00 Source/lettering_es/.
4. Build `build_opt1202_v12.py` (env VO_DIR, OP_PAGES_ROOT, LETTERED=page list): panel detection (`Tools/mangacut/panels_v1.py`) gives every shot an unused panel or new crop -> 0 repeated frames (gate v7).
5. Render `Tools/mangacut/mangacut_v6b.py shots.json out.mp4` (~20 min for 8 min on CPU).
6. Mix `Tools/mangacut/mix_v7.py ... --music-vol 0.024 --vo-offset 0.25` prints music_gap_db (needs >= 18). Master: `alimiter=limit=0.3:level=disabled:attack=2:release=60,loudnorm=I=-12.5:TP=-1.5:LRA=9,aresample=48000,alimiter=limit=0.74:level=disabled` -> about -14.7 LUFS, -1.3 dBTP.
7. QA `system/qa/qa_lean.py --kind full --script ... --no-qwen`; cut-leak flags on manga panels over a static background are false alarms.

## Lessons
- Video panels stayed 4.2-4.5/10 over 4 rounds (v8-v11) whatever the visuals; the judge says a TTS voice caps the panel near 5.5. Judge scores swing about ±5 per run.
- Licence-safe voice options are exhausted (F5-Spanish and Voxtral are non-commercial, Fish is paid).
