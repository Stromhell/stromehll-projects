# TigerGraph Script 5 v12 (29 Nov 2026)
From the 10 screenshot notes on v11 plus the sound note. Length 2:22 (was 2:43).
1. Long pauses in the first 30 s: rests between voice-over lines shortened across the film (vo/vo_v5.py, same voice clips); scene 1 retimed on the shorter clock.
2. 93%: sits on a navy disc inside the orange ring, so it no longer merges with the light ground (scene background itself is unchanged, to keep the reference look).
3. 0:37: the schema opens out of the graph circle as one clean iris; no fly-through, no tilt.
4. 0:54 and 1:04: no card morphs between scenes; each set of cards arrives once.
5. Chart panel ("One profile"): glides to the centre once the transaction cards are absorbed.
6. Magnifier: continuous small searching motion; exits up and right, clear of the caption.
7. 92% pause: shorter; first evidence card arrives sooner.
8. 3-step list: "Use them in order" white and larger; step 2 solid darker blue; earlier steps stay at full opacity.
9. Dashboard: one window only (the carried one and the real one share the same pixels; no cross-fade).
10. Music and SFX: new tech-style bed (audio/music_v2.py: filtered pad, muted pulse with echo, soft sub and kick) and effects (audio/sfx_v4.py: air whooshes, filtered ticks, low thumps, warm two-note confirms; no FM pops, chimes or beeps).
QA: decodes clean, -14.2 LUFS, no hard cuts above scene score 0.12. qa_auto cine flags (still camera share, 1:48 handoff) are by design.
Code: anim_v12, mix audio/mix_v12.sh (repo branch claude/project-thread-p52hoz).
