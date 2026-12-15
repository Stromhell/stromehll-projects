# TigerGraph Script 3 - v7 (15 Dec 2026)

One change from v6, from Pushpam (15 Dec 11:02 UTC): "AM" was said wrong. The voice engine read "A M" as "uh em". The two lines with it ("It's 2 AM..." at 0:03 and "...at 1:44 AM..." at 0:59) are re-voiced so AM is said "ay em". The picture is the same as v6.

How: same Kokoro af_heart voice, fed phonemes with ˈeɪ ˈɛm instead of ɐ ˈɛm, speed nudged (0.866 / 0.871 vs 0.84) so each clip keeps its old length; word times stay within ~0.15 s of v6, so no picture change was needed. Clips in vo/af_heart_v3 (script vo/vo_v3_am_fix.py); voice track rebuilt from beats_v2.json; mixed onto the v6 picture with `VO=vo_track_v3.wav bash audio/mix_v6.sh`.
Checks: 2:58.3, 5350 frames, -14.1 LUFS, decodes clean. A listening model confirmed "ay em" both times; I did not listen myself.
