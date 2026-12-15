# Ritual music video v4 (14 Dec 2026)
Pushpam asked: "make the frame highly detailed and with smooth animation".
- Plates: SDXL-Turbo run locally on CPU (free), 2 steps, 1024x576 / 576x1024, about 40 s each (sdgen.py + job_plates.json -> plates_src/).
- prep_plates.py: Lanczos upscale to 1.2x canvas (plates_upscaled/) + Depth-Anything-V2-Small depth map -> mid/near alpha PNG layers (not committed, ~105 MB; rerun the script to rebuild into build/plates/).
- Engine: index_v4.html (= v3 engine + v4bg.js): 2.5D parallax camera on 3 depth layers, continuous rain, drifting fog, bokeh motes, light flicker, twinkling stars, highway light trails.
- Render: FPS=60 node render_v4.js W H f0 f1 out (8 segments per orientation, xargs -P4, ~55 min for both).
- finish_v4b.sh: concat + gentle crop drift (zoom 1.06, sine pan) + -14 LUFS audio -> v4b final + 720p preview.
