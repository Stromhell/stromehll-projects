# MB act authoring brief (for each act writer)

Video: "MrBeast's Contestants Spent 23 Years in His Rooms. Would You Stay?" (prefix MB), Stormi Explain Everything, UK audience (British spelling on screen; money stays in $). Story: the people inside MrBeast's stay-or-lose challenges. ONE protagonist runs through it: JAKE WEDDLE (former MrBeast writer) and his lights-always-on room (his account). Hook stat: an analysis (by YouTuber MLYP, covered by Wired 8 Dec 2026) counted 8,450 person-days in MrBeast challenges since 2022 = 23+ years, 4.7 people a day, 11.6 a day in 2026. Beast Games: World Champions launches today (16 Dec 2026).
Stormi 2D house style: Gumball-style rig characters on painted plates, SAME engine as ethan-klein (2d-history/ethan-klein/production/acts/*/body.js are the closest template), logan-janko, KSI, Jack Doherty.
Repo dir: /home/user/stromehll-projects/2d-history (branch claude/project-thread-i4wak1). DO NOT commit or push; never delete files; don't touch /mnt/project-files.
Do NOT edit shared/ files, other videos' kits, head.tmpl/foot.tmpl, or another writer's acts. mb_kit.js is owned by the kit writer; act writers put act-specific helpers at the top of their own body.js.

## What you write
For each act N: `mrbeast-files/production/acts/actN/body.js`, built with `bash mrbeast-files/production/acts/mk.sh N "short title"` -> acts/actN/act.html.
- Shot list (VO, visual, on-screen text, sketch spec incl. plate `bg:`, animation note) is in `mrbeast-files/build/data.py` (S list; act index = position in S). VO per shot = `mrbeast-files/production/voice/actN.txt` (one paragraph per shot). window.SHOTS must have exactly one entry per paragraph, in order. Only act5 (the LAST act) calls endTitle(5) (clean 5 s end card, NO VO, no subtitles, nothing moving fast: subscribe card for "Stormi Explain Everything"; copy how ethan-klein act6 / logan-janko act6 do it). act0's last shot is the title card 'THE MRBEAST FILES' (a normal shot; its VO plays over it).
- timing.js: an ESTIMATED acts/actN/timing.js exists. Real voice timing replaces it later (shot lengths change +-30%), so ALWAYS anchor actions to words with the `at(S, 'word')` helper (copy it and the other helpers from the top of ethan-klein/production/acts/act3/body.js or act6/body.js), never hard-coded seconds alone. Numbers are written as words in the VO (e.g. 'eight thousand, four hundred and fifty').

## Pattern to copy
Read `ethan-klein/production/acts/act0/body.js`, `act3/body.js`, `act6/body.js` closely (helpers at top, plates via K.load(name, PL + name + '.jpg'), per-shot `plate`, `cam` {z,x,y} [from,to] in plate px (plates 2560x1440, canvas 1920x1080), `bed` ambience loops, `light`, `init: S => {...}` with S.D.figs (rig figures, walk-ins), S.D.live (world space after plate), S.D.front, S.D.over (screen-space overlays), S.D.sfx [[time, name, gain]]). Kits loaded and usable: TW.*, PR.*, WN.*, JH.*, XU.*, JD.* (JD.counter, JD.post, JD.stamp), LT.*, KS.*, LJ.* (LJ.gavel, LJ.form, LJ.stamp, LJ.JUDGE, LJ.chat...), EK.* (EK.claim pill tags, EK.silhouette faceless figure, EK.quote card, EK.scoreboard, EK.CREW(k)), and MB.* (mrbeast-files/production/mb_kit.js: READ ITS HEADER COMMENT).

## Running devices (from mb_kit.js)
THE COUNTER: MB.counter (screen-space tally top-right, 'PERSON-DAYS INSIDE' + sub-line). Use on most shots from act0 shot 2 on (not on the title card or end card), value per act: act0 s2 rolls 0 -> 8450, then 8450 held (sub 'PEOPLE INSIDE TODAY: 4.7'); act1 ~ held 8450 (alpha .7); act2 held; act3 held; act4 s2 re-rolls 0 -> 8450 with the analysis; act5 s1 sub-line flips to 'TODAY: 11.6', s2 digits spin faster. Keep it clear of faces; alpha .5 or hide where a face sits top-right.
THE DOOR: MB.door (red exit door with lit 'LEAVE' sign + swinging price tag). Appears in act0 s3, act1 s3, act2 s3 (Jake's room), act5 s3-s4.
CLAIM TAGS (hard legal rule): EK.claim(c, x, y, s, text, t) beside every allegation where data.py's visual asks: "JAKE'S ACCOUNT", "CONTESTANTS' CLAIMS", "LAWSUIT CLAIMS", "MRBEAST'S RESPONSE", "MRBEAST: MEALS WERE OFFERED", "HIS COUNT" etc.
Name tags (gold name tile, copy ntag from ethan-klein / logan-janko acts) on first appearance: JAKE WEDDLE (act0 s1), JIMMY DONALDSON 'MRBEAST' (act1 s1), JOSH ROCK (act1 s2). MLYP, DogPack404 are faceless EK.silhouette with a label. Dates as date tags. Big numbers as rolling counters (JD.counter or MB.counter).
Plain text only for brand names in our own font: 'BEAST GAMES', 'PRIME VIDEO', 'WIRED' as plain cards; no real logos.
HARD RULES: no children drawn; contestants are adults; no gore (flames stunt = controlled, no burns); no real likeness (MrBeast = stylised figure from MB.JIMMY: blue hoodie, short beard).

## Plates (mrbeast-files/production/plates/*.jpg, 2560x1440)
stadium, arena, stage_blue, title, teen_room, studio, office, chart, prison_gate, gym, boardroom, law_office, warehouse, courtroom, creator_room, sec_room (white-ish security room: brighten it to a harsh white padded room with live-drawn ceiling light panels + glass), tampa_street, lambo_showroom, bedroom.
Find the floor y of each plate by looking at the image (downscale with ffmpeg and Read it). sec_room is used for Jake's room in many shots: frame different areas, change zoom and light each time, dress it live (light panels, bed, tripod camera with REC, tally marks, hatch, cash bag).

## Rules (Pushpam's, all hard fails; also read /mnt/project-files/system/qa/FEEDBACK-LESSONS.json, read-only)
- Real people stylised, no likeness, no real logos.
- Every VO line has a visible action showing what is said. Nothing static > 2-3 s: camera drift/push on every shot (cam z move >= .14 and x drift >= 60 px), idle breathing, ambient motion.
- No overlaps; nothing floats (feet on the floor line, seated people on a real chair/bed/bunk under the hips: rig_v5 seat top = y - 47.6*s; keep pose 'sit' all shot), held objects in hands; nobody pops in (walk in/out or camera reveal); complete bodies; varied poses; consistent scale; real-world object sizes vs people.
- Cards/text never over faces and stay above the subtitle band (bottom ~200 px of 1080 reserved).
- SFX on actions (names must exist in shared/sfx: alarm arrow arrow_hit birds_loop breath camera_shutter chime city_loop coins coins_cascade creak crowd_cheer crowd_loop door_slam drone drum footsteps heartbeat hit hum_loop night_loop ocean_loop office_loop paper paper_tear phone_ring pop rain_loop riser run_steps scrape stamp swell tension thud tick trading_loop typing whoosh whoosh_soft wind_loop) and a `bed` ambience per shot. Lots of SFX.
- Crossfades 0.12 s max. Rich detail: live props and light (glows, LED pulses, screen flicker, dust) so no frame looks plain.

## Check your work (required)
Snapshot frames: `nice -n 10 node shared/snap.js mrbeast-files/production/acts/actN/act.html /tmp/mbsnapN.jpg t1,t2,...` (2-3 per shot; voice synthesis runs on the same 4 cores, so keep it light) and LOOK at the sheet with Read. No [pageerror] lines. Fix every overlap, float, empty frame, text-over-face, clipped text, wrong scale; re-snap; max 3 rounds. Do not run full renders.
Report back in under 150 words: acts done, plates used, known weak spots.
