#!/usr/bin/env python3
"""hub.py v1.2 (17 Dec 2026: gate pairs same-channel only, Spearman per channel+format; v1 11 Dec) - cross-channel lessons hub for every thread on every channel.
Pushpam 11 Dec 2026 20:06 UTC: "keep learning what type of animations, story, script work, what gets [views], keep evolving
and learning from mistakes from each other threads and keep upgrading everything".

EVERY THREAD
  start:   read /mnt/project-files/system/lessons-hub/DIGEST.md (short, ~2 min) before scripting/building.
  finish:  python3 /mnt/project-files/system/lessons-hub/hub.py add --channel stormi --area animation \
             --rule "general rule any thread can apply" --evidence "video, what happened, numbers" --source pushpam|qa|performance|thread
           (add one line per real lesson: a fix Pushpam asked for, a mistake QA caught, a trick that worked, a flop.)
  tool to improve?  python3 hub.py upgrade --target "path/to/tool_or_engine" --change "what to build/change" --why "lesson ids / video"
           whoever next touches that tool does it (new version via system/stormi-gate/evolve.py), then:
           python3 hub.py upgrade-done U03 --result "path_vN, what changed"
CHANNELS: stormi, anime, finance, dumdown, shorts (Stromhell/Stormi Shorts), freelance, all
AREAS:    animation, story, script, packaging, audio, editorial, process, performance, tools
JOBS (scheduled Mon + Thu): hub.py perf (pulls Finance/DumDown/anime analytics with their own Zernio keys, reads Stormi from
  stormi-gate/PERFORMANCE.json, joins gate scores) ; hub.py sync (imports Stormi gate lessons) ; hub.py digest.
Append-only: lessons/upgrades are retired, never deleted. Old digests are kept in digest/.
Render/frame mistakes still ALSO go to system/qa/qa_learn.py (qa_lean checks them on every render automatically).
"""
import argparse, glob, json, os, re, statistics, subprocess, sys, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, "HUB.json"); PF = "/mnt/project-files"
CH = ["stormi", "anime", "finance", "dumdown", "shorts", "freelance", "all"]
AREAS = ["animation", "story", "script", "packaging", "audio", "editorial", "process", "performance", "tools"]
KEYS = {"anime": f"{PF}/secrets/stormi-knows-anime-zernio.env", "finance": f"{PF}/finance-with-stromi/.secrets/zernio.env",
        "dumdown": f"{PF}/dumdown/.secrets/zernio.env"}
now = dt.datetime.now(dt.timezone.utc); stamp = now.strftime("%Y-%m-%d %H:%M UTC")

def load(): return json.load(open(P)) if os.path.exists(P) else {"note": "append-only", "lessons": [], "upgrades": [], "perf": {}}
def save(d): json.dump(d, open(P, "w"), indent=1, ensure_ascii=False)
def nid(xs, p): return f"{p}{max([int(x['id'][len(p):]) for x in xs if x['id'].startswith(p)] or [0]) + 1:02d}"

def add(d, channel, area, rule, evidence, source, frm=None, ref=None):
    if ref and any(l.get("ref") == ref for l in d["lessons"]): return None
    l = {"id": nid(d["lessons"], "H"), "channels": channel.split(","), "area": area, "rule": rule, "evidence": evidence,
         "source": source, "from": frm or "", "added": stamp}
    if ref: l["ref"] = ref
    d["lessons"].append(l); return l["id"]

def sync(d):  # import lessons other stores already hold (no duplicates)
    n = 0; g = f"{PF}/system/stormi-gate/GATE-LESSONS.json"
    if os.path.exists(g):
        amap = {"craft": "animation", "hook": "script", "retention": "story", "engagement": "packaging", "topic": "story"}
        for l in json.load(open(g))["lessons"]:
            if not l.get("active", True): continue
            a = amap.get(l["area"], l["area"]); a = "audio" if "audio" in l["rule"].lower() or "voice" in l["rule"].lower() else a
            if add(d, "stormi", a if a in AREAS else "process", l["rule"], l["evidence"], l["source"], "Stormi gate", "stormi-gate:" + l["id"]): n += 1
    return n

def pull(ch):
    env = {}
    for ln in open(KEYS[ch]):
        if "=" in ln and not ln.startswith("#"): k, v = ln.strip().split("=", 1); env[k] = v.strip().strip('"')
    posts, page = [], 1
    while True:
        url = f"https://zernio.com/api/v1/analytics?platform=youtube&fromDate={(now - dt.timedelta(days=90)):%Y-%m-%d}&limit=50&page={page}"
        r = subprocess.run(["curl", "-sS", url, "-H", f"Authorization: Bearer {env['ZERNIO_API_KEY']}"], capture_output=True, text=True)
        j = json.loads(r.stdout); posts += j.get("posts", [])
        if page >= j.get("pagination", {}).get("pages", 1): break
        page += 1
    os.makedirs(os.path.join(HERE, "perf", "pulls"), exist_ok=True)
    json.dump({"posts": posts}, open(os.path.join(HERE, "perf", "pulls", f"{ch}_{now:%Y-%m-%d_%H%M}.json"), "w"))
    return posts

def rows_from(posts):
    out = []
    for p in posts:
        a = p.get("analytics", {}); c = p.get("content", ""); t = c.split("\n")[0].strip()
        if not p.get("publishedAt"): continue
        age = (now - dt.datetime.fromisoformat(p["publishedAt"].replace("Z", "+00:00"))).total_seconds() / 86400
        kind = "short" if (a.get("videoDurationSeconds") or 0) <= 180 or "#shorts" in c.lower()[:300] else "long"
        out.append({"title": t, "kind": kind, "views": a.get("views", 0), "age_d": round(age, 1),
                    "vpd": round(a.get("views", 0) / max(age, 1), 1), "yt": (p.get("platformPostUrl") or "").split("v=")[-1]})
    return out

def gate_scores():
    g = {}
    for f in glob.glob(f"{PF}/system/stormi-gate/gates/*/GATE_*_v*.json"):
        j = json.load(open(f)); g[(j.get("title") or "").lower()] = (j.get("raw_score"), j.get("verdict"), j.get("id"), "stormi")
        if j.get("youtube_id"): g[j["youtube_id"]] = g[(j.get("title") or "").lower()]
    for f in glob.glob(f"{PF}/manga-comics-channel/Videos/*/06 Launch/GATE_*_v*.json"):
        j = json.load(open(f))
        if isinstance(j, dict) and j.get("total") is not None:
            for k in ("title", "youtube_id"):
                if j.get(k): g[str(j[k]).lower() if k == "title" else j[k]] = (round(j["total"] / 10, 2), j.get("result"), j.get("id"), "anime")
    return g

def perf(d):
    G = gate_scores(); rep = [f"# Cross-channel performance vs gate score ({stamp})", "",
                              "Judged = live 3+ days. WIN = views/day >= 1.5x that channel+format median; LOSE <= 0.5x.", ""]
    st = f"{PF}/system/stormi-gate/PERFORMANCE.json"
    data = {}
    if os.path.exists(st):
        for k, v in json.load(open(st))["videos"].items():
            s = v["snapshots"][-1]; age = (now - dt.datetime.fromisoformat(v["publishedAt"].replace("Z", "+00:00"))).total_seconds() / 86400
            data.setdefault("stormi", []).append({"title": v["title"], "kind": "long", "views": s["views"], "age_d": round(age, 1),
                                                  "vpd": round(s["views"] / max(age, 1), 1), "yt": k})
    for ch in KEYS:
        try: data[ch] = rows_from(pull(ch))
        except Exception as e: rep.append(f"- {ch}: pull failed ({e})")
    pairs = []
    for ch, rows in data.items():
        for kind in ("long", "short"):
            rs = [r for r in rows if r["kind"] == kind and r["age_d"] >= 3]
            if not rs: continue
            med = statistics.median(r["vpd"] for r in rs) or 0.1
            rs.sort(key=lambda r: -r["vpd"])
            rep += [f"## {ch} {kind}s: {len(rs)} judged, median {statistics.median(r['views'] for r in rs):.0f} views ({med}/day)",
                    "| tier | views | v/day | gate /10 | title |", "|---|---|---|---|---|"]
            for r in rs:  # pair EVERY judged gated video, not only the rows shown (was top-6/bottom-4 only = winners bias)
                gs = G.get(r["yt"]) or G.get(r["title"].lower())
                # v1.2 (17 Dec): only pair a gate with its own channel (anime key also returns old Stormi Shorts, which matched Stormi gates)
                if gs and gs[0] is not None and gs[3] == ch: pairs.append((gs[0], r["vpd"] / med, ch, r["title"], kind))
            for r in rs[:6] + (rs[-4:] if len(rs) > 10 else []):
                tier = "WIN" if r["vpd"] >= 1.5 * med else "LOSE" if r["vpd"] <= 0.5 * med else "mid"
                gs = G.get(r["yt"]) or G.get(r["title"].lower())
                rep.append(f"| {tier} | {r['views']} | {r['vpd']} | {gs[0] if gs and gs[3] == ch else '-'} | {r['title'][:70]} |")
            d["perf"].setdefault(ch, {})[kind] = {"at": stamp, "judged": len(rs), "median_vpd": med,
                                                   "top": [r["title"] for r in rs[:3]], "bottom": [r["title"] for r in rs[-3:]]}
            rep.append("")
    rep += ["## Gate score vs real views (all channels)"]
    def rho_line(ps, label):
        spread = (max(p[0] for p in ps) - min(p[0] for p in ps)) if ps else 0
        if len(ps) < 5: return f"- {label}: {len(ps)} gated videos live; correlation starts at 5."
        if spread < 0.5: return f"- {label}: {len(ps)} gated videos, scores span only {spread:.1f}: no correlation possible (log draft/mid scores too)."
        xs = sorted(range(len(ps)), key=lambda i: ps[i][0]); ys = sorted(range(len(ps)), key=lambda i: ps[i][1])
        rx = {i: r for r, i in enumerate(xs)}; ry = {i: r for r, i in enumerate(ys)}; n = len(ps)
        rho = 1 - 6 * sum((rx[i] - ry[i]) ** 2 for i in range(n)) / (n * (n * n - 1))
        return f"- {label}: Spearman rho = {rho:.2f} over {n} (1 = gate predicts views, 0 = no link; under 0.3 = recalibrate)."
    rep.append(rho_line(pairs, "all"))
    for key in sorted({(p[2], p[4]) for p in pairs}):  # per channel+format: longs and Shorts have different medians
        rep.append(rho_line([p for p in pairs if (p[2], p[4]) == key], f"{key[0]} {key[1]}s"))
    rep += [f"- {c} {k}: gate {g} -> {v:.1f}x median, {t[:60]}" for g, v, c, t, k in pairs]
    rep += ["", "## Next", "Each WIN/LOSE and each gate miss -> `hub.py add --source performance ...`; a tool that should change -> `hub.py upgrade ...`."]
    os.makedirs(os.path.join(HERE, "perf"), exist_ok=True)
    out = os.path.join(HERE, "perf", f"PERF-CROSS_{now:%Y-%m-%d_%H%M}.md"); open(out, "w").write("\n".join(rep) + "\n"); return out

def digest(d):
    os.makedirs(os.path.join(HERE, "digest"), exist_ok=True); live = os.path.join(HERE, "DIGEST.md")
    if os.path.exists(live):
        arch = os.path.join(HERE, "digest", f"DIGEST_{dt.datetime.fromtimestamp(os.path.getmtime(live)):%Y-%m-%d_%H%M}.md")
        if not os.path.exists(arch): open(arch, "w").write(open(live).read())
    act = [l for l in d["lessons"] if l.get("active", True)]
    try: nfb = len([l for l in json.load(open(f"{PF}/system/qa/FEEDBACK-LESSONS.json"))["lessons"] if l.get("active", True)])
    except Exception: nfb = "?"
    L = [f"# Lessons digest - read before you start (all channels, {stamp})", "",
         "Add a lesson when you finish or when feedback arrives: `python3 /mnt/project-files/system/lessons-hub/hub.py add --channel <ch> --area <area> --rule \"...\" --evidence \"...\" --source pushpam|qa|performance|thread`",
         "Tool/engine should improve: `hub.py upgrade --target <path> --change \"...\" --why \"...\"`; if you touch that tool, do it (new version) and `hub.py upgrade-done Uxx --result \"...\"`.",
         f"Frame/audio render mistakes: {nfb} lessons in system/qa/FEEDBACK-LESSONS.md, checked automatically by qa_lean (add with qa_learn.py). Channel gates: Stormi stormi-gate (>8/10), anime QUALITY-GATE (>=85/100).", ""]
    for a in AREAS:
        xs = [l for l in act if l["area"] == a]
        if not xs: continue
        L.append(f"## {a.capitalize()} ({len(xs)})")
        L += [f"- [{'/'.join(l['channels'])}] {l['rule']} ({l['id']})" for l in xs[-12:]]
        L.append("")
    op = [u for u in d["upgrades"] if u["status"] == "open"]
    L.append(f"## Open upgrades ({len(op)}) - do it if you touch the target")
    L += [f"- {u['id']} {u['target']}: {u['change']} (why: {u['why']})" for u in op] or ["- none"]
    L += ["", "## What gets views right now (latest pull)"]
    for ch, kinds in d["perf"].items():
        for k, v in kinds.items():
            L.append(f"- {ch} {k}s ({v['judged']} judged, median {v['median_vpd']}/day): top {' | '.join(t[:45] for t in v['top'])}; bottom {' | '.join(t[:45] for t in v['bottom'])}")
    open(live, "w").write("\n".join(L) + "\n"); return live

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    a = sp.add_parser("add"); a.add_argument("--channel", required=True); a.add_argument("--area", required=True, choices=AREAS)
    a.add_argument("--rule", required=True); a.add_argument("--evidence", required=True)
    a.add_argument("--source", default="thread", choices=["pushpam", "qa", "performance", "thread"]); a.add_argument("--from", dest="frm")
    u = sp.add_parser("upgrade"); u.add_argument("--target", required=True); u.add_argument("--change", required=True); u.add_argument("--why", required=True)
    ud = sp.add_parser("upgrade-done"); ud.add_argument("id"); ud.add_argument("--result", required=True)
    r = sp.add_parser("retire"); r.add_argument("id"); r.add_argument("--why", required=True)
    for c in ("sync", "perf", "digest", "list"): sp.add_parser(c)
    x = ap.parse_args(); d = load()
    if x.cmd == "add":
        bad = [c for c in x.channel.split(",") if c not in CH]
        if bad: sys.exit(f"unknown channel {bad}; use {CH}")
        print("added", add(d, x.channel, x.area, x.rule, x.evidence, x.source, x.frm))
    elif x.cmd == "upgrade":
        i = nid(d["upgrades"], "U"); d["upgrades"].append({"id": i, "target": x.target, "change": x.change, "why": x.why, "status": "open", "added": stamp}); print("added", i)
    elif x.cmd == "upgrade-done":
        u = next(u for u in d["upgrades"] if u["id"] == x.id); u.update(status="done", result=x.result, done=stamp); print("done")
    elif x.cmd == "retire":
        l = next(l for l in d["lessons"] if l["id"] == x.id); l.update(active=False, retired_why=x.why); print("retired")
    elif x.cmd == "sync": print(sync(d), "imported")
    elif x.cmd == "perf": print(perf(d))
    elif x.cmd == "digest": print(digest(d))
    else: [print(l["id"], l["channels"], l["area"], l["rule"][:100]) for l in d["lessons"] if l.get("active", True)]
    save(d)
    if x.cmd in ("add", "upgrade", "upgrade-done", "retire", "sync"): digest(d)
