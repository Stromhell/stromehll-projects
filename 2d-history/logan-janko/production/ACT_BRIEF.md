# LJ act authoring brief (for each act writer)

Video: "Logan Paul Proved George Janko Right" (prefix LJ), Stormi Explain Everything, UK audience (British spelling on screen). Story: what it cost the people next to Logan Paul. George Janko (co-host of Logan's podcast Impaulsive): faith row Dec 2022, Bobby Lee walk-off Nov 2022, $5,000/month + Celsius vs Prime sponsor ultimatum (HIS account), Logan's receipts video May 2024 ($317k over 15 months), Gretzky stick $336k, quit vs fired; Mark Dohner's closet; Prime $60-70M month vs George $5k; $100M missed exit blamed on partners; CryptoZoo (refund pledge NFT-only, buyback with a sign-away-your-right-to-sue form, Logan sued Coffeezilla, judge called it puffery, Logan's 'favourite quotes'); Logan's own fake Pokémon box refunded in days; George stays kind, Puerto Rico dinner, no episode; Logan prays with a new Christian guest; THE BILL total 'PAID BY: EVERYONE ELSE'.
Stormi 2D house style: Gumball-style rig characters on painted plates, same engine as KSI / Jack Doherty / Linus Tech Tips / Prime.
Repo dir: /root/repo/2d-history (branch claude/project-thread-zr7y4g). DO NOT commit or push; the lead does that. Never delete files. Don't touch /mnt/project-files.
Do NOT edit shared/ files, other videos' kits (ks_kit.js, lt_kit.js, jd_kit.js, wn_kit.js, pr_kit.js...), lj_kit.js (unless you are the kit agent), head.tmpl/foot.tmpl, or another writer's acts. Put act-specific helpers at the top of your own body.js.

## What you write
For each act N assigned to you: `logan-janko/production/acts/actN/body.js`, built with
`bash logan-janko/production/acts/mk.sh N "short title"` -> acts/actN/act.html.
- Shot list (VO, visual, on-screen text, sketch spec incl. plate `bg:`, animation note) is in `logan-janko/build/data.py` (S list; act index = position in S). VO per shot = `logan-janko/production/voice/actN.txt` (one paragraph per shot). window.SHOTS must have exactly one entry per paragraph, in order. Only act6 calls endTitle(5) (clean 5 s end card, NO VO, no subtitles, nothing moving fast: subscribe card for "Stormi Explain Everything"; copy how ksi-sidemen act6 does it). act0's last shot is the title card and is a normal shot (its VO plays over the title).
- timing.js: an ESTIMATED acts/actN/timing.js exists. Real voice timing replaces it later, so ALWAYS anchor actions to words (copy the `at(S, 'word')` helper from jack-doherty/production/acts/_helpers/helpers.js or ksi-sidemen act bodies; word as in the VO text), never hard-coded seconds alone. Shot lengths will change by +-30%. Numbers are written as words in the VO.

## Pattern to copy
Same engine as KSI. Read `ksi-sidemen/production/acts/act0/body.js`, `act3/body.js`, `act6/body.js` closely (plus jack-doherty/production/acts/_helpers/helpers.js): plates loaded with K.load(name, PL + name + '.jpg'), per-shot `plate`, `cam` {z,x,y} [from,to] in plate px (plates 2560x1440, canvas 1920x1080), `bed` ambience loops, `light`, `init: S => {...}` with S.D.figs (rig figures, walk-ins), S.D.live (world space after plate), S.D.front, S.D.over (screen-space overlays), S.D.sfx [[time, name, gain]]. Helpers: whatnot/production/tw_kit.js (TW.*), wn_kit.js (WN.*), pr_kit.js (PR.bottle, PR.counter, PR.priceTag), jack-doherty/production/jd_kit.js (JD.post, JD.counter, JD.stamp...), linus-tech-tips/production/lt_kit.js (LT.quote quote card, LT.tag pill), ksi-sidemen/production/ks_kit.js (KS.claimTag, KS.phone chat UI, KS.ringlight, KS.camera, KS.stamp ideas).
`logan-janko/production/lj_kit.js` (window.LJ): cast + props. READ ITS HEADER COMMENT. Cast: LJ.LOGAN(v), LJ.GEORGE(v), LJ.MIKE, LJ.BOBBY, LJ.MARK, LJ.JAKE, LJ.COFFEE, LJ.JUDGE, LJ.GUEST, LJ.KSI, LJ.BUYER(k), LJ.PASSER(k). Props are being written in parallel by the kit agent: if a prop is missing when you build, draw a temporary one in your body.js helper and re-check lj_kit.js later.
Running device THE BILL: `LJ.bill(c, lt, lines, opts)` screen-space till receipt top-right (x ~1520..1880, y 30..) that prints lines; each line {text, t, red} appears at its own time t (same clock as lt) with a printer chatter. Use in S.D.over on most shots from act0 shot1 onward (not on the title card or end card). Lines ACCUMULATE across the video (show earlier lines already printed at t 0):
 act0: s1 'GEORGE: $5,000/MONTH' (on 'five thousand'); s2 'FAITH: "SILLY"', 'WALK-OFF: PUNCHLINE'; s3 'MARK: A CLOSET', 'BUYERS: ???'.
 act1: carry act0 lines (alpha .8); s3 re-flash 'FAITH: "SILLY"'.
 act2: carry; s5 flash 'WALK-OFF: PUNCHLINE'.
 act3: carry; s2 adds 'SPONSOR: DENIED'.
 act4: carry; s1 'MARK: $1,000 + A CLOSET' replaces the MARK line; s5 adds 'LOGAN: $100M -> CHARGED TO PARTNERS'.
 act5: carry; s5 'BUYERS: NOTHING' replaces 'BUYERS: ???'.
 act6: s4 opts.big -> full-screen receipt (all lines scroll), then 'LOGAN: CHANGED HIS MIND ... FREE', tear, TOTAL 'PAID BY: EVERYONE ELSE' (opts.tear, opts.total {text,t}).
 Keep it clear of faces and subtitles; where a face sits top-right set opts.alpha .5 or hide it.
CLAIM TAGS: LJ.claim(c, x, y, s, who, t) with who 'GEORGE' -> "GEORGE'S ACCOUNT", 'MARK' -> "MARK'S ACCOUNT", 'LOGAN' -> "LOGAN'S VERSION". Put one beside EVERY allegation, exactly where data.py's visual mentions it. This is a hard legal rule.
Name tags (gold name tile, copy ntag from jack-doherty helpers or KS acts) on first appearance: GEORGE JANKO, LOGAN PAUL, MIKE MAJLAK, BOBBY LEE, MARK DOHNER, COFFEEZILLA, JAKE PAUL. Dates as date tags. Big numbers as rolling counters (JD.counter).
Plain text only for brand names in our own font: IMPAULSIVE, PRIME, CELSIUS, CRYPTOZOO. No real logos. Bobby Lee grabbing George: NEVER show contact; use the warning badge icon only.

## Plates (logan-janko/production/plates/*.jpg, 2560x1440)
Ready: podcast, podcast2, bedroom, boardroom, card_shop, chart, chatshow, courtroom, creator_room, kitchen_night, lambo_showroom, law_office, office, skyline, stage_blue, studio, title. Being painted (may not exist yet; use a stand-in such as bedroom/studio/skyline and leave a `// TODO plate` comment, the lead swaps them): closet, gym, pr_terrace.
Find floor y of each plate by looking at the image (downscale with ffmpeg and Read it). The podcast plate appears in MANY shots across acts: frame a different area, zoom and light each time, and dress it live (mic arms, a glowing plain 'IMPAULSIVE' sign, monitors, LED strips). If a plate has text/logos painted in, cover with a live-drawn sign or frame.

## Rules (Pushpam's, all are hard fails; also read /mnt/project-files/system/qa/FEEDBACK-LESSONS.json, read-only)
- Real people stylised, no likeness, no real logos.
- Every VO line has a visible action showing what is said. Nothing static > 2-3 s: camera drift/push on every shot (cam z move >= .14 and x drift >= 60 px), idle breathing, ambient motion.
- No overlaps; nothing floats (feet on the floor line, seated people on a real chair or stool under the hips, held objects in hands); nobody pops in (walk in/out of frame or a camera reveal); complete bodies; varied poses; consistent scale; real-world object sizes vs people (a drink can is hand-sized; a hockey stick reaches chest height; an air mattress is body length).
- Cards/text never over faces and stay above the subtitle band (bottom ~200 px of 1080 reserved).
- SFX on actions (names must exist in shared/sfx: alarm arrow arrow_hit birds_loop breath camera_shutter chime city_loop coins coins_cascade creak crowd_cheer crowd_loop door_slam drone drum footsteps heartbeat hit hum_loop night_loop ocean_loop office_loop paper paper_tear phone_ring pop rain_loop riser run_steps scrape stamp swell tension thud tick trading_loop typing whoosh whoosh_soft wind_loop) and a `bed` ambience per shot. Lots of SFX.
- Crossfades/dissolves 0.12 s max (long ones double-expose characters).
- Rich detail: live props and light (glows, LED pulses, chat streams, dust, screen flicker) on top of plates so no frame looks plain.

## Check your work (required)
After building, snapshot frames: `node shared/snap.js logan-janko/production/acts/actN/act.html /tmp/ljsnapN.jpg t1,t2,...` (2-3 times per shot; run with `nice -n 10`, voice synthesis is running on the same 4 cores) and LOOK at the sheet with Read. No [pageerror] lines allowed. Fix every overlap, float, empty frame, text-over-face, clipped text or wrong scale, re-snap, repeat until clean (max 3 rounds). Do not run full renders; the lead renders.
Report back in under 150 words: acts done, plates used (incl. stand-ins to swap), known weak spots.
