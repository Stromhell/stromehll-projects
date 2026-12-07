# GZ act authoring brief (for each act writer)

Video: "How Gaza Was Changed Forever" (prefix GZ), Stormi Explain Everything, UK audience (British spelling on screen). Story: how the Gaza Strip was reshaped after 7 Oct 2023: siege, evacuation south, safe zone, aid limits, five-fingers corridors, AI targeting reports, hospitals, QR-code grid, UNRWA/GHF, information war, ceasefire yellow line, map today. Script + shot list: `gaza-changed/build/data.py` (S list; act index = position in S).
Stormi 2D house style: Gumball-style rig characters on painted plates, same engine as Logan Paul / KSI / Jack Doherty / Prime.
Repo dir: /root/repo/2d-history (branch claude/project-thread-fdb1gl). DO NOT commit or push; the lead does that. Never delete files. Don't touch /mnt/project-files.
Do NOT edit shared/ files, other videos' kits (ks_kit.js, lt_kit.js, jd_kit.js, wn_kit.js, pr_kit.js, lj_kit.js...), gz_kit.js (unless you are the kit agent), plates_*.js (unless you are a plates agent), head.tmpl/foot.tmpl, or another writer's acts. Put act-specific helpers at the top of your own body.js.

## EDITORIAL HARD RULES (this is a real war; these are hard fails)
- NO gore, NO bodies, NO wounds, NO blood, NO weapons fired at people on screen, NO explosions hitting people. Strikes are shown as a distant flash/white-out, smoke on the horizon, or a red ring on a map. Grief = empty spaces, objects (shoes, a key, an empty swing, a press vest), silhouettes.
- Real officials (Netanyahu, Gallant, Biden, el-Sisi, Karim Khan, IDF spokesman) appear ONLY as name cards, podium silhouettes (solid dark fill, no face) or text. No stylised likenesses.
- Ordinary people = generic stylised families (GZ cast). Israeli families in the kibbutz shot also generic.
- No flags, no real logos, no religious symbols beyond what the shot list asks (the al-Ahli chapel cross is OK small). UN / UNRWA / GHF / ICJ / ICC = plain text in our font only.
- SOURCE TAGS: every claim in the shot's visual that names a source ('+972 / LOCAL CALL REPORT', 'ISRAEL SAYS', 'HRW · AMNESTY', 'UN', 'NYT REPORT', 'GAZA HEALTH MINISTRY'...) must be on screen as GZ.src(...) exactly when the VO says it. Hard legal rule.
- Maps of Gaza must be geographically right: use GZ.gaza (kit) for the outline (sea on the WEST/left, Egypt to the SOUTH-west, Israel north and east). Never draw India/other maps.

## What you write
For each act N assigned to you: `gaza-changed/production/acts/actN/body.js`, built with
`bash gaza-changed/production/acts/mk.sh N "short title"` -> acts/actN/act.html.
- VO per shot = `gaza-changed/production/voice/actN.txt` (one paragraph per shot). window.SHOTS must have exactly one entry per paragraph, in order. Only act6 calls endTitle(5) (clean 5 s end card, NO VO, no subtitles, nothing moving fast: subscribe card for "Stormi Explain Everything"; copy how logan-janko act6 / ksi-sidemen act6 does it). act0's last shot is the title card and is a normal shot (its VO plays over the title).
- timing.js: an ESTIMATED acts/actN/timing.js exists. Real voice timing replaces it later, so ALWAYS anchor actions to words (copy the `at(S, 'word')` helper from logan-janko act bodies or jack-doherty/production/acts/_helpers/helpers.js; word as in the VO text), never hard-coded seconds alone. Shot lengths will change by +-30%. Numbers are written as words in the VO.

## Pattern to copy
Same engine as LJ/KSI. Read `logan-janko/production/acts/act0/body.js`, `act3/body.js`, `act6/body.js` closely (plus jack-doherty/production/acts/_helpers/helpers.js): plates loaded with K.load(name, PL + name + '.jpg') (PL = '../../plates/' = gaza-changed/production/plates/), per-shot `plate`, `cam` {z,x,y} [from,to] in plate px (plates 2560x1440, canvas 1920x1080), `bed` ambience loops, `light`, `init: S => {...}` with S.D.figs (rig figures, walk-ins), S.D.live (world space after plate), S.D.front, S.D.over (screen-space overlays), S.D.sfx [[time, name, gain]].
Plates from other videos may be borrowed with a path like '../../../../logan-janko/production/plates/courtroom.jpg' (LJ has: courtroom, office, chart, creator_room, studio, skyline, title...).
Helpers you can reuse: LJ.claim/LJ.stamp/LJ.gavel/LJ.invoice (logan-janko/production/lj_kit.js), JD.counter/JD.stamp/JD.post (jack-doherty/production/jd_kit.js), LT.quote/LT.tag (linus-tech-tips/production/lt_kit.js), KS.phone (ksi-sidemen/production/ks_kit.js), TW.*, WN.*, PR.* (whatnot/production/*.js). READ the header comments of the kits you use.
`gaza-changed/production/gz_kit.js` (window.GZ): cast + props + THE MAP device + source tags. READ ITS HEADER COMMENT. It is being written in parallel by the kit agent: if something is missing when you build, draw a temporary one in your body.js helper and re-check gz_kit.js later (swap to the kit version before you finish if it exists by then).
Planned kit API (names fixed):
 Cast (each returns { look }; spread into a figure { x, y, s, ...GZ.FATHER(), pose, mood, t }): GZ.FATHER, GZ.MOTHER, GZ.BOY, GZ.GIRL, GZ.GRANDMA, GZ.MAN(k), GZ.WOMAN(k) (k = variant 0..5), GZ.JOURNO(k), GZ.SOLDIER_SIL (dark silhouette only, no face), GZ.OFFICIAL_SIL (suit silhouette, no face).
 GZ.mapDevice(c, lt, state, opts) THE MAP: screen-space, top-right (x ~1560..1880, y ~30..330): Gaza outline map + label 'WHERE PEOPLE CAN LIVE: N%'. state {pct, grey:[...zones], red, corridors:[...], text, flash:t}; zones: 'border' (sealed red outline), 'north', 'corridors', 'east' (yellow line ~half), 'all_but_coast'. opts {alpha, big 0..1 (eases to full screen centre)}.
 GZ.gaza(c, x, y, w, opts) big world-space/screen map of the Strip (x,y top-left, w width; height ~2.6x w? it is tall and thin, oriented with north at top), opts {zones grey, grid:t (draws numbered 620-block grid progressively), corridors:{netzarim,philadelphi,morag: 0..1}, gates:{erez,kerem,rafah: 'open'|'shut'}, wadi:true, yellow:0..1, labels:true, cities:true, glow}. Returns helpers for point positions: GZ.gazaPt(name) -> [fx,fy] fractions (north, gazacity, deir, khanyounis, rafah, mawasi, netzarim, erez, kerem, rafahgate, port).
 GZ.src(c, x, y, s, text, t, kind) source tag pill CENTRE ('ISRAEL SAYS' blue, 'UN' sky, '+972 / LOCAL CALL REPORT' amber, 'HRW · AMNESTY' amber, 'NYT REPORT' grey, 'GAZA HEALTH MINISTRY' grey, 'DISPUTED' red...), t 0..1 pop. kind optional colour key 'israel'|'report'|'un'|'disputed'|'neutral'.
 GZ.datetag(c, x, y, s, text, t)  date tile;  GZ.counter -> use JD.counter.
 Props (world, bottom-centre unless noted, same s as figures; adult figure ~600 px tall on plates means s ~2.4): GZ.icecreamVan(c,x,y,s,open), GZ.leaflet(c,x,y,s,rot,kind 'qr'|'text'), GZ.phone(c,x,y,s,screen 'nosignal'|'grid'|'scan', t) CENTRE, GZ.tent(c,x,y,s,col,lit), GZ.lorry(c,x,y,s,label,facing), GZ.tank(c,x,y,s) silhouette, GZ.dozer(c,x,y,s) armoured bulldozer silhouette, GZ.ambulance(c,x,y,s,lights), GZ.key(c,x,y,s) big old iron key CENTRE, GZ.waterTap(c,x,y,s,drip), GZ.bakeryOven glow handled by plate, GZ.parachute(c,x,y,s,open,crate), GZ.camPole(c,x,y,s,scan) checkpoint camera pole, GZ.scanBox(c,x,y,w,h,pct,t) face-scan overlay CENTRE, GZ.dotGrid(c,x,y,w,h,n,t,greyFrac) ops-room score dots, GZ.dial(c,x,y,s,v) 1-100 dial CENTRE, GZ.vest(c,x,y,s) press vest on hook, GZ.yellowBlock(c,x,y,s) concrete block painted yellow, GZ.qr(c,x,y,s) QR code CENTRE, GZ.docCard(c,x,y,s,title,lines,stamp,t) document card CENTRE, GZ.optionCard(c,x,y,s,letter,text,state 'cross'|'circle'|'', t), GZ.blindfold strip etc. (draw your own if missing).

## Plates (gaza-changed/production/plates/*.jpg, 2560x1440), being painted in parallel by two plates agents
street_dusk, rooftops, ops_room, kibbutz_dawn, title, map_table, bunker, street_day, harbour, city_night, doorway, road_south, desk_night, rafah_gate, hospital_night, summit_room, dunes_tents, inspection_yard, bakery_dawn, screening_room, checkpoint, hospital_day, camp_night, beach_grey, food_hub, newsroom, ruins_dusk, ruins_wide, beach_night. Borrow from LJ: chart, courtroom, office, creator_room.
If a plate does not exist yet when you build, use a stand-in from logan-janko/production/plates and leave a `// TODO plate <name>` comment, and swap it before you finish if it exists by then. Find the floor y of each plate by looking at the image (downscale with ffmpeg and Read it). The map_table plate appears in MANY shots: frame a different area, zoom and light each time and dress it live (lamp glow, pins, string, coffee cup, papers).

## THE MAP device continuity (use GZ.mapDevice in S.D.over on most shots, NOT on title card, full-screen map shots or the end card)
 act0: s1 pct 100 (slides in); s2-s4 pct 100; s5 none (title).
 act1: s3 'border' red on 'gates shut' -> text 'SEALED'; pct stays 100. Keep it on s4-s6.
 act2: s1 north greys gradually from 'south' word: pct 100 -> 55, text 'NORTH: EMPTIED'; carry.
 act3: carry pct 55; s3 green 'mawasi' safe strip highlight.
 act4: s3 corridors draw: pct 40, text 'CUT INTO PIECES'.
 act5: carry 40; s4 pct 30 'PUSHED SOUTH'.
 act6: s4 yellow line: text 'YELLOW LINE · ~50% HELD'; s7 opts.big -> full screen, grey all but coast, 'LESS THAN HALF'. s8 none.
Keep it clear of faces and subtitles; where a face sits top-right use opts.alpha .5 or hide it.

## Rules (Pushpam's, all are hard fails; also read /mnt/project-files/system/qa/FEEDBACK-LESSONS.json, read-only)
- Every VO line has a visible action showing what is said. Nothing static > 2-3 s: camera drift/push on every shot (cam z move >= .14 and x drift >= 60 px), idle breathing, ambient motion (dust, smoke drift, flapping tarps, flickering lamps, waves).
- No overlaps; nothing floats (feet on the floor line, seated people on a real chair/stool/dune under the hips, held objects in hands); nobody pops in (walk in/out of frame or a camera reveal); complete bodies; varied poses; consistent scale; real-world object sizes vs people (a lorry is ~3x a person tall? no: a lorry cab top is ~1.6x person height; an ice cream van ~1.4x person height; a tank ~1.3x; a tent ~1.1x).
- Road vehicles: drive side-on along the road or seen front/rear; wheels turn; no sliding.
- Cards/text never over faces and stay above the subtitle band (bottom ~200 px of 1080 reserved).
- SFX on actions (names must exist in shared/sfx: alarm arrow arrow_hit birds_loop breath camera_shutter chime city_loop coins coins_cascade creak crowd_cheer crowd_loop door_slam drone drum footsteps heartbeat hit hum_loop night_loop ocean_loop office_loop paper paper_tear phone_ring pop rain_loop riser run_steps scrape stamp swell tension thud tick trading_loop typing whoosh whoosh_soft wind_loop) and a `bed` ambience per shot. Lots of SFX, but tone is serious: no comedy stings.
- Crossfades/dissolves 0.12 s max.
- Rich detail: live props and light on top of plates so no frame looks plain.
- Mood: sombre, respectful, documentary. No jokes, no cartoon gags, no silly expressions. Characters' moods: worried, sad, tired, determined; children can be curious.

## Check your work (required)
After building, snapshot frames: `nice -n 10 node shared/snap.js gaza-changed/production/acts/actN/act.html /tmp/gzsnapN.jpg t1,t2,...` (2-3 times per shot; voice synthesis is running on the same 4 cores) and LOOK at the sheet with Read. No [pageerror] lines allowed. Fix every overlap, float, empty frame, text-over-face, clipped text, wrong scale or any editorial-rule break, re-snap, repeat until clean (max 3 rounds). Do not run full renders; the lead renders.
Report back in under 150 words: acts done, plates used (incl. stand-ins to swap), known weak spots.
