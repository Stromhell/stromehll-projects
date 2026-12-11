# Stromhell daily Short 5: "I Jumped Through the Earth for £1,000,000 😳"
Gate id HL5. Booked 11 Dec 2026 (UTC).
- YouTube Stromhell (@bhothard3brothers, Zernio acc 6b00ba1efb1d2b8e73f2318a): post 6b1c76dc10b61eb080d929c4, Fri 18 Dec 2026 14:30 UTC. Thumb hl_thumb_v2.jpg, first comment "Day 3 and he STILL won't pay...".
- Instagram stormiexplaineverything (acc 6add4e3335057a25ed050012): post 6b1c76ed3eea02f151056cab, 18 Dec 14:29 UTC (same Zernio media URL).
- Upload file: Renders/hl_reel_v2.mp4 (64.9 s, 30 fps, -15.0 LUFS, -1.7 dBTP). Drive: AI/Stormi Explain Everything/Stromhell Daily Shorts (blocky 3D)/05 Through the Earth/Renders.
- Story: billionaire drills a hole through the Earth, pays £1M only if you LAND on the other side; fall 35 km crust, 2,900 km core, centre weightless, 38 min to New Zealand, nobody grabs you, you oscillate every 76 min forever: "he still won't pay, I never landed". No sibling, no dial (v1 failed G02 as the 3rd magic-object kid story).
- Gate: script v1 7.03 (G01/G02 fail), v2 7.27, v3 PASS 8.41. Render v4 raw 8.34, DRAFT on listen 8 (clone voice cap); booked by the coordinator's standing call. Track views vs gate.
- QA: overlap scan every 0.25 s = 0 (chars vs chars, cheque, boat hull); qa_auto shimmer flags = speed lines + scrolling tunnel walls (consecutive crops clean, H34); VO 0 missing lines; listen 8 (crisp SFX added from its note).
- Build: /tmp/hl/b = part_head_v3 + part_eng_v2 (speed-dial engine) + _hl_shots_v2.js + _hl_ov_v2.js + _qa.js. Voice pushpam-voice clone (script v3), denoised, timing via voice/timing.py (script words carry captions, whisper gives times). Music Run Amok (Kevin MacLeod, CC BY).
- Lessons: captions built from whisper words show mishearings ("ran" for "Red"): take caption words from the script, times from whisper. Inside a tunnel, put the camera inside the radius at chest height with a wide FOV (76) or the character fills the frame; emissive walls + bloom wash characters white: keep emissive <=0.85 and bloom threshold ~0.88. npm playwright in a fresh folder mismatches the preinstalled browser: symlink the global playwright.
- Next story: new thread, read this + lessons-hub DIGEST.
