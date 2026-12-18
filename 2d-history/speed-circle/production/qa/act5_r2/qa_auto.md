# qa_auto report: act5.mp4 (act)

Result: **FAIL** - 1 fail, 2 warn, 8 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | dead air | 1:11.44-1:15.61 below -45 dB | music bed must run under everything; add SFX/ambience; check a missing VO clip |
| WARN | loudness | -16.1 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: cut rhythm | 0:00.0 83% of shots are longer than 8 s (median 10.8 s) | checklist B11 rows 67-75 |
| CHECK | possible pop-in | ~0:00.80 top-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:01.50 upper-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:04.20 top-left, top-mid-left, upper-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:05.80 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:08.00 top-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:15.20 top-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:24.80 top-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:56.50 top-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 75.60 s, audio=1 |  |
| INFO | loudness | I=-16.1 LUFS, true peak=-1.3 dBTP, LRA=3.9 LU |  |
| INFO | levels | speech/peak windows -11.6 dBFS, floor -60.0 dBFS |  |
| INFO | cine | still-camera share 21%, 6 shots, median shot 10.75 s |  |
