# HANDOVER: Boruto "El Mangekyo de Sarada explicado (Ohirume)" (Stormi Knows Anime), 11 Dec 2026

STATUS: BOOKED AS A TEST BELOW THE GATE. Zernio post 6b1c4e42e2a13d11a897c6f2, Thu 17 Dec 2026 23:00 UTC (06 Launch/zernio_booked_SM_v1.json). Pushpam (11 Dec 18:43 UTC) gave all anime decisions to Claude; coordinator call: book as a test after one rework round. Shorts NOT booked (viral 5.6 / 5.6 / 6.3, bar > 8).

## Scores
- v8: 70/100, viral 4.28, listen 7.3 (GATE_SM_v1.json). v9 rework: 67/100, viral 4.24, listen 7.0 no HIGH, 0 repeats (GATE_SM_v2.json). The rework (English lettered, two-face thumb, shorter title) did not move the panel: judges cap the AI-voice faceless manga format near 4-6.
- Compare its real views with Imu (test, 14 Dec) and Naruto live action (passed, 13 Dec).

## Final files
- Video SM_ES_v9.mp4 (9:33) on Drive AI/Stormi Knows Anime/15 Boruto Sarada Mangekyo/Renders (id 1InAOQ9Jg3lhLLgj110f14f8TSor2A6hP); v8b, v6d, v2 there too.
- Kit 06 Launch/SM_launch_ES_v4.md; thumb 06 Launch/thumb/SM_thumb_ES_v4.jpg (Koji card + Sarada red irises, "¡KOJI LA DEJÓ MORIR!").
- Shorts (drafts) on Drive Renders/Shorts: SKA_SM1/2/3_v11.mp4; spec 04 Build Files/shorts_spec_sm_v3.json; panel 06 Launch/VIRAL_shorts_SM_v1.json with fixes.

## Rebuild
1. Pages: scans-hot.planeptune.us/manga/Boruto-Two-Blue-Vortex/CCCC-PPP.png; Spanish lettering Tools/mangacut/balloon_ocr_v2 + letter_es_v4 with letter_es_sm_v1.json + patches v2/v3/v4 (manual '#x,y,w,h' boxes) -> 00 Source/pages_es_v5; extra fallback pages blanked with blank_balloons_v2.
2. VO: Chatterbox venv, 04 Build Files/vo_chatterbox_sm_v1.py script_sm_es_v7.txt OUTDIR; whisper check cbx_check_sm.py.
3. Panels: Tools/mangacut/panels.py -> 04 Build Files/panels_sm_v3.json. Build: SM_SCRIPT=script_sm_es_v7.txt SM_VER=v9 SM_MAXP=5.5 build_sm_v6.py (every shot a new panel/crop, overlap rule 0.25).
4. Render Tools/mangacut/mangacut_v6b.py (cbx python, MC_DEPTH_CACHE), mix Tools/mangacut/mix_v8.py (music 0.04 = 23 dB under VO, --bed-out to measure), then acompressor/alimiter chain to -15.4 LUFS (see /tmp finish script in thread notes: acompressor=threshold=-24dB:ratio=4:makeup=4,volume=3dB,alimiter=limit=0.79,volume=-0.6dB).

## Lessons
- Gate v7: music measured with a bed stem (ebur128) -> 23 dB gap; repeats removed by panel-level uniqueness.
- Stamps must use real spelling (KOJI, MANGEKYO), not the TTS respellings.
- Chatterbox: "Y Riu" -> "Yodiú" (respell Ríu); a statement line was read as a question (rephrase); "Coud" misread -> "El enemigo, Cóud,".
- qa_auto "cut leak" FAILs on static page backgrounds are style-inherent.

## v10 (13 Dec 2026, anime clips rule)
- SM_ES_v10.mp4 = v9 + 3 official anime clips via anime_clips_v2.py (0.4 s crossfades): Boruto PV (Kawaki arc) 15.6-17.8 @0:07 Team 7; Storm Connections trailer 37.0-39.4 @3:17 Sasuke/Susanoo; Boruto PV 45.0-49.4 @8:26 Rasengan fight. Audio stream identical to v9 (md5), so listen result holds.
- Zernio post 6b1c4e42e2a13d11a897c6f2 media swapped to v10 (still 17 Dec 23:00 UTC, thumb v4): 06 Launch/zernio_swap_SM_v10.json. New tool Tools/zernio_swap_video.py.
- Drive upload FAILED (GDRIVE refresh token expired); file kept at the Zernio media URL + /tmp. Upload to Drive Renders once the token is renewed.
- Sources found on archive.org: nuevo-trailer-de-boruto-kawaki-vs-boruto-official-pv (480p), youtube-8nleAz4z160 (Storm Connections, cuts every ~0.5 s: only short montages usable). No official Sarada Mangekyo/Ohirume footage exists (TBV not animated).
- 14 Dec 19:56 UTC: token renewed, SM_ES_v10.mp4 uploaded to Drive Renders (id 1Ngt0ZrP_1wpLHDidXJMsciGbpaa5K3aU).
