# qa_auto report: 22-Order-full_v1.mp4 (full)

Result: **FAIL** - 14 fail, 11 warn, 19 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | black / near-black | 0:57.17-1:03.75 (6.6s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| FAIL | black / near-black | 11:51.67-11:58.75 (7.1s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| FAIL | cine: cut leak (old scene still on screen) | 10:38.0 19% of the frame unchanged across the cut while 59% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 11:11.2 25% of the frame unchanged across the cut while 59% changed | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 0:05.8 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 0:07.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 0:08.2 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 0:47.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 0:48.3 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 0:49.7 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 5:17.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 7:21.3 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:50.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:51.2 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| WARN | dark scene | 0:55.25-1:03.75 mean luma 13/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:49.75-1:52.75 mean luma 10/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 3:17.00-3:20.00 mean luma 8/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 4:29.00-4:32.00 mean luma 9/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 5:26.50-5:29.50 mean luma 8/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 6:31.00-6:34.00 mean luma 9/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 7:51.25-7:54.25 mean luma 9/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 9:17.50-9:20.50 mean luma 10/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 10:38.00-10:41.00 mean luma 7/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 11:51.50-12:04.75 mean luma 14/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | cine: cut rhythm | 0:00.0 39% of shots are longer than 8 s (median 5.9 s) | checklist B11 rows 67-75 |
| CHECK | black / near-black | 1:49.79-1:52.79 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 3:17.00-3:20.00 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 4:29.00-4:32.00 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 5:26.46-5:29.46 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 6:30.92-6:33.92 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 7:51.33-7:54.33 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 9:17.54-9:20.54 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 10:37.96-10:40.96 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | flash/flicker spike | ~4:32.00 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | possible pop-in | ~1:05.80 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:28.00 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:29.00 upper-mid-left, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~4:28.50 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~8:48.50 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~10:13.80 upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~10:45.00 top-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | z-fighting / shimmer | 4:59.00-5:04.00 around top-centre (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 10:51.00-10:55.00 around bottom-right (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | end screen | /home/user/w22/render/22-Order-full_v1_qa/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=24.000 avg=24.000 fps, 724.71 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-1.2 dBTP, LRA=4.1 LU |  |
| INFO | levels | speech/peak windows -14.0 dBFS, floor -38.3 dBFS |  |
| INFO | cine | still-camera share 1%, 92 shots, median shot 5.92 s |  |
