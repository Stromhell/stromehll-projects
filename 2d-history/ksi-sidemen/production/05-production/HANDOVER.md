# HANDOVER: Why KSI Really Left the Sidemen (Stormi, 2D, prefix KS)
BOOKED: YouTube Fri 4 Dec 2026 16:00 UTC (9:30 PM IST), Zernio post 6b0fcb4bba3f6c6f894e2cfe (stormiexplaineverything). Pushpam OK 2 Dec 05:39 UTC after review fixes.
Thumbnail KS_Thumbnail_v1.jpg (TWO STORIES, in-house; ElevenLabs sign-in expired). Description/chapters/tags: launch/KS_Title_Description_v3.txt. Launch kit v1 https://claude.ai/artifact/6nQcaFBnHo7ia5vW6kngqk ; storyboard https://claude.ai/artifact/SQdE3q5AkoxZWUzXogHNcK
- Source youtu.be/WAmEhvb1JpU (research only). 7 acts, 7:22, -14 LUFS, louder VO remix (production/remix.py), clean end card.
- Full video v2 (booked): project files 04 Renders/ksi-sidemen_full_v2.mp4 + Drive AI/Stormi Explain Everything/Why KSI Left the Sidemen (2D)/04 Renders. v1 kept.
- Repo 2d-history/ksi-sidemen on branch claude/project-thread-ssvgpv. Later longs +48 h: reschedule-done-v1.md. Next free Stormi long slot 25 Jan 2027.
Pushpam review (2 Dec) fixed in v2: editor sitting in air at 5:18 (proper chair); "KSI" said as "KS I" in 6 lines; repeated words in 2 lines.
Lessons:
- Chatterbox splits "K S I" respell at random: check every take with faster-whisper (small.en) that KSI is heard as one word, plus no repeated words: voice/retake/retake2.py does this automatically (up to 4 takes).
- TTS on CPU is slow (~15-30 min per 30-word line); run 2 workers max (OOM at 4).
- Agents' long crossfades double-expose characters; keep crossfades <= 0.12 s.
- Check every seated character has a chair under the hips.
