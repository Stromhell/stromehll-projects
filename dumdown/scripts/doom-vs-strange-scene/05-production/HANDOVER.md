# HANDOVER: DumDown "The New Doomsday Scene" (Doom vs Strange)

- **BOOKED** Tue 15 Dec 2026 16:00 UTC (9:30 PM IST), Zernio post 6b169345ea2aef0818489fc0 (DumDown key, YouTube account 6af588367c013269c7d19174). Title A "Doctor Strange Just Revealed Doom's REAL Plan (New Doomsday Scene)", thumbnail A (mirror), category 24, public, not for kids, pinned comment. Pushpam OK'd 7 Dec 11:04 UTC. Next free DumDown slot: 17 Dec 16:00 UTC.
- Thread cmsg_01Lc5CubZ5khWkxFXSFZXKQ81dapy3EK1ArcKzLLe1CAmV. Source: youtu.be/u3STtm5N67s (research only).
- Upload file: FULL_v3 (10:50, 1080p 24 fps CFR, -14.5 LUFS, 7 s clean end screen), Drive AI/DumDown/doom-vs-strange-scene/04-renders (md5 545a6651...), repo 04-renders split parts.
- Launch kit https://claude.ai/artifact/5VcXtmGc5xyWUd4cLCtX8R, preview https://claude.ai/artifact/QWqC56byeQs1N1Kbwqezf5, storyboard https://claude.ai/artifact/C1CSyavc2MyzxULGRDkTmj.
- Engine: 04-animation/engine_v1 (README lists base branches + pipeline order).

## Lessons for the next DumDown video
- Pops with explicit x/y must sit below the letterbox (y >= 230 in 1920x1080 screen space) and away from the speaker; auto-placed pops can land on a character during a slump/push.
- Held props (clipboard) on cloaked characters float; skip them or use a board.
- A camera following a walker in 'full' frame pushes the other character off the edge; lock the camera (z/x/y) instead.
- Opening shot needs a character or a hint from frame 1 (empty mirrors for 5 s was a hook leak).
- qa_auto "cut leak" FAILs on the yellow gag wipes are expected (same plate either side of the wipe).
- Voice QA "< 1 s" FAILs on one-word gag lines are false positives (check volume, then move on).
- Project files mount caps a file at about 500 MB and the project at 10 GB: put big renders on Drive with tools/gdrive_upload.py (check the name is free first, it replaces same names).
- ElevenLabs connector needed reconnecting, so thumbnails were made in-house (thumb_dvs.py).
