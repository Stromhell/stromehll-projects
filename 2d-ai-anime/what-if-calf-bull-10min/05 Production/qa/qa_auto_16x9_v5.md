# qa_auto report: what-if-calf-bull-10min_16x9_v5.mp4 (full)

Result: **PASS (machine checks)** - 0 fail, 10 warn, 17 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | frozen picture | 3:00.48-3:03.20 (2.7s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | frozen picture | 5:19.80-5:23.04 (3.2s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | frozen picture | 5:37.48-5:40.24 (2.8s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | frozen picture | 7:55.04-7:57.92 (2.9s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | frozen picture | 9:29.04-9:31.92 (2.9s nothing moves) | add idle breathing/sway, camera push, ambient motion or a motion-graphic; nothing static >5 s (Finance rule) / >2 s character freeze |
| WARN | cine: slideshow (camera frozen) | 2:21.0 camera still for 3.2 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 2:25.0 camera still for 3.5 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 2:59.8 camera still for 3.8 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 4:58.7 camera still for 3.3 s | checklist B11 rows 67-75 |
| WARN | cine: slideshow (camera frozen) | 5:09.5 camera still for 4.3 s | checklist B11 rows 67-75 |
| CHECK | flash/flicker spike | ~0:02.75 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~3:22.25 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~3:39.25 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~4:08.25 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~6:24.00 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~7:27.00 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | flash/flicker spike | ~8:36.00 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | local glitch/flicker | ~2:10.20 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~2:21.00 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~4:58.80 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~5:14.00 bottom-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~5:23.00 upper-mid-left, lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~5:40.20 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~7:06.50 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~7:37.80 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~9:29.00 upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | end screen | /tmp/p10/qa7_h/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=25.000 avg=25.000 fps, 597.22 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-4.6 dBTP, LRA=3.3 LU |  |
| INFO | levels | speech/peak windows -13.5 dBFS, floor -40.8 dBFS |  |
| INFO | cine | still-camera share 14%, 248 shots, median shot 1.83 s |  |
