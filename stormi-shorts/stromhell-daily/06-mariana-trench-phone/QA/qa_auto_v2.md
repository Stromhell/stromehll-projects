# qa_auto report: mt_reel_v2.mp4 (reel)

Result: **PASS (machine checks)** - 0 fail, 3 warn, 5 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| WARN | dark scene | 0:13.25-0:22.25 mean luma 24/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 0:22.50-0:24.50 mean luma 27/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| WARN | dark scene | 1:01.25-1:03.75 mean luma 26/255 | lift exposure/key light or add rim light + practical glow; subject must read on a phone |
| CHECK | z-fighting / shimmer | 0:10.00-0:15.00 around middle-right (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:32.00-0:37.00 around middle-left (2 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:41.00-0:47.00 around middle-right (2 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | logo + end card | look at /tmp/mt/qa/lean_v2/zoom/logo_*.jpg (logo top-right inside safe zone, not over a face) and endcard.jpg (centred 'watch the full video' card) |  |
| CHECK | hook | /tmp/mt/qa/lean_v2/zoom/first3s.jpg: shock line + subject face inside the first 1-3 s |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=30.000 avg=30.000 fps, 63.70 s, audio=1 |  |
| INFO | loudness | I=-14.8 LUFS, true peak=-1.3 dBTP, LRA=3.3 LU |  |
| INFO | levels | speech/peak windows -10.4 dBFS, floor -38.8 dBFS |  |
