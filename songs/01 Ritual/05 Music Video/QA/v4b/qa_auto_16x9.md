# qa_auto report: ritual_music-video_16x9_v4b.mp4 (full)

Result: **FAIL** - 1 fail, 9 warn, 10 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | black / near-black | 3:04.08-3:14.38 (10.3s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| WARN | dark scene | 0:18.00-0:38.50 mean luma 25/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:01.75-1:06.00 mean luma 26/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:08.00-1:09.50 mean luma 28/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:13.00-1:20.75 mean luma 25/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:52.50-2:01.75 mean luma 20/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 2:11.50-2:14.75 mean luma 25/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 2:38.25-2:41.50 mean luma 26/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 3:02.50-3:14.50 mean luma 9/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | cine: cut rhythm | 0:00.0 67% of shots are longer than 8 s (median 11.7 s) | checklist B11 rows 67-75 |
| CHECK | local glitch/flicker | ~0:25.00 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:47.00 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:48.20 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:58.20 upper-mid-left, lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:24.50 lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:44.20 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:59.50 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:59.50 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~2:31.50 upper-mid-left, lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | end screen | qa4bL/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=60.000 avg=60.000 fps, 194.41 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-1.2 dBTP, LRA=7.3 LU |  |
| INFO | levels | speech/peak windows -12.5 dBFS, floor -36.3 dBFS |  |
| INFO | cine | still-camera share 9%, 12 shots, median shot 11.67 s |  |
| INFO | contact sheets | 7 sheets in qa4bL/sheets - READ EVERY ONE against RENDER-QA-CHECKLIST.md |  |
