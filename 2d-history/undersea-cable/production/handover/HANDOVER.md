# Handover: Undersea Cable "I Cut the Internet's Undersea Cable" (UC, Stormi 2D)
BOOKED: YouTube Sun 6 Dec 2026 16:00 UTC (9:30 PM IST), Zernio post 6b1051431ade49e4f4fbaa60 (stormiexplaineverything). Pushpam OK ("okay") 2 Dec 17:09 UTC. Later longs +48 h (reschedule-done-v1.md); next free long slot 27 Jan 2027.
Video UC_full_v2.mp4 (9:45, -14 LUFS) on Drive AI/Stormi Explain Everything/Undersea Cable Cut (2D)/04 Renders. Thumbnail UC_Thumbnail_v1.jpg (CUT THE INTERNET, in-house: ElevenLabs connector needs reconnect). Text in launch/UC_Title_Description_v1.txt. Launch kit https://claude.ai/artifact/MguzgxaZgAivabSimqXy81 ; storyboard https://claude.ai/artifact/CWXvUFe29ofM82LFC3H6Sw
Repo: 2d-history/undersea-cable on branch claude/project-thread-8ct7c4 (acts load jack-doherty jd_kit + whatnot kits from branch claude/project-thread-3pdro7). No reels made (15 reel ideas in build/data.py LAUNCH['reels']).
## Lessons for the next Stormi 2D video
- voice_qa "clipped word" at sentence ends (Chatterbox drops to digital silence): production/vo_tail.py VO.wav OUT t1,t2 adds a 70 ms natural decay at each time; voice_qa then clean, no re-voice or re-render needed (timing unchanged).
- Qwen QA on CPU runs ~1 frame/min (3 h for 10 min of acts): use qa_lean --no-qwen for acts and read the sheets yourself.
- qa_auto "slideshow" flags: give every shot a cam z move >= .14 and x drift >= 60 (a post-pass over window.SHOTS at the end of body.js does it); screen-space diagram shots need their own push (scale the over layer with u).
- Reused plates carry wrong-country detail: the court plate has US flags/"UNITED STATES COURTHOUSE" and the rig JUDGE has a British wig; repaint/override per country.
- "VO missing" lines in qa_lean are mostly numerals (whisper writes 2026); "cut leak" on intentional wipes and the paper-tape "z-fighting" are expected.
- Booking: presigned URL + curl PUT, posts_create_post (YouTube 6add4e45e997d795ad6dfc72), posts_update latest first.
