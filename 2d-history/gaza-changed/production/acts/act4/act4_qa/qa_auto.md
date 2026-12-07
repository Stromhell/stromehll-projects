# qa_auto report: act4.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 4 warn, 7 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | dark scene | 0:58.75-1:01.00 mean luma 28/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | loudness | -16.4 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: slideshow (camera frozen) | 1:04.0 camera still for 4.8 s | checklist B11 rows 67-75 |
| WARN | cine: cut rhythm | 0:00.0 67% of shots are longer than 8 s (median 11.5 s) | checklist B11 rows 67-75 |
| CHECK | flash/flicker spike | ~1:03.75 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~1:21.75 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | possible pop-in | ~0:09.80 top-left, top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:57.80 upper-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~1:07.00 lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~1:26.50 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | z-fighting / shimmer | 0:52.00-0:57.00 around middle-right (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 95.77 s, audio=1 |  |
| INFO | loudness | I=-16.4 LUFS, true peak=-1.3 dBTP, LRA=2.9 LU |  |
| INFO | levels | speech/peak windows -12.5 dBFS, floor -31.4 dBFS |  |
| INFO | cine | still-camera share 15%, 9 shots, median shot 11.5 s |  |
