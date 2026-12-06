# Handover: Finance with Stromi 18, How Inflation Actually Works (And Who It Really Hurts)

- BOOKED Thu 17 Dec 2026 16:00 UTC (9:30 PM IST), YouTube @financewithstromi, Zernio post 6b14e19b057f706048b217b8. Pushpam OK'd 6 Dec 04:13 UTC (batch OK for 17, 18, 19, 22, 23, 24).
- Upload file: 18-Inflation-full_v2.mp4 (17:34, 1080p24 CFR, -14.8 LUFS), Drive 03 Renders id 1souaDy7RAoBcr2Z903cNafVsjSznkzc0. Launch kit https://claude.ai/artifact/FKsWKcJqUG2xGewroYcRsX (05 Production/launch-kit_v2.html).
- Story: "Case of the Shrinking Twenty". Gran's $20 card stops covering pizza night; Dot hires Detective Wendell. 9 acts: crime scene (CPI), 3 suspects, Cantillon effect, victims, winners, thief goes wild (Rome, 1970s, Volcker, Weimar, Zimbabwe, deflation), 2026 oil shock, Your Wallet (5 moves), circular end at Dot's 11th birthday.
- Title exact as Pushpam gave. Thumbnail thumb_v1.jpg made in-house (ElevenLabs had 40 credits). Pinned comment = firstComment. Description/tags v1, category 27.
- Build: 04 Build Files/build18_v2.tgz (sets18, acts18_body v2, render18, snapall18, events18, tts18, mix18). Pipeline = video 15's. Rebuild acts: cat acts13_head.js helpers13.js helpers15.js acts18_body.js > acts18.js.
- v2 fixes after lean QA: text/boards over the detective (acts 1, 7), bank clerk behind the counter (act 4), end-card sub text cut off (act 8). QA notes 05 Production/qa_full_v2.md.
- Booking: Tools/zernio.sh POST /media/presign {filename, contentType}, curl -T PUT, POST /posts. List GET /posts first to avoid duplicates.
- Lessons: Qwen on CPU is ~25+ min per act, use qa_lean --no-qwen and read the sheets. Keep 2D note boards off the speaker's side of frame; snap stills with snapall18.js before rendering.
- Next Finance slots after 17 Dec: 19 Dec (video 19), 21 Dec (20), 23 Dec (21), 25 Dec (22), 27 Dec (23), 29 Dec (24) per their threads.
