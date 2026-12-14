# qa_auto report: ritual_music-video_9x16_v4b.mp4 (full)

Result: **FAIL** - 1 fail, 12 warn, 19 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | black / near-black | 3:04.05-3:14.38 (10.3s) | OK if it is a chapter/title card or fade; otherwise a missing shot/plate or bad cut |
| WARN | size | 1080x1920 | 1920x1080 for the final full |
| WARN | dark scene | 0:18.00-0:28.25 mean luma 27/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 0:28.75-0:38.50 mean luma 27/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:01.75-1:06.00 mean luma 25/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:08.00-1:11.50 mean luma 26/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:13.25-1:20.75 mean luma 27/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:48.50-1:50.00 mean luma 26/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:52.50-2:01.75 mean luma 22/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 2:11.50-2:14.75 mean luma 27/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 2:38.25-2:41.50 mean luma 25/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 3:02.75-3:14.50 mean luma 8/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | cine: cut rhythm | 0:00.0 71% of shots are longer than 8 s (median 19.0 s) | checklist B11 rows 67-75 |
| CHECK | local glitch/flicker | ~0:25.00 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:44.20 upper-mid-left, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:44.80 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:47.00 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:48.20 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:58.20 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:00.20 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:15.50 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:29.00 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:29.80 upper-mid-left, upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:34.20 lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:44.20 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:45.50 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:07.50 lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:16.20 upper-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:31.50 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~2:32.50 lower-mid-left, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~2:33.00 lower-mid-left, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | end screen | qa4bP/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=60.000 avg=60.000 fps, 194.41 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-1.2 dBTP, LRA=7.3 LU |  |
| INFO | levels | speech/peak windows -12.5 dBFS, floor -36.3 dBFS |  |
| INFO | cine | still-camera share 4%, 7 shots, median shot 19.0 s |  |
| INFO | contact sheets | 7 sheets in qa4bP/sheets - READ EVERY ONE against RENDER-QA-CHECKLIST.md |  |
