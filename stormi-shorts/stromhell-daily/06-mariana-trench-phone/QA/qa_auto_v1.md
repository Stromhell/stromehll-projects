# qa_auto report: mt_reel_v1.mp4 (reel)

Result: **PASS (machine checks)** - 0 fail, 2 warn, 11 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | dark scene | 0:13.25-0:16.75 mean luma 19/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:01.25-1:03.75 mean luma 26/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| CHECK | local glitch/flicker | ~0:15.80 upper-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:20.80 upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:23.00 upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | local glitch/flicker | ~0:24.20 upper-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:24.20 upper-mid-left, upper-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | z-fighting / shimmer | 0:10.00-0:15.00 around middle-right (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:18.00-0:25.00 around top-right (18 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:32.00-0:37.00 around middle-left (3 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:41.00-0:47.00 around middle-right (2 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | logo + end card | look at /tmp/mt/qa/lean_v1/zoom/logo_*.jpg (logo top-right inside safe zone, not over a face) and endcard.jpg (centred 'watch the full video' card) |  |
| CHECK | hook | /tmp/mt/qa/lean_v1/zoom/first3s.jpg: shock line + subject face inside the first 1-3 s |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=30.000 avg=30.000 fps, 63.70 s, audio=1 |  |
| INFO | loudness | I=-14.8 LUFS, true peak=-1.3 dBTP, LRA=3.3 LU |  |
| INFO | levels | speech/peak windows -10.4 dBFS, floor -38.8 dBFS |  |
