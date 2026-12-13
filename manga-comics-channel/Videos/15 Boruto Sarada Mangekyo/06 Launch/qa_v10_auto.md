# qa_auto report: SM_ES_v10.mp4 (full)

Result: **FAIL** - 10 fail, 1 warn, 17 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: cut leak (old scene still on screen) | 2:13.0 19% of the frame unchanged across the cut while 53% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:18.2 19% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:20.5 25% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:50.7 25% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:57.8 19% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 4:05.0 16% of the frame unchanged across the cut while 81% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 7:36.8 31% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 7:52.7 22% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 8:43.8 19% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 8:38.7 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 0:34.5 camera still for 3.3 s | checklist B11 rows 67-75 |
| CHECK | possible walk-in-place / static bg | 0:12.50-0:16.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:39.50-1:44.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 3:50.25-3:54.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 4:05.00-4:09.00 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 5:41.50-5:45.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 6:14.75-6:19.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 6:33.25-6:37.00 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 8:02.25-8:06.25 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 9:10.75-9:14.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible pop-in | ~1:20.50 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~2:53.50 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~4:01.80 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~5:05.20 bottom-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~6:42.20 lower-mid-right, lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~8:50.80 lower-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | z-fighting / shimmer | 3:15.00-3:21.00 around middle-centre (45 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | end screen | r/SM_ES_v10_qa/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 572.57 s, audio=1 |  |
| INFO | loudness | I=-15.4 LUFS, true peak=-1.5 dBTP, LRA=2.4 LU |  |
| INFO | levels | speech/peak windows -13.0 dBFS, floor -27.6 dBFS |  |
| INFO | cine | still-camera share 4%, 165 shots, median shot 3.83 s |  |
| INFO | contact sheets | 20 sheets in r/SM_ES_v10_qa/sheets - READ EVERY ONE against RENDER-QA-CHECKLIST.md |  |
