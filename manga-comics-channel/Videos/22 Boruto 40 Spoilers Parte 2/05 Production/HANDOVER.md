# HANDOVER: BO40P2 Boruto 40 Spoilers Parte 2 (18 Dec 2026)

**Booked:** Zernio 6b2588badc3871f3c745cce5, Sat 19 Dec 2026 23:00 UTC, YouTube Stormi Knows Anime.
Title: BORUTO 40 SPOILERS 2 | ¡MOMOSHIKI toma a BORUTO y APUÑALA a SARADA! Kawaki vs Borushiki
Moved for it: Sarada Mangekyo 6b1c4e42e2a13d11a897c6f2 -> 23 Dec 23:00 UTC (06 Launch/zernio_move_sarada_v1.json).

**Final render:** BO40P2_ES_v4.mp4, 6:29, -14.7 LUFS, peak -2.1 dBTP, 30 fps CFR. Drive: Stormi Knows Anime/22 Boruto 40 Spoilers Parte 2/Renders (too big for repo; Zernio media copy exists).
**Gate:** 87/100, viral 7.34, POST (06 Launch/GATE_BO40P2_v1.json). Listen 8.0, 0 HIGH. Music 23.4 dB under VO, 0 repeated frames, 86% colour frames.

## Pipeline (04 Build Files)
1. script_bo40p2_es_v3.txt (PAGE | opts | narration; burst=, cap=, bg=blur:#hex, gif=, stamp=).
2. Art: art_jobs_bo40p2_v1/v2.json (Animagine XL 4.0 CPU, ~7 min/img). Pages upscaled (Real-ESRGAN anime) and balloons blanked.
3. VO: Tools/mangacut/vo_chatterbox_v4.py (RESPELL names, --only N,N), then vo_check_bo40p2_v1.py (whisper). Normalise VO to -16 LUFS before mixing.
4. Build: build_bo40p2_v3.py -> shots json -> Tools/mangacut/mangacut_v7c.py (bg "blur:#hex" = coloured aura + blurred image).
5. Hook: hookburst_bo40p2_v1.py (10 x 0.55 s shots + title card, 7 s).
6. Finish: finish_bo40p2_v2.sh (mix_v8 --music-vol 0.16, anime_clips_v2 7 clips, concat burst, loudnorm + alimiter). v4 = v3 with intro/3:43 SFX -3 dB and limiter 0.74.

## Next
- Once live: gate_link_v1.py picks up youtube_id; growth thread does Ask Studio thumbs + A/B.
- Real chapter 40 video on release day (20 Dec) from official pages.
- Clip share was only ~6% (official Boruto footage is scarce): find more official TBV/anime footage before the next Boruto long.
