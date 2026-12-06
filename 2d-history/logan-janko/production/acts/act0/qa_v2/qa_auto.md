# qa_auto report: act0.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 2 warn, 6 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | loudness | -16.3 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: cut rhythm | 0:00.0 50% of shots are longer than 8 s (median 7.1 s) | checklist B11 rows 67-75 |
| CHECK | local glitch/flicker | ~0:07.00 top-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:17.20 lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:18.50 upper-left, upper-mid-left, lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:39.50 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:41.80 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:43.20 bottom-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 44.20 s, audio=1 |  |
| INFO | loudness | I=-16.3 LUFS, true peak=-1.4 dBTP, LRA=2.7 LU |  |
| INFO | levels | speech/peak windows -12.3 dBFS, floor -30.7 dBFS |  |
| INFO | cine | still-camera share 16%, 6 shots, median shot 7.08 s |  |
