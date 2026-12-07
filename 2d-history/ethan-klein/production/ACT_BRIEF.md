# EK act authoring brief (for each act writer)

Video: "Hila Klein Was Right About Ethan Klein" (prefix EK), Stormi Explain Everything, UK audience (British spelling on screen). Story: Ethan Klein (H3 podcast) spent ten years calling people out and laid down on-air rules about cheating and apologies; in 2026 he broke them. Hila (wife, co-founder) and the crew paid first.
Stormi 2D house style: Gumball-style rig characters on painted plates, SAME engine as Logan/Janko (2d-history/logan-janko), KSI, Jack Doherty, Linus Tech Tips, Prime.
Repo dir: /home/user/stromehll-projects/2d-history (branch claude/project-thread-76dhrk). DO NOT commit or push; the lead does that. Never delete files. Don't touch /mnt/project-files.
Do NOT edit shared/ files, other videos' kits (lj_kit.js, ks_kit.js, jd_kit.js, lt_kit.js, wn_kit.js, pr_kit.js...), ek_kit.js, head.tmpl/foot.tmpl, or another writer's acts. Put act-specific helpers at the top of your own body.js.

## What you write
For each act N assigned to you: `ethan-klein/production/acts/actN/body.js`, built with
`bash ethan-klein/production/acts/mk.sh N "short title"` -> acts/actN/act.html.
- Shot list (VO, visual, on-screen text, sketch spec incl. plate `bg:`, animation note) is in `ethan-klein/build/data.py` (S list; act index = position in S). VO per shot = `ethan-klein/production/voice/actN.txt` (one paragraph per shot). window.SHOTS must have exactly one entry per paragraph, in order. Only act6 calls endTitle(5) (clean 5 s end card, NO VO, no subtitles, nothing moving fast: subscribe card for "Stormi Explain Everything"; copy how logan-janko act6 does it). act0's last shot is the title card and is a normal shot (its VO plays over the title).
- timing.js: an ESTIMATED acts/actN/timing.js exists. Real voice timing replaces it later, so ALWAYS anchor actions to words with the `at(S, 'word')` helper (copy it and the other helpers from the top of logan-janko/production/acts/act3/body.js or act6/body.js), never hard-coded seconds alone. Shot lengths will change by +-30%. Numbers are written as words in the VO.

## Pattern to copy
Read `logan-janko/production/acts/act0/body.js`, `act3/body.js`, `act6/body.js` closely: they are the template (helpers at top, plates loaded with K.load(name, PL + name + '.jpg'), per-shot `plate`, `cam` {z,x,y} [from,to] in plate px (plates 2560x1440, canvas 1920x1080), `bed` ambience loops, `light`, `init: S => {...}` with S.D.figs (rig figures, walk-ins), S.D.live (world space after plate), S.D.front, S.D.over (screen-space overlays), S.D.sfx [[time, name, gain]]). Other helpers available: TW.* (whatnot/production/tw_kit.js), PR.*, WN.*, JD.* (jd_kit.js: JD.counter, JD.post, JD.stamp), LT.quote / LT.tag (linus-tech-tips/production/lt_kit.js), KS.phone etc (ks_kit.js), LJ.* (logan-janko/production/lj_kit.js: LJ.gavel, LJ.form, LJ.stamp, LJ.JUDGE, LJ.chat...).
`ethan-klein/production/ek_kit.js` (window.EK): READ ITS HEADER COMMENT. Cast: EK.ETHAN(v) ('young' variant), EK.HILA(v) ('army','young'), EK.CREW(k), EK.STREAMER(k), EK.JUDGE(). Props: EK.rulebook, EK.claim, EK.silhouette, EK.story, EK.quote, EK.tier, EK.scoreboard, EK.camcorder, EK.wig, EK.mapRoute, EK.stamp. If a kit prop looks wrong, draw a better local one in your body.js and say so in your report.

Running device THE RULEBOOK: `EK.rulebook(c, lt, rules, opts)` screen-space notebook top-right that handwrites rules. Use in S.D.over on most shots from act0 shot 3 onward (not on the title card or end card). Rules ACCUMULATE across the video (earlier rules already written at t 0, alpha ~.85 when just carried):
 RULE TEXTS (use exactly): R0 {n:'0', text:'CRITICISING IT = FAIR USE'}; R1 {n:'1', text:'KIDS AT HOME = DESPICABLE'}; R2 {n:'2', text:'AN EMPLOYEE = EVEN WORSE'}; R3 {n:'3', text:'JUST GET A DIVORCE'}; R4 {n:'4', text:'FULLY ACCEPT IT. TALK OPENLY'}; R5 {n:'5', text:'A PERFECT APOLOGY GOES INTO DETAIL'}; R6 {n:'6', text:'"PATHETIC" = PLAYING THE PART'}.
 act0: s3 all six (R1..R6) write quickly in sequence then one big EK.stamp 'BROKEN' over the book (centre screen stamp, not per-line). s1, s2: no rulebook.
 act1: no rulebook (it is before any rules) EXCEPT nothing. Keep act1 clean of it.
 act2: s3 writes R0 (on 'fair'); s4..s6 carry R0.
 act3: carry R0; s2 writes R1 (on 'despicable') + R2 (on 'worse'); s3 writes R3 (on 'divorce'); s4 writes R4 (on 'accept'); s5 carry; s6 writes R5 (on 'detail').
 act4: carry R0..R5; s2 circles R0 red (on 'own') = his own case used against him.
 act5: carry; s1 writes R6 (on 'pathetic'). s2..s6 carry at alpha .6 (keep faces clear).
 act6: s1 R4 stamp PASSED (green, on 'passes'); s2 R5 stamp BROKEN (on 'one line' / 'come'); s4 R6 stamp BROKEN (on 'part'); s5 opts.big -> full-screen notebook, R1, R2, R3 get BROKEN stamps in quick sequence, R3 circled (on 'divorce'), total {text:'WRITTEN BY: ETHAN'}. R1/R2 BROKEN stamps can also show from s5 on.
 Keep it clear of faces and subtitles; where a face sits top-right set opts.alpha .5 or hide it.
CLAIM TAGS (hard legal rule): EK.claim(c, x, y, s, text, t) beside every allegation exactly where data.py's visual asks: "HILA'S ACCOUNT", "ETHAN'S STATEMENT", "CREW STATEMENT", "TMZ REPORT", "HIS WORDS, 2018". 
Name tags (gold name tile, copy ntag from logan-janko acts) on first appearance: ETHAN KLEIN, HILA KLEIN. Other people are NOT named on screen (the 'wife guy', streamers, the old friend are faceless EK.silhouette or unnamed stylised figures). Dates as date tags. Big numbers as rolling counters (JD.counter).
Plain text only for brand names in our own font: 'THE SHOW' (the podcast sign), no H3 / YouTube / Instagram / Twitch logos.
HARD RULES: the woman Ethan had the affair with is NEVER drawn, hinted at with a figure, or named. NO children drawn anywhere (the tattoo quote mentions children: text only). No real logos, no likeness.

## Plates (ethan-klein/production/plates/*.jpg, 2560x1440, copied from logan-janko)
podcast (neon squiggle wall, desk with two mic arms: THE main H3 studio stand-in; cover the neon with a plain lit 'THE SHOW' sign), podcast2, bedroom, boardroom, card_shop, chart, chatshow, courtroom, creator_room, kitchen_night (window is daylight: darken the window/room with a night overlay + lamp), lambo_showroom, law_office, office, skyline, stage_blue, studio, title, closet, gym, pr_terrace.
Find floor y of each plate by looking at the image (downscale with ffmpeg and Read it). The podcast plate appears in MANY shots: frame a different area, zoom and light each time, dress it live (TV screen on the wall, mic arms, LED strips, a laptop). For the Jerusalem shot use skyline with a warm golden-hour overlay and live-drawn pale stone buildings / arches in front.

## Rules (Pushpam's, all are hard fails; also read /mnt/project-files/system/qa/FEEDBACK-LESSONS.json, read-only)
- Real people stylised, no likeness, no real logos.
- Every VO line has a visible action showing what is said. Nothing static > 2-3 s: camera drift/push on every shot (cam z move >= .14 and x drift >= 60 px), idle breathing, ambient motion.
- No overlaps; nothing floats (feet on the floor line, seated people on a real chair or stool under the hips, held objects in hands); nobody pops in (walk in/out of frame or a camera reveal); complete bodies; varied poses; consistent scale; real-world object sizes vs people.
- Cards/text never over faces and stay above the subtitle band (bottom ~200 px of 1080 reserved).
- SFX on actions (names must exist in shared/sfx: alarm arrow arrow_hit birds_loop breath camera_shutter chime city_loop coins coins_cascade creak crowd_cheer crowd_loop door_slam drone drum footsteps heartbeat hit hum_loop night_loop ocean_loop office_loop paper paper_tear phone_ring pop rain_loop riser run_steps scrape stamp swell tension thud tick trading_loop typing whoosh whoosh_soft wind_loop) and a `bed` ambience per shot. Lots of SFX.
- Crossfades/dissolves 0.12 s max (long ones double-expose characters).
- Rich detail: live props and light (glows, LED pulses, screen flicker, dust) on top of plates so no frame looks plain.

## Check your work (required)
After building, snapshot frames: `nice -n 10 node shared/snap.js ethan-klein/production/acts/actN/act.html /tmp/eksnapN.jpg t1,t2,...` (2-3 times per shot; voice synthesis is running on the same 4 cores) and LOOK at the sheet with Read. No [pageerror] lines allowed. Fix every overlap, float, empty frame, text-over-face, clipped text or wrong scale, re-snap, repeat until clean (max 3 rounds). Do not run full renders; the lead renders.
Report back in under 150 words: acts done, plates used, known weak spots.
