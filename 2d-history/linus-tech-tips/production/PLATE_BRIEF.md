# LT plate painting brief ("Trust Me, Bro: How Linus Tech Tips Lost Its Fans", Stormi 2D house style)

Repo dir: /home/user/stromehll-projects/2d-history (branch claude/project-thread-fho1em). DO NOT commit or push; the lead does that. Never delete files. Don't edit shared/ or another writer's file.

## Job
Write plate painters in YOUR file (given in your task: `linus-tech-tips/production/plates_a.js` or `plates_b.js`) and paint them:
`node shared/p2/paint.js linus-tech-tips/production/plates_X.js linus-tech-tips/production/plates name1,name2`
Plates are 2560x1440 JPEGs, painted in code. Format: copy the helper header (gl, vg, hg, rr, poly, cone, reflect, shadow...) from `prime/production/plates.js` lines 1-116 into your file, then `window.PLATES = Object.assign(window.PLATES || {}, { name: (c, r, W, H, P) => {...} })`. P = P2 engine (P2.RNG, P2.shade, P2.rgb ...; see shared/p2/engine.js + motifs.js + props.js + streets.js etc. and reuse their helpers). Study 2-3 Prime plates (studio, shopfront, podcast, stadium in prime/production/plates.js) and LOOK at prime/production/plates/*.jpg to match the look: painterly, detailed, layered (sky/far/haze/mid/ground/props), soft light pools, film-grain, rich colour, never flat or blocky.

## Rules
- Empty stage: NO people painted in (characters are drawn on top later). Leave a clear floor band where figures stand: floor line roughly y 1150-1300, with the middle 1600 px of width free of tall props in front of the floor line.
- Real-world scale: a standing adult on the floor line will be about 560-640 px tall at the front. Doors ~1.4x that, cars ~1.6 m tall, etc.
- No real logos, brand names, national emblems/coats of arms or recognisable trademarks; flags only as plain colour fields (no emblems, no text). No LTT, Gamers Nexus, NVIDIA/AMD, Dassault or airline logos; graphics cards and PC parts are generic shapes. No readable real text except generic words (CINEMA, THEATRE, OPEN). British spelling.
- At the top of each painter write a comment line: what it is, floor y, any hotspots the animator needs (e.g. "screen x 900-1660 y 300-720", "window x..").
- After painting, view each plate downscaled (`ffmpeg -loglevel error -y -i P.jpg -vf scale=960:-1 /tmp/claude-0/v_P.jpg` then Read) and fix anything plain, blocky, or wrong scale. Two rounds max per plate.
- Keep CPU modest: paint one or two plates per command.

## Plates
A-set (plates_a.js):
- hangar: bright private-aviation hangar opening onto a sunny airfield: huge open hangar doors in the back, tarmac with painted lines, the runway and a windsock and low hills beyond, a fuel truck and tow tug at the side, ground-crew cones, tool chests. NO aircraft painted (the jet is drawn live; leave the centre band x 300-2300, y 500-1250 free of tall props). Floor y ~1250.
- jet_cabin: interior of an older 1990s business jet looking down the aisle: cream leather club seats on both sides (give seat coords for 2 front seats: seat top y, x), oval windows with blue sky and clouds (give window rects so the animator can scroll clouds), wood veneer, a small galley at the back. Aisle floor centre; floor y ~1250.
- workshop: small British engineering start-up workshop: two CNC milling machines, a workbench with copper offcuts, calipers, a vice, a laptop with CAD wireframes (no text), shelves of parts bins, a kettle and mugs, a Union-flag-coloured mug only as plain colours, grey industrial unit light through a high window. Clear standing area centre. Floor y ~1250.
- spare_room: a small cluttered Canadian spare room / first studio, 2008 vibe: a desk with a chunky CRT-era-to-early-LCD monitor, PC tower with open side panel, cardboard boxes of computer parts, a cheap camera on a tripod, a plain red-and-white flag field on the wall (NO maple leaf emblem), a window with a snowy night outside, a desk lamp pool. Clear standing area centre-left (x 700-1500). Floor y ~1250.
B-set (plates_b.js):
- review_studio: a dark, serious hardware-review studio: black acoustic panels, a desk with a big monitor showing graphs (abstract), test benches with open PC rigs, oscilloscope-style meters, a teal backlight wash, cables neatly bundled. A chair behind the desk centre for a seated reviewer (give seat coords). Floor y ~1250.
- repair_shop: a busy New York-style electronics repair shop: long counter front (counter top y ~1050, x 500-2100), opened laptops and motherboards, microscopes, soldering stations with little smoke, parts drawers, a pegboard of tools, warm task lamps; a person stands BEHIND the counter centre. Floor y ~1250.
- tech_studio: a big bright modern tech-YouTube studio: a long review bench centre (bench top y ~1060, x 700-1860; a presenter stands behind or beside it), shelves of PC parts and boxed hardware, two studio cameras on tripods and softbox lights at the sides, LED-lit pegboard wall in orange/white, cable trays, plants. Floor y ~1250. Must look different from podcast.jpg.
- test_lab: clean hardware test lab: rows of benches with open test rigs and thermal cameras, a thermal chamber, monitors with charts, anti-static mats, labelled bins (no real text), cool white light. Clear centre area for 1-2 people. Floor y ~1250.
