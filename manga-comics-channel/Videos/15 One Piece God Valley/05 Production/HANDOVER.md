# HANDOVER: One Piece God Valley long (ES), 11 Dec 2026

**BOOKED as a TEST below the gate**: Tue 15 Dec 2026 23:00 UTC, Zernio post 6b1c4c4661fb1a50a3d50f21 (06 Launch/zernio_booked_GV_v1.json).
Decision: Pushpam 11 Dec 18:43 UTC handed all anime decisions to us; coordinator call = fix the repeat + blank frame, post as a test, Shorts only if >8.

- Final: GV_ES_v10.mp4 7:52 on Drive AI/Stormi Knows Anime/15 One Piece God Valley/Renders (id 1IYcDn066VdhHzCCA0sw7D88GkrF11ss_). -15.0 LUFS, -1.4 dBTP.
- Title: "ONE PIECE | La PELÍCULA de GOD VALLEY: Roger y Garp vs IMU (lo que el Gobierno borró)". Kit 06 Launch/GV_launch_ES_v2.md (chapters, pinned comment 1 Luffy / 2 Barbanegra). Thumb 06 Launch/thumb/GV_thumb_ES_v3.jpg (Roger vs Garp + Imu eye).
- Gate: video judged 63/100, viral 5.4 on v9c (06 Launch/GATE_GV_v2.json); v10 = v9c + 3 shots swapped (repeated ch1163 panel, near-white band, chapter logo page). Earlier judge on v3: 80/6.2 (GATE_GV_v1.json). Script gate 77 (GATE_GV_script_v1.json).
- Gate v7: music ~19 dB under voice (mix_gv_v5.py --musvol 0.035), 0 repeats (dedupe_gv_v1 + fixshots_gv_v1 + repeat_check_v1). qa_auto edge-exposed/cut-leak flags = manga black gutters / paper page, judge accepted as style-inherent.
- Shorts: none made. The long's panel was 5.4, below-gate longs' Shorts scored ~5 (1202 theory); a Short needs >8. If God Valley gets views in 72 h, cut Shorts then (ideas: "El ataque de Roger se llama Ace", bebé Shanks en el cofre, 6 contra Imu).
- Pipeline (04 Build Files): script_gv_es_v9.txt -> vo_chatterbox_gv_v6.py (respell map) -> vo_tighten_v2.py -> build_gv_v3.py -> dedupe_gv_v1.py -> framefix_gv_v1.py -> fixshots_gv_v1.py -> Tools/mangacut/mangacut_v6b.py -> mix_gv_v5.py -> master_gv_v1.sh -> qa_lean.py.
- Judge's top fixes for next videos: hook with Imu face in 3 s; no leftover English lettering; fewer empty white balloons (crop tighter / Spanish text); title must match content (film was only ~20 s).
- Track: views at 72 h vs gate 63 / viral 5.4 (growth thread, 00 Plan/GATE-CALIBRATION.md).
