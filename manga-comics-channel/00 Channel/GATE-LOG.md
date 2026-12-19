# Gate log (QUALITY-GATE-v1)
- 2026-12-06 21:25 UTC | OP1201_ES_v2 | 83/100 | DRAFT (Zernio 6b15c22bcb45d7337295c167 set to draft) | fixes: deep analysis + predicciones 1202 + shorter recap
- 2026-12-06 21:40 UTC | Shorts S01-S29 v2 | 28 of 29 under 85 (78-84) -> DRAFT; S27 85 POST | main misses: context-dependent first line ('Y entonces', 'Mientras tanto'), > 45 s, long-video intro line as ending; details 11 Shorts Growth Dec/06 Launch/GATE_shorts_v2.json
- 2026-12-06 22:05 UTC | Black Clover P3 (78) + GED Ep1-7 (79 each) | DRAFT (Zernio set to draft) | weak demand on our channel (BC P2 3 views), synthetic narration, short vs competitors
- 2026-12-07 21:40 UTC: gate v2 (QUALITY-GATE-v2.md): LISTEN check (qa_lean v4) now required; not run or HIGH left = hard fail; listen folded into Technical QA. Applies to all anime scripts/videos from now, including the 8 Dec checks.
- 2026-12-07 22:30 UTC: LISTEN on booked Shorts S04/S06/S08: HIGH = hard cut into a silent end card + AI voice. Fix v5 (fix_endaudio_v5.py: 0.7 s fade, quiet music under the end card, spoken '¡Suscríbete para más!', peaks <= -1.2 dBTP) applied to all 10 booked Shorts and swapped on Zernio (06 Launch/zernio_shorts_audiofix_v5.json). End cut now MEDIUM. AI-voice HIGH = channel-wide, decision asked of Pushpam.
- 2026-12-08 12:14 UTC: Pushpam chose 'Score it, don't block': Kokoro AI-voice listen flag = -2 in Retention, not a hard fail. Every other HIGH listen item still blocks.
- 2026-12-08 14:40 UTC | Shorts S30 86 POST, S31 86 POST, S32 84 DRAFT (GATE_shorts_v4.json). End-audio v6 (v5 clipped last word) on all 9 booked.
- 2026-12-10 15:20 UTC | Shorts S33-S40: S33 85, S34 86, S35 85, S36 85, S37 86, S39 86, S40 86 POST (12-14 Dec); S38 DRAFT (Himawari mispronounced). Pipeline make_short_v6 + fix_endaudio_v9 (pad end bed); S17/S18/S30/S31 swapped to v10.
- 2026-12-10 18:50 UTC: gate v4 (QUALITY-GATE-v4.md): virality+engagement panel simulation > 8/10 on script AND video required for anime long videos (Pushpam 10 Dec 18:42 UTC).
- 2026-12-10 18:55 UTC: gate v5 (QUALITY-GATE-v5.md): Shorts must drive to their long video (open loop, spoken 'mira el video completo', related video) and score >8/10 on the virality simulation (Pushpam 10 Dec 18:44 UTC).
- 2026-12-10 19:05 UTC | Shorts virality v1 (VIRAL_shorts_v1.json): S33 8.2, S34 8.4, S35 8.3, S37 8.4 POST (CTA v10 'mira el video completo'); S39 8.0, S40 7.8, S30 7.9, S31 7.8, S36 7.9, S17 7.6, S18 7.5 -> DRAFT.
- 2026-12-10 NLA (Naruto live-action) script v1 84/100 viral 7.96 REWRITE; v2 87/100 viral 8.42 PASS
- 2026-12-10 BO40T v12cbx (Boruto ch40 theory, Chatterbox): 70/100, viral script 7.59 / video 4.93 -> DRAFT, not booked
- 2026-12-10 BO40T scripts v13/v14/v15 (Boruto ch40 theory rework, proof pages + Spanish captions): viral script 5.98 / 6.22 / 6.50 -> not rendered, DRAFT
- 2026-12-10 BO40T scripts v16/v17/v18: viral script 6.69 / 6.79 / 6.86 -> stalled (+0.10, +0.07), not rendered, DRAFT
| 2026-12-10 | DSIC2 Castillo Infinito P2 v13 (video) | gate 62 | viral video 5.2 (script best 7.12) | DRAFT, not booked |
- 2026-12-10 IMU (One Piece ¿Quién es Imu?) script v4 88/100 viral 7.86; video v8 (Chatterbox, cleaned balloons, ES captions) 85/100 viral video 7.44, listen 6.5 (no real HIGH) -> DRAFT, not booked
| 2026-12-10 | DSIC2 Castillo Infinito P2 v14 (video) | gate 70 | viral video 5.9 | DRAFT, not booked |
- 2026-12-10 23:25 UTC | OPT1202 theory video v8c (Chatterbox voice, Spanish re-lettered pages) | gate 0 (62 before edge-exposed hard fail) | panel 4.52 | DRAFT
- 2026-12-10 NLA (Naruto live action) VIDEO v12: 85/100, viral 8.04 (v11 was 7.7), PASS narrow -> book 13 Dec 23:00 UTC
- 2026-12-11 00:45 UTC | OPT1202 theory video v10b (no AI art, re-lettered pages, thumb v4) | gate 69 | panel 4.52 | DRAFT
- 2026-12-11 IMU v8 BOOKED as a test below gate (Pushpam decision 11 Dec 04:50 UTC): long 14 Dec 23:00 UTC (6b1b8136be1c4ef8beaeb14a), Shorts IMU1-3 15-17 Dec 18:30 UTC
- 2026-12-11 06:32 UTC: gate v6: long videos post at >= 85/100 AND viral >= 7/10 (Pushpam's decision card in the OP 1202 theory thread). Shorts stay > 8/10.
- 2026-12-11 08:10 UTC | OPT1202 theory video v11d (new hook, Brook cut, -15 LUFS, title 'IMU no vino por los niños, vino por LUFFY') | gate 65 | panel 4.2 | DRAFT (bar now 85 + 7)
- 2026-12-11 15:25 UTC: gate v7: background music at least 18 dB under the voice; listen flag 'music too loud' must be fixed (Pushpam 11 Dec 15:21 UTC).
- 2026-12-11 15:25 UTC: gate v7 also: no repeated frames (each image once; callback max 2 s), Pushpam 11 Dec 15:22 UTC.
- 2026-12-11 IMU v9 (gate v7 re-check): 86/100, music gap 20 dB, repeat frames 0, viral long ~7.5 (bar >= 7.0) -> PASS; swapped into 14 Dec booking + Shorts v8
- 2026-12-11 16:30 UTC | OPT1202 theory v12e (gate v7: music gap 18.9 dB, 0 repeated frames, listen 8.6) | last judged 65 / 4.2 | POSTED AS TEST (Pushpam card) 11 Dec 23:00 UTC, post 6b1c1f77e0f59c593be5a30a

- 2026-12-11 SM Sarada Mangekyo long v8: 70/100, viral video SM_ES_v8b.mp4 (9:32), Drive 1EhMc5Eai3aDrxq7dlbjmTTsK5u5LjX_j, listen 7.3, music gap 23 dB, DRAFT (Videos/15 Boruto Sarada Mangekyo/06 Launch/GATE_SM_v1.json)
- 2026-12-11 NST Naruto sellado TBV long v8 (gate v7: music gap 24.9 dB, 0 repeated frames, listen 8.8): 63/100, viral video 3.92 (Shorts 3.3-4.2) -> DRAFT (Videos/15 Naruto Sellado TBV/06 Launch/GATE_NST_video_v1.json)
- 2026-12-11 GV One Piece God Valley long v9c (7:52; gate v7: music gap ~19 dB, repeats 1 per judge, listen 7.5): 63/100, viral 5.4 -> DRAFT (Videos/15 One Piece God Valley/06 Launch/GATE_GV_v2.json; Drive Renders/GV_ES_v9c.mp4 1OFQqaukVNuUh6qQ_1SGYLl4AkvhD19-J)
- 2026-12-11 NST Naruto sellado TBV v9 rework (recap cut, fixed script clashes, art-under-caption cards, thumb v3b): 65/100, viral video 4.36 (v8 3.92), Shorts 3.8-4.3 -> DRAFT, decision card (GATE_NST_video_v2.json)
- 2026-12-11 18:45 UTC NST v9 BOOKED AS TEST (Pushpam: all decisions ours) 16 Dec 23:00 UTC, post 6b1c447928f12dc99a1584b7 (65/100, viral 4.36); Shorts 17-19 Dec 20:10 UTC
- 2026-12-11 GV v10 (v9c + repeated panel/white frame/logo page swapped, 0 repeats) BOOKED AS TEST 15 Dec 23:00 UTC (6b1c4c4661fb1a50a3d50f21), all decisions delegated by Pushpam 18:43 UTC
- 2026-12-11 SM Sarada Mangekyo long v9 (rework): 67/100, viral SM_ES_v9.mp4 (9:33), Drive 1InAOQ9Jg3lhLLgj110f14f8TSor2A6hP, listen 7.0 no HIGH, repeats 0; booked as TEST 17 Dec 23:00 UTC (6b1c4e42e2a13d11a897c6f2)
- 2026-12-11 20:30 UTC: v8. Gate files carry title + youtube_id + zernio_post_id; gate_link_v1.py backfilled links for 16 longs + 46 Shorts (lessons-hub U03).
| 2026-12-11 | NLA Naruto live-action video v2 (NLA_ES_v17d, gate v7 re-check) | 86 | viral 8.1, music_gap_db 27.7, repeat_frames 0 | POST (swap into 13 Dec 23:00 UTC post) |
| 2026-12-11 | NLA Shorts S1-S3 v12f (gate v7 re-cut from NLA_ES_v17d) | pass | viral 8.3/8.15/8.13, music_gap_db 27.7, repeat_frames 0 | POST (swapped 14-16 Dec 20:10 UTC) |
| 2026-12-15 | OP1202S One Piece 1202 SPOILERS video v3 (OP1202S_ES_v3, Chatterbox) | 90 | viral script 7.7 / video 7.6, listen 8.4 no HIGH, music gap ~27 dB, repeat 0 | POST (earliest 23:00 UTC) |
| 2026-12-16 | BO40S Boruto 40 spoilers long | 85 | 7.1 | POST | 06 Launch/GATE_BO40S_v1.json |
| 18 Dec 2026 | BO40P2 Boruto 40 Spoilers 2 | 87 | 7.34 | POST, booked 19 Dec 23:00 UTC (6b2588badc3871f3c745cce5) |
- 2026-12-18 ENE27 Los 10 animes más esperados de enero 2027: video v4 82/100, viral 6.6 -> POSTED AS TEST (first long on ANIME-EDIT-RULES-v2; slot 28 Dec 23:00 UTC). Script 84 / 6.9.
- 2026-12-19 ENE27 v6 (JJK->The Guy She Was Interested In as #2 after Jump Festa dated JJK S4 Oct 2027): 83/100, viral 6.7 -> TEST, media swapped on 6b2597b8afee69a713da1b9e
