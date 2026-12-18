# qa_auto report: act2.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 1 warn, 4 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | cine: cut rhythm | 0:00.0 80% of shots are longer than 8 s (median 10.0 s) | checklist B11 rows 67-75 |
| CHECK | possible pop-in | ~0:14.20 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:27.50 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:28.50 lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:41.00 top-mid-left, top-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 54.00 s, audio=1 |  |
| INFO | loudness | I=-16.0 LUFS, true peak=-1.4 dBTP, LRA=3.7 LU |  |
| INFO | levels | speech/peak windows -11.5 dBFS, floor -61.8 dBFS |  |
| INFO | cine | still-camera share 9%, 5 shots, median shot 10.0 s |  |
