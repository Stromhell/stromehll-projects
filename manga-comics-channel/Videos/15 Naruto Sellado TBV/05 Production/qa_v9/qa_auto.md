# qa_auto report: NST_ES_v9h.mp4 (full)

Result: **FAIL** - 17 fail, 1 warn, 37 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: cut leak (old scene still on screen) | 0:03.2 25% of the frame unchanged across the cut while 72% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:06.2 25% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:08.5 19% of the frame unchanged across the cut while 56% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:10.8 25% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:28.8 22% of the frame unchanged across the cut while 56% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:32.2 22% of the frame unchanged across the cut while 66% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 1:30.0 16% of the frame unchanged across the cut while 81% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:19.7 25% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:34.2 25% of the frame unchanged across the cut while 72% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:36.8 34% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:12.7 19% of the frame unchanged across the cut while 72% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:22.7 19% of the frame unchanged across the cut while 72% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:25.8 19% of the frame unchanged across the cut while 66% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:28.8 28% of the frame unchanged across the cut while 59% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:51.5 25% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 5:01.7 25% of the frame unchanged across the cut while 75% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 7:06.2 19% of the frame unchanged across the cut while 69% changed | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 1:06.5 camera still for 3.3 s | checklist B11 rows 67-75 |
| CHECK | possible walk-in-place / static bg | 0:00.25-0:06.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 0:08.50-0:13.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 0:13.75-0:17.25 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 0:46.25-0:51.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:36.50-1:39.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:49.25-1:52.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 2:32.50-2:36.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 3:40.00-3:44.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 5:01.50-5:04.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 5:05.00-5:08.00 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 6:10.75-6:13.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 6:56.50-7:02.25 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | local glitch/flicker | ~0:01.00 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:06.80 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:12.00 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:46.80 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:55.50 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:02.00 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:28.00 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:29.00 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~1:34.50 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~2:35.00 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~3:20.50 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~3:21.80 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~4:08.20 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~4:13.80 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~4:28.80 lower-mid-right, lower-right, bottom-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~4:47.50 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~5:17.50 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~5:34.20 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~5:36.50 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~5:51.00 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~6:03.80 upper-right, lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~6:11.50 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~6:34.00 top-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~6:50.00 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | end screen | /tmp/nst/r/qa_v9/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 434.82 s, audio=1 |  |
| INFO | loudness | I=-14.7 LUFS, true peak=-1.5 dBTP, LRA=2.8 LU |  |
| INFO | levels | speech/peak windows -11.6 dBFS, floor -29.5 dBFS |  |
| INFO | cine | still-camera share 10%, 125 shots, median shot 3.17 s |  |
