# TigerGraph Script 7 animation, v1 (18 Dec 2026)

"How to evaluate a graph database for AI and ML workloads", 3:32, 1920x1080, 30 fps.
Follows storyboard v10 (client round 2). Voice: Kokoro af_heart, speed .84. Music and SFX are made in code.

## How it is built
- One page, one film: the 20 storyboard frames (storyboard/build/frames_v10, real CSS 3D) are 20 STATIONS in one 3D world. One camera flies between them. When the camera pose equals a station pose, the picture equals the storyboard frame.
- Camera = one monotone cubic curve through all keys (x, y, z, yaw, pitch, dolly) plus constant breathing, so it never parks. Breathing ramps to zero in the last 3 s for a clean end card.
- Hand-offs: orbit right/left (R/L), crane down/up (D/U), diagonal dive (F/G). An orange light rail runs ahead of the camera and glowing graph nodes sit beside every flight path. Ground plates (dark / light / blue) open with a soft iris from where the next station sits.
- Type is kinetic: words rise out of blur on the spoken word (Whisper word times in vo/beats_v1.json).
- Text fades near the frame edge so nothing is ever half cropped.

## Rebuild
    python3 vo/vo_v1.py            # Kokoro + faster-whisper, needs the model in /tmp/kmodel
    python3 gen_film.py            # after every edit of cues.js / film.js inputs
    node render_film.js DIR --still 10,20 --scale 0.25      # test stills
    SUB=8 bash render_chunks.sh /abs/WORKDIR                # 12 s chunks, 8x sub-frame motion blur
    bash audio/mix_s7_v1.sh /abs/WORKDIR OUT.mp4
render_film.js needs `node_modules` linked to a Playwright install.

## References used (refs_animation/)
- Found online: 1102044971366856144 (isometric node world, orange pipes, travelling camera = the rail idea), 1008595279057929638 (glow UI builds), 127578601939225224 (glass 3D slabs), 3588874697044734 (kinetic type), plus 4 more.
- From Pushpam: ZwZmnkIgh, 2gaDpZVc8, 4tC2sFl8k (word-by-word type, aurora glow, defocus transitions, tilted 3D panels, energetic camera).

## Known limits
- Audio levels are measured, not listened to by a person.
- 4x sub-frame blur showed ghost copies on the fastest moves, so v1 uses 8x.

## Camera framing (added after the first render check)
- `h.fr(t, elements, share, yaw, pitch)` frames a set of elements from their storyboard boxes (measured before any tween runs, with stations forced visible), centred and never cropped. Hand-typed camera coordinates cropped cards and left empty frames; almost every key now uses h.fr.
- Review method that caught it: 2 stills per second of the whole film at quarter size (424 stills in about 2 minutes), read as 6x6 contact sheets, before the long render.
- render_film.js: with 8 sub-frames, slow frames (camSpeed < 400) reuse every second capture.
