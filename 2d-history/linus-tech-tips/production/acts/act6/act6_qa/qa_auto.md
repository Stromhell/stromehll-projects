# qa_auto report: act6.mp4 (act)

Result: **FAIL** - 1 fail, 3 warn, 10 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | dead air | 0:49.32-0:53.50 below -45 dB | music bed must run under everything; add SFX/ambience; check a missing VO clip |
| WARN | loudness | -16.2 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| WARN | cine: slideshow (camera frozen) | 0:49.3 camera still for 4.0 s | checklist B11 rows 67-75 |
| WARN | cine: cut rhythm | 0:00.0 36% of shots are longer than 8 s (median 0.2 s) | checklist B11 rows 67-75 |
| CHECK | local glitch/flicker | ~0:06.50 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:08.50 upper-left, upper-mid-left, lower-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:14.20 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:28.00 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:29.50 top-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:31.50 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:31.80 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:33.20 lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:34.80 top-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:36.00 top-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 53.50 s, audio=1 |  |
| INFO | loudness | I=-16.2 LUFS, true peak=-1.4 dBTP, LRA=4.3 LU |  |
| INFO | levels | speech/peak windows -12.0 dBFS, floor -58.8 dBFS |  |
| INFO | cine | still-camera share 18%, 11 shots, median shot 0.17 s |  |
| INFO | contact sheets | 2 sheets in acts/act6/act6_qa/sheets - READ EVERY ONE against RENDER-QA-CHECKLIST.md |  |
