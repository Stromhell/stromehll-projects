# qa_auto report: what-if-calf-bull-10min_9x16_v5.mp4 (full)

Result: **FAIL** - 3 fail, 9 warn, 26 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | z-fighting / shimmer | 2:15.00-2:24.00 around top-centre (18 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | z-fighting / shimmer | 5:09.00-5:17.00 around top-centre (27 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | z-fighting / shimmer | 7:35.00-7:44.00 around top-centre (16 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| WARN | size | 1080x1920 | 1920x1080 for the final full |
| WARN | frozen picture | 3:02.40-3:05.44 (3.0s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | frozen picture | 5:19.80-5:23.04 (3.2s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | frozen picture | 5:37.48-5:40.24 (2.8s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | frozen picture | 7:55.04-7:57.92 (2.9s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | frozen picture | 9:29.04-9:31.92 (2.9s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | cine: slideshow (camera frozen) | 5:19.8 camera still for 3.0 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 5:23.0 camera still for 3.2 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 7:54.8 camera still for 3.0 s | checklist B11 rows 67-75 |
| CHECK | flash/flicker spike | ~0:02.75 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~8:36.00 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | local glitch/flicker | ~2:09.50 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:10.20 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:10.80 upper-right, lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~2:26.20 lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~4:58.80 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~5:14.00 lower-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~6:36.50 lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~6:39.80 lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~7:07.00 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~7:37.80 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | z-fighting / shimmer | 0:29.00-0:34.00 around middle-centre (14 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:50.00-0:57.00 around middle-left (4 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 2:37.00-2:44.00 around middle-centre (8 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 2:58.00-3:04.00 around top-centre (18 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 3:09.00-3:13.00 around middle-left (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 3:40.00-3:46.00 around bottom-left (3 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 4:10.00-4:15.00 around middle-centre (4 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 4:56.00-5:01.00 around top-centre (9 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 8:02.00-8:06.00 around middle-left (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 8:11.00-8:18.00 around middle-centre (3 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 8:33.00-8:38.00 around top-centre (4 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 8:46.00-8:50.00 around middle-left (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 9:26.00-9:32.00 around top-centre (27 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | end screen | /tmp/p10/qa7_v/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=25.000 avg=25.000 fps, 597.22 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-4.6 dBTP, LRA=3.3 LU |  |
| INFO | levels | speech/peak windows -13.5 dBFS, floor -40.8 dBFS |  |
| INFO | cine | still-camera share 13%, 106 shots, median shot 4.0 s |  |
