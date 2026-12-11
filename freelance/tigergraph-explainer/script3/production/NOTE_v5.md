# TigerGraph Script 3 - v5 (11 Dec 2026)

Three content fixes from the client's review of v4 (feedback/v4_client_feedback_2026-12-10.md). Voice, timing and camera are the same as v4.

1. 1:43-1:55 approval and six-month replay: both cards now show the same labelled evidence trail as steps 1-5 (Alert, Payments API, DB cluster, Change #4471, Checkout, Refunds, 12 premium accounts), with the policy check (rollback-001) and the open Refunds question ("? not confirmed"). "Rollback approved" is no longer in the reviewer note; it appears on the button after the click.
2. 2:03-2:07 and 2:11-2:21 graphs: DEPENDS_ON is now on Payments API -> DB cluster (RUNS_ON removed). Alert -> Payments API has no label.
3. 2:22-2:31 guardrails: retention-007 is a fourth policy on the graph; when the block reason appears it lights up orange and its line runs up the rail to the blocked delete action.

Build: anim_v5 (lib3.js miniTrail labels, scenes sc07-sc10), chunks 8-12 re-rendered, audio/mix_v5.sh. vo_track_v2.wav was gone from project files, so it was rebuilt from the saved clips + beats_v2.json (audio matches v4 exactly for the first 90 s); pass VO=path to mix_v5.sh.
Checks: 2:58.3, 5350 frames, 0 hard cuts, chunk joins smooth, -14.1 LUFS, decodes clean. Audio measured, not listened to.
