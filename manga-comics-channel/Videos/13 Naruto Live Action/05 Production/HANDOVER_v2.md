# Naruto live-action long: HANDOVER v2 (11 Dec 2026, gate v7 re-check; v1 = HANDOVER.md for the v12 booking)

## What is booked now
- Long: NLA_ES_v17d.mp4 (7:37) swapped into Zernio post 6b1b3972a604b8e4d22ddca8, Sun 13 Dec 23:00 UTC. Thumbnail NLA_thumb_ES_v3 kept; chapters after 2:54 moved -1 s (launch kit 06 Launch/NLA_launch_ES_v4.md).
- Shorts (same posts, new files, thumbnails kept): S1 SKA_NLA_S1_v12f 14 Dec, S2 v12f 15 Dec, S3 v12f 16 Dec, all 20:10 UTC.
- Gate: 06 Launch/GATE_NLA_video_v2.json (86/100, viral 8.1, music_gap_db 27.7, repeat_frames 0) and GATE_NLA_shorts_v2.json.

## Why (Pushpam 11 Dec): "bg music is very loude"; "same frame is not getting repeated again and again, create new" (gate v7)
- Music: old mixer used dynamic loudnorm, which lifted the bed in every pause. mix_nla_v4.py = no loudnorm, VO +12.4 dB, bed 0.07 + EQ pocket, sidechain duck, limiter. Measured on separate stems: voice -16.0 LUFS, music -43.7 LUFS. Master: +13.5 dB, alimiter 0.66 attack 1 ms -> -15.0 LUFS, -2.0 dBTP.
- Shorts: make_short_v7 also had dynamic loudnorm -> make_short_nla_v8.py (fixed +1 dB + limiter). Hook/CTA Chatterbox lines were -28 to -32 LUFS (under the bed): gained to ~-17 and trimmed after the last word (*_n16s.wav).
- No repeats: script v14 (v13 + 'hoy, diez de diciembre' removed). Every line has its own lead art (16 new Animagine images, gen_batch_v3.py); extra shots pull unused panels by topic pool (build_nla_v8.py registry asserts no (image, crop) twice); English balloons blanked on all 324 pages (00 Source/pages_blank, blank_balloons_v2.py); panels filtered (panels_filter_v4.py -> panels_nla_v3.json) + 13 hand-blacklisted (panels_blacklist_v1.json). Checks: repeat_src_check_v1.py (source crops) + mid-frame dHash on the render: 0 pairs. Shorts hook frames come from parts of the long not in that Short's body.

## Rebuild
NLA_VER=v14 NLA_VODIR=voice_cbx NLA_TRIM=1 python3 build_nla_v8.py -> mangacut_v5.py shots_nla_es_v14.json NLA_video_v14.mp4 -> mix_nla_v4.py (--vo voice_cbx/vo_full_v14.wav --music NLA_music_v1.wav) -> master as above.
Shorts: make_short_nla_v8.py shorts_spec_nla_v9.json NLA_Sx OUT -> CTA_WAV=cta_t_n16s.wav fix_endaudio_v11.py -> CFR encode. Swap: zernio_swap_video_nla_v1.py POST FILE OUT.json; chapters: zernio_fix_chapters_nla_v1.py.

## Lessons
- The container is reclaimed between turns: long CPU jobs (Animagine ~3.5 min/img alone, render ~10 min) must run inside a turn, not as background jobs left after the turn ends.
- Flash-lite listen swings 2-8.5 on the same voice; music_gap from stems + RMS checks are the real evidence.
- Scheduled tasks still active: trig_013VwotgFThqiwpgZZ16YdhP (13 Dec 20:30 UTC, confirms the v7 file is in place, else drafts) and trig_01F56K8GHdLP6YE5b67xbkNY (14 Dec 00:15 UTC, relinks Shorts to the live long).

## Live (14 Dec 00:15 UTC)
- Long published 13 Dec 23:00 UTC: https://www.youtube.com/watch?v=3CSsmi1toI0. The 3 Shorts now link to it in the description and first comment (06 Launch/zernio_NLA_shorts_relink_v1.json).
