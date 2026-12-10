# Still animator (in-house 2.5D engine)

Turns one painted still into a moving shot with code only. Built 10 Dec 2026 for the "What If Calf Bull" 10-min video after
Pushpam's note that painted stills with pan and zoom read as static frames.

## What the reference does (measured on 27 shots of the Miko video, reference_motion_measure.py)
- Every frame is new (30 fps). About half the shots hold the camera and let the character act; the rest move the camera
  with true perspective (near things slide faster than far things), often 5-15% zoom per second or fast pans.
- Flat cel colour characters over perspective-correct backgrounds, soft bloom, light rays, reflections.
- It is AI image-to-video. Code cannot invent new drawn poses; it can give depth, camera, layer motion and light.

## Pipeline
1. `aux.py` (run with ~/.venvs/hf python; needs transformers, rembg, opencv): per painting NAME.png writes
   - NAME_x.png  R = depth (Depth Anything V2 small), G = subject mask (u2net), B = depth with the subject inpainted out
   - NAME_p.jpg  background plate with the subject inpainted out
   - meta.json   subject box, mascot eye boxes (dark ovals inside the white round head), light side
2. `anim.js` (WebGL, runs in headless Chromium with `--use-gl=swiftshader --enable-unsafe-swiftshader`):
   `ANIM.draw(name, w, h, {rect, t, lt, dur, v, walk, legs, strain, flick, ray, wind})` returns a JPEG data URL.
   - depth parallax camera: orbit drift + dolly, both scaled by (depth - focus)
   - subject layer over the plate: breathing, sway, walk bob, leg stride, strain tremble, all stepped at 12 fps ("on twos")
   - blink: squeezes each eye box shut for 0.18 s every 2.9 s
   - wind on green areas, moving light dapple, rim light on the lit edge, light rays from the light side, bloom, fire flicker
3. The host page puts the data URL in its SVG frame, then overlays boards, captions, rain, snow and dust.
   If textures are not loaded yet `draw` returns null and sets `window.__animWait`; the renderer awaits it and renders again.

## Limits (say these plainly when sharing)
- No new poses: a character cannot turn, lift or run. For real acting, paint 3-6 key poses per action and swap them on threes.
- Keep parallax small on big zooms; the plate behind the subject is blurred inpaint and shows if the subject moves far.
