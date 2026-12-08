# Handover: "Hila Klein Was Right About Ethan Klein" (EK, Stormi 2D)
BOOKED: YouTube Sat 12 Dec 2026 16:00 UTC (9:30 PM IST), Zernio post 6b17efdc52f84bac3696a6c7 (stormiexplaineverything), with tags + thumbnail. Pushpam OK ("okay to all videos") 8 Dec 11:50 UTC. Later longs +48 h after Gaza's shift (reschedule-done-v1.md); next free long slot 2 Feb 2027.
Video ethan-klein_full_v4.mp4 (6:51, -14 LUFS, 3 s end fade, last 5 s clean) on Drive AI/Stormi Explain Everything/Ethan Klein Hila Klein (2D)/04 Renders (+720p; 720p also in project files 04 Renders). Thumbnail EK_Thumbnail_v2.jpg "HE BROKE THEM" (in-house; ElevenLabs sign-in expired, Reconnect card posted). Text launch/EK_Title_Description_v3.txt. Launch kit https://claude.ai/artifact/1oeAp8itgDwa6xYHQhmGbQ ; storyboard https://claude.ai/artifact/8GCHwFaqVeJWcpVihRxd1J
Repo: 2d-history/ethan-klein on branch claude/project-thread-76dhrk (acts load logan-janko lj_kit.js + production/ek_kit.js). No reels made (15 ideas in build/data.py LAUNCH).
Editorial: the woman involved never named/shown; no children drawn; Oct 2026 timeline labelled HILA'S ACCOUNT; spousal support labelled TMZ REPORT; leaked messages and other-creator stream claims cut.
## Lessons for the next Stormi 2D video
- Chatterbox swallows a word inside comma lists ("frauds, mocked fake apologies" lost "mocked"): respell as "frauds... he mocked..." and whisper-gate each take on must-words before rendering.
- Gemini listening (qa_listen.py) catches these; free tier 429s on 3.5-flash but falls through to 3.8-flash (~10 min for a 7 min video). It flags the voice clone as "synthetic" HIGH/MEDIUM every time: mandated voice, note it and move on.
- qa_lean vo_check and Qwen frame QA were far too slow on this box (70+ CPU-min); 1 fps contact sheets (6x6 tiles) read directly were faster.
- After a VO re-take: wt.py --check, afftdn denoise, timing.js, rerender.sh N, remix.py N, combine_full.sh, then a 3 s afade at the end (the listener flags a hard music cut otherwise).
- Two threads booking at once: agree who shifts the queue first (Gaza shifted, then EK) so shifts never interleave.
