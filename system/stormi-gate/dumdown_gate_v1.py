#!/usr/bin/env python3
"""dumdown_gate_v1.py (13 Dec 2026) - DumDown viral + engagement gate, built on stormi_gate.py v1 (does upgrade U02 for DumDown
without touching stormi_gate.py). Pushpam 13 Dec 2026 21:58 UTC: script AND video must each score 8/10 or more on viral +
engagement, audio/listen score ignored; only then is the video uploaded.

Pass: score >= 8.0 (Pushpam: "8 out of 10"). Listen score is NOT used (craft = QA + lessons only).
Stages: --stage script (judge script + title + thumbnail concept; video hard checks skipped) | --stage video (all hard checks).

  python3 dumdown_gate_v1.py brief --id DL --stage script --title "..." --script S.md [--thumb T.jpg] [--duration 540]
  -> fresh agent (Opus 5.5 low) fills /mnt/project-files/dumdown/gate/<ID>/sim_<ID>_<stage>_vN.json
  python3 dumdown_gate_v1.py score --evidence .../sim_..json   (exit 0 = PASS)
Log: /mnt/project-files/dumdown/gate/GATE-LOG.md. Never overwrites: every run writes the next vN.
"""
import argparse, glob, json, os, re, sys, statistics, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import stormi_gate as SG
ROOT = "/mnt/project-files/dumdown/gate"; LOG = os.path.join(ROOT, "GATE-LOG.md")
PASS = 8.0
WEIGHTS = {"packaging": 2.0, "hook": 2.0, "retention": 2.0, "engagement": 1.5, "topic": 1.5, "craft": 1.0}
PERSONAS = [
    ("US Marvel kid 9-12", "Watches Marvel recaps and toy videos with a parent nearby; loves cartoon gags, leaves if it gets talky or confusing."),
    ("US/UK teen 13-16", "Lives on MCU theory channels (ScreenCrush, Comicstorian, New Rockstars Shorts); wants leaks and spoilers fast, zero patience."),
    ("UK family co-viewer 35-50", "Watches with their kid; leaves at anything rude or scary; likes clear, funny explanations."),
    ("Hardcore MCU theory fan 18-30", "Has seen every leak on Reddit; clicks for new angles, comments to argue, hates false claims sold as fact."),
    ("Casual movie-goer 18-35", "Going to see Doomsday this week; wants a quick 'what do I need to know' and a laugh."),
    ("Returning DumDown subscriber", "Saw the trailer breakdown and the Doom vs Strange video; notices repeated gags, plates and angles."),
]
LESSONS = {
    "H13": "Fresh news event / upcoming release with a named franchise beats evergreen recaps (young channel).",
    "H18": "Characters ACT the verbs; no slide-show stills; nothing over characters or shoved to edges (video stage; script stage = action written in).",
    "H19": "Short character skits/jokes woven between narration; a laugh or surprise every 20-30 s.",
    "FAM": "Family-friendly: no swearing, no adult jokes, cartoon violence only, no scary close-ups (DumDown plan v4).",
    "LEAK": "Leaks/rumours are labelled as leaks; nothing false sold as confirmed (editorial).",
    "TITLE": "Title names the show first, 40-70 chars, easy words, a concrete stake (DumDown plan v4 + G01).",
}

def nv(d, prefix):
    os.makedirs(d, exist_ok=True)
    vs = [int(m.group(1)) for f in glob.glob(os.path.join(d, prefix + "_v*")) for m in [re.search(r"_v(\d+)\.", f)] if m]
    return max(vs or [0]) + 1

def brief(a):
    d = os.path.join(ROOT, a.id); pre = f"sim_{a.id}_{a.stage}"; v = nv(d, pre)
    auto = {"title": SG.auto_title(a.title), "thumb": SG.auto_thumb(a.thumb) if a.thumb else {"ok": a.stage == "script", "note": "concept only at script stage"},
            "script": SG.auto_script(a.script, a.duration) if a.script else {"ok": False, "error": "no script"}}
    hc = {"qa_lean_clean": a.stage == "script", "feedback_lessons_checked": a.stage == "script", "editorial_ok": False,
          "end_screen_clean_5s": a.stage == "script", "loudness_ok": a.stage == "script"}
    ev = {"id": a.id, "stage": a.stage, "version": v, "title": a.title, "thumb": a.thumb, "script": a.script, "video": a.video,
          "duration_s": a.duration, "auto": auto, "hard_checks": hc,
          "feed_test": {"competitors": [{"title": "", "channel": "", "views": 0} for _ in range(3)], "our_rank": None},
          "personas": [{"name": n, "click": None, "hold30": None, "half": None, "finish": None, "like": None, "comment": None, "share": None,
                        "leaves_at": "", "why": ""} for n, _ in PERSONAS],
          "structure": {"dead_stretches_over_20s": None, "open_loops": None, "max_visual_gap_s": None, "payoff_at_end": None},
          "topic": {"demand_0_10": None, "evidence": "", "same_angle_last2_under_median": None},
          "lessons": {k: None for k in LESSONS}, "fixes_needed": []}
    sim = os.path.join(d, f"{pre}_v{v}.json"); json.dump(ev, open(sim, "w"), indent=1, ensure_ascii=False)
    L = [f"# DumDown gate brief {a.id} {a.stage} v{v} ({SG.now:%Y-%m-%d %H:%M} UTC)", "",
         "You are a HARSH test audience panel, not the maker. Judge only this brief and the files it names.",
         f"Pass mark: {PASS}/10 or more. Channel: DumDown, funny family-friendly cartoon Marvel explainers (US/UK, 8-16 + families), young channel,",
         "longs median ~3.75 views/day; best so far: 'Dumbing Down ENTIRE Doomsday Trailer', 'Doctor Doom's Entire Life Explained (Funny Recap)'.",
         "Weakest: series recaps (Agatha, Secret Invasion, Ironheart). A typical feed click rate is 2-10%; higher needs evidence.",
         "Audio/voice quality is NOT judged (Pushpam: ignore the listen score).", "",
         f"## Video\n- Stage: {a.stage}\n- Title: {a.title}\n- Thumbnail: {a.thumb or '(concept in script header)'}\n- Script: {a.script}\n- Video/shot sheets: {a.video or '-'}\n- Length: {a.duration} s", "",
         "## Automatic checks", "```json", json.dumps(auto, indent=1, ensure_ascii=False), "```", "",
         "## Step 1: feed test", "Search the web/YouTube for the same topic (Avengers Doomsday leaks/spoilers, last 30 days); put the 3 strongest competitor videos in feed_test; rank ours 1-4 for click appeal.", "",
         "## Step 2: persona panel (every number 0-1, a one-line why, leaves_at timestamp)"] + \
        [f"- **{n}**: {desc}" for n, desc in PERSONAS] + \
        ["", "click = would click next to competitors; hold30 = still watching at 0:30; half; finish; like/comment/share probabilities.",
         "Read the first 30 s line by line for hold30. Gags (🤡) are short animated skits with character voices.", "",
         "## Step 3: structure", "dead_stretches_over_20s, open_loops (count), max_visual_gap_s (script stage: estimate from written shots/gags), payoff_at_end.", "",
         "## Step 4: topic", "demand_0_10 with evidence; same_angle_last2_under_median: true only if the last two DumDown videos on this angle are under the channel median. Facts: the Doomsday trailer breakdown (23 Nov) is DumDown's No.1 video; Doomsday 0.25x goes live 13 Dec and Doom vs Strange goes live 15 Dec, so neither has data yet.", "",
         "## Step 5: lessons (true/false each; one false = DRAFT)"] + [f"- {k}: {r}" for k, r in LESSONS.items()] + \
        ["", "## Step 6: hard checks: editorial_ok (leaks labelled, family-friendly). Video stage: the maker fills qa_lean_clean etc.", "",
         "## Step 7: fixes_needed: concrete changes that raise the weakest area.",
         f"Then run: `python3 {os.path.abspath(__file__)} score --evidence {sim}`"]
    bp = os.path.join(d, f"BRIEF_{a.id}_{a.stage}_v{v}.md"); open(bp, "w").write("\n".join(L) + "\n"); print(bp); print(sim)

def m(ps, k): return SG.m(ps, k)

def score(a):
    e = json.load(open(a.evidence)); ps = e["personas"]; hc = e["hard_checks"]; au = e.get("auto", {}); fails = []
    for k in ("qa_lean_clean", "feedback_lessons_checked", "editorial_ok", "end_screen_clean_5s", "loudness_ok"):
        if not hc.get(k): fails.append(f"hard check {k} not true")
    bad = [k for k, v in e.get("lessons", {}).items() if v is not True]
    if bad: fails.append("lessons not met/unchecked: " + ", ".join(bad))
    filled = [p for p in ps if all(p.get(k) is not None for k in SG.CAPS) and p.get("why")]
    if len(filled) < 5: fails.append(f"only {len(filled)} personas filled")
    rank = e.get("feed_test", {}).get("our_rank"); st = e.get("structure", {}); tp = e.get("topic", {}); dur_min = (e.get("duration_s") or 540) / 60
    s = {}
    s["packaging"] = min(1, m(ps, "click") / 0.08) * 0.6 + ({1: 1, 2: 0.7, 3: 0.35}.get(rank, 0)) * 0.25 + \
        (0.075 if au.get("title", {}).get("ok") or len(e["title"]) <= 70 else 0) + (0.075 if au.get("thumb", {}).get("ok") else 0)
    s["hook"] = min(1, m(ps, "hold30") / 0.70) * 0.8 + (0.2 if au.get("script", {}).get("first_sentence_words", 99) <= 18 else 0)
    struct = (1 if st.get("dead_stretches_over_20s") == 0 else 0.5 if (st.get("dead_stretches_over_20s") or 9) <= 1 else 0) * 0.4 + \
             (1 if (st.get("open_loops") or 0) >= dur_min / 1.5 else 0.5) * 0.3 + (1 if (st.get("max_visual_gap_s") or 99) <= 5 else 0) * 0.15 + \
             (1 if st.get("payoff_at_end") else 0) * 0.15
    s["retention"] = min(1, m(ps, "half") / 0.40) * 0.5 + min(1, m(ps, "finish") / 0.25) * 0.2 + struct * 0.3
    s["engagement"] = min(1, m(ps, "like") / 0.04) * 0.4 + min(1, m(ps, "comment") / 0.01) * 0.4 + min(1, m(ps, "share") / 0.006) * 0.2
    s["topic"] = (tp.get("demand_0_10") or 0) / 10 * 0.75 + (0 if tp.get("same_angle_last2_under_median") else 0.25)
    s["craft"] = 1.0 if hc.get("qa_lean_clean") and hc.get("feedback_lessons_checked") and hc.get("editorial_ok") else 0.0
    pts = {k: round(s[k] * WEIGHTS[k], 2) for k in WEIGHTS}; total = round(sum(pts.values()), 2); final = 0.0 if fails else total
    verdict = "PASS" if final >= PASS else "DRAFT"; weakest = sorted(pts, key=lambda k: pts[k] / WEIGHTS[k])[:2]
    d = os.path.dirname(os.path.abspath(a.evidence)); v = nv(d, f"GATE_{e['id']}_{e['stage']}")
    out = {"id": e["id"], "stage": e["stage"], "version": v, "at": SG.now.isoformat(), "title": e["title"], "score": final, "raw_score": total,
           "pass_mark": f">= {PASS}", "verdict": verdict, "points": pts, "weights": WEIGHTS, "hard_fails": fails, "weakest": weakest,
           "fixes_needed": e.get("fixes_needed", []), "evidence_file": a.evidence, "tool": "dumdown_gate_v1.py"}
    p = os.path.join(d, f"GATE_{e['id']}_{e['stage']}_v{v}.json"); json.dump(out, open(p, "w"), indent=1, ensure_ascii=False)
    if not os.path.exists(LOG): open(LOG, "w").write("# DumDown gate log (dumdown_gate_v1). Append only.\n")
    with open(LOG, "a") as f:
        f.write(f"- {SG.now:%Y-%m-%d %H:%M} UTC | {e['id']} {e['stage']} v{v} | {final}/10 (raw {total}) | {verdict} | weakest {', '.join(weakest)}"
                + (f" | FAILS: {'; '.join(fails)}" if fails else "") + f" | {e['title']}\n")
    print(json.dumps({k: out[k] for k in ("score", "raw_score", "verdict", "points", "hard_fails", "weakest")}, indent=1)); print(p)
    sys.exit(0 if verdict == "PASS" else 1)

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    b = sp.add_parser("brief"); b.add_argument("--id", required=True); b.add_argument("--title", required=True)
    b.add_argument("--stage", required=True, choices=["script", "video"]); b.add_argument("--thumb"); b.add_argument("--script")
    b.add_argument("--video"); b.add_argument("--duration", type=float)
    s = sp.add_parser("score"); s.add_argument("--evidence", required=True)
    a = ap.parse_args(); brief(a) if a.cmd == "brief" else score(a)
