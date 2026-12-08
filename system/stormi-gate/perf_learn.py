#!/usr/bin/env python3
"""perf_learn.py v1 (8 Dec 2026) - Stormi Explain Everything performance feedback loop.
Pushpam 8 Dec: the method must keep evolving from his feedback, our QA findings AND how each video performs.

1. Pull: in a Claude session call mcp__Zernio__analytics_get_analytics platform=youtube
   account_id=6add4e45e997d795ad6dfc72 from_date=<60 days ago> limit=40 page=1..N and save each raw result to
   perf/pulls/zernio_yt_<date>_pN.json (Zernio gives views/likes/comments; its retentionCurve is empty for YouTube).
2. python3 perf_learn.py ingest perf/pulls/zernio_yt_<date>_p*.json     -> PERFORMANCE.json (snapshots appended, never replaced)
3. Retention from YouTube Studio (Pushpam's Chrome, Analytics > Engagement), when available:
   python3 perf_learn.py retention <ytId> --avp 41 --avd 182 --ctr 5.2 --hold30 64
4. python3 perf_learn.py report      -> perf/PERFORMANCE-REPORT_<date>.md : baseline, winners, losers, gate calibration
5. For every winner/loser/calibration miss in the report, write ONE lesson that applies to any future video:
   python3 gate_learn.py add --source performance --area packaging|hook|retention|topic|engagement|craft --rule "..." --evidence "..."
Long video = duration > 180 s and no #shorts. A video is judged only at >= 72 h live.
"""
import argparse, glob, json, os, statistics, sys, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, "PERFORMANCE.json")
GATES = os.path.join(HERE, "gates")
now = dt.datetime.now(dt.timezone.utc)

def load():
    return json.load(open(P)) if os.path.exists(P) else {"note": "Stormi long videos; snapshots appended per pull, never replaced", "videos": {}}

def save(d): json.dump(d, open(P, "w"), indent=1, ensure_ascii=False)

def posts_of(path):
    r = json.load(open(path))
    if isinstance(r, dict) and "result" in r and isinstance(r["result"], str): r = json.loads(r["result"])
    return r.get("posts", [])

def ingest(files):
    d = load(); n = 0
    for f in files:
        for p in posts_of(f):
            a = p.get("analytics", {}); title = p.get("content", "").split("\n")[0].strip()
            if a.get("videoDurationSeconds", 0) <= 180 or "#shorts" in p.get("content", "").lower()[:300]: continue
            yt = (p.get("platformPostUrl") or "").split("v=")[-1] or p["_id"]
            v = d["videos"].setdefault(yt, {"title": title, "publishedAt": p.get("publishedAt"), "zernioId": p.get("latePostId"),
                                             "duration": a.get("videoDurationSeconds"), "snapshots": [], "retention": []})
            v["title"] = title
            snap = {"at": a.get("lastUpdated") or now.isoformat(), "views": a.get("views", 0), "likes": a.get("likes", 0), "comments": a.get("comments", 0)}
            if not v["snapshots"] or v["snapshots"][-1]["at"] != snap["at"]: v["snapshots"].append(snap); n += 1
    save(d); print(f"{n} new snapshots, {len(d['videos'])} long videos tracked")

def age_h(v): return (now - dt.datetime.fromisoformat(v["publishedAt"].replace("Z", "+00:00"))).total_seconds() / 3600

def vpd(v):  # views per day since publish (latest snapshot)
    return v["snapshots"][-1]["views"] / max(age_h(v) / 24, 1)

def report():
    d = load(); vs = [(k, v) for k, v in d["videos"].items() if v["snapshots"] and age_h(v) >= 72]
    if not vs: print("nothing old enough"); return
    med = statistics.median(vpd(v) for _, v in vs)
    medv = statistics.median(v["snapshots"][-1]["views"] for _, v in vs)
    rows = sorted(vs, key=lambda kv: -vpd(kv[1]))
    L = [f"# Stormi long-video performance report {now:%Y-%m-%d %H:%M} UTC", "",
         f"Judged: {len(vs)} long videos live >= 72 h. Median views {medv:.0f}; median views/day {med:.1f}.",
         "Winner = views/day >= 1.5x median; loser = <= 0.5x median. Retention from YouTube Studio where entered.", "",
         "| tier | views | v/day | likes | comments | age d | dur | AVP% | title |", "|---|---|---|---|---|---|---|---|---|"]
    for k, v in rows:
        s = v["snapshots"][-1]; r = v["retention"][-1] if v.get("retention") else {}
        x = vpd(v); tier = "WIN" if x >= 1.5 * med else "LOSE" if x <= 0.5 * med else "mid"
        v["tier"] = tier
        L.append(f"| {tier} | {s['views']} | {x:.1f} | {s['likes']} | {s['comments']} | {age_h(v)/24:.0f} | {v['duration']}s | {r.get('avp','-')} | {v['title'][:70]} |")
    # gate calibration: compare gate prediction with real tier
    L += ["", "## Gate calibration (predicted vs real)"]
    cal = 0
    for g in sorted(glob.glob(os.path.join(GATES, "*", "GATE_*_v*.json"))):
        G = json.load(open(g)); yt = G.get("youtube_id")
        if not yt or yt not in d["videos"] or "tier" not in d["videos"][yt]: continue
        real = d["videos"][yt]["tier"]; pred = G.get("predicted_tier"); cal += 1
        miss = (pred == "WIN" and real == "LOSE") or (pred != "LOSE" and real == "LOSE" and G.get("score", 0) > 8)
        L.append(f"- {G['id']} v{G['version']}: gate {G['score']}/10 predicted {pred}, real {real}" + ("  **CALIBRATION MISS -> add a lesson + tighten the area that over-scored**" if miss else ""))
    if not cal: L.append("- no gated videos live yet (gate started 8 Dec 2026)")
    L += ["", "## Next step", "For each WIN and LOSE above, and each calibration miss, add one general lesson:",
          "`python3 gate_learn.py add --source performance --area <area> --rule \"...\" --evidence \"<title>, <views> at <age>\"`",
          "Then if 3+ new lessons since the gate's last version: `python3 evolve.py` (new gate version, never overwrite)."]
    save(d)
    out = os.path.join(HERE, "perf", f"PERFORMANCE-REPORT_{now:%Y-%m-%d}.md"); n = 1
    while os.path.exists(out): n += 1; out = os.path.join(HERE, "perf", f"PERFORMANCE-REPORT_{now:%Y-%m-%d}_v{n}.md")
    open(out, "w").write("\n".join(L) + "\n"); print(out)

def baseline():
    """Used by stormi_gate.py: top and bottom titles + median, for the simulation panel."""
    d = load(); vs = [v for v in d["videos"].values() if v["snapshots"] and age_h(v) >= 72]
    if not vs: return {}
    vs.sort(key=lambda v: -vpd(v))
    return {"median_views": statistics.median(v["snapshots"][-1]["views"] for v in vs),
            "median_vpd": round(statistics.median(vpd(v) for v in vs), 1),
            "top": [(v["title"], v["snapshots"][-1]["views"]) for v in vs[:5]],
            "bottom": [(v["title"], v["snapshots"][-1]["views"]) for v in vs[-5:]]}

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    i = sp.add_parser("ingest"); i.add_argument("files", nargs="+")
    r = sp.add_parser("retention"); r.add_argument("yt"); r.add_argument("--avp", type=float, help="average % viewed")
    r.add_argument("--avd", type=float, help="average view duration s"); r.add_argument("--ctr", type=float); r.add_argument("--hold30", type=float, help="% still watching at 0:30")
    sp.add_parser("report"); sp.add_parser("baseline")
    a = ap.parse_args()
    if a.cmd == "ingest": ingest(a.files)
    elif a.cmd == "report": report()
    elif a.cmd == "baseline": print(json.dumps(baseline(), indent=1, ensure_ascii=False))
    else:
        d = load(); v = d["videos"].get(a.yt)
        if not v: sys.exit("unknown video id; ingest first")
        v.setdefault("retention", []).append({"at": now.isoformat(), "avp": a.avp, "avd": a.avd, "ctr": a.ctr, "hold30": a.hold30}); save(d); print("ok")
