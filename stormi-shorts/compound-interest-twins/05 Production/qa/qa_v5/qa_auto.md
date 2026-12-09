# qa_auto report: compound-twins_reel_v5.mp4 (reel)

Result: **PASS (machine checks)** - 0 fail, 0 warn, 7 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| CHECK | local glitch/flicker | ~0:24.50 upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | possible pop-in | ~0:36.20 upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | possible pop-in | ~0:41.00 upper-left, upper-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | z-fighting / shimmer | 0:16.00-0:23.00 around middle-right (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:28.00-0:35.00 around middle-right (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | logo + end card | look at qa_v5/zoom/logo_*.jpg (logo top-right inside safe zone, not over a face) and endcard.jpg (centred 'watch the full video' card) |  |
| CHECK | hook | qa_v5/zoom/first3s.jpg: shock line + subject face inside the first 1-3 s |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=30.000 avg=30.000 fps, 53.59 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-2.1 dBTP, LRA=3.6 LU |  |
| INFO | levels | speech/peak windows -12.3 dBFS, floor -35.2 dBFS |  |
| INFO | contact sheets | 2 sheets in qa_v5/sheets - READ EVERY ONE against RENDER-QA-CHECKLIST.md |  |
