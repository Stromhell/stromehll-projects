# qa_auto report: act4.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 1 warn, 5 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | cine: cut rhythm | 0:00.0 83% of shots are longer than 8 s (median 9.3 s) | checklist B11 rows 67-75 |
| CHECK | possible pop-in | ~0:08.80 upper-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:12.80 upper-left, upper-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:18.80 upper-left, upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:22.80 upper-mid-left, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:36.80 top-mid-right, top-right, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 55.40 s, audio=1 |  |
| INFO | loudness | I=-16.0 LUFS, true peak=-1.4 dBTP, LRA=3.2 LU |  |
| INFO | levels | speech/peak windows -11.7 dBFS, floor -65.4 dBFS |  |
| INFO | cine | still-camera share 6%, 6 shots, median shot 9.33 s |  |
