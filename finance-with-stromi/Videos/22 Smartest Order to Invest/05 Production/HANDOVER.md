# Handover: Finance 22, "The Smartest Order to Invest Your Money (Step-by-Step)"

**Booked:** YouTube (Finance With Stromi), Fri 25 Dec 2026 16:00 UTC (9:30 PM IST). Zernio post 6b14e16ac3a29546a56ddb51, response in zernio_booked.json. OK'd by Pushpam 6 Dec 04:13 UTC (yes to booking Finance 17, 18, 19, 22, 23, 24).
**Next Finance slot:** 27 Dec is video 23, 29 Dec video 24; next free after those is 31 Dec 16:00 UTC (48 h rule).

## Final files
- Full video: Drive AI/Finance with Stromi/Videos/22 Smartest Order to Invest/Renders/22-Order-full_v1.mp4 (id 1LWQuiFQhk10CuAvXvXGhxIEWjWrheyVW, 12:05, 1080p24 CFR, -14 LUFS, true peak -1.2 dBTP). Uses mix22_v1.
- Acts: Renders/Acts (act3 v1, act9 v3, the rest v2). Not in git (size).
- Thumbnail: Thumbnails/thumb_v1.jpg (in-house from a rendered S03 frame; ElevenLabs credits low).
- Launch kit: https://claude.ai/artifact/8BVMEsFRMeRu7aiWxWbY69 (05 Production/launch-kit_v1.html). Storyboard https://claude.ai/artifact/DK76atNZ6tiVVTkkrEsCam.
- Description, tags, pinned comment: description_v1.txt, youtube-tags_v1.json, pinned-comment_v1.txt.

## How it was made
- Script 01 Script/22-Order-script-v1.py (40 shots S01-S40, 10 acts), sources 22-Order-sources.md. Spine "The Jar Stairs": Pip's $2,000 bonus, Mabel's 8 jars on a staircase (cushion, match, kill debt, safety net, HSA, IRA, 401(k), taxable), 2027 IRS limits.
- Engine: video 21 build (build21_v1.tgz + v2.tgz) + 04 Build Files/build22_v2.tgz (sets22.js, acts22_body.js with _v1.._v7 history, mix22, combine22.sh).

## Lessons for the next Finance video
- apartment14 stair corner showed a black gap at the right: flat22 now adds a right wall + back wall at x 3.7.
- Characters at z ~2.5 in trading21 sit behind the monitors; put them at z 3.3+. Bank jars over scale 2 dwarf the teller.
- qa_lean "audio jumps across the cut" flags were VO starting after quiet pauses; a louder music bed (mix v2) barely helped and raised peaks, so v1 was kept.
- Booking: Tools/zernio.sh POST /media/presign {filename, contentType} -> PUT file -> POST /posts (body in scratch post22.json shape, same as video 21).
