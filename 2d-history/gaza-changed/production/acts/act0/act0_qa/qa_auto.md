# qa_auto report: act0.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 2 warn, 5 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | loudness | -16.3 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: cut rhythm | 0:00.0 50% of shots are longer than 8 s (median 7.9 s) | checklist B11 rows 67-75 |
| CHECK | possible pop-in | ~0:17.20 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:18.00 upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:27.50 top-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:30.50 top-mid-left, upper-mid-left, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:39.20 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 45.13 s, audio=1 |  |
| INFO | loudness | I=-16.3 LUFS, true peak=-1.5 dBTP, LRA=2.8 LU |  |
| INFO | levels | speech/peak windows -12.4 dBFS, floor -31.9 dBFS |  |
| INFO | cine | still-camera share 3%, 6 shots, median shot 7.92 s |  |
