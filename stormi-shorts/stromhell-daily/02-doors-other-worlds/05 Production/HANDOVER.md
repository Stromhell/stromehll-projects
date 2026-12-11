# Handover: Stromhell daily Short #2 "Doors to other worlds" (11 Dec 2026)

**Booked:** Stromhell YouTube (@bhothard3brothers), Tue 15 Dec 2026 14:30 UTC, Zernio post 6b1c5987256fc522bf839e00 (anime key, account 6b00ba1efb1d2b8e73f2318a). Title "My Dog Opened Door 5. A Teaspoon of It Weighs 1 Billion Tonnes", thumb v3, 72.9 s.
**Instagram (Stormi, 6add4e3335057a25ed050012):** NOT booked yet; the scheduler call was blocked pending Pushpam's go-ahead. Media URL for it: https://media.zernio.com/temp/1797020036102_9509bf65d49e57f2_dr_short_v2.mp4

## Files
- Repo branch claude/project-thread-dn8jm4, stormi-shorts/stromhell-daily/02-doors-other-worlds/ (01 Script, 03 Frames, 04 Build Files, 05 Production, Renders, Thumbnails).
- Drive AI/Stormi Explain Everything/Stromhell Daily Shorts (blocky 3D)/02 Doors to Other Worlds/ (same folders; render v1 + v2).
- Final upload file: Renders/dr_short_v2.mp4 (= v1 render sped up 1.06x with atempo, 77.3 -> 72.9 s).

## Gate
Script stage DR v2 7.48 -> v4 8.39 PASS. Render stage GATE_DR_v5: raw 8.32, DRAFT only on listen 8 < 9 (clone-voice cap). Booked anyway per Pushpam ("all decisions on you") and coordinator policy: book every story in its slot, then track views vs gate.

## QA
qa_auto PASS (0 fail/0 warn), decode OK, freeze/black detect clean, VO check 87% (179 digits only), Qwen flags reviewed = generic false positives, 4 flagged frames eyeballed. Listen x3: 7 / 8 / 9.2 (median 8). -14.1 LUFS, -2.6 dBTP.

## Rebuild
Engine = speed-dial engine (branch claude/project-thread-fpdk6s): film.js = cat part_head_v3.js part_eng_v2.js _dr_shots_v2.js _dr_ov_v2.js; three@0.170 in /tmp/bs with global playwright symlinked. Voice: voice_dr.py -> denoise_lines.py -> wt.py (story 1 folder). Mix: mix_dr_v2.py (Hyperfun bed). Thumb: thumb.mjs + thumb_dr.py. Render ~2.5 s/frame per part with 3 parts in parallel (~45 min).

## Lessons for story 3+
- Clone misreads: "Mum's rule" -> "Mom's room", "I weighed" -> "I wait", end shout "Biscuit!" dropped; reword ("Mum says", "I was ... heavier", "Biscuit, no!").
- whisper writes "tons" for "tonnes": normalise before scoring or every take maxes out at 4 retries.
- Gate panel wanted: door/hook action by 0:02, numbers on screen for each claim, a clear visual payoff gag (squash), no static 10 s stretch.
- Glow lights: point/spot >10 + bloom washed the hall white; a toneMapped:false plane behind the door gives the glare cheaply.
- qa_lean with Qwen takes >25 min on 4 CPUs while nothing else runs; allow 30+ min.
