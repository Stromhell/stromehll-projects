# TigerGraph Script 7, animation v3 (19 Dec 2026)

Full rethink after Pushpam's review of v2 (feedback/v2_review_pushpam_2026-12-19.md). Directed by the new
Animation Director (system/animation-director: rulebook, shot cards in director_v3/DIRECTION_script7_v3.md,
automatic checker director_check.js). Voice-over is unchanged from v2 (Kokoro af_heart, speed .76), film 4:07.

## What changed from v2
- Camera: every move goes to the object the voice names; push in to read, slow pull out for context, slow
  outward drift on every hold. No parked wide shots, no shake.
- One thing at a time: only the objects being talked about are on screen; earlier ones slide left and fade,
  and everything returns for a balanced recap at the end of each scene.
- Headlines appear word by word, paced to the spoken phrase. "AI" gets an accent and a pulse when spoken.
- No line or rail between scenes.
- 90% safe zone: framings are capped so the framed group keeps at least 6% margin.
- Explainer cards now use the same glass stroke, radius, glow and orange base line as the storyboard cards,
  sit under or beside their parent at the same width, with a 44 to 90 px gap.
- Scene 1: opens close on Neo4j inside a field of cards, pans to Amazon Neptune, slow pull out as TigerGraph
  rises and both link to it; camera drops to the headline, the cards become dim clutter behind the text;
  the AI infrastructure pill unmasks and pulses.
- Scene 2: new second slate "Before you shortlist anyone, find the answers to these questions" with 1 to 5.
- Scene 3: each question card alone, push, explainer slides in on the left, slow pull out to the pair.
- Scene 4: spoken question first; benchmark screen with bars growing under a slow pan; pull out on the
  stamp; lookup card centred under the screen.
- Scene 5: three phases (your data, chart with headline, chart plus hop chain), wide recap.
- Scene 6: each gauge takes the centre, explainer card under it, then steps aside; recap of all three.
- Scenes 7 to 20: same rules (see shot cards).

## Director gates
Final run on the rendered v3 (19 Dec 2026):
- director_check, step 0.5 s over 247.4 s: D1 safe zone 0, D2 overlap 2 (the SYNTHETIC TEST stamp over "All green", on purpose), D3 small text 0, D4 balance 26 warnings (text-left / panel-right layouts, text mass is not counted), D5 parked camera 0. v2 on the first checker: 192 safe-zone, 10 overlap, 21 parked.
- File: 1920x1080, 30 fps, 247.43 s, decodes clean; no scene-change spike above 0.25 (no pops, 20 chunk joins seamless).
- Audio: -14.2 LUFS integrated, peak -4.1 dBFS. Measured, not listened to.
- Whole rendered film read at 2 frames a second (14 sheets).

## Rebuild
python3 gen_film.py ; SUB=4 SHUT=.25 bash render_chunks.sh /abs/WORKDIR ; bash audio/mix_s7_v2.sh /abs/WORKDIR OUT.mp4
node ../director_v3/director_check.js /abs/film_v3/pages/film.html --step 0.5

## Known notes
- Neutral "Vendor A, B, C" chips are used in the shortlist slate (no brand implied as shortlisted).
- The SYNTHETIC TEST stamp lands over the "All green" label on purpose (the checker reports it as an overlap).
- Audio is measured, not listened to.
- Soft spots seen in the final read: exiting cards slide off the left edge for a few frames (by design: earlier card steps aside); "Small data" chip touches the left edge for about half a second near 0:55; the scene 3 recap headline is on screen only about 1.5 s.
