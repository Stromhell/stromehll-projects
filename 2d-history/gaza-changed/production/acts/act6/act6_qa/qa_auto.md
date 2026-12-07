# qa_auto report: act6.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 6 warn, 15 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | dark scene | 1:32.75-1:37.75 mean luma 21/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | loudness | -16.4 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: slideshow (camera frozen) | 0:30.8 camera still for 4.0 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 1:15.0 camera still for 4.8 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 1:32.8 camera still for 4.7 s | checklist B11 rows 67-75 |
| WARN | cine: cut rhythm | 0:00.0 31% of shots are longer than 8 s (median 6.8 s) | checklist B11 rows 67-75 |
| CHECK | flash/flicker spike | ~0:30.25 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | local glitch/flicker | ~0:04.50 top-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:05.00 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:05.50 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:06.20 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:06.80 top-mid-right, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:07.00 lower-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:12.80 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:26.50 upper-mid-left, upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:33.50 lower-mid-left, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:10.80 upper-left, lower-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:12.80 upper-left, lower-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:14.20 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~1:14.80 top-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~1:20.20 upper-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 97.63 s, audio=1 |  |
| INFO | loudness | I=-16.4 LUFS, true peak=-1.4 dBTP, LRA=3.6 LU |  |
| INFO | levels | speech/peak windows -12.2 dBFS, floor -30.1 dBFS |  |
| INFO | cine | still-camera share 32%, 13 shots, median shot 6.83 s |  |
