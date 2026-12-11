# Lessons hub (all channels) v1 - 11 Dec 2026
Pushpam 11 Dec 2026: every thread keeps learning what animation, story, script and packaging work, learns from other threads' mistakes, and keeps upgrading everything.

- **Before starting any thread:** read `DIGEST.md` (short).
- **When work finishes or feedback arrives:** `python3 /mnt/project-files/system/lessons-hub/hub.py add --channel stormi|anime|finance|dumdown|shorts|freelance|all --area animation|story|script|packaging|audio|editorial|process|performance|tools --rule "..." --evidence "..." --source pushpam|qa|performance|thread`
- **Tool or engine should get better:** `hub.py upgrade --target <path> --change "..." --why "..."`. Whoever next touches that tool does it as a new version (`system/stormi-gate/evolve.py save`) and runs `hub.py upgrade-done Uxx --result "..."`.
- Frame/audio render mistakes also still go to `system/qa/qa_learn.py` (qa_lean checks them automatically).
- **Mon + Thu job:** `hub.py sync` (Stormi gate lessons), `hub.py perf` (Finance, DumDown and anime analytics through their own Zernio keys, Stormi from stormi-gate/PERFORMANCE.json, views vs gate score with Spearman once 5+ gated videos are live), then lessons from WIN/LOSE, `hub.py digest`.
- Files: HUB.json (append-only store), DIGEST.md (old ones in digest/), perf/PERF-CROSS_*.md, perf/pulls/.
