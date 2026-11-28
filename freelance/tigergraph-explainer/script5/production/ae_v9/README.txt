TigerGraph Script 5 v9 - After Effects package
==============================================

HOW TO OPEN
1. Install the fonts in the "fonts" folder (Urbane, all weights) and restart After Effects.
2. In After Effects: File > Scripts > Run Script File...  and choose  build_TG_Script5_v9.jsx
   (keep the "footage" folder next to the script).
3. The script imports everything and builds the comp "TG_Script5_v9" (1920x1080, 30 fps, 2:43.3).
   Save the project as your .aep.

WHAT YOU GET (top to bottom in the timeline)
- VOICE-OVER, MUSIC, SOUND EFFECTS: three separate audio stems, levels set as in the v9 mix.
- CARRY 1..n: the objects that travel from one scene to the next (transparent clips, timed to the original camera).
- FILM CAMERA: fixed. Do not move it; move the two nulls below.
- TXT S<scene> <words>: 49 live text layers (Urbane Bold). Edit the words, colour and size freely.
  Each has opacity keys, and position keys where the word moves. Each is parented to its scene layer.
- SCENE 01 .. SCENE 14: each scene as a transparent ProRes 4444 clip, placed as a 3D layer in space.
  The headline words are left out of these clips because they are the live text layers.
- RIG (travel between scenes): position keyframes for every camera move. Change these to re-time or re-route the camera.
- DOLLY (pull-back + turn): the small pull-back and turn during each move.
- NETWORK 1-4 (colour) + matte: the background network. Each part is a colour solid shown through a black-and-white
  matte clip, so you can recolour the network by changing the solid's colour. Keep each matte directly above its solid.
- GROUND 1-4: the animated gradient background.

LIMITS, PLEASE READ
- This script was written without access to After Effects, so it has not been run there. It uses only standard
  scripting calls (CS6 and later). If it stops with an error, send me the line number shown and I will fix it.
- The motion inside each scene (cards, charts, icons) is baked into that scene's clip. The layers, camera, text,
  background and audio are separate and editable; individual cards inside a scene are not.
- Live text has no soft shadow or blur-in; the timing is taken from the film frame by frame, so it can differ by a frame.
- Text layers do not fade with their scene during the two fly-through moves; trim or key them if you see a word linger.
- If the turn during camera moves looks mirrored, open the .jsx, change  var TURN = -1  to  var TURN = 1  and run again.
- The finished v9 film is TigerGraph_Script5_v9.mp4, to compare against.
