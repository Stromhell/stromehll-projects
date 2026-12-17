#!/usr/bin/env python3
"""stormi_gate.py v1 (8 Dec 2026) - Stormi Explain Everything viral + engagement gate.
Pushpam 8 Dec 2026 17:59 UTC: "run small simulation ... video need to score more than 8 to go live".
Rule: a long video (and its Shorts) is booked/posted ONLY if its latest gate score is MORE THAN 8.0 / 10.
8.0 or less, or any hard fail = DRAFT (not booked) until fixed and re-scored as a new version. See STORMI-VIRAL-GATE-v1.md.

  1) python3 stormi_gate.py brief --id GZ --title "..." --thumb THUMB.jpg --script SCRIPT.md [--duration 583] [--format long|short]
       -> gates/GZ/SIM-BRIEF_GZ_vN.md + gates/GZ/sim_GZ_vN.json (evidence template to fill)
  2) Run the simulation panel in a FRESH agent (Opus 5.5 low) that gets ONLY the brief, thumbnail, script and the
     qa_lean shot sheets, never the production chat (so it is not anchored on our effort). It fills sim_GZ_vN.json.
  3) python3 stormi_gate.py score --evidence gates/GZ/sim_GZ_vN.json   -> GATE_GZ_vN.json + GATE-LOG.md, exit 0 = PASS
Nothing is ever overwritten: each run writes the next vN.
"""
import argparse, glob, json, os, re, sys, statistics, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import gate_learn, perf_learn
GATES = os.path.join(HERE, "gates"); LOG = os.path.join(HERE, "GATE-LOG.md")
PASS = 8.0
WEIGHTS = {"packaging": 2.0, "hook": 2.0, "retention": 2.0, "engagement": 1.0, "topic": 1.5, "craft": 1.5}
PERSONAS = [
    ("UK casual 18-34", "Scrolls YouTube home on the sofa after work; clicks big names, money and drama; leaves at the first slow bit."),
    ("UK history/explainer fan 25-45", "Watches Kings and Generals, Real Life Lore; wants a clear story and a fact they did not know."),
    ("US teen 14-19", "Came from Shorts; knows creators and games; zero patience, needs a laugh or a shock every 20 s."),
    ("UK skeptic commenter 30-55", "Checks sources, hates clickbait that does not pay off; comments when something is contested."),
    ("Business/tech follower 20-40", "Watches Coffeezilla, MagnatesMedia; wants numbers, the money trail and who won."),
    ("Returning Stormi subscriber", "Has seen our last 5 videos; notices repeats of the same angle or the same visuals."),
]
CAPS = {"click": 0.25, "hold30": 0.90, "half": 0.70, "finish": 0.50, "like": 0.10, "comment": 0.04, "share": 0.03}
now = dt.datetime.now(dt.timezone.utc)

def next_v(id_, prefix):
    os.makedirs(os.path.join(GATES, id_), exist_ok=True)
    vs = [int(m.group(1)) for f in glob.glob(os.path.join(GATES, id_, f"{prefix}_{id_}_v*")) for m in [re.search(r"_v(\d+)\.", f)] if m]
    return max(vs or [0]) + 1

def auto_title(t):
    out = {"chars": len(t), "has_number": bool(re.search(r"\d|\$|£|%", t)),
           "named_subject": bool(re.search(r"\b[A-Z][a-z]+(?:\s[A-Z][a-z]+)*\b", t[1:] if t else "")),
           "seo_explained": bool(re.search(r"explained|from his birth|everything you need", t, re.I))}
    out["ok"] = out["chars"] <= 70 and (out["has_number"] or out["named_subject"]) and not out["seo_explained"]
    return out

def auto_thumb(p):
    try:
        from PIL import Image, ImageStat
        im = Image.open(p).convert("L").resize((160, 90)); st = ImageStat.Stat(im)
        rms = st.stddev[0]; c = Image.open(p).convert("RGB").resize((160, 90))
        r, g, b = [ImageStat.Stat(ch).stddev[0] for ch in c.split()]
        return {"contrast_rms_160px": round(rms, 1), "colour_spread": round((r + g + b) / 3, 1), "ok": rms >= 45}
    except Exception as e:
        return {"error": str(e), "ok": False}

def auto_script(p, dur):
    try: txt = open(p).read()
    except Exception: return {"error": "no script", "ok": False}
    vo, col = [], None   # storyboard tables: take the VO column; plain scripts: VO:/NARRATOR: lines, else all prose lines
    for ln in txt.splitlines():
        if ln.startswith("|"):
            cells = [c.strip() for c in ln.strip("|").split("|")]
            if "VO" in cells: col = cells.index("VO"); continue
            if col is not None and len(cells) > col and not set(cells[0]) <= set("-: "): vo.append(cells[col])
    if not vo: vo = re.findall(r"^(?:VO|NARRATOR):\s*(.+)$", txt, re.M)
    if not vo:  # U12 (17 Dec): prose scripts: only the VO body after the first '---' line; skip GAG/action/note lines
        lines = txt.splitlines(); cut = next((i for i, l in enumerate(lines) if l.strip() == "---"), None)
        body = lines[cut + 1:] if cut is not None else lines
        vo = [l for l in body if len(l) > 20 and not l.startswith(("#", "|", "*", "-", ">", "(", "["))
              and not re.search(r"\bGAG\b|🤡|^\s*(?:SFX|MUSIC|NOTE|ACTION|CUT|ON SCREEN)\b", l, re.I)]
    vo = " ".join(vo)
    words = len(vo.split()); first = re.split(r"(?<=[.!?])\s", vo.strip())[0] if vo else ""
    o = {"vo_words": words, "first_sentence_words": len(first.split()), "first_sentence": first[:160],
         "questions": vo.count("?"), "wpm": round(words / (dur / 60), 0) if dur else None}
    o["ok"] = o["first_sentence_words"] <= 18 and (o["wpm"] is None or 135 <= o["wpm"] <= 185)
    return o

def brief(a):
    v = next_v(a.id, "SIM-BRIEF"); d = os.path.join(GATES, a.id)
    auto = {"title": auto_title(a.title), "thumb": auto_thumb(a.thumb) if a.thumb else {"ok": False, "error": "no thumb"},
            "script": auto_script(a.script, a.duration) if a.script else {"ok": False, "error": "no script"}}
    base = perf_learn.baseline(); les = gate_learn.active()
    ev = {"id": a.id, "version": v, "format": a.format, "title": a.title, "thumb": a.thumb, "script": a.script, "duration_s": a.duration,
          "youtube_id": None, "auto": auto,
          "hard_checks": {"qa_lean_clean": False, "listen_score": 0, "listen_no_high": False, "feedback_lessons_checked": False,
                          "editorial_ok": False, "end_screen_clean_5s": a.format != "long", "loudness_ok": False},
          "feed_test": {"competitors": [{"title": "", "channel": "", "views": 0} for _ in range(3)], "our_rank": None},
          "personas": [{"name": n, "click": None, "hold30": None, "half": None, "finish": None, "like": None, "comment": None, "share": None,
                        "leaves_at": "", "why": ""} for n, _ in PERSONAS],
          "structure": {"dead_stretches_over_20s": None, "open_loops": None, "max_visual_gap_s": None, "payoff_at_end": None},
          "topic": {"demand_0_10": None, "evidence": "", "same_angle_last2_under_median": None},
          "lessons": {l["id"]: None for l in les}, "fixes_needed": []}
    sim = os.path.join(d, f"sim_{a.id}_v{v}.json"); json.dump(ev, open(sim, "w"), indent=1, ensure_ascii=False)
    L = [f"# Simulation brief {a.id} v{v} ({now:%Y-%m-%d %H:%M} UTC) - Stormi viral + engagement gate", "",
         "You are a HARSH test audience panel, not the maker. Judge only what is in this brief, the thumbnail, the script and the shot sheets.",
         f"Pass mark: MORE than {PASS}/10. Channel reality: our long videos get a median of {base.get('median_views','?')} views "
         f"({base.get('median_vpd','?')}/day); a typical YouTube feed click rate is 2-10%. Probabilities above that need evidence.", "",
         f"## Video\n- Title: {a.title}\n- Thumbnail: {a.thumb}\n- Script: {a.script}\n- Length: {a.duration} s, format {a.format}", "",
         "## Automatic checks", "```json", json.dumps(auto, indent=1, ensure_ascii=False), "```", "",
         "## What works on OUR channel (perf_learn baseline)"] + \
        [f"- TOP: {t} ({n} views)" for t, n in base.get("top", [])] + [f"- BOTTOM: {t} ({n} views)" for t, n in base.get("bottom", [])] + \
        ["", "## Step 1: feed test", "Search YouTube (UK) for the same topic; put the 3 strongest competitor videos (title, channel, views) in feed_test.",
         "Rank our thumbnail+title among the 4 for click appeal (1 = best).", "",
         "## Step 2: persona panel (fill every number 0-1 and a one-line why; leaves_at = timestamp they quit)"] + \
        [f"- **{n}**: {desc}" for n, desc in PERSONAS] + \
        ["", "click = would click in the feed next to the competitors; hold30 = still watching at 0:30; half = reaches 50%; finish = to the end;",
         "like/comment/share = probability of doing it. Read the first 30 s of script line by line for hold30.", "",
         "## Step 3: structure (from the script + qa_lean shot sheets)",
         "dead_stretches_over_20s (explaining with nothing new on screen or no new question), open_loops (questions the viewer waits for), max_visual_gap_s, payoff_at_end (true/false).", "",
         "## Step 4: topic demand", "demand_0_10 with evidence (competitor views in the last 30 days, Google Trends UK, news). same_angle_last2_under_median from the TOP/BOTTOM list and the last videos.", "",
         "## Step 5: lessons - mark each true (met) or false (not met); one false = DRAFT"] + \
        [f"- {l['id']} [{l['area']}, {l['source']}]: {l['rule']}" for l in les] + \
        ["", "## Step 6: hard checks (copy from qa_lean.md / qa_listen / voice_qa)",
         "qa_lean_clean, listen_score (0-10, must be 9+ per Pushpam 8 Dec), listen_no_high, feedback_lessons_checked (every FEEDBACK-LESSONS item looked at),",
         "editorial_ok (contested claims labelled, no gore, real people as cartoons), end_screen_clean_5s, loudness_ok (-14 LUFS +-1, peaks <= -1 dBTP).", "",
         "## Step 7: fixes_needed", "List the concrete changes that would raise the weakest area. Then run:",
         f"`python3 /mnt/project-files/system/stormi-gate/stormi_gate.py score --evidence {sim}`"]
    bp = os.path.join(d, f"SIM-BRIEF_{a.id}_v{v}.md"); open(bp, "w").write("\n".join(L) + "\n"); print(bp); print(sim)

def m(ps, k):
    xs = [min(float(p[k]), CAPS[k]) for p in ps if p.get(k) is not None]
    return statistics.mean(xs) if xs else 0.0

def score(a):
    e = json.load(open(a.evidence)); ps = e["personas"]; hc = e["hard_checks"]; au = e.get("auto", {})
    fails = []
    for k in ("qa_lean_clean", "listen_no_high", "feedback_lessons_checked", "editorial_ok", "end_screen_clean_5s", "loudness_ok"):
        if not hc.get(k): fails.append(f"hard check {k} not true")
    if (hc.get("listen_score") or 0) < 9: fails.append(f"listen score {hc.get('listen_score')} < 9")
    bad = [k for k, v in e.get("lessons", {}).items() if v is not True]
    if bad: fails.append("lessons not met/unchecked: " + ", ".join(bad))
    filled = [p for p in ps if all(p.get(k) is not None for k in CAPS) and p.get("why")]
    if len(filled) < 5: fails.append(f"only {len(filled)} personas filled (need 5+ with a why)")
    rank = e.get("feed_test", {}).get("our_rank"); st = e.get("structure", {}); tp = e.get("topic", {})
    dur_min = (e.get("duration_s") or 480) / 60
    s = {}
    s["packaging"] = min(1, m(ps, "click") / 0.08) * 0.6 + ({1: 1, 2: 0.7, 3: 0.35}.get(rank, 0)) * 0.25 + \
        (0.075 if au.get("title", {}).get("ok") else 0) + (0.075 if au.get("thumb", {}).get("ok") else 0)
    s["hook"] = min(1, m(ps, "hold30") / 0.70) * 0.8 + (0.2 if au.get("script", {}).get("ok") else 0)
    struct = (1 if st.get("dead_stretches_over_20s") == 0 else 0.5 if (st.get("dead_stretches_over_20s") or 9) <= 1 else 0) * 0.4 + \
             (1 if (st.get("open_loops") or 0) >= dur_min / 1.5 else 0.5) * 0.3 + (1 if (st.get("max_visual_gap_s") or 99) <= 5 else 0) * 0.15 + \
             (1 if st.get("payoff_at_end") else 0) * 0.15
    s["retention"] = min(1, m(ps, "half") / 0.40) * 0.5 + min(1, m(ps, "finish") / 0.25) * 0.2 + struct * 0.3
    s["engagement"] = min(1, m(ps, "like") / 0.04) * 0.4 + min(1, m(ps, "comment") / 0.01) * 0.4 + min(1, m(ps, "share") / 0.006) * 0.2
    s["topic"] = (tp.get("demand_0_10") or 0) / 10 * 0.75 + (0 if tp.get("same_angle_last2_under_median") else 0.25)
    s["craft"] = min(1, (hc.get("listen_score") or 0) / 10) * 0.5 + (0.5 if hc.get("qa_lean_clean") and hc.get("feedback_lessons_checked") else 0)
    pts = {k: round(s[k] * WEIGHTS[k], 2) for k in WEIGHTS}; total = round(sum(pts.values()), 2)
    final = 0.0 if fails else total
    verdict = "PASS" if final > PASS else "DRAFT"
    weakest = sorted(pts, key=lambda k: pts[k] / WEIGHTS[k])[:2]
    out = {"id": e["id"], "version": e["version"], "at": now.isoformat(), "title": e["title"], "youtube_id": e.get("youtube_id"),
           "score": final, "raw_score": total, "pass_mark": f"> {PASS}", "verdict": verdict, "points": pts, "weights": WEIGHTS,
           "hard_fails": fails, "weakest": weakest, "predicted_tier": "WIN" if final >= 9 else "mid" if final > PASS else "LOSE",
           "fixes_needed": e.get("fixes_needed", []), "evidence_file": a.evidence, "gate_doc": "STORMI-VIRAL-GATE-v1.md"}
    v = next_v(e["id"], "GATE"); out["version"] = v
    p = os.path.join(GATES, e["id"], f"GATE_{e['id']}_v{v}.json"); json.dump(out, open(p, "w"), indent=1, ensure_ascii=False)
    if not os.path.exists(LOG): open(LOG, "w").write("# Stormi gate log (STORMI-VIRAL-GATE). One line per score, append only.\n")
    with open(LOG, "a") as f:
        f.write(f"- {now:%Y-%m-%d %H:%M} UTC | {e['id']} v{v} | {final}/10 (raw {total}) | {verdict} | weakest {', '.join(weakest)}"
                + (f" | FAILS: {'; '.join(fails)}" if fails else "") + f" | {e['title']}\n")
    print(json.dumps({k: out[k] for k in ("score", "raw_score", "verdict", "points", "hard_fails", "weakest")}, indent=1)); print(p)
    sys.exit(0 if verdict == "PASS" else 1)

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    b = sp.add_parser("brief"); b.add_argument("--id", required=True); b.add_argument("--title", required=True)
    b.add_argument("--thumb"); b.add_argument("--script"); b.add_argument("--duration", type=float)
    b.add_argument("--format", default="long", choices=["long", "short"])
    s = sp.add_parser("score"); s.add_argument("--evidence", required=True)
    a = ap.parse_args(); brief(a) if a.cmd == "brief" else score(a)
