#!/usr/bin/env python3
"""gate_learn.py v1 (8 Dec 2026) - lessons for the Stormi viral/engagement gate.
Three sources feed it (Pushpam 8 Dec: "keep evolving from my feedback, your findings and how videos perform"):
  pushpam      - his review notes about story, packaging, pacing (render/visual notes go to system/qa/qa_learn.py as before)
  qa           - our own QA findings that should change how videos are MADE, not just checked
  performance  - perf_learn.py report: winners, losers, gate calibration misses
Every active lesson is printed into each SIM brief; the simulation panel must say for each one: met / not met.
A 'not met' lesson = hard fail (draft) until fixed. The file is only ever appended to (retire, never delete).
  python3 gate_learn.py add --source performance --area packaging --rule "..." --evidence "..."
  python3 gate_learn.py retire G03 --why "..."      python3 gate_learn.py list
"""
import argparse, json, os, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, "GATE-LESSONS.json")
AREAS = ["packaging", "hook", "retention", "engagement", "topic", "craft", "editorial"]
def load(): return json.load(open(P)) if os.path.exists(P) else {"note": "append-only; retire instead of delete", "lessons": []}
def save(d):
    json.dump(d, open(P, "w"), indent=1, ensure_ascii=False)
    L = ["# Stormi gate lessons (generated from GATE-LESSONS.json; add with gate_learn.py)", "",
         "| id | source | area | rule | evidence | added |", "|---|---|---|---|---|---|"]
    L += [f"| {l['id']}{'' if l.get('active', True) else ' (retired)'} | {l['source']} | {l['area']} | {l['rule']} | {l['evidence']} | {l['added']} |" for l in d["lessons"]]
    open(os.path.join(HERE, "GATE-LESSONS.md"), "w").write("\n".join(L) + "\n")
def active(): return [l for l in load()["lessons"] if l.get("active", True)]
if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    a = sp.add_parser("add"); a.add_argument("--source", required=True, choices=["pushpam", "qa", "performance"])
    a.add_argument("--area", required=True, choices=AREAS); a.add_argument("--rule", required=True); a.add_argument("--evidence", required=True)
    r = sp.add_parser("retire"); r.add_argument("id"); r.add_argument("--why", required=True); sp.add_parser("list")
    x = ap.parse_args(); d = load()
    if x.cmd == "add":
        n = max([int(l["id"][1:]) for l in d["lessons"]] or [0]) + 1
        d["lessons"].append({"id": f"G{n:02d}", "source": x.source, "area": x.area, "rule": x.rule, "evidence": x.evidence,
                             "added": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")}); save(d); print(f"added G{n:02d}")
    elif x.cmd == "retire":
        l = next(l for l in d["lessons"] if l["id"] == x.id); l["active"] = False; l["retired_why"] = x.why; save(d); print("retired")
    else:
        save(d); [print(l["id"], l["source"], l["area"], l["rule"]) for l in active()]
