# qa_auto report: act0.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 2 warn, 5 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | loudness | -16.6 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: cut rhythm | 0:00.0 100% of shots are longer than 8 s (median 12.8 s) | checklist B11 rows 67-75 |
| CHECK | possible pop-in | ~0:15.20 upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:15.80 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:16.00 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:16.20 bottom-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | z-fighting / shimmer | 0:17.00-0:23.00 around top-right (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 40.37 s, audio=1 |  |
| INFO | loudness | I=-16.6 LUFS, true peak=-1.4 dBTP, LRA=4.7 LU |  |
| INFO | levels | speech/peak windows -12.2 dBFS, floor -62.4 dBFS |  |
| INFO | cine | still-camera share 0%, 3 shots, median shot 12.83 s |  |
