# TigerGraph Script 5, v15 (29 Nov 2026)

Length 2:22 (141.6 s), 1920x1080, 30 fps.

## Review notes implemented
1. First frame: frame 1 of the file carried a ghost of a later element (stale paint in the renderer). The renderer now paints ahead and back before capture; frame 1 is clean.
2. Scene 1 now has the neural network background, growing in stages behind the cards.
3. 0:15: the two cards the people turn into are dark from the first frame (no white step).
4. 0:46: the dashed link sits on the cards' centre line and touches both cards. A low alert sound plays on "fraud alert"; the other two alert sounds are quieter.
5. 1:06: read "the six" as the sound effect. A sound now lands when the lines connect each orange tile, when the name cards light up, and when the "Investigate" pill arrives.
6. 1:19: the magnifier comes in on one continuous curve at an even speed and joins its scan loop without stopping (measured: never slower than about 55 px/s while on screen).
Also: three scene 10 sounds that were still one second early are now on the picture.

## Checked
- Hard-cut scan: no hits. Frame 1, 0:15, 0:46, 1:19 strips and all eight chunk seams read by eye.
- Untouched scenes are pixel-identical to v14 (stills at 0:30, 1:40, 2:10), so six v14 render chunks were reused.
- qa_auto: -14.3 LUFS, true peak -3.7 dBTP. Camera warnings are by design.
- Audio was measured, not listened to.

## Source
anim_v15/, audio/sfx_v6.py, audio/mix_v15.sh, audio/music_v2.py, vo/vo_v5.py, vo/beats_v5.json
