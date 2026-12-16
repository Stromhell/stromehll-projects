# Boruto 40 SPOILERS (BO40S) handover, 16 Dec 2026

## Status
- Long BO40S_ES_v5.mp4 (4:43, -15.0 LUFS, peak -2.0 dBFS) BOOKED Thu 17 Dec 23:00 UTC, Zernio post 6b229edb28bf6b89bc4dca9f.
  Title: "BORUTO 40 SPOILERS | ¡BORUTO PIERDE UN BRAZO por HIMAWARI y aparece NARUTO!". Thumb thumb/BO40S_thumb_ES_v2.jpg (in-house; ElevenLabs out of credits).
- Gate: script 86 / viral 7.4; video 85 / viral 7.1 (GATE_BO40S_v2.json). Listen 7.7, music 22.6 dB under VO, 0 repeated frames, 3 PV clips.
- Shifted (zernio_shift_for_BO40S_v1/v2.json): Naruto sealed long 6b1c447928f12dc99a1584b7 -> 18 Dec 23:00 UTC, Sarada Mangekyo 6b1c4e42e2a13d11a897c6f2 -> 19 Dec 23:00 UTC.
- Shorts (GATE_SPBO40_shorts_v1.json, zernio_booked_SPBO40_v1.json), 01:00 UTC:
  SPBO40A 19 Dec 6b22a3b63b6cb121db031a6c (8.4), SPBO40B 20 Dec 6b22a3bba78adfeb2ab62d31 (8.2), SPBO40C 21 Dec 6b22a3c00d06a97c367f1e12 (8.1).
  Desc + first comment link the channel until the long is live: growth thread swaps in the long's link.

## Files
- Drive: Stormi Knows Anime/19 Boruto 40 Spoilers/Renders (BO40S_ES_v5 id 1PzddBbkqYQ2z0f1brDzLwKzuUbWBF5m4, v4 too) + Renders/Shorts. sync.py put the project folder under Stormi Knows Anime/Videos/19 Boruto 40 Spoilers.
- Script 04 Build Files/script_bo40s_es_v2.txt, shots_bo40s_es_v3.json, build_bo40s_v1.py, vo_chatterbox_bo40s_v1.py, vo_check_bo40s_v1.py, shorts_spec_bo40s_v5.json.
- Launch kit 06 Launch/BO40S_launch_ES_v2.md; QA reports qa_lean_*.md.

## Tools touched
- Shorts Growth/04 Build Files: fix_endaudio_v13 (Kokoro import only without CTA_WAV), v14 (end card holds until the whole CTA line plays), book_shorts_v7 (spec keys sub/ask/tags).
- Tools/artgen/animagine_gen_v2.py (batch mode, U11).

## Lessons
- Chatterbox can cut a line's last word: check tail with whisper on each take (L22 'él').
- Loop music with a crossfade (the 226 s bed had a silent gap at the loop point).
- qa_listen (flash-lite) false HIGHs: 'audio cuts at 0:44' on the long, 'applause' on Short C (it was the soft whoosh in a speech gap). Verify with whisper/spectrum.
- A 4 s Chatterbox CTA needs a longer end card: use fix_endaudio_v14.
- Next: release-day Boruto 40 chapter video on 20 Dec (real pages); 2nd sneak peek ~18 Dec.
