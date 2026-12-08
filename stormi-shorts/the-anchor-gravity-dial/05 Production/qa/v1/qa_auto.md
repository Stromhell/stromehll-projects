# qa_auto report: the-anchor_short_v1.mp4 (reel)

Result: **FAIL** - 3 fail, 2 warn, 5 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | z-fighting / shimmer | 0:10.00-0:18.00 around top-centre (15 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | z-fighting / shimmer | 0:23.00-0:35.00 around top-centre (27 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | z-fighting / shimmer | 0:37.00-1:13.00 around middle-centre (126 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| WARN | dark scene | 0:49.50-0:52.00 mean luma 21/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:00.00-1:02.50 mean luma 26/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| CHECK | local glitch/flicker | ~0:30.80 top-left, top-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | z-fighting / shimmer | 0:02.00-0:08.00 around middle-right (5 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 1:14.00-1:21.00 around top-centre (4 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | logo + end card | look at /tmp/bt/qa_v1/zoom/logo_*.jpg (logo top-right inside safe zone, not over a face) and endcard.jpg (centred 'watch the full video' card) |  |
| CHECK | hook | /tmp/bt/qa_v1/zoom/first3s.jpg: shock line + subject face inside the first 1-3 s |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=30.000 avg=30.000 fps, 86.32 s, audio=1 |  |
| INFO | loudness | I=-15.2 LUFS, true peak=-4.4 dBTP, LRA=3.7 LU |  |
| INFO | levels | speech/peak windows -14.1 dBFS, floor -84.9 dBFS |  |
