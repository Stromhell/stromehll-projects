# qa_auto report: dr_short_v1.mp4 (reel)

Result: **PASS (machine checks)** - 0 fail, 0 warn, 7 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| CHECK | flash/flicker spike | ~0:59.50 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | local glitch/flicker | ~1:09.00 upper-left | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | z-fighting / shimmer | 0:04.00-0:10.00 around middle-left (12 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:41.00-0:48.00 around middle-centre (4 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 1:05.00-1:09.00 around middle-centre (3 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | logo + end card | look at /tmp/dr/qa1/zoom/logo_*.jpg (logo top-right inside safe zone, not over a face) and endcard.jpg (centred 'watch the full video' card) |  |
| CHECK | hook | /tmp/dr/qa1/zoom/first3s.jpg: shock line + subject face inside the first 1-3 s |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=30.000 avg=30.000 fps, 77.30 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-2.6 dBTP, LRA=3.7 LU |  |
| INFO | levels | speech/peak windows -12.6 dBFS, floor -39.1 dBFS |  |
