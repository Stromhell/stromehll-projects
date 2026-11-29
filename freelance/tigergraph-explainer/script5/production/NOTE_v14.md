# TigerGraph Script 5, v14 (29 Nov 2026)

Length 2:22 (141.6 s), 1920x1080, 30 fps. Everything after 0:24 is frame-identical to v13.

## Review notes implemented
1. 0:10 jump cut: the camera no longer flies through the MERGE? button (that filled the frame with orange and read as a cut). The navy now opens as a circle from the button in the same shot, the button cracks in place, and the two record cards stay where they are and turn into the circles. One continuous move.
2. Sound effects off the picture: every effect was placed 1.0 s late. Measured scene time against film time with a timeline probe (offset is 0 in all scenes), removed the offset (audio/sfx_v6.py), and moved the button crack sound onto the crack.

## Checked
- Hard-cut scan (scene > 0.12): no hits.
- Frame strip 0:09.8 to 0:12.8 read by eye: continuous, no doubled button.
- SFX track peaks at 10.95 s (button crack on screen at 10.95) and 13.92 s (title lands at 13.92).
- Stills at 0:24, 1:00 and 1:40 are pixel-identical between the v13 and v14 pages, so v13 render chunks 2 to 11 were reused.
- qa_auto: -14.3 LUFS, true peak -3.7 dBTP. Camera warnings are by design.
- Audio was measured, not listened to.

## Source
anim_v14/, audio/sfx_v6.py, audio/mix_v14.sh, audio/music_v2.py, vo/vo_v5.py, vo/beats_v5.json
