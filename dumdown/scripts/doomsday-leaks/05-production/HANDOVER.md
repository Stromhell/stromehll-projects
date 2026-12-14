# HANDOVER: DumDown "Avengers Doomsday Leaks" (13-14 Dec 2026)

- **BOOKED** Thu 17 Dec 2026 21:00 UTC (2:30 AM IST 18 Dec), Zernio post 6b1f417730ae5e249845bf30 (DumDown key, YouTube account 6af588367c013269c7d19174). Title "Avengers Doomsday Leaks: Doom Has 4 Avengers?! (Funny Breakdown)", thumbnail A (thumb_A_4avengers_v1.jpg), category 24, public, not made for kids, pinned comment. Pushpam pre-approved upload if script + video each scored 8/10 (13 Dec 21:58 UTC).
- Next free DumDown slot: 19 Dec (weekday 21:00 UTC first choice, plan v4).
- Thread cmsg_01Lc5CubZ5khWkxFXSFZXKQ8QfWigmPv4YCUyTmNDra7bn.
- Upload file: DumDown_DoomsdayLeaks_FULL_v3.mp4 (7:12, 1080p 24 fps CFR, -14.6 LUFS, 7 s clean end screen), md5 d34db90247f7ad5197a0abd6562f6918. Rendered in the cloud /tmp; Drive token was expired on 13 Dec, so the render is NOT on Drive yet (copy is on Zernio media, URL in 06-launch/zernio_booked.json).
- Gate (system/stormi-gate/dumdown_gate_v1.py, files dumdown/gate/DL/): script 7.69 -> 8.51 (title too long) -> 8.68 PASS; video v1 7.18 (static hook, standing shots) -> v2 panel 7.55 -> v3 8.55 PASS with QA/lessons hard checks.
- Engine: 04-animation (README lists base branches + pipeline). shots_dl.js adds AUTO-ACT (gesture every ~2.6 s) and splits narration shots over 5 s into ~4 s angles.

## Lessons for the next DumDown video
- Open on an action beat in second 1 (walk-in, smash, fall, big stamp). The panel judges the first 10 s from stills.
- Characters must gesture all the time; reuse shots_dl.js AUTO-ACT.
- Title <= 70 chars or the gate hard-fails.
- whisper-check Chatterbox gag lines (3 of ~40 had dropped/swapped words).
- hala_throne plate is dark: lift with grade ['#6a4a40', .3, 'screen'].
- qa_auto cut-leak FAILs on gag wipes and same-set angle cuts, and shimmer on dense painted plates, are false positives.
- Don't start two qa_lean runs at once: vo_check (whisper) eats all CPU and both crawl.
