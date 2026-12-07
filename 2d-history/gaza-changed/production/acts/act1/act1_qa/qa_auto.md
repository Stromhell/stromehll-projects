# qa_auto report: act1.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 3 warn, 12 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | dark scene | 0:31.75-0:33.25 mean luma 25/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | cine: slideshow (camera frozen) | 0:33.2 camera still for 4.2 s | checklist B11 rows 67-75 |
| WARN | cine: cut rhythm | 0:00.0 71% of shots are longer than 8 s (median 12.0 s) | checklist B11 rows 67-75 |
| CHECK | flash/flicker spike | ~0:43.75 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | possible pop-in | ~0:04.00 lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:04.50 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:09.50 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:12.50 bottom-mid-left, bottom-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:16.00 top-left, top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:18.80 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:33.00 upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:33.20 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:42.80 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:48.50 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:52.50 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 67.53 s, audio=1 |  |
| INFO | loudness | I=-15.8 LUFS, true peak=-1.4 dBTP, LRA=3.8 LU |  |
| INFO | levels | speech/peak windows -11.7 dBFS, floor -31.7 dBFS |  |
| INFO | cine | still-camera share 25%, 7 shots, median shot 12.0 s |  |
