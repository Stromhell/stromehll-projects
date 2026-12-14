# qa_auto report: ritual_music-video_9x16_v3.mp4 (full)

Result: **FAIL** - 1 fail, 13 warn, 21 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | cine: cut leak (old scene still on screen) | 2:03.3 50% of the frame unchanged across the cut while 50% changed | checklist B11 rows 67-75 |
| WARN | size | 1080x1920 | 1920x1080 for the final full |
| WARN | dark scene | 0:14.50-0:17.25 mean luma 28/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 0:39.50-0:41.75 mean luma 27/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:01.75-1:07.25 mean luma 19/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:21.75-1:23.25 mean luma 27/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:24.50-1:27.50 mean luma 26/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:28.00-1:29.75 mean luma 27/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:48.00-1:52.00 mean luma 19/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:52.50-2:01.75 mean luma 20/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 2:15.50-2:19.75 mean luma 28/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 2:37.50-2:41.75 mean luma 19/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 3:01.75-3:14.25 mean luma 15/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | cine: cut rhythm | 0:00.0 80% of shots are longer than 8 s (median 32.5 s) | checklist B11 rows 67-75 |
| CHECK | local glitch/flicker | ~0:28.80 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:48.20 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:58.20 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~0:59.20 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:00.20 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:11.50 upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:29.00 upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:29.80 upper-mid-left, upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:33.20 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~1:34.20 lower-mid-left, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~1:35.00 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:44.20 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:45.50 lower-mid-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~1:46.20 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:07.50 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | local glitch/flicker | ~2:16.20 upper-mid-left, upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~2:18.20 upper-mid-left, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~2:31.50 lower-mid-left, lower-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~2:33.00 lower-mid-left, lower-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~2:34.00 lower-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | end screen | /tmp/mv/qa4P/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=30.000 avg=30.000 fps, 194.33 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-1.2 dBTP, LRA=7.3 LU |  |
| INFO | levels | speech/peak windows -12.5 dBFS, floor -36.2 dBFS |  |
| INFO | cine | still-camera share 14%, 5 shots, median shot 32.5 s |  |
