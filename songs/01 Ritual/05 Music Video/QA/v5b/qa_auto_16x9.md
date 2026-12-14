# qa_auto report: ritual_music-video_16x9_v5b.mp4 (full)

Result: **FAIL** - 10 fail, 15 warn, 27 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | black / near-black | 3:04.32-3:14.38 (10.1s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| FAIL | cine: cut leak (old scene still on screen) | 1:51.8 22% of the frame unchanged across the cut while 62% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 1:52.3 34% of the frame unchanged across the cut while 56% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:01.8 28% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:15.2 25% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 0:51.8 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 1:21.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 1:51.8 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 2:04.5 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 2:11.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| WARN | dark scene | 0:00.00-0:02.50 mean luma 18/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 0:06.50-0:08.75 mean luma 20/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 0:17.25-0:39.50 mean luma 16/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 0:46.00-0:50.00 mean luma 17/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 0:50.25-0:51.75 mean luma 20/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 0:54.00-1:36.75 mean luma 13/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:37.25-1:39.00 mean luma 23/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:42.00-1:44.25 mean luma 28/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:45.00-1:51.75 mean luma 18/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:52.25-1:56.50 mean luma 25/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 2:02.00-2:04.50 mean luma 15/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 2:11.00-2:41.75 mean luma 13/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 3:02.00-3:14.50 mean luma 4/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | cine: slideshow (camera frozen) | 3:08.2 camera still for 4.5 s | checklist B11 rows 67-75 |
| WARN | cine: cut rhythm | 0:00.0 54% of shots are longer than 8 s (median 9.5 s) | checklist B11 rows 67-75 |
| CHECK | black / near-black | 2:22.93-2:23.63 (0.7s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 2:24.27-2:24.73 (0.5s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | possible walk-in-place / static bg | 0:46.25-0:49.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:21.25-1:24.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:28.00-1:32.00 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:32.50-1:35.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:47.50-1:51.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 1:52.25-2:01.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 2:29.25-2:36.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | possible walk-in-place / static bg | 3:04.50-3:09.50 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | flash/flicker spike | ~0:13.75 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | local glitch/flicker | ~0:25.00 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:44.20 upper-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:44.80 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:48.20 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:56.20 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:58.20 upper-mid-left, lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:11.50 lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~1:24.50 lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~1:24.80 upper-mid-left, bottom-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~1:27.00 upper-mid-left, lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:29.00 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:04.20 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:23.50 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:31.50 upper-mid-left, lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~2:33.00 lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | end screen | qa5bL/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=60.000 avg=60.000 fps, 194.41 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-1.2 dBTP, LRA=7.3 LU |  |
| INFO | levels | speech/peak windows -12.5 dBFS, floor -36.3 dBFS |  |
| INFO | cine | still-camera share 18%, 13 shots, median shot 9.5 s |  |
| INFO | contact sheets | 7 sheets in qa5bL/sheets - READ EVERY ONE against RENDER-QA-CHECKLIST.md |  |
