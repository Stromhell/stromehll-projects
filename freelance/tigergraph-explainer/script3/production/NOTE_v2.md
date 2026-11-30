# TigerGraph Script 3 animated video, v2 (30 Nov / 1 Dec 2026)

File: renders/TigerGraph_Script3_v2.mp4, 2:58, 1920x1080, 30 fps, about -14 LUFS.
Made from Pushpam's v1 review (feedback/v1_review_pushpam_2026-11-30.md) and his four camera reference clips.

## What changed from v1
- **Active camera in every station** (lib3.js `camPath`): pushes in on each new card, follows the connecting line to the next card, then
  pulls back slowly to the whole layout. The background network counter-moves a little for a dolly feel. Camera shake on drops (`shake`).
- 0:05 bars, then the alert tile, then pull back as the rollback card arrives. 0:12 push on the card, drift onto the 92%, slow pull back.
- Black box enters from the left, glass box from the right; push into the glass box and across it as each word lights.
- Trail panel: starts close on the rollback card, follows the line down, passes each row, full slate when step 1 lights.
- Steps 1 to 5: in on each new card and along each line; shake when the config card lands; pull back on "20 minutes";
  step 3 ends on the DB cluster and its three cards; full scene when the policy card docks; step 5 in on Refunds, back to the gap card,
  full at the human check.
- Approve station: card centred first, makes room for the calendar, opens to the full layout with the audit window.
- Vector vs graph: "Vector search" / "Graph search" labels large and bold; chunks drop with shake; nodes drop into the graph panel.
- Guardrails: starts close on the three policy cards, pulls back up the rail to the guardrail card. Shake when the action is refused.
- Checklist sits on the frame's centre line, same line as the logo. End slate has a slow slight push.
- Voice-over slower everywhere (Kokoro af_heart speed 0.84, was 0.92). Magnifier at half speed.
- Sound effects rebuilt (audio/sfx_v7.py): no pitched chirps, arpeggios or sparkles; dry clicks, relay ticks, air sweeps, sub thumps,
  one flat status beep. Music unchanged.

## Checks done
- Hard-cut scan: none. Black frames: none. Frame 1 clean. All 12 hand-offs read by eye. Fast pans slowed after the first render
  (0:05 and the pull back at 0:38). qa_lean run: the two long still-camera stretches it flagged got a slow drift.
- Loudness -14.1 LUFS. Audio measured, not listened to by a person.
