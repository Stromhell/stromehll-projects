# SC act authoring brief ("How $3.7 Million Cost Kai Cenat His Friends", prefix SC/KC)

Stormi Explain Everything long, UK audience (British spelling on screen; money in $). Kai Cenat is the ONE lead; IShowSpeed ("Speed") is his best friend and mirror. Research only from a reference video; script is ours.
House style: Stormi 2D (Gumball-style rig characters on painted plates), SAME engine as mrbeast-files (2d-history/mrbeast-files/production/acts/*/body.js are the closest template; also ethan-klein, ksi-sidemen, logan-janko).
Repo dir /home/user/stromehll-projects/2d-history (branch claude/project-thread-ukwqbo). DO NOT commit/push; never delete files; don't touch /mnt/project-files. Don't edit shared/, other videos' files, head.tmpl/foot.tmpl, or another writer's acts. sc_kit.js is owned by the kit writer; act writers put act-only helpers at the top of their own body.js.

## What you write
acts/actN/body.js, built with `bash speed-circle/production/acts/mk.sh N "title"` -> acts/actN/act.html. VO per shot = speed-circle/production/voice/actN.txt (one paragraph per shot); window.SHOTS has exactly one entry per paragraph, in order. Only act5 (LAST act) calls endTitle(5) for the clean 5 s end card (no VO, no subtitles, nothing fast; subscribe card for "Stormi Explain Everything": copy mrbeast-files act5). act0's last shot ends on the title card 'THE $3.7 MILLION CIRCLE' (its VO plays over it).
timing.js is ESTIMATED now; real voice timing replaces it (+-30%), so anchor actions to words with at(S,'word') (copy helpers from the top of mrbeast-files/production/acts/act1/body.js), never hard seconds. Numbers are words in the VO.

## Kits loaded
TW PR WN JH XU JD LT KS LJ EK MB (read mb_kit.js header: MB.card, MB.dateTag, MB.cash, MB.cashBlow, MB.tripodCam, MB.bed, MB.playBtn, MB.globe, MB.tiles, MB.bars, MB.STAFF) and SC (speed-circle/production/sc_kit.js: READ ITS HEADER). EK.claim (claim pill tags), EK.silhouette, EK.quote, name tiles (copy ntag from mrbeast-files acts).

## Running devices (sc_kit)
THE METER: SC.meter screen-space top-right '$ CARRIED BY KAI' with rolling digits + item rows. act0 s3 rolls 0 -> 3,700,000; act3 s2 itemises (HOUSE, SECURITY, TRIPS, CHANCES each ticking in on its word) and rolls to 3,700,000; act4 s1-s3 meter cracks/flickers red; otherwise hidden or alpha .5. Keep clear of faces.
THE CIRCLE: SC.circle (glowing ring of friend icons around Kai; icons can leave/dim/break off). Kai's big circle vs Speed's tiny circle (Speed + cameraman + 2 staff). Use in act0 s4 (split), act1 s2, act3 s1/s3, act4 s5, act5 s5-6.
COMMENTS: SC.comments (scrolling plain comment cards, e.g. 'SPEED WAS RIGHT', 'keep your circle small', 'speed called it') act0 s3, act5 s1.
CLAIM TAGS (legal rule): EK.claim beside Reggie's departure/claims ("REGGIE'S ACCOUNT", "KAI DENIES IT"), $3.7M ("KAI'S OWN COUNT"), Team 10 ("FORMER MEMBERS' CLAIMS", "JAKE APOLOGISED"), viral clip ("CLIP CUT SHORT").
Name tiles on first appearance: KAI CENAT (act0 s1), RAY (act0 s2), IShowSpeed (act0 s3), FANUM (act1 s1), ADIN ROSS (act1 s4 or act5 s2), REGGIE (act4 s1), JAKE PAUL, FAZE BANKS (act4 s4). Dates as MB.dateTag ('30 SEP 2026', 'DEC 2021', '2023', 'MAR 2025', 'SEP 2024'). Brand names plain text in our font (TWITCH, AMP, CLOVER BOYS, TEAM 10, FAZE, SIDEMEN, STREAMER UNIVERSITY); no real logos.
HARD RULES: real people stylised, no likeness; no children drawn (Speed's brother Jamal is a young adult: draw him as a teen-adult or just a phone call icon); no gore; nobody shown doing anything illegal.

## Plates (speed-circle/production/plates/*.jpg 2560x1440)
arena bedroom boardroom chart chatshow creator_room flat_pc jet_cabin lambo_showroom law_office living_room market neon_club ny_night party_lawn podcast premiere press_room rain_street skyline stadium stage_blue studio suburb taipei_bar tampa_street teen_room title tokyo_room warehouse.
Suggested: Kai's streaming room = creator_room or podcast; Clover house = party_lawn (outside) + living_room (inside); Japan = tokyo_room / neon_club / rain_street; flights = jet_cabin; Speed in Indonesia = market or stadium (crowd); awards show = premiere; Speed's mum's house = teen_room/bedroom; Team 10 LA house = tampa_street; FaZe house = living_room or warehouse; Sidemen = studio; chart/title/stage_blue for graphic beats. Find each plate's floor y by looking at it (downscale with ffmpeg and Read).

## Rules (Pushpam's, hard fails; also read /mnt/project-files/system/qa/FEEDBACK-LESSONS.json, read-only)
- Every VO line has a visible action showing what is said. Nothing static > 2-3 s: camera drift/push every shot (cam z move >= .14 and x drift >= 60 px), idle breathing, ambient motion; characters gesture ~every 2.6 s.
- No overlaps; nothing floats (feet on the floor line; seated people on a real chair/sofa under the hips: rig_v5 hip = y - 47.6*s; keep pose 'sit' all shot); held objects in hands; nobody pops in (walk in/out or camera reveal); complete bodies; varied poses; consistent scale; real object sizes.
- Shot openings never empty: fade frame furniture in over the first 0.5 s, key only numbers to words (H101). Never draw furniture over plate furniture (H104).
- Cards/text never over faces and stay above the subtitle band (bottom ~200 px reserved).
- SFX on actions (names in shared/sfx: alarm arrow arrow_hit birds_loop breath camera_shutter chime city_loop coins coins_cascade creak crowd_cheer crowd_loop door_slam drone drum footsteps heartbeat hit hum_loop night_loop ocean_loop office_loop paper paper_tear phone_ring pop rain_loop riser run_steps scrape stamp swell tension thud tick trading_loop typing whoosh whoosh_soft wind_loop) + a `bed` ambience per shot. Lots of SFX.
- Light flicker: smooth sine, never per-frame random hash (L133). Crossfades 0.12 s max. Rich detail: live props and light (screens, LED strips, chat overlays, dust) so no frame looks plain.

## Check your work (required)
`nice -n 10 node shared/snap.js speed-circle/production/acts/actN/act.html /tmp/scsnapN.jpg t1,t2,...` (2-3 per shot; voice synthesis runs on the same 4 cores, keep it light) and LOOK at the sheet with Read. No [pageerror] lines. Fix overlaps, floats, empty frames, text over faces, clipped text, wrong scale; re-snap; max 3 rounds. No full renders.
Report back in under 120 words: acts done, plates used, weak spots.
