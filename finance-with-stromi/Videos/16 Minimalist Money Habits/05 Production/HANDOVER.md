# Video 16 handover: 8 Minimalist Money Habits to Stay Financially Stable

- BOOKED: Finance Zernio, YouTube, Sun 13 Dec 2026 16:00 UTC (9:30 PM IST). Post 6b0feea1e88ecf87da9cac9f (zernio_booked.json here). Pushpam OK'd full v1 on 2 Dec 10:06 UTC ("okay to all").
- Full v1: Drive Renders/Full/full16_v1.mp4 (13:12, 1920x1080 24 fps CFR, -14.0 LUFS, clean last 5 s). Acts (+ act0/3/10 _v2) and mix16_v1.wav in Renders/Acts.
- Thumbnail v1 made in-house (Thumbnails/thumb_build_v1.html: frame of act0 at 20 s + Anton text) because ElevenLabs had 40 credits left (cheapest image 48).
- Story: detective "Payday Robbery", Wendell + Detective Mabel, 8 suspects = 8 habits, 11 acts, 48 shots. Kokoro voices.
- Build: 04 Build Files/build16_v1.tgz (acts16_body.js, sets16.js, act16.html, render16.js, frame16.js, sheet16.js, combine16.sh, mix16_*.py, tts16.py, shots16.py). Engine + sets02-15 from video 15's build. Repo branch claude/project-thread-nyj0hd.
- Booking: Tools/zernio.sh POST /media/presign, curl -T PUT, POST /posts. Zernio sits behind a Vercel checkpoint that sometimes returns HTML: wait ~1 min and retry, and list scheduled posts before re-posting so nothing is booked twice.

## Lessons
- qa_lean with Qwen takes ~25 s a frame on CPU (11 min per act). Run --no-qwen per act, then one Qwen pass on the full video with --every 15.
- qa_auto "edge exposed" flags dark room corners too: check the frames. Real ones here: M01/M47 opening cam saw past the flat's door wall, M17 left the right third of the study empty.
- Thin vertical lines in renders are rh.js RH.film old-film scratches (house style), not props.
- Night/noir sets read dark (luma 17-24). Fine for this style, but keep key lights up.
