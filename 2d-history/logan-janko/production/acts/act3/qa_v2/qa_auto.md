# qa_auto report: act3.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 2 warn, 9 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | loudness | -16.3 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: cut rhythm | 0:00.0 67% of shots are longer than 8 s (median 8.8 s) | checklist B11 rows 67-75 |
| CHECK | local glitch/flicker | ~0:00.50 lower-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:22.20 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:24.80 bottom-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:24.80 upper-mid-right, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:25.00 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:47.80 lower-mid-left, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:05.50 upper-left, lower-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:05.80 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | z-fighting / shimmer | 0:56.00-1:02.00 around top-left (3 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 73.73 s, audio=1 |  |
| INFO | loudness | I=-16.3 LUFS, true peak=-1.5 dBTP, LRA=2.8 LU |  |
| INFO | levels | speech/peak windows -12.3 dBFS, floor -30.7 dBFS |  |
| INFO | cine | still-camera share 11%, 9 shots, median shot 8.83 s |  |
