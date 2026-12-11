# qa_auto report: hl_reel_v1.mp4 (reel)

Result: **FAIL** - 4 fail, 0 warn, 3 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | z-fighting / shimmer | 0:10.00-0:28.00 around middle-centre (136 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | z-fighting / shimmer | 0:34.00-0:43.00 around middle-centre (108 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | z-fighting / shimmer | 0:50.00-0:58.00 around middle-centre (91 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| FAIL | clipping | true peak -0.9 dBTP | alimiter / loudnorm TP=-1.5 |
| CHECK | z-fighting / shimmer | 0:00.00-0:07.00 around middle-centre (132 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | logo + end card | look at /tmp/hl/QA/lean_v1/zoom/logo_*.jpg (logo top-right inside safe zone, not over a face) and endcard.jpg (centred 'watch the full video' card) |  |
| CHECK | hook | /tmp/hl/QA/lean_v1/zoom/first3s.jpg: shock line + subject face inside the first 1-3 s |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=30.000 avg=30.000 fps, 64.86 s, audio=1 |  |
| INFO | loudness | I=-14.7 LUFS, true peak=-0.9 dBTP, LRA=3.2 LU |  |
| INFO | levels | speech/peak windows -10.2 dBFS, floor -32.3 dBFS |  |
