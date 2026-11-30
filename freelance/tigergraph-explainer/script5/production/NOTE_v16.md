# TigerGraph Script 5, v16 final (30 Nov 2026)

Length 2:22 (141.6 s), 1920x1080, 30 fps. Pushpam: "these are the final changes", rest of the video stays the same.

## Review notes implemented
1. 2:02: the faint background graph lines of scene 12 were drawn on top of the "Add graph when" and profile cards. That line layer is now the first layer in the scene, behind every card.
2. 2:21: removed the exit whoosh on the last scene (the SFX track is silent from 2:20.5 to the end).

## Checked
- Hard-cut scan: no hits. Scene 12 read at 1 fps (1:48 to 2:12): lines behind all cards.
- Every other scene is pixel-identical to v15 (stills at 1:40, 1:50, 2:14), so nine v15 render chunks were reused.
- qa_auto: -14.3 LUFS, true peak -3.7 dBTP; last 5 s clean.

## Source
anim_v16/, audio/sfx_v6.py, audio/mix_v16.sh, audio/music_v2.py, vo/vo_v5.py, vo/beats_v5.json
