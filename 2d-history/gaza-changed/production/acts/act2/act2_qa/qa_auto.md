# qa_auto report: act2.mp4 (act)

Result: **FAIL** - 1 fail, 3 warn, 7 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: slideshow (camera frozen) | 0:55.2 camera does not move for 5.0 s: add a push-in, truck, arc or cut to new coverage | checklist B11 rows 67-75 |
| WARN | loudness | -16.4 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: slideshow (camera frozen) | 0:35.3 camera still for 3.5 s | checklist B11 rows 67-75 |
| WARN | cine: cut rhythm | 0:00.0 83% of shots are longer than 8 s (median 11.9 s) | checklist B11 rows 67-75 |
| CHECK | flash/flicker spike | ~0:46.75 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | possible pop-in | ~0:06.00 lower-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:12.20 upper-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:43.00 upper-mid-right, upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:43.20 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:52.80 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:54.00 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 60.40 s, audio=1 |  |
| INFO | loudness | I=-16.4 LUFS, true peak=-1.4 dBTP, LRA=2.8 LU |  |
| INFO | levels | speech/peak windows -12.4 dBFS, floor -30.5 dBFS |  |
| INFO | cine | still-camera share 33%, 6 shots, median shot 11.92 s |  |
