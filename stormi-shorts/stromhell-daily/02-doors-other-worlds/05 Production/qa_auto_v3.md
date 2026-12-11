# qa_auto report: dr_short_v3.mp4 (reel)

Result: **FAIL** - 1 fail, 0 warn, 5 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| FAIL | z-fighting / shimmer | 0:34.00-0:45.00 around middle-left (4 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | flash/flicker spike | ~0:56.25 (one-frame change then back) | look for texture/ground flicker, shadow-update throttle, variety flip, pop-in; keep cuts on purpose |
| CHECK | z-fighting / shimmer | 0:04.00-0:10.00 around middle-left (10 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 1:01.00-1:05.00 around middle-centre (2 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | logo + end card | look at /tmp/dr/out/Renders/dr_short_v3_qa/zoom/logo_*.jpg (logo top-right inside safe zone, not over a face) and endcard.jpg (centred 'watch the full video' card) |  |
| CHECK | hook | /tmp/dr/out/Renders/dr_short_v3_qa/zoom/first3s.jpg: shock line + subject face inside the first 1-3 s |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1080x1920 h264 yuv420p r=30.000 avg=30.000 fps, 72.95 s, audio=1 |  |
| INFO | loudness | I=-14.0 LUFS, true peak=-2.5 dBTP, LRA=3.6 LU |  |
| INFO | levels | speech/peak windows -12.6 dBFS, floor -38.6 dBFS |  |
| INFO | contact sheets | 3 sheets in /tmp/dr/out/Renders/dr_short_v3_qa/sheets - READ EVERY ONE against RENDER-QA-CHECKLIST.md |  |

