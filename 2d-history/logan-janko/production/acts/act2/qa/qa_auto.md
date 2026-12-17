# qa_auto report: act2.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 2 warn, 2 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | loudness | -16.3 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: cut rhythm | 0:00.0 50% of shots are longer than 8 s (median 7.7 s) | checklist B11 rows 67-75 |
| CHECK | possible pop-in | ~0:20.20 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:28.50 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 40.17 s, audio=1 |  |
| INFO | loudness | I=-16.3 LUFS, true peak=-1.5 dBTP, LRA=3.3 LU |  |
| INFO | levels | speech/peak windows -12.4 dBFS, floor -30.6 dBFS |  |
| INFO | cine | still-camera share 8%, 4 shots, median shot 7.75 s |  |
