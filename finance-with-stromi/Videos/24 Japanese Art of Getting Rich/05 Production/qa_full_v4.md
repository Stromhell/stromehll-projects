# qa_auto report: 24-Kakeibo-full_v4.mp4 (full)

Result: **FAIL** - 39 fail, 15 warn, 31 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | black / near-black | 1:16.83-1:24.00 (7.2s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| FAIL | black / near-black | 14:15.38-14:22.46 (7.1s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| FAIL | z-fighting / shimmer | 0:02.00-0:12.00 around middle-centre (27 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | z-fighting / shimmer | 0:24.00-0:35.00 around middle-centre (29 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | z-fighting / shimmer | 4:08.00-4:21.00 around top-centre (2 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | z-fighting / shimmer | 13:41.00-13:49.00 around top-centre (15 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | cine: cut leak (old scene still on screen) | 2:08.3 25% of the frame unchanged across the cut while 72% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 4:20.3 19% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 10:22.8 25% of the frame unchanged across the cut while 56% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 11:04.0 19% of the frame unchanged across the cut while 69% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 11:20.8 22% of the frame unchanged across the cut while 69% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 13:16.5 16% of the frame unchanged across the cut while 56% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 13:23.7 16% of the frame unchanged across the cut while 59% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 13:35.0 16% of the frame unchanged across the cut while 59% changed | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 0:41.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 0:45.5 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 2:23.3 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 2:24.5 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 5:38.5 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 8:33.3 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 8:34.5 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:02.2 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:03.3 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:04.5 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:05.8 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:08.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:33.3 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:34.8 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 10:36.2 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 13:48.7 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 13:50.2 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 13:51.3 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 13:53.5 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 13:54.7 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 13:55.8 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 13:57.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 14:04.7 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 14:05.8 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| FAIL | cine: edge exposed (camera past the background) | 14:07.0 black strip at the frame side: clamp camera/whip offset to the plate | checklist B11 rows 67-75 |
| WARN | dark scene | 1:16.75-1:24.00 mean luma 11/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 2:33.75-2:36.75 mean luma 11/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 3:46.75-3:49.75 mean luma 8/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 4:20.50-4:23.50 mean luma 18/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 5:06.25-5:09.25 mean luma 8/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 6:21.25-6:24.25 mean luma 9/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 7:34.25-7:37.50 mean luma 11/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 8:26.25-8:29.25 mean luma 9/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 8:42.25-9:05.75 mean luma 21/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 9:57.75-10:00.75 mean luma 9/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 11:21.50-11:24.50 mean luma 9/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 11:58.25-12:21.25 mean luma 22/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 12:57.00-13:00.00 mean luma 7/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 14:15.25-14:28.50 mean luma 14/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | cine: cut rhythm | 0:00.0 31% of shots are longer than 8 s (median 4.1 s) | checklist B11 rows 67-75 |
| CHECK | black / near-black | 2:33.79-2:36.79 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 3:46.71-3:49.71 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 5:06.12-5:09.12 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 6:21.12-6:24.12 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 7:34.58-7:37.58 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 8:26.17-8:29.17 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 9:57.71-10:00.71 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 11:21.38-11:24.38 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | black / near-black | 12:56.92-12:59.92 (3.0s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| CHECK | possible pop-in | ~0:00.50 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:15.00 upper-right, lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:57.50 upper-mid-right, lower-mid-left, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:58.80 upper-mid-right, lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:52.50 bottom-mid-left, bottom-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~1:58.80 lower-mid-left, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~2:09.20 bottom-mid-left, bottom-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~2:33.50 upper-mid-right, lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:57.00 bottom-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~4:22.20 bottom-mid-left, bottom-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~4:22.50 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~4:55.50 bottom-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~7:10.20 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~7:10.20 upper-mid-right, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~7:31.20 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~7:34.50 upper-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~8:18.00 bottom-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~9:17.00 bottom-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~10:16.20 bottom-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~10:23.00 lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | z-fighting / shimmer | 1:43.00-1:49.00 around bottom-left (11 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | end screen | /home/user/w24/render/qa_v4/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=24.000 avg=24.000 fps, 868.46 s, audio=1 |  |
| INFO | loudness | I=-13.9 LUFS, true peak=-1.1 dBTP, LRA=3.8 LU |  |
| INFO | levels | speech/peak windows -14.0 dBFS, floor -34.8 dBFS |  |
| INFO | cine | still-camera share 2%, 130 shots, median shot 4.08 s |  |
