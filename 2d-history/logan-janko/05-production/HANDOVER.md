# Handover: "Logan Paul Proved George Janko Right" (LJ, Stormi 2D)
BOOKED: YouTube Tue 8 Dec 2026 16:00 UTC (9:30 PM IST), Zernio post 6b16fc73e8c496d7fea5cde7 (stormiexplaineverything). Pushpam OK ("okay") 7 Dec 18:33 UTC. Later longs +48 h (reschedule-done-v1.md); next free long slot 29 Jan 2027.
Video logan-janko_full_v1.mp4 (6:46, -14 LUFS) on Drive AI/Stormi Explain Everything/Logan Paul George Janko (2D)/04 Renders (+720p share copy; 720p also in repo renders/). Thumbnail LJ_Thumbnail_v2.jpg "HE WAS RIGHT" (in-house; ElevenLabs sign-in expired). Text launch/LJ_Title_Description_v2.txt. Launch kit https://claude.ai/artifact/N1XGpt5SnE5HgWwaUh8trd ; storyboard https://claude.ai/artifact/J9qFZ3A4kcHA8432MYct9J
Repo: 2d-history/logan-janko on branch claude/project-thread-zr7y4g (acts load ksi-sidemen ks_kit.js + production/lj_kit.js). No reels made (15 ideas in build/data.py LAUNCH).
## Lessons for the next Stormi 2D video
- Chatterbox voice crawled (~25 min/paragraph) with two torch workers at default threads: set OMP_NUM_THREADS=2 MKL_NUM_THREADS=2 and call speak.py once per paragraph (~1.5 min each). Temp names must not match the vo-*.wav glob.
- K.xfade = .12 in head.tmpl (default 0.8 s dissolves ghost figures); foot.tmpl camera floor (z >= .14, x drift >= 60) clears the "slideshow" flag.
- Project storage hit its 10 GB cap: keep the upload file on local disk and upload to Drive with tools/gdrive_upload.py --keep-both; Drive connector refuses videos even at 34 MB.
- A session keeps the Drive token it started with; if it fails after a renewal, the env may refresh later (it did here next day).
- Booking: presigned URL + curl PUT, call_tool posts_create_post (YouTube 6add4e45e997d795ad6dfc72) with tags + thumbnail, posts_update latest first.
