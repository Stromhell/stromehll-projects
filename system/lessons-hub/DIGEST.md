# Lessons digest - read before you start (all channels, 2026-12-14 10:43 UTC)

Add a lesson when you finish or when feedback arrives: `python3 /mnt/project-files/system/lessons-hub/hub.py add --channel <ch> --area <area> --rule "..." --evidence "..." --source pushpam|qa|performance|thread`
Tool/engine should improve: `hub.py upgrade --target <path> --change "..." --why "..."`; if you touch that tool, do it (new version) and `hub.py upgrade-done Uxx --result "..."`.
Frame/audio render mistakes: 118 lessons in system/qa/FEEDBACK-LESSONS.md, checked automatically by qa_lean (add with qa_learn.py). Channel gates: Stormi stormi-gate (>8/10), anime QUALITY-GATE (>=85/100).

## Animation (16)
- [all] 3D shots: run a mesh-box overlap scan (every 0.25 s) before rendering; characters vs each other and vs door panels must be 0; keep characters out of door swing arcs. (H32)
- [shorts] Tunnel/shaft shots: camera inside the radius at chest height with FOV ~76, character facing camera; keep wall emissive <=0.85 and bloom threshold ~0.88 or the character washes white (H38)
- [stormi] Long-table/perspective plates: characters must stand on visible floor beside the table, never in front of its face (they read as standing ON the table); spell/hex effects go above the head, not over the face (H42)
- [shorts] Interior sets: split any wall that has a door into pieces (a solid wall box has no opening), hinge doors to swing AWAY from character paths, and keep a camera that follows any character who glides or walks across the room (H44)
- [shorts] Shine/sparkle on a floor must be camera-facing star sprites; flat white squares on the floor read as paper scraps or litter (H45)
- [shorts] Big background props (wreck, whale) in dark deep-sea shots need their own fill light and must cross/sit in frame from the shot's first second; a box-shaped hull reads as a crate: extrude a real hull outline with band, rails and portholes (H47)
- [freelance] Diagram labels never sit on a line: put each node label on the side no edge comes from, and check every label against every edge on stills (H53)
- [anime] Mix short real anime clips (2-5 s, max 10 s, official trailers/PVs, subs cropped, VO keeps playing) into anime videos so they are not all static B&W manga; use 00 Channel/Tools/anime_clips_v1.py (H57)
- [anime] Anime clip inserts must dissolve in/out (0.4 s crossfade), never hard-cut between manga page and anime clip; match motion direction and brightness across the switch (H58)
- [dumdown] Cold open must start on an action beat in the first second (walk-in, smash, fall, big stamp), never a character standing by a prop; viewer panels score a still first 10 s as a static hook (H62)
- [dumdown] Every standing character gestures about every 2.6 s and narration shots over 5 s split into 2-4 angles (~4 s each); shots_dl.js AUTO-ACT does this automatically (H63)
- [all] Lyric/kinetic-text videos: qa_auto flags 'slideshow' when backgrounds are still; a final-pass slow crop drift (zoom 1.045, sin pan 13/17 s) adds camera motion for the whole film in one re-encode, no re-render. (H68)

## Story (13)
- [stormi] Long videos stay 6-10 min unless the story truly needs more; anything over 12 min must show why in the simulation (each part earns its minute). (H03)
- [stormi] Story Shorts on Stormi must explain a real thing with real numbers (money, science, history) inside the story; a pure kids' fable scores ~7 because the explainer/UK/business personas swipe. (H07)
- [stormi] Tech, infrastructure and 'system' explainers need a named person plus a secret, fight or money stake; a mechanism-only topic ('why X crashes', 'cut this cable', 'systems collapsed') flops. Score topic pull low unless a known person drives the story. (H09)
- [stormi] Stories with one protagonist in a physical, high-stakes journey or incident (hijack, 5,000 km quest) beat ensemble or idea stories; in the brief, name the one person the viewer follows from minute 1. (H10)
- [stormi] Creator-drama is not dead: the collapse series sits at or above median (Jack Doherty 8.4/day, KSI 3.1/day, Linus 1.3/day vs median 1.7). Keep G02's cap on 3 in a row, but do not mark the angle as a loser; philosophy/self-help (Osho) is the weaker bet (1 sample). (H11)
- [stormi] Story Shorts gate: a numbers-climb tour scores ~7.5 until the hook has action by 0:02, each claim has its number on screen, and the payoff is a clear visual gag (e.g. squash), with no 10 s static stretch; with those it reached 8.39. (H29)
- [shorts] Story Shorts with a pure physics mechanism (friction) plateau at ~7.7 in the script gate: judges want a known person in the title (Newton helped) and a real stake; a countdown overlay must run in real time or be visibly time-lapsed, a compressed 2:00 in 74 s reads fake (H46)
- [stormi] Shorts and longs must share topic families: a Shorts-built audience (Spain/Japan/spy history) will not click off-topic longs (Gaza, cable, creator drama); Shorts link to their own or same-topic long (H56)
- [stormi] Pick long topics from the Shorts' winning topic families; off-topic longs get no YouTube test impressions on a Shorts-heavy channel (H70)
- [stormi] A famous named rivalry that big channels have already covered many times (Tesla vs Edison) flops even with named people and a fight; a named person is not enough, the angle needs a fact or event most viewers have not seen yet. In the sim, the feed test must compare against existing big-channel videos on the same topic. (H71)
- [stormi] A follow-up to a winning long must keep the winner's named star as the subject in title and thumbnail; a side character's story about the star does not inherit the win. (H73)
- [dumdown] Pick DumDown topics by current fandom hype: Doomsday trailer, Doctor Doom and Loki win; low-buzz Disney+ series (Agatha, Secret Invasion, Ironheart) and older films (Deadpool 2) lose in the same format (H76)

## Script (4)
- [finance/dumdown/stormi] Weave short character skits/jokes between narration beats; a pure narration explainer loses people. Check new scripts against the best past script before storyboard. (H19)
- [all] Shorts: first line must make sense with zero context (no 'And then', 'Meanwhile'), shock line in second 1, subject face in 3 s, 20-45 s, no long-video intro line as the ending. (H20)
- [shorts] Story Shorts with a magic object + sibling fail G02 by the 3rd in a row; a money dare (stranger offers £X only if you finish) gives the title its stake and lets the payoff twist on the money ('he won't pay, I never landed') (H36)
- [stormi] For a history topic, end on the topic's live news (here the July 2026 UK-EU Gibraltar treaty and fence removal) plus one quirky shareable fact (Churchill's apes) and a comment question: it lifted the panel from 7.45 to 8.19 and took the video over 6 min (H50)

## Packaging (11)
- [stormi] Title names a person or thing UK viewers already know AND a concrete stake (money, number, count). Abstract or 'explained' SEO titles flop. (H01)
- [stormi] Search-style 'explained' titles work only for ONE specific, named, searched event (a flight number, an assassination, a named fall); whole-era or whole-life overviews ('entire history of Rome', 'early life 1889-1919') flop. Refines G01. (H08)
- [all] A topic that wins as a Short wins as a long too, and vice versa: when a Short is in a channel's top 3, make or push the long on the same topic within days. (H12)
- [all] On a young channel, a fresh news event or upcoming release with a named company/person beats evergreen advice or old recaps. (H13)
- [all] 'Entire history of X explained' titles flop; a question people search about ONE famous event works ('How did World War 1 start?'). (H14)
- [stormi] When the title's known thing (e.g. Gibraltar) only pays off at the end, add on-screen callbacks (corner badge) every ~90 s so the promise is not parked for 4 minutes (H43)
- [stormi] When new longs get <50 impressions in 72 h, YouTube has stopped testing the channel's longs (low CTR ~2-3% + ~25% AVD on recent longs); fix by making longs on the topics the Shorts audience already watches, not by swapping thumbnails nobody sees (H55)
- [dumdown] Gate titles must be 70 chars or less; a 72-char title hard-failed the script gate (H64)
- [stormi] Surprising-link pop-culture titles ('How X became Y', a joke turning into a franchise) pull comments well above the channel rate; use them for pop-culture topics and ask a question the viewer wants to answer in the comments. (H72)
- [anime] Shorts that name a famous character's transformation, power-up or ending (Sarada Mangekyo, Tanjiro demon king, Imu at Elbaph) win big; opinion/joke Shorts about a character ('worst boss') do not. Small sample. (H75)
- [finance] On Finance only news-event titles get views; every evergreen advice long gets 0-3. Lead the queue with a fresh named event (outage, stock crash, big release) and recast evergreen topics around one (H77)

## Audio (10)
- [stormi] Audio must score 9/10 or better on the listen check before sharing (VO + music). (H06)
- [all] Any cloned voice (Stormi narrator, DumDown Spider-Man voice, freelance) must be generated from a DENOISED reference and scored with squim_score.py (PESQ ~3); never fix hiss later with EQ/compression/room tone (it makes PESQ worse). (H15)
- [all] Chatterbox swallows words in comma lists and some words ('stake', respelled names): whisper-check every take against the script and reword instead of respelling. (H16)
- [shorts] Chatterbox clone reads interjections (Achoo) flat and drops past-tense -d (sneezed->sneezes): reword, check every line with medium.en, mute spoken interjections under a real SFX (H22)
- [shorts] Never leave the end card silent: keep a quiet pad/music under it and fade only the last 1 s (H23)
- [shorts] Chatterbox clone misreads short possessives and end shouts: 'Mum's rule' -> 'Mom's room', 'I weighed' -> 'I wait', a final 'Biscuit!' gets dropped. Check every line with medium.en and reword ('Mum says', 'I was ... heavier', 'Biscuit, no!'). (H28)
- [stormi] Keep the music+SFX bed at least ~15 dB under the narration RMS in the whole-film mix (MUS_DB -26, SFX_DB -18, BED_DB -30 in hb_full_mix_v3.py); at -20/-15 it sat only ~10 dB under and the listen judge called the music overpowering (H40)
- [stormi] Act-start stingers (hit/riser at t<0.1 s) jump +13-15 dB across the cut once acts are joined: scale them to ~0.3x in the full mix (H41)
- [shorts] Chatterbox clone repeats words on long payoff lines (6+ short sentences): voice the line in two halves and join with 0.3 s silence; whisper writes UK 'Mum' as 'mom', which is a transcription quirk, not a voice fault (H49)
- [stormi] Chatterbox clone narration caps the listen check below 9 on gemini-3.5-flash (HB v5: 6.4, voice 5.5) even with PESQ 3.36 and a clean mix; G06 cannot be met by mix work, only by human-delivered narration (H51)

## Editorial (2)
- [freelance] When a later scene recalls an earlier diagram, show the same labels and facts; anything a card cites must be visible in the diagram; a result appears only after the action that causes it (H54)
- [anime] Game trailers (Storm Connections) cut every ~0.5 s with English text cards: only 2-3 s montages are usable; anime PVs give longer clean shots. TBV-era topics (Sarada Mangekyo/Ohirume) have no official animation, so use related anime footage of the named characters. (H61)

## Process (10)
- [all] When two video threads book at the same time, one shifts the queue first and the other waits, then shifts again; never both edit the calendar at once. (H21)
- [shorts] Shorts over 75 s: speed the finished video+mix 1.10-1.15x (setpts/atempo) instead of re-rendering; listen score held at 8.5 (H24)
- [all] No 1 fps contact-sheet reading (credits): visual QA = qa_lean Qwen + ffmpeg freezedetect/blackdetect; open only flagged frames (H25)
- [shorts] Fast-spinning textured props (globe, wheel) strobe and read as z-fighting/shimmer in qa_auto: cap visible spin near 9 rad/s and show speed with a translucent blur shell instead (H30)
- [shorts] Before running a Zernio booking script, check its upload helper PUTs the file and returns publicUrl; a helper that only presigns posts with url None and gets HTTP 400. (H33)
- [shorts] Run the overlap scan (window.__ov + ovscan) before the first full render of every blocky-3D story; render stills only at the flagged times (H35)
- [all] In a fresh build folder, npm-installing playwright pulls a version with no matching browser; symlink /opt/node22/lib/node_modules/playwright into node_modules instead (H39)
- [shorts] To fix one section of a finished blocky-3D render, re-render only that time range in 2 parallel parts and splice with ffmpeg trim by frame number (start_frame/end_frame = seconds*30), then re-mux the same mix (H48)
- [all] Project files cap a single file at ~500 MB and the Drive connector at ~7 MB: when GDRIVE token is dead, store full renders as split parts (split -b 400M) + md5, and share 720p previews (~30 MB for 3 min, hqdn3d denoise). (H67)
- [all] Drive catch-up after a token gap: renders made during the gap often live only on Zernio media (media.zernio.com URL in the video's 06 Launch/zernio_swap*.json); curl them back, check md5 on Drive, upload to the video's Renders folder (H69)

## Performance (2)
- [anime] On the anime channel Shorts reach ~1,000 views but longs get 2-26: treat long-video discovery as the bottleneck; bridge each Short to its long (Related Video + same hook in the long's first 15 s) and title longs for one searched event (H52)
- [all] Gate scores bunch at 8.5-8.9 while real views span 0.6x-48x the channel median, so a pass score says nothing about reach; the gate must score topic heat (is this character/event being searched right now) as its own input, and log scores for drafts and mid posts so it can be calibrated (H74)

## Tools (7)
- [anime] Anime gate JSONs must be joinable to views: include exact title, youtube_id, zernio_post_id, total and viral; run gate_link_v1.py after booking and after going live (H27)
- [shorts] qa_auto z-fighting FAIL on speed-line overlays and blurred spinning props is a false positive: check 6 consecutive crop frames before re-rendering. (H34)
- [shorts] Build captions from the script words and use whisper only for timing; whisper words shown as captions carry mishearings ('ran' for 'Red') (H37)
- [anime] anime_clips_v2 pads each clip's source 0.2 s on both sides for the crossfade, and official trailers cut every 1-2 s: set IN/OUT 0.2 s inside the shot cut (check stills at IN-0.2 and OUT+0.2) or another shot flashes during the dissolve (H59)
- [anime] Swapping clips into an already-booked video: insert with anime_clips_v2 (audio stream is copied, md5 identical, so the listen check still holds), then Tools/zernio_swap_video.py POST_ID FILE OUT.json keeps the time + thumbnail. (H60)
- [dumdown] Chatterbox gag lines can drop or swap words: whisper-check every split gag line before mixing (H65)
- [all] Parallel headless renders: give every (re)launch a NEW segment filename and kill -9 old workers first; two ffmpeg writers on one name silently corrupt the segment (Invalid NAL unit size). (H66)

## Open upgrades (11) - do it if you touch the target
- U01 system/qa/qa_lean.py: Run tools/audio-listen/squim_score.py on the dry VO stem automatically and flag HIGH if PESQ < 2.5 (why: H-lesson cloned voice noise; Gaza/EK)
- U04 system/qa/groundcheck_2d.cjs: Add a seat check for rig_v5 engines: seated figure hip y must equal chair seatY (y - 47.6*s) within 3 px (why: seat pose lesson, checklist #98)
- U05 stormi-shorts/speed-dial-superpower/04 Build Files/engine/render.mjs: clamp --to to the video total (why: --to=99 rendered 370 wasted frames past the end (SH))
- U06 voice_*.py take scorer (story voice scripts): normalise tonnes->tons, Celsius and number words before the whisper word match (why: whisper writes 'tons', so every take capped at 0.93 and burned all 4 retries)
- U07 blocky-3D story engine (part_eng_v2 + story _ov.js): Add window.__ov overlap scan (mesh Box3 per character/door panel/frame, shrink 0.03, skip glass/glow/wings) + ovscan.mjs (every 0.25 s, fx off) + ovprobe.mjs (prints touching meshes). Copy from repo branch claude/project-thread-dn8jm4 stormi-shorts/stromhell-daily/02-doors-other-worlds/04 Build Files/engine/ (_dr_ov_v3.js, ovscan_v1.mjs, ovprobe_v1.mjs). Must print 0 pairs before the first full render. (why: Pushpam flagged characters overlapping doors and each other on doors Short #2 after booking; scan found 6 spots, fixed to 0 in v3.)
- U09 system/qa/qa_listen.py: Run 3 passes by default and report the median plus which HIGH notes repeat; single flash-lite passes swung 5-8.2 on the same file (why: HB full v2: 8, 5, 6; v3: 7, 6, 8.2)
- U10 stormi-shorts/speed-dial-superpower/04 Build Files/engine/render.mjs: In fresh containers link the global Playwright (ln -s $(npm root -g)/playwright node_modules/) instead of npm-installing playwright, whose browser build is missing (why: FR: npm playwright looked for chromium_headless_shell-1259 that is not installed)
- U11 manga-comics-channel/Tools/artgen/animagine_gen.py: Add a batch mode (load the SDXL model once for N prompts, skip existing outputs) and a dependency check that pip-installs CPU torch + diffusers when missing (why: Fresh containers lack torch (script crashed); per-image reload wastes ~1 min each; batch of 8 at 24 steps = ~6.5 min/img on 4 CPU (see Videos/16 Jump Festa Naruto/04 Build Files/gen_art_jfn_v1.py))
- U12 system/stormi-gate/stormi_gate.py: auto script check: parse only the VO body after the '---' line and skip GAG/action lines (it now counts headers, gags and notes, so first_sentence and wpm are wrong) (why: DumDown Doomsday Leaks gate: first_sentence was the narrator-voice note, wpm 208-224 from counting gag lines)
- U13 /mnt/project-files/tools/drive_sync/sync.py: Make the name+size skip (within 16 KB) apply only to video files; map system/stormi-gate to 'Stormi Explain Everything/00 Channel/Quality Gate' instead of Shared/System (why: 14 Dec: PERFORMANCE.json (13 KB) was wrongly skipped because an older PERFORMANCE.json of 10 KB exists; stormi-gate files land in Shared/System, away from the real Quality Gate folder)
- U14 manga-comics-channel/00 Channel/QUALITY-GATE-v8.md (+ stormi_gate.py profiles): Add a separate topic-heat score (search/trend evidence for the named character/event this week) and store gate scores for drafts too, so hub perf can calibrate (why: 14 Dec: 12 gated anime posts all 8.5-8.9 but views 0.6x-48x; top-scored post underperformed)

## What gets views right now (latest pull)
- stormi longs (24 judged, median 1.05/day): top Logan Paul Lost $100M by Refusing to Sell | He Owned the World's Silver Mountain. He Went | The flydubai FZ1073 hijacking explained: how ; bottom Why Thomas Edison Tried to Destroy Nikola Tes | Cut This Cable and 99% of the Internet Rerout | The entire history of Rome explained, from th
- anime longs (9 judged, median 1.9/day): top El verdadero poder del Mangekyo de Sarada | ¡ASÍ TERMINA DEMON SLAYER! Tanjiro se CONVIER | El golpe de Imu que sentenció a Elbaph | One ; bottom ¡LUFFY MONO ATACA A DORRY Y BROGY! Y la CARTA | ONE PIECE 1201 | ¡GUNKO NO ES DRAGÓN CELESTIA | ¡JULIUS NUNCA EXISTIÓ! Toda la HISTORIA de Bl
- anime shorts (53 judged, median 7.0/day): top Sarada por fin usa su MANGEKYO SHARINGAN 👁️ B | IMU llega a ELBAPH y todo cambia 😨 One Piece  | ¡TANJIRO se convierte en el REY DEMONIO! 😱 El; bottom Lucia ne TRAILER wali dress pehni 😍 GTA 6 #sh | PUBG player GTA 6 mein bhi LOOT nahi chhodta  | What if you could see one minute ahead? #Shor
- finance longs (14 judged, median 0.15000000000000002/day): top Why did Outlook, US flights and Workday payro | Why did Nvidia stock crash? Nvidia lost $400  | How much money will GTA 6 make, and what happ; bottom Most Terrifying Financial Shift in the World  | This Time the Stock Market Crash Hits Everyth | Escaping the Rat Race: What School Failed to 
- dumdown longs (13 judged, median 1.9/day): top Dumbing Down ENTIRE Doomsday Trailer (All Sec | Doctor Doom's Entire Life Explained (Funny Re | Dumbing Down ENTIRE Loki: Season 1 & 2 (Anima; bottom Dumbing Down Agatha All Along For You (Agatha | Secret Invasion But It Makes Sense Now (Funny | Dumbing Down ENTIRE Ironheart (Animated Break
- dumdown shorts (1 judged, median 0.1/day): top Deleted video; bottom Deleted video
