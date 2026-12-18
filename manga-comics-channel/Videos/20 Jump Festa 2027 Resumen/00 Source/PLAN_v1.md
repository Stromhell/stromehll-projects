# JFR (Jump Festa 2027 round-up) plan v1 - 18 Dec 2026
Channel: Stormi Knows Anime (ES LatAm). Prefix JFR. Slot: Tue 22 Dec 23:00 UTC (free on Zernio 18 Dec 15:40 UTC). Covers everything EXCEPT One Piece (21 Dec video) + Naruto (20 Dec video).

## Format
- 7-9 min ranked news round-up "Todo lo anunciado". Rule E1: open on the single biggest reveal (expected JJK S4 date/PV or Demon Slayer IC P2) by 0:05, payoff by 0:20, no recap. Re-hook every ~60 s ("y lo de Chainsaw Man es peor..."), save the 2nd-biggest for the end.
- Order (final after stages): #1 biggest first -> fast "ronda rápida" items (10-15 s each) -> mid-size items -> 2nd biggest at the end -> question to comments + subscribe ask -> pointers to JF One Piece / Naruto videos.
- Visuals: official key visuals/PV stills (news use, credited), official trailer clips 20-30% of runtime (anime_clips_v2.py, 0.4 s dissolves, never same clip twice), Spanish caption cards on stills (no English lettering), a few own Animagine frames for the event itself. Visual change every 3-4 s, nothing held > 8 s.
- Voice: Chatterbox ES (repo pattern vo_chatterbox_bo40s_v1.py) + whisper check every line; VO normalised to -16 LUFS before mix; music >= 20 dB under VO; final -14 LUFS.
- Gate: QUALITY-GATE-v8 (>=85 + viral >=7.0) script then video. qa_lean --script. Shorts: 2-3 cut from the long (JJK / Demon Slayer / Chainsaw Man), >8/10, spoken subscribe + pinned comment; book in slots the growth thread doesn't own (not 01:00/15:00 UTC).

## Timeline (UTC)
- 18 Dec: research, clips from archive.org (JJK Culling/S3, CSM, DS IC, SxF, MHA, Sakamoto OP), Chatterbox install, script skeleton, packaging drafts.
- 19 Dec 08:00: collect Saturday news (Kagurabachi 02:40, Oblivion 03:25, World Trigger 04:55, Sakamoto 05:40, JJK 06:25, MHA 07:10).
- 20 Dec 07:00: collect Sunday news (Haikyu 02:40, CSM 03:25, Dandadan 04:10, SxF 04:55, DS 05:40, Akane 06:25) + Jump Studio/Station. Get new PVs (archive.org / Pushpam's Chrome Colab -> Drive Clip Sources).
- 20-21 Dec: final script, gate, VO, build, render, QA loop.
- 22 Dec by 18:00: thumbnail (ElevenLabs if credits, else in-house, thumb_gate >= 8), book 23:00 UTC, Shorts, handover.
