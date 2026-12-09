# TigerGraph Script 7: storyboard

"How to evaluate a graph database for AI and ML workloads" (4-5 min, 5 chapters). Started 8 Dec 2026. Storyboard only so far.

- `script/script7_v1.md`: the client script split into 20 frames.
- `refs/`: Pushpam's 4 Pinterest motion references (tilted UI screens, floating glass icon tiles, glowing horizon arc) + contact sheets.
- `storyboard/build/frames_v1.py`: builds every frame as a real CSS 3D scene -> `frames_v1/*.html`, `scenes_v1.json`.
- `storyboard/build/shoot_v1.js [dir] [--layers]`: PNG per frame; `--layers` also writes transparent per-layer PNGs
  (`frames_v1/layers/fNN/1_bg, 2_net, 3_floor, 4_mid, 5_hero, 6_text`) for an After Effects hand-off.
- `storyboard/build/boxes_v1.js` + `attn_sim_v1.py`: attention simulation (saliency prediction, six parts, pass 8.5).
  Output `frames_v1/attention/*.jpg` heatmaps and `attention_scores.json`. v1: all 20 pass, lowest 8.68, mean 9.08.
- `storyboard/build/page_v1.py` -> `storyboard/site_v1/` = the storyboard page (artifact https://claude.ai/artifact/E6w8Dc6Zx9rNcAuGeFYGQf).

Rebuild: `python3 frames_v1.py && node shoot_v1.js frames_v1 --layers && node boxes_v1.js && python3 attn_sim_v1.py frames_v1 && python3 page_v1.py`
(needs `pip install opencv-contrib-python-headless pillow`).

Open points for the client: competitor logos (name tiles for now), frame 5 chart is illustrative, frame 13 is mock data.
Never overwrite: changes go in `_v2` files.


## v2 (9 Dec 2026): more orange, richer frames
Pushpam asked for more orange in the frames and said richer (less simple) frames are fine. v1 is kept unchanged.
- Build: `storyboard/build/frames_v2.py` -> `frames_v2/`, `scenes_v2.json`, page `page_v2.py` -> `storyboard/site_v2/`.
- Rebuild: `cd storyboard/build && python3 frames_v2.py frames_v2 && node shoot_v1.js frames_v2 --layers && node boxes_v1.js frames_v2 && python3 attn_sim_v1.py frames_v2 && python3 page_v2.py`
- Orange is an accent only (key words, numbers, ticks, lines, dial needles, icon discs, CTA button); glass containers stay blue (LESSONS: no orange containers).
- Attention simulation v2: all 20 pass, lowest 8.69, mean 9.17.
