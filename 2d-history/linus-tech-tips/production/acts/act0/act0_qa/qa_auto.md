# qa_auto report: act0.mp4 (act)

Result: **PASS (machine checks)** - 0 fail, 2 warn, 10 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | dark scene | 0:18.00-0:20.50 mean luma 27/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | loudness | -16.7 LUFS (target -14) | two-pass loudnorm I=-14:TP=-1.5 |
| CHECK | local glitch/flicker | ~0:01.50 top-right, upper-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:06.50 top-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:11.80 top-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:15.20 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:16.20 upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:22.00 top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:27.20 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:33.50 top-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:37.50 upper-left, upper-mid-left | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:38.50 upper-mid-left, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| INFO | streams | 1920x1080 h264 yuv420p r=30.000 avg=30.000 fps, 40.60 s, audio=1 |  |
| INFO | loudness | I=-16.7 LUFS, true peak=-1.5 dBTP, LRA=3.5 LU |  |
| INFO | levels | speech/peak windows -12.9 dBFS, floor -59.6 dBFS |  |
| INFO | cine | still-camera share 12%, 11 shots, median shot 0.17 s |  |
| INFO | contact sheets | 2 sheets in act0_qa/sheets - READ EVERY ONE against RENDER-QA-CHECKLIST.md |  |
