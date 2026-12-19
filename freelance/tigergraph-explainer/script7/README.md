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


## v3 (9 Dec 2026): no orange dust, moving previews
Pushpam: remove the dust-particle orange effects from the backgrounds; and "it looks like a PPT, show some movement". v1 and v2 kept.
- `storyboard/build/frames_v3.py` -> `frames_v3/` (orange bokeh dots and orange network nodes removed), `scenes_v3.json`, `page_v3.py` -> `storyboard/site_v3/`.
- Motion: `node motion_v2.js /abs/path/frames_v3 [ids]` -> `frames_v3/motion/fNN.mp4` (5 s, 1280x720, 24 fps): one 3D camera orbit + push on the real CSS 3D stage, parts build in by layer, tiles float. Run it on the folder in place (fonts are relative paths). Horizon arc is kept flat behind the stage (it tears when rotated with the camera).
- Full reel: `storyboard/s7_storyboard_motion_v3.mp4` (all 20 clips, 1:40, no sound).
- Attention simulation v3 (on the finished stills): all 20 pass, lowest 8.70, mean 9.18.


## v4 (10 Dec 2026): PNG stills only
Pushpam: "don't give mp4, just give png". Page `storyboard/site_v4/` shows the v3 still frames again (no video). The 20 full-size PNGs are in `storyboard/frames_png_v4/` and `storyboard/s7_frames_v4_png.zip`. v3 motion clips are kept but not shown.


## v5 (10 Dec 2026): client Slides format + more frames (29)
Pushpam sent the client's deck (Slides 1rvvbeYjtDT_u0GGc24JZLMMaD_iOMKDojB080q614Yw, view-only for us) and asked for the storyboard in that format, then "add more frame".
- 9 in-between frames (f01a, f03a, f06a, f08a, f09a, f13a, f14a, f17a, f18a) show the scene while it builds: `node build/inbetween_v1.js /abs/frames_v3 IDS --still 0.75` -> `frames_v3/inbetween/`, copied into `build/frames_v5/` with the 20 key frames; text in `build/scenes_v5.json`.
- Client format: `python3 build/fill_client_template_s7_v1.py TEMPLATE.pptx OUT.pptx build/scenes_v5.json build/frames_v5` -> `client-deck/s7_client_format_v5.pptx/.pdf` (v4 = 20 frames). Uploaded with conversion as Google Slides in Drive Script 7/02 Storyboard.
- PNG pack: `frames_png_v5/` + `s7_frames_v5_png.zip`. Page: `build/page_v5.py` -> `site_v5/`.
- Attention simulation: 29 of 29 pass, lowest 8.50 (f09a), mean 9.19. In-between frames use their key frame's focal boxes.


## v6 (11 Dec 2026): neural network background only
Pushpam: "too many textures in the bg, put only neural network texture". `build/frames_v6.py`: decor() (beams, bokeh, HUD marks, glass shards), floor() grids and arc() horizon now return nothing; the network is a little stronger (60 nodes, 3 links each). Checklist frames got a real depth plane (big N/5 number forward, soft glow behind).
- Rebuild: `python3 frames_v6.py frames_v6 && node shoot_v1.js frames_v6 --layers && node boxes_v1.js frames_v6`, in-betweens `node inbetween_v1.js /abs/frames_v6 IDS --still 0.75`, all 29 in `build/frames_v6_all/`, text `scenes_v6.json`, page `page_v6.py` -> `site_v6/`.
- Client format: `client-deck/s7_client_format_v6.pptx/.pdf`; PNG pack `frames_png_v6/` + `s7_frames_v6_png.zip`; AE layers `s7_layers_v6.zip` (Drive only).
- Attention simulation: 29 of 29 pass, lowest 8.55, mean 9.08.


## v7 (11 Dec 2026): 20 slides again
Pushpam: "do as no. of slides as of v4". Same clean v6 frames (network-only background), key frames only: `build/scenes_v7.json` (20), `client-deck/s7_client_format_v7.pptx/.pdf`, `frames_png_v7/` + `s7_frames_v7_png.zip`, page `build/page_v7.py` -> `site_v7/`. Scores: 20 of 20 pass, lowest 8.55.


## v8 (11 Dec 2026): top text lower and aligned (CURRENT)
Pushpam: "put the text on the top little down and well aligned". `build/frames_v8.py`: every top headline sits at y 112 (was 60 to 90), size 72, centred ones on x 960 and left ones on x 110; chapter 3 kicker and headline moved down together. 20 frames: `frames_v8/`, `scenes_v8.json`, `client-deck/s7_client_format_v8.*`, `frames_png_v8/` + zip, `page_v8.py` -> `site_v8/`. Scores: 20 of 20 pass.


## v9 (14 Dec 2026): client note on frame 17 (CURRENT)
Client note (feedback/client_note_2026-12-14_frame17.jpeg): frame 17, remove "For example," before Jaguar Land Rover. Voiceover text only: `build/scenes_v9.json`; frames are the v8 frames. `client-deck/s7_client_format_v9.*`, `frames_png_v9/` + `s7_frames_v9_png.zip` (same images as v8), `page_v9.py` -> `site_v9/`.

## v10 (16 Dec 2026, CURRENT): client changes round 2
Client notes: feedback/client_notes_2026-12-16_round2.md. Frame 5 hop chain = START + 15 hops (16 nodes, 15 links), hops 2/5/10/15 lit and numbered. Frames 9-10: vector search finds Similar case C-2291, graph traversal Shared device D-41 -> Acct 1042, 2210, 3175; same labelled graph in 3D in frame 10. Frame 13: Alert A-1187 -> Customer 48213 -> Transfer $9,800 -> Device D-77 -> Holder 50977 -> Watchlist match (all with source, date, rule v3.2). Frame 16: no PROOF stamp; decks swept away, three customer cards rise into frame 17.
- Build: `cd storyboard/build && python3 frames_v10.py frames_v10 && node shoot_v1.js frames_v10 --layers && node boxes_v1.js frames_v10 && python3 attn_sim_v1.py frames_v10 && python3 page_v10.py`
- Text: scenes_v10.json. Deck: client-deck/s7_client_format_v10.pptx/.pdf, Slides 1ehG_ddNQJ1XYixjcD0KKdkdnG-KMU97PAeC7kBH3DXs. PNGs: frames_png_v10 + s7_frames_v10_png.zip. AE layers: Drive s7_layers_v10.zip.
- Attention sim: 20/20 pass, lowest 8.55 (f09), mean 8.99.
