# ENE27 handover (18 Dec 2026): "Los 10 animes más esperados de enero 2027" (ES)
BOOKED Zernio post 6b2597b8afee69a713da1b9e, YouTube Stormi Knows Anime, Mon 28 Dec 2026 23:00 UTC (06 Launch/zernio_booked_v1.json). Gate 82/100, viral 6.6 -> POSTED AS TEST (06 Launch/GATE_ENE27_v1.json, GATE-LOG). Thumb gate pass 8.0/8.1.
Render: Drive AI/Stormi Knows Anime/21 Animes Enero 2027/Renders/ENE27_ES_v4.mp4 (7:47, -14.1 LUFS).

## Pipeline (first long on ANIME-EDIT-RULES-v2)
1. Script 04 Build Files/script_ene27_es_v4.txt ('- | opts | text' lines, '= TITLE | SUB' question cards, gif=react_* mascot reactions).
2. VO: /tmp/claude-0/cbx Chatterbox, vo_chatterbox_ene27_v3.py SCRIPT "../05 Production/voice_es" [--only N] in the FOREGROUND (bg jobs die after the turn). Whisper: vo_check_ene27_v3.py SCRIPT DIR N,N. Bad takes kept in voice_es/rejected/.
3. ENE_SCRIPT=... ENE_VER=vN python3 build_ene27_v3.py -> shots/sections json, VO full wav, chapters. Loudnorm VO to ~-16 (two-pass).
4. ENE_VER=vN python3 assemble_ene27_v3.py -> bursts_ene27_vN.json + clips_ene27_vN.txt.
5. /tmp/claude-0/r3/chain_v4.sh pattern: mangacut_v7b --nodepth -> burst_overlay_v1 -> add silent audio -> anime_clips_v2 insert -> mix_v8 (bed_loop.wav = 3x Volatile Reaction acrossfade 4 s, music-vol 0.04) -> master (plain gain to -14, check TP).
6. Patches on the final: burst_overlay_v1 with exact cut times from a frame-diff scan (json times drift ~0.4 s).

## Open
- Jump Festa JJK stage Sat 19 Dec 15:25 JST: if JJK S4 gets a date, re-voice lines 37-39 (#2), rebuild/re-render, swap media with Tools/zernio_swap_video.py on post 6b2597b8afee69a713da1b9e, re-score as GATE_ENE27_v2.
- After live: growth thread does Ask Studio thumbs + A/B (THUMBNAIL-AB-RULES-v1), gate_link_v1.py, compare retention with Boruto 40 (edit rules v2 test).

## 19 Dec 2026 update (v6, final)
- Jump Festa 2027 JJK stage dated JJK S4 for OCTOBER 2027 -> #2 is now The Guy She Was Interested In Wasn't a Guy at All (CloverWorks, 8 Jan, Crunchyroll, Nirvana "Breed" OP); JJK stays as a one-line news drop ("OCTUBRE 2027").
- Script 04 Build Files/script_ene27_es_v6.txt (v5 = text, v6 = images), vo_chatterbox_ene27_v5.py (new respells), assemble_ene27_v6.py (guy.mp4 KV-motion source, JJK clip only under the JJK line, bonus clip 9.1-13.4). Chain /tmp chain_v6.sh = chain_v5 with v6.
- Master: Chatterbox speech has ~15 dB crest -> loudnorm/linear gain stall at -16. Used 192k alimiter limit 0.82 attack 0.5 release 8 after x1.75 gain, then -0.9 dB: -14.8 LUFS, TP -1.7.
- Render Drive Renders/ENE27_ES_v6.mp4, swapped on Zernio 6b2597b8afee69a713da1b9e (28 Dec 23:00 UTC), launch 06 Launch/LAUNCH_ES_v3.md (title now "...Sekiro y más"), gate GATE_ENE27_v2.json 83 / 6.7 TEST.
