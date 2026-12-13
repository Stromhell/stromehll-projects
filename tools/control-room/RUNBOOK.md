# Control Room hourly refresh: runbook (v4, 11 Dec 2026)

Board: https://claude.ai/artifact/EbHs3wuQ4PB1FS5Y1BvvxN (collection `board`).
Code: repo branch `claude/project-thread-zvchox`, folder `tools/control-room/`.
State (scratch, may be wiped): `$ST=/tmp/claude-0/-home-user/a1f72d54-2212-5ebf-825e-2a6fb6998743/scratchpad/cr/state`.

Rules: never republish the page, never delete anything, never write to /mnt/project-files,
only build.py reads Zernio keys (never print them), post to the thread only if Pushpam must act,
end with no_reply_needed.

## 0. Recover after a reset (only if `$ST/dash.json` or the code is missing)
1. `cd /home/user/stromehll-projects && git fetch origin claude/project-thread-zvchox && git checkout claude/project-thread-zvchox`
2. ArtifactData `list` collection `board`, out_dir `$ST/../live` ; then
   `mkdir -p $ST && cp $ST/../live/board/{dash,cal2}.json $ST/` and write `$ST/versions.json`
   as `{"dash": <dash version>, "cal2": <cal2 version>}` from the list result.

## 1. Every hour
1. `list_threads` state blocked, limit 20. If the set of titles differs from `$ST/threads.json`,
   rewrite it with Python as `[{"title":..., "since": last_activity_at[:16]+"Z"}]` (back it up first as threads_v_<stamp>.json).
2. `cd /home/user/stromehll-projects/tools/control-room && timeout 200 python3 build.py $ST`
   Prints `same|CHANGED dash | same|CHANGED cal2`.
3. For each CHANGED doc: ArtifactData `batch`, op `set`, collection `board`, doc_id dash/cal2,
   file_path `$ST/out/<doc>.json`, if_version from `$ST/versions.json`.
   Then `python3 after_write.py $ST dash=<new ver> cal2=<new ver>` (only docs written).
   If nothing changed: `echo "- <DD Mon HH:MM> UTC: no change" >> $ST/LOG.md`.

## 2. Daily Stormi check (around 09:46 UTC)
Stormi (S) and Clips (C) rows are kept from the board copy (Stormi has no REST key here).
Zernio MCP `posts_list_posts` `{status:"scheduled",limit:1,fields:"_id"}` -> pagination.total;
compare with count of S rows in `$ST/cal2.json` with status booked and time > now.
If they differ, tell the calendar thread; do not guess rows.

## Notes (11 Dec 2026, page v3)
- Page source: `page-v3.html` here (publish only when Pushpam asks for UI changes).
- Channel B = Stromhell daily blocky-3D Shorts: Zernio account 6b00ba1efb1d2b8e73f2318a on the anime key; build.py maps it to B and marks
  titles containing "#short" as kind short. dash.now (Right now board), channels, stormiLines and rules are carried over from `$ST/dash.json`;
  change them with a small script like `dash_update_2026-12-11.py` (back up dash.json first).
- Stormi rows only change when someone fixes them: on 11 Dec, long dates from 10 Dec on were shifted +96 h (Gaza 10 Dec and Ethan Klein 12 Dec added),
  checked against Zernio up to 20 Dec. If Stormi longs move again, fix the S long rows in `$ST/cal2.json` the same way.
- 13 Dec: cheap way to catch Stormi reschedules in the daily check: Zernio posts_list_posts with status scheduled, sort_by scheduled-asc,
  fields title,scheduledFor and updated_since = last check time. Only changed posts come back. Match S long rows by title prefix,
  but watch for duplicate titles of older live posts (Secret Service has a 23 Nov live row): change only the future booked one.
