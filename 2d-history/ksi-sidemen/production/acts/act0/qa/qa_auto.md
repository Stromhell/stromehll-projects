# qa_auto report: act0.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 2 warn, 7 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | loudness | -16.5 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: cut rhythm | 0:00.0 38% of shots are longer than 8 s (median 4.8 s) | checklist B11 rows 67-75 |
| CHECK | flash/flicker spike | ~0:20.50 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~0:36.75 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | local glitch/flicker | ~0:09.20 upper-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:31.20 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:35.20 upper-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:37.80 upper-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:45.00 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 50.32 s, audio=1 |  |
| INFO | loudness | I=-16.5 LUFS, true peak=-1.5 dBTP, LRA=3.4 LU |  |
| INFO | levels | speech/peak windows -12.4 dBFS, floor -59.6 dBFS |  |
| INFO | cine | still-camera share 17%, 8 shots, median shot 4.75 s |  |
