# TigerGraph Script 3 v3 (30 Nov 2026)

Changes from the v2 review (feedback/v2_review_pushpam_2026-11-30.md). Voice, music, layout and everything else are as in v2.

- Camera engine: one smooth curve through all camera keys (easy-ease on every move, no stop-start), plus a very slow breathing zoom so the camera never sits still.
- 0:32-0:39 glass box: one unbroken push in, then one slow pull back. The jump at 0:36 was a stale render chunk; the whole film was rendered fresh.
- 0:50-0:55 step 1: camera glides right along Alert, Payments API, DB cluster with a slight zoom, no stop.
- 0:58-1:03 step 2: after the config drop the camera zooms straight out; the 01:44 AM tag drops in with a bounce and a camera shake.
- 1:03-1:08: slow drift instead of a hold.
- 1:09-1:17 step 3: slower push to DB cluster, lower zoom along the three branches.
- 1:33-1:41 step 5: opens on the full slate so "5 Flag the gap" reads, slow push to Refunds; the gap card and the human badge come in slower, in step with the camera.
- 1:45 cursor lands on the Approve button.

Sources: anim_v3 (copy of anim_v2 + changes), audio/mix_v3.sh. VO and SFX unchanged (vo_track_v2, sfx_v7).
- 3D tilt (22:33 UTC note, per the references): when the camera is pushed in it also tilts in Y/X about the card it looks at, so close shots are seen slightly from the side; it levels out on the full slate. Automatic from zoom and side of frame (lib3.js camPath; a key can set its own tilt).
