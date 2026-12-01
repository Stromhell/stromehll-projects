# UC kit brief: write `undersea-cable/production/uc_kit.js` (window.UC)

Repo dir: /home/user/repo/2d-history. DO NOT commit or push. Never delete files. Don't edit shared/, whatnot/, jack-doherty/ files. Don't touch /mnt/project-files.

Video: "What Happens If You Cut an Undersea Internet Cable?" (prefix UC), Stormi 2D house style (Gumball-style rig figures on painted plates, same engine as Jack Doherty / Whatnot). Shot list: `undersea-cable/build/data.py` (S list). Read it fully first.

## Engine
Read `jack-doherty/production/jd_kit.js` (the model to copy: header comment listing every export, cast as look objects for RIG figures, props as canvas draw functions), skim `whatnot/production/wn_kit.js` + `tw_kit.js` for what already exists (phones, gavel, chat, stamp, files, tags, counters...). Pages load: rig_v5, rig_leo, kit.js, anim.js, tw/xu/jh/pr/wn kits, jd_kit.js, then uc_kit.js (see `undersea-cable/production/acts/head.tmpl`). Reuse JD/WN/TW helpers where they fit; don't duplicate.

## Write (window.UC), with a header comment listing everything + params
CAST (look objects like JD.JACK): FROGMAN (the viewer's saboteur: black wetsuit, small air tank on back, mask pushed up on forehead, red ninja headband with tails, flippers optional via variant 'land' vs 'dive'), CAPTAIN (weathered, grey beard, orange overalls, cap), CREW(k) (hi-vis orange overalls, hard hat, varied), TECH (splicing technician: white coat, hairnet, glasses), CLERK (Victorian telegraph clerk: waistcoat, sleeve garters, moustache), LABOURER(k) (1870 cable hauler: flat cap, rolled sleeves, braces), OPERATOR (control-room engineer: headset, fleece), LOCAL(k) (islander/Shetlander variety, varied skin/clothes; k selects), PROFESSOR (1940s mathematician: tweed jacket, tie, neat hair; generic, no likeness), SAILOR (navy signal-lamp sailor), CAPTAIN2 (merchant ship captain in peaked cap for the court scene, stylised), JUDGE if WN lacks one.
PROPS (canvas draw fns, document anchor point: bottom-centre or centre):
- cable(c, x0, y0, x1, y1, t, opts): seabed cable as a thick dark hose with slight sag/wiggle, optional glowing data beads flowing along it (opts.flow speed, opts.icons true draws tiny bank/chat/play icons), opts.cut 0..1 splits it at the middle with a spray of light from the cut ends.
- cutaway(c, x, y, r, peel, t, opts): cable cross-section like a layered cake/target: plastic jacket (black), steel armour (grey wires ring), insulation (white-ish), copper ring (glinting), steel strength wires, glass fibres core (tiny glowing dots). peel 0..6 removes layers outer-first with an easing slide-out; opts.labels true draws labelled leader lines (PLASTIC, STEEL, INSULATION, COPPER, STEEL WIRE, GLASS) that stay outside the circle.
- cutters(c, x, y, s, open, rot): giant red bolt-cutters, open 0..1.
- snipHUD(c, n, t, opts): the running device, screen-space top-right (x ~1560 y ~40): small red cutters icon + 'SNIPS' + rolling number n (fractional n rolls), plus opts.clock {label,'TONGA', text '5 WEEKS', on} OFFLINE clock below it. Keep clear of top-right 120 px band? (Long video, no reels UI, so x 1560-1880, y 30-200 is fine.)
- fibre(c, x0, x1, y, h, t, opts): side-view optical fibre: core + cladding bands, a light pulse zigzagging off the walls (total internal reflection), opts.colours n parallel coloured beams, opts.hollow true shows an air core.
- amp(c, x, y, s, glow): the repeater bulge on a cable ('python that swallowed an egg'), glow 0..1.
- ship(c, x, y, s, t, kind, opts): side-view ships, bottom = waterline centre, gentle bob with t: kind 'cable' (red cable-repair ship, bow sheave, A-frame), 'tanker' (long dark tanker, opts.anchor drags chain + anchor down to opts.seabedY), 'trawler' (small fishing boat with net), 'cargo' (Fitburg-like small cargo ship). Real-world scale vs people: if drawn with figures, a cable ship is ~100 m long, so never put a person next to a hull at the same scale unless on deck.
- rov(c, x, y, s, t, claw): small yellow ROV with headlights, thrusters bubbling, claw 0..1.
- grapnel(c, x, y, s, t): heavy hook on a line from above.
- satellite(c, x, y, s, t) and laser(c, x, y, s, on) (emitter box with a shutter/modulator in front; on 0..1 shows beam power).
- wave(c, x0, x1, y, amp, t, opts): light-wave ribbon with opts.phase shift and opts.rot (polarisation twist 0..1).
- spectrum(c, x, y, w, marker): visible rainbow bar with an INFRARED zone past red and a marker.
- splicer(c, x, y, w, h, t, align): splicer screen showing two fibres gliding together and an arc flash when align hits 1.
- globe(c, x, y, r, t, opts): stylised Earth with cable lines that draw on (opts.draw 0..1) and opts.laps (a cable wrapping round n times).
- bubbles/particles helpers: bubbles(c, x, y, t, n), snow(c, t, n), marine(c, t, n), godrays(c, t, a).
- fish school and a cartoon shark(c, x, y, s, t, bite) for the shark-nibble gag.
- toll(c, x, y, s, down) barrier across water (Hormuz), pauseSign.
- bars race / speed ladder: reuse TW/WN charts if present; else ladder(c, x, y, steps, t).
Everything stylised, original, no logos; British spelling on any text. Shadows/contact shadows for things that sit on floors.

## Test sheet
Make `undersea-cable/production/acts/kit_test/body.js` + timing.js (copy pattern from jack-doherty/production/acts/kit_test) showing every cast member and prop animated over ~20 s on plates `studio` / `seabed` (seabed may not exist yet; use studio if missing). Build: `cd undersea-cable/production/acts && (sed "s/UC act N/UC kit test/" head.tmpl; cat kit_test/body.js foot.tmpl) > kit_test/act.html`. Snapshot: `nice -n 10 node shared/snap.js undersea-cable/production/acts/kit_test/act.html /tmp/claude-0/uckit.jpg 2,6,10,14,18` (run from /home/user/repo/2d-history) and LOOK at it with Read; fix anything broken/ugly/overlapping (max 3 rounds). No [pageerror] allowed. Don't run full renders.
Report back in under 150 words: every export name + signature in one compact list (the act writers will rely on it), and weak spots.
