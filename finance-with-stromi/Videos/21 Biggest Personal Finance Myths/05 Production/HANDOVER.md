# Handover: Finance 21, "The Biggest Myths in Personal Finance"

**Booked:** YouTube (Finance With Stromi), Wed 23 Dec 2026 16:00 UTC (9:30 PM IST). Zernio post 6b0fee3dd6e0a45fa9fe66b0, response in zernio_booked.json. OK'd by Pushpam 2 Dec 10:06 UTC ("okay to all").
**Next Finance slot:** 25 Dec 16:00 UTC or later (48 h rule; check check.py, siblings 16-20 book 13-21 Dec).

## Final files
- Full video: Drive AI/Finance with Stromi/Videos/21 Biggest Personal Finance Myths/Renders/Full/21-Myths-full_v2.mp4 (id 1jbv_a5aEMTSNHSH4aUb30qFwujtSvHkY, 15:09, 1080p24 CFR, -14 LUFS, peak -1.3 dBFS). v1 = same video, peak limiter not applied.
- Acts: Renders/Acts (act0 v1, act1 + act9 v3, the rest v2). Not in git (size).
- Thumbnail: Thumbnails/thumb_v1.jpg (in-house from a rendered frame; ElevenLabs image credits ran out 2 Dec).
- Launch kit: https://claude.ai/artifact/CNqqKZT294PrwoJriRtz7T (05 Production/launch-kit_v2.html)
- Description, tags, pinned comment: 05 Production/description_v1.txt, youtube-tags_v1.json, pinned-comment_v1.txt.

## How it was made
- Script 01 Script/shots21.py (54 shots, 13 acts), sources in 21-Myths-sources.md. Spine: Pip's first paycheck + Uncle Wendell's TEN RULES OF MONEY, each rule stamped IT DEPENDS, Stromi's "Your Wallet", ending "RULE 1: ASK WHY".
- Voice: Kokoro (04 Build Files/tts21.py), 8 voices. Mix: 03 Audio/mix21_*.py.
- Engine: video 15 engine + sets21.js / acts21_body.js (04 Build Files/build21_v1.tgz full, build21_v2.tgz changed files incl. _v1/_v2/_v3 act bodies). Canvas 1280x720, upscaled to 1080p in the combine.

## Lessons for the next Finance video
- Cameras 2 m or closer to a character cut heads/bodies at the frame edge. Keep about 3 m+ for two-shots, and hide characters who have no lines instead of leaving half a body at the edge.
- vault9, study and exchange14 sets read too dark: add a HemisphereLight (0.9-1.1) on top.
- Glowing "basic" panes wash out to pale yellow; use a canvas texture (fire door in doorGlow).
- Keep stamps and tags off faces: check every tag position against the character positions in a snap.
- qa_lean "audio jumps across the cut" flags were just VO pauses, false alarms. Add a peak limiter (alimiter 0.8) in the combine.
