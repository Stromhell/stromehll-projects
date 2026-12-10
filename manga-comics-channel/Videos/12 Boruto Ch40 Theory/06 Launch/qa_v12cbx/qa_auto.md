# qa_auto report: BO40T_ES_v12cbx_final.mp4 (full)

Result: **FAIL** - 7 fail, 0 warn, 13 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | z-fighting / shimmer | 0:32.00-0:41.00 around middle-centre (59 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | cine: cut leak (old scene still on screen) | 0:27.3 16% of the frame unchanged across the cut while 72% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:48.5 25% of the frame unchanged across the cut while 56% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 1:35.0 19% of the frame unchanged across the cut while 59% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 1:35.2 19% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 2:57.7 50% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 3:00.7 38% of the frame unchanged across the cut while 62% changed | checklist B11 rows 67-75 |
| CHECK | possible walk-in-place / static bg | 2:57.25-3:00.75 | if a character walks here: scroll the background with the walker (or move the walker), small zoom-out on stop; walk phase must follow real x travel |
| CHECK | flash/flicker spike | ~2:09.50 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | local glitch/flicker | ~0:10.00 upper-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:10.00 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:15.20 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:35.00 upper-right, lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~2:13.00 upper-right, lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~2:37.00 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~3:01.80 upper-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~3:01.80 lower-right, bottom-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~3:28.80 lower-mid-right, lower-right, bottom-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | z-fighting / shimmer | 0:55.00-1:02.00 around middle-centre (29 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | end screen | /tmp/bo40r/qa_cbx/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 222.63 s, audio=1 |  |
| INFO | loudness | I=-14.6 LUFS, true peak=-2.0 dBTP, LRA=5.0 LU |  |
| INFO | levels | speech/peak windows -10.9 dBFS, floor -22.7 dBFS |  |
| INFO | cine | still-camera share 2%, 46 shots, median shot 4.17 s |  |
