# TigerGraph Script 5, v13 (29 Nov 2026)

Length 2:22 (141.6 s), 1920x1080, 30 fps. Picture and voice timing are the same as v12 except the four fixes below.

## Review notes implemented
1. 0:11 circles: the two discs now leave from a fixed pose and travel straight to their places. They no longer cross or jump during the fly-through.
2. 1:06 name cards: "Lena Novak" and "L. Novakova" turn the same orange as the shared-evidence tiles when highlighted. Connector lines sit behind the cards, so nothing cuts through them.
3. 1:23 magnifier: it keeps travelling over the 92% card in a looping scan path until it exits. It no longer parks in one place.
4. 1:38 "Use them in order": navy (#0a2647), slightly larger.
5. Sound effects: rebuilt with a digital palette (data blips, interface ticks, scanner sweeps, short confirm tones). Music unchanged, as approved.

## Checked
- qa_auto --kind full: 141.60 s, audio present, -14.3 LUFS, true peak -3.8 dBTP. Its camera warnings (still camera, long shots) are by design for this explainer.
- Hard-cut scan (scene > 0.12): no hits.
- Frame strips at 0:10-0:13, 1:04-1:09, 1:20-1:29 and 1:36-1:40 read by eye: all four picture fixes present.
- Audio was measured, not listened to. The SFX character needs a human listen.

## Source
anim_v13/, audio/sfx_v5.py, audio/mix_v13.sh, audio/music_v2.py, vo/vo_v5.py, vo/beats_v5.json
