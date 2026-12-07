# qa_auto report: act0.mp4 (act)

Result: **FAIL** - 1 fail, 2 warn, 7 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: slideshow (camera frozen) | 0:39.0 camera does not move for 5.3 s: add a push-in, truck, arc or cut to new coverage | checklist B11 rows 67-75 |
| WARN | dark scene | 0:15.25-0:16.75 mean luma 25/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | loudness | -16.5 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| CHECK | local glitch/flicker | ~0:16.20 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:16.80 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:17.00 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:18.20 top-left, top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:29.80 top-mid-left, upper-mid-left, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:38.80 top-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:38.80 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 44.50 s, audio=1 |  |
| INFO | loudness | I=-16.5 LUFS, true peak=-1.5 dBTP, LRA=2.8 LU |  |
| INFO | levels | speech/peak windows -12.2 dBFS, floor -30.7 dBFS |  |
| INFO | cine | still-camera share 14%, 7 shots, median shot 6.33 s |  |
