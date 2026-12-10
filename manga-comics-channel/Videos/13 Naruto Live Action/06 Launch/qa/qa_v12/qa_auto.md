# qa_auto report: NLA_ES_v12b.mp4 (full)

Result: **FAIL** - 17 fail, 0 warn, 25 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: cut leak (old scene still on screen) | 0:03.3 34% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:15.3 25% of the frame unchanged across the cut while 62% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 1:44.3 22% of the frame unchanged across the cut while 62% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 1:47.0 19% of the frame unchanged across the cut while 69% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:43.2 16% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:57.8 50% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:16.2 25% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:32.8 38% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:36.5 38% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 6:26.7 22% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 6:30.5 34% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 6:34.3 38% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 6:56.3 25% of the frame unchanged across the cut while 69% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 6:59.0 25% of the frame unchanged across the cut while 69% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 7:29.8 25% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 3:53.5 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 3:55.3 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| CHECK | possible walk-in-place / static bg | 2:55.00-3:00.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 3:33.00-3:39.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 6:53.75-7:01.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 7:29.00-7:32.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible pop-in | ~0:35.20 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:36.50 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:54.20 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:10.00 lower-mid-right, bottom-mid-left, bottom-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:17.20 lower-right, bottom-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:27.80 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:29.50 lower-mid-right, lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:07.50 bottom-mid-left, bottom-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~2:14.20 upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~3:10.50 bottom-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~3:30.20 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~3:36.50 lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~4:10.00 bottom-mid-left, bottom-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~4:22.50 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~5:00.20 bottom-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~5:06.50 lower-mid-right, lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~5:21.20 bottom-mid-left, bottom-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~5:53.20 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~6:39.00 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~6:47.50 bottom-mid-left, bottom-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | end screen | /tmp/claude-0/render/qa_v12/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 457.81 s, audio=1 |  |
| INFO | loudness | I=-15.3 LUFS, true peak=-1.6 dBTP, LRA=3.3 LU |  |
| INFO | levels | speech/peak windows -12.0 dBFS, floor -23.0 dBFS |  |
| INFO | cine | still-camera share 2%, 149 shots, median shot 3.17 s |  |
