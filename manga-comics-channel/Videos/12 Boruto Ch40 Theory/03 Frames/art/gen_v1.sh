#!/bin/bash
# BO40T own art v1 (Animagine XL 4.0, CPU, original characters only, no named characters in prompts)
G=/mnt/project-files/manga-comics-channel/Tools/artgen/animagine_gen.py
cd "$(dirname "$0")"
pip install -q diffusers accelerate 2>&1 | tail -1
python3 $G claw_mark.png "no humans, glowing claw marks, three slash marks on wooden floor, dark room, ominous light, house interior, door, shadow of clawed hand, horror, dramatic lighting" --manga --seed 41 --steps 24
python3 $G two_futures.png "split screen, crossroads, two paths, 1boy, from behind, cloak, giant tree roots, ominous sky, fate, dramatic, wide shot" --manga --seed 42 --steps 24
python3 $G kawaki_choice.png "1boy, black hair, messy hair, scar on face, serious, clenched fist, standing in doorway, night, dramatic shadow, conflicted expression, upper body" --manga --seed 43 --steps 24
python3 $G hidari_split.png "1man, long black hair, hooded cloak, half face in shadow, one eye glowing, split lighting, giant tree branches, mysterious, upper body, portrait" --manga --seed 44 --steps 24
python3 $G jura_shadow.png "1man, tall, bald, hooded studded cloak, standing up, silhouette, bookstore, bookshelves, backlight, menacing, glowing eyes, from below" --manga --seed 45 --steps 24
python3 $G sarada_eye.png "close-up, 1girl, eye focus, glowing eye, pinwheel pattern in iris, glasses, black hair, gravity distortion, debris floating, dramatic, intense" --manga --seed 46 --steps 24
echo ARTDONE
