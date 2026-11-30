# TigerGraph Script 3 animated video, v1 (30 Nov 2026)

File: renders/TigerGraph_Script3_v1.mp4, 2:46, 1920x1080, 30 fps, about -14 LUFS.
Storyboard followed: 02-storyboard/build/scenes_v6.json (client round 3), 19 scenes.

## How it is built
- One continuous film (same engine as Script 5 v16): one page, one timeline, 13 stations in one space, the camera
  travels between them. No hard cuts.
- The 19 voice-over lines are grouped into 13 stations. The five steps are one station on one plane, so the trail
  builds up in place. Checklist and logo are one station.
- Layers: ground plates, film-long background network, each station, text. Ready for a later After Effects hand-off.
- Voice: Kokoro af_heart, speed 0.92 (vo/vo_v1.py). Every clip checked with Whisper, all words correct.
- Music: the approved Script 5 tech bed (audio/music_v2.py). Sound effects: audio/sfx_v6.py from the animation's cues.

## Script 5 lessons applied
Clean first frame (clock 02:05 only). Network background from scene 1. Dark cards on dark scenes from their first
frame. Lines sit under cards and join centre to centre. Nothing parks still (magnifier keeps scanning, pulses keep
travelling, camera breathes). No whoosh into or after the end card. Tech sound palette only. Short rests.

## Checks done
- Hard-cut scan (scene change over 0.25): none. Black frame scan: none. Frame 1 read by eye.
- All 12 hand-offs read by eye on strips from the final file.
- Loudness -14.1 LUFS, true peak -4.2 dBFS. Audio was measured, not listened to by a person.
- qa_lean run (renders/TigerGraph_Script3_v1_qa/): every flagged frame and both shot sheets read. One real issue found and fixed
  before hand-over: the old and new cards showed through each other for about 0.3 s at the 1:36 hand-off. Other flags were
  'camera still' (wanted: less zoom) and deliberate fades.

## Choices made (say if you want them changed)
- Voice speed 0.92 rather than Script 5's 0.85, to keep the film under 2:50.
- Step 4 (policy check) turns the ground dark and step 5 returns to light, on the same plane.
