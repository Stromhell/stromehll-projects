# qa_auto report: WIB_full_v2.mp4 (full)

Result: **PASS (machine checks)** - 0 fail, 0 warn, 4 to eyeball

| level | check | detail | standard fix |
|---|---|---|---|
| CHECK | local glitch/flicker | ~0:36.00 upper-mid-right | background/door/window flicker: stable layer order, no per-frame random, no texture swap; fix the asset at that spot |
| CHECK | z-fighting / shimmer | 0:02.00-0:07.00 around middle-centre (7 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | z-fighting / shimmer | 0:34.00-0:38.00 around top-centre (1 cells) | 3D: coplanar surfaces (board on frame, window on wall, door on desk plane) -> offset 1-2 cm or polygonOffset, raise near plane; 2D: per-frame random/texture swap -> fixed seed |
| CHECK | end screen | /tmp/w/qa/out2/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones) |  |
| PASS | decode check | decodes with 0 errors |  |
| INFO | streams | 1920x1080 h264 yuv420p r=25.000 avg=25.000 fps, 58.92 s, audio=1 |  |
| INFO | loudness | I=-14.3 LUFS, true peak=-4.6 dBTP, LRA=3.6 LU |  |
| INFO | levels | speech/peak windows -13.5 dBFS, floor -39.5 dBFS |  |
| INFO | cine | still-camera share 6%, 10 shots, median shot 5.92 s |  |
