# UC plate painting brief ("What Happens If You Cut an Undersea Internet Cable?", Stormi 2D house style)

Repo dir: /home/user/repo/2d-history. DO NOT commit or push; the lead does. Never delete files. Don't edit shared/, whatnot/, jack-doherty/ or the other painter's file. Don't touch /mnt/project-files.

## Job
Write plate painters in your own file (`undersea-cable/production/plates_a.js` or `plates_b.js`, as assigned) and paint them:
`node shared/p2/paint.js undersea-cable/production/plates_X.js undersea-cable/production/plates name1,name2`
Plates are 2560x1440 JPEGs painted in code. Copy the helper header from `jack-doherty/production/plates_a.js` (gl, vg, hg, cone, reflect, shadow ... grain), then `window.PLATES = Object.assign(window.PLATES || {}, { name: (c, r, W, H, P) => {...} })`. Study jack-doherty/production/plates_a.js + whatnot/production/plates_a.js/plates_b.js and LOOK at a few existing plates (undersea-cable/production/plates/*.jpg, jack-doherty/production/plates/night_highway.jpg, golf_course.jpg) to match the look: painterly, detailed, layered (fg/mg/bg), soft light pools, film grain, rich colour, never flat or blocky.

## Rules
- Empty stage: NO people painted in. Top of each painter: ONE comment line with what it is, floor/seabed y, and hotspots (where cable, hull, desk etc. sit) for the animator.
- Real-world scale: a standing adult on the floor line ~560-640 px tall. Doors ~1.4x that.
- No real logos/brand names; generic text only; British spelling.
- After painting, view each plate downscaled (`ffmpeg -loglevel error -y -i P.jpg -vf scale=960:-1 /tmp/claude-0/v_P.jpg` then Read) and fix anything plain, blocky or wrong scale. Two rounds max per plate. Paint one or two plates per command (CPU is shared with voice synthesis: prefix node with `nice -n 10`).
- Report back in under 120 words: plates done, floor y / hotspots per plate, weak spots.

## Plate set A (plates_a.js) - the sea
- underwater: shallow sunlit sea off a British beach seen from just below the surface: turquoise-to-teal gradient, wavy bright surface band at top with caustic light, god-rays slanting down, distant rocks and kelp silhouettes at the sides, sandy bottom at y ~1250 with ripples and pebbles. Middle clear (a cable will be drawn live along y ~1220).
- seabed: deep seabed ~50 m+: dark teal/navy, faint god-rays from top, sand with ripples, scattered rocks, sea-fan corals, tiny particles. Seabed line y ~1180-1260 gently undulating; centre clear for a cable at y ~1200 and a frogman standing.
- deep: the abyss: near-black blue, drifting marine snow, a faint soft glow at top centre, dark silt floor y ~1250 with a slight slope. Moody.
- ocean_day: open sea surface horizon view (camera at water level): sky with cumulus, horizon at y ~620, waves with foam and sun glitter, distant islands silhouette. Area for a ship/eruption drawn live.
- ocean_night: open sea at night in light snow (Baltic): dark sky, moonlit cloud, horizon y ~640 with faint distant city lights, choppy dark water, snow particles. Room for a tanker drawn live.
- storm: a gale at sea at night: towering grey-green waves, spray, rain streaks, dark cloud, lightning glow far away, horizon tilted slightly. Room for a ship drawn live in the middle (y ~700-1000).
- cove_1870: Porthcurno-like Cornish cove at golden hour, 1870: steep granite cliffs both sides with gorse, a golden sandy beach floor y ~1240, turquoise surf rolling in from the right, a small stone cable hut (generic, no sign text) at far right on the sand, sea gulls tiny far away. Centre-left clear for men hauling a cable.
- harbour: grey windy Shetland-style harbour: stone quay floor y ~1250 across the front, small fishing boats moored, low hills with no trees, a few stone houses and a small café front at left (blank sign), grey sky, choppy water, mooring bollards and ropes.

## Plate set B (plates_b.js) - people places
- ship_deck: aft deck of a red cable-repair ship by day: steel deck floor y ~1250 with tie-down rails, big cable drum/sheave and an A-frame crane at the stern (right), coiled black cable, orange life ring, rails, grey-blue sea and sky behind the rail (rail top y ~950). Centre clear.
- splice_room: clean, bright splicing room inside the ship: white bench across the front (bench top y ~1000) with tool trays, a fusion-splicer machine with a small screen (blank screen at a known rect - comment it), microscope, lamps, porthole window with sea, cable reels on shelves. Floor y ~1250.
- bridge: ship's bridge/chart room at night: big windows to a dark sea, chart table in the middle-front (table top y ~980, comment rect) lit by a lamp, radar/sonar screens glowing green at the sides, brass fittings. Floor y ~1250.
- control_room: modern cable landing station control room: wall of 3 large monitors (blank screens, comment rects), desks with keyboards (desk top y ~1000), server racks at right with LEDs, cool blue light, a red alarm beacon on the wall (off). Floor y ~1250.
- landing_station: exterior of a plain grey concrete landing station building among sand dunes by a beach at dusk, chain-link fence, warning sign (generic, no text), marram grass, sea at left. Ground y ~1250.
- telegraph_office: Victorian telegraph office 1858 at night: gas lamps, wooden desks with brass telegraph keys and paper tape, a wall clock, shelves with ledgers, wood panelling. Desk top y ~1000, floor y ~1250.
- tonga_street: small Pacific island town street after a volcanic eruption: low colourful houses, palm trees, a thin layer of grey ash dusting roofs, road and leaves, hazy grey sky, a small bank front (blank sign) and a shop. Road floor y ~1250.
- perth_coast: Western Australian coastline at dusk from a headland: turquoise sea, long pale beach, city skyline faint in the distance at right, a dotted buoy line marking a protection zone across the water (y ~800), warm orange sky.
- space_globe: deep space with stars; Earth large at right-centre seen from orbit with the night side showing city lights; atmosphere glow. Leave left 40% for overlays.
- corridor: long Victorian-style hallway in one-point perspective, dark at the far end, wooden floor y ~1250, doors both sides, dim. Used for a torch beam gag.
