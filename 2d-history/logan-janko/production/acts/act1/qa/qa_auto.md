# qa_auto report: act1.mp4 (act)

Result: **FAIL** - 1 fail, 3 warn, 15 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: slideshow overall | 0:00.0 camera is still on 44% of the film (target < 35%): every shot needs a motivated move | checklist B11 rows 67-75 |
| WARN | loudness | -16.6 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: slideshow (camera frozen) | 0:13.5 camera still for 3.8 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 0:36.3 camera still for 4.7 s | checklist B11 rows 67-75 |
| CHECK | possible pop-in | ~0:13.20 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:19.00 top-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:19.00 top-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:25.20 top-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:25.20 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:29.20 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:41.20 upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:42.80 upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:45.20 upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:49.50 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:51.20 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:53.20 upper-mid-right, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:53.50 upper-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:54.20 upper-right, lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:56.00 upper-mid-right, upper-right, lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 57.83 s, audio=1 |  |
| INFO | loudness | I=-16.6 LUFS, true peak=-1.5 dBTP, LRA=3.8 LU |  |
| INFO | levels | speech/peak windows -12.3 dBFS, floor -29.8 dBFS |  |
| INFO | cine | still-camera share 44%, 12 shots, median shot 2.42 s |  |
