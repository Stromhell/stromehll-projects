# qa_auto report: act5.mp4 (act)

Result: **FAIL** - 3 fail, 3 warn, 13 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: slideshow overall | 0:00.0 camera is still on 47% of the film (target < 35%): every shot needs a motivated move | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:10.8 28% of the frame unchanged across the cut while 59% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:11.0 28% of the frame unchanged across the cut while 59% changed | checklist B11 rows 67-75 |
| WARN | loudness | -16.2 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: slideshow (camera frozen) | 0:00.0 camera still for 3.0 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 0:48.0 camera still for 4.5 s | checklist B11 rows 67-75 |
| CHECK | flash/flicker spike | ~0:09.00 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~0:17.00 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~0:35.00 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~0:44.25 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | local glitch/flicker | ~0:04.50 upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:14.80 bottom-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:15.00 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:19.00 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:19.50 lower-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:26.80 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:33.20 upper-mid-right, upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:39.50 upper-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:47.80 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 55.09 s, audio=1 |  |
| INFO | loudness | I=-16.2 LUFS, true peak=-1.4 dBTP, LRA=2.8 LU |  |
| INFO | levels | speech/peak windows -12.2 dBFS, floor -59.6 dBFS |  |
| INFO | cine | still-camera share 47%, 14 shots, median shot 1.08 s |  |
| INFO | contact sheets | 2 sheets in act5_qa/sheets - READ EVERY ONE against RENDER-QA-CHECKLIST.md |  |
