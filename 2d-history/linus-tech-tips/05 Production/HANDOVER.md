# Handover: Linus Tech Tips "Trust Me, Bro" (LT, Stormi 2D)

BOOKED: YouTube Wed 2 Dec 2026 16:00 UTC (9:30 PM IST), Zernio post 6b0faf9897c769c719498bb0 (stormiexplaineverything). Pushpam OK ("Okay") 2 Dec 05:39 UTC.
Title: "Why Fans Are Leaving Linus Tech Tips". Thumbnail LT_Thumbnail_v1.jpg (TRUST ME BRO, in-house; ElevenLabs connector needed permissions). Description, chapters, tags in launch/LT_Title_Description_v2.txt.

- Source: youtu.be/cMnWOJSMPNw (research only). 7 acts, 5:58, -14 LUFS, louder VO remix (production/remix.py), last ~4.5 s clean end card.
- Full video: Drive AI/Stormi Explain Everything/Linus Tech Tips Trust Me Bro (2D)/04 Renders/linus-tech-tips_full_v1.mp4 (id 1pkxH2uny-8UwKp3gQzm6dbPgKdo-Mbvz) + 720p preview.
- Launch kit https://claude.ai/artifact/R5RqzCEctdKEjxcdLW8Mh9 ; storyboard https://claude.ai/artifact/22Y7hxzrUoiSFY8MtZZiJ1
- Repo: 2d-history/linus-tech-tips on branch claude/project-thread-fho1em (acts load whatnot + jd kits via ../../../../). No reels made.
- Other longs moved +48 h (SS 4 Dec ... Micromax 21 Jan): see reschedule-done-v1.md. Next free Stormi long slot 23 Jan 2027. Shorts re-link: 2-hourly job.

Lessons:
- Container goes idle and resets if the turn ends while nohup jobs run: keep run_in_background waits / Monitor armed (lost ~20 h twice).
- Invented numbers sneak into act code (auction price): read every on-screen figure against the script.
- voice_qa.py crashes on a stem with no long pauses (np.concatenate of empty list); transcribe with faster-whisper instead.
- QA left: camera still ~5 s on the law-office shot (3:33), two darker shots (0:18, 3:39); cut-leak flag at 4:21 is a false positive (same backdrop).
