# qa_auto report: the-anchor_short_v7.mp4 (reel)

Result: **PASS (machine checks)** - 0 fail, 0 warn, 7 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| CHECK | possible pop-in | ~0:27.80 top-mid-left, top-mid-right | something appeared/vanished in one step: characters walk in/out, props slide/fade in (>=0.3 s), never pop (text cards popping on purpose are OK) |
| CHECK | z-fighting / shimmer | 0:02.00-0:07.00 around middle-right (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:27.00-0:33.00 around top-centre (17 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:43.00-0:47.00 around top-centre (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:58.00-1:05.00 around middle-right (5 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | logo + end card | look at /tmp/bt/qa_v7/zoom/logo_*.jpg (logo top-right inside safe zone, not over a face) and endcard.jpg (centred 'watch the full video' card) |  |
| CHECK | hook | /tmp/bt/qa_v7/zoom/first3s.jpg: shock line + subject face inside the first 1-3 s |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=30.000 avg=30.000 fps, 79.70 s, audio=1 |  |
| INFO | loudness | I=-15.1 LUFS, true peak=-4.4 dBTP, LRA=3.4 LU |  |
| INFO | levels | speech/peak windows -14.0 dBFS, floor -80.3 dBFS |  |
