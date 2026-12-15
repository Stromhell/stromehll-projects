# qa_auto report: OP1202S_ES_v2.mp4 (full)

Result: **FAIL** - 10 fail, 0 warn, 11 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: cut leak (old scene still on screen) | 0:15.5 25% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:17.5 25% of the frame unchanged across the cut while 59% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:20.7 25% of the frame unchanged across the cut while 69% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 1:05.0 25% of the frame unchanged across the cut while 56% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 1:53.7 25% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 1:57.0 25% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:00.2 50% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:32.8 41% of the frame unchanged across the cut while 56% changed | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 4:22.7 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 4:25.7 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| CHECK | possible walk-in-place / static bg | 0:14.50-0:20.25 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 0:20.50-0:23.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:02.75-1:07.00 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:53.25-2:03.25 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 3:30.75-3:34.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible pop-in | ~0:32.80 upper-right, lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~2:41.80 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~2:56.20 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~4:13.80 bottom-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~4:43.00 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | end screen | /tmp/claude-0/op1202s/qa/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 377.27 s, audio=1 |  |
| INFO | loudness | I=-14.8 LUFS, true peak=-2.2 dBTP, LRA=2.4 LU |  |
| INFO | levels | speech/peak windows -12.8 dBFS, floor -31.8 dBFS |  |
| INFO | cine | still-camera share 2%, 113 shots, median shot 3.33 s |  |
