# Doomsday Leaks: engine files (13-14 Dec 2026)

Built on the DumDown canvas engine assembled from earlier video branches, overlaid in this order (same as doom-vs-strange-scene/04-animation/engine_v1/README.md):
p09u9z agatha -> lu1yci deadpool-and-wolverine + the-marvels -> p09u9z spider-man-brand-new-day -> ckcepc secret-invasion -> vf4g6w avengers-mistakes -> 404ii9 wakanda-forever -> niwyq8 doomsday-trailer-breakdown -> nnwu92 doomsday-trailer-slowmo -> cfrztr doom-vs-strange-scene (+ engine_v1 at root).
Then copy these *_dl files on top.

Pipeline (SCR=/tmp/dl): vo_kk_dl.py -> gags/gag_vo_dl.py -> gags/gagaudio_dl.py -> mk_timing_dl.py -> run_dl.sh (mix_dl.py + render_acts_dl.sh per act) -> mk_endscreen_dl.py -> assemble_full_dl.py.
New: dlprops.js (toy boxes, stamps, scoreboard, ...), shots_dl.js (adds AUTO-ACT gestures every ~2.6 s + long shots split every ~4 s, from the video gate), acts_dl/act00-05.js.
v1 backup of act files before the gate fixes is not kept here; v2 = these files.
