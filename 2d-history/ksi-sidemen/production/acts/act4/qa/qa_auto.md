# qa_auto report: act4.mp4 (act)

Result: **FAIL** - 1 fail, 1 warn, 9 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: cut leak (old scene still on screen) | 0:41.3 38% of the frame unchanged across the cut while 47% changed | checklist B11 rows 67-75 |
| WARN | cine: cut rhythm | 0:00.0 75% of shots are longer than 8 s (median 20.3 s) | checklist B11 rows 67-75 |
| CHECK | possible pop-in | ~0:02.50 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:13.80 top-mid-left, upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:16.80 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:30.20 top-mid-left, upper-mid-left, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:41.00 bottom-mid-right, bottom-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:50.00 upper-mid-right, lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:51.20 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:51.80 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:57.80 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 73.43 s, audio=1 |  |
| INFO | loudness | I=-16.0 LUFS, true peak=-1.5 dBTP, LRA=3.6 LU |  |
| INFO | levels | speech/peak windows -12.0 dBFS, floor -53.8 dBFS |  |
| INFO | cine | still-camera share 8%, 4 shots, median shot 20.33 s |  |
