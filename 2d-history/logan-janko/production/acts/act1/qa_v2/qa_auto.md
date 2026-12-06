# qa_auto report: act1.mp4 (act)

Result: **FAIL** - 3 fail, 2 warn, 9 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: cut leak (old scene still on screen) | 0:41.5 28% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:43.0 28% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| FAIL | cine: cut leak (old scene still on screen) | 0:45.5 28% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| WARN | loudness | -16.6 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: slideshow (camera frozen) | 0:13.5 camera still for 3.8 s | checklist B11 rows 67-75 |
| CHECK | local glitch/flicker | ~0:13.20 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:19.00 top-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:19.00 top-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:25.20 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:51.20 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:53.20 upper-mid-right, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:53.50 upper-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:54.20 upper-right, lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:56.00 upper-mid-right, upper-right, lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 57.83 s, audio=1 |  |
| INFO | loudness | I=-16.6 LUFS, true peak=-1.5 dBTP, LRA=3.8 LU |  |
| INFO | levels | speech/peak windows -12.3 dBFS, floor -29.8 dBFS |  |
| INFO | cine | still-camera share 33%, 20 shots, median shot 1.92 s |  |
