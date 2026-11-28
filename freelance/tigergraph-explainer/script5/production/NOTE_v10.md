# TigerGraph Script 5 v10 (28 Nov 2026)

Built from "TigerGraph v9 Detailed Motion Design Feedback" (script5/feedback/). Same script, voice-over and timing as v9 (2:43.3).

## What changed from v9
- **Camera path, no sideways slides.** v9 moved 6 times left-to-right. v10 uses: 5 fly-throughs (through the MERGE button ring, into the
  graph demo, through the shared-identifier node, through the magnifier lens, through the 90% ring), 3 pull-backs, 2 orbits round a
  corner (the next scene is a wall turned 38 degrees) and 3 crane-down moves (1:05, 1:51, 2:05, top to bottom as asked).
  Map: `DIRS` in anim_v10/film.js.
- **One background for the whole film.** Three full-film colour plates (dark, light, blue) that drift all the time and are never
  swapped; a colour change is one plate arriving over the other from a point (the lens, the ring, the crane direction).
  This removes the brightness jumps at 0:22, 0:54, 0:56 and 1:28 (in v9 two copies of the same ground overlapped for a moment).
- **Redrawn graph pattern.** Nine clusters round the edge of the frame, centre left clear, hub with ring + satellites, three line
  weights, two orange accent hubs, slow breathing. Replaces the random 54-node net.
- **Scene 1:** each record card has a connector to the score ring; the MERGE colour is a slower travelling fill; the identity discs
  are round with a round glow (v9 tweened px to % radius, which left them square).
- **0:35:** the demo no longer shows before the camera dives (the next scene now appears only during the dive).
- **1:27 to 1:37:** a magnifier comes over the chart and parks on the peak; the camera goes through its lens into the 92% card.
  In the 92% scene the magnifier now comes in over the front of the card, after the card has landed.
- **2:30:** checklist to dashboard is a pull-back; the dashboard grows out of the graph thumbnail in one move (no jump).
- **2:38:** fly through the 90% ring into the end card; the ring becomes the horizon line.

## Not done / limits
- Hand-offs are still object carries (one object travels and becomes the next), not full bespoke morphs of every field named in the
  review (for example score ticks turning into workflow steps).
- Orbits are a turn round a corner between two scenes, not a continuous orbit inside a scene.

## Build
`cd anim_v10 && python3 gen_film.py && bash render_chunks.sh ../renders/v10_work && bash ../audio/mix_v10.sh ../renders/v10_work OUT.mp4`
