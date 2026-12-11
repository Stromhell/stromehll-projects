#!/usr/bin/env python3
"""Control Room hourly builder (v3, rebuilt 7 Dec 2026 after a workspace reset).

Reads the last board docs written (STATE/dash.json, STATE/cal2.json, pulled from the
board with ArtifactData), blocked threads (STATE/threads.json), live Zernio posts for
Finance / DumDown / Stormi Knows Anime (REST, each channel's own key, read only), the
pipeline STATUS.json files and the watchdog (check.py --dry). Writes new docs to
STATE/out/ and prints one line: "same|CHANGED dash | same|CHANGED cal2".

Never writes to /mnt/project-files. Never prints keys.
Usage: python3 build.py STATE_DIR
"""
import json, os, re, sys, glob, subprocess, urllib.request
from datetime import datetime, timezone

STATE = sys.argv[1] if len(sys.argv) > 1 else "."
OUT = os.path.join(STATE, "out")
PF = "/mnt/project-files"
KEYS = {  # channel letter -> env file holding ZERNIO_API_KEY
    "F": PF + "/finance-with-stromi/.secrets/zernio.env",
    "D": PF + "/dumdown/.secrets/zernio.env",
    "A": PF + "/secrets/stormi-knows-anime-zernio.env",
}
ACCT_CH = {"6b00ba1efb1d2b8e73f2318a": "B"}  # Stromhell (@bhothard3brothers) daily blocky-3D Shorts, booked with the anime key
PLAT = {"youtube": "YT", "instagram": "IG", "tiktok": "TT", "facebook": "FB"}
now = datetime.now(timezone.utc)
NOW16 = now.strftime("%Y-%m-%dT%H:%M")
STAMP = now.strftime("%Y-%m-%dT%H:%MZ")


def load(p, default=None):
    try:
        return json.load(open(p))
    except Exception:
        return default


def key(path):
    for line in open(path):
        if line.startswith("ZERNIO_API_KEY="):
            return line.split("=", 1)[1].strip().strip('"')


def zernio_posts(k):
    posts, page = [], 1
    while page < 40:
        req = urllib.request.Request(
            f"https://zernio.com/api/v1/posts?limit=100&page={page}",
            headers={"Authorization": "Bearer " + k})
        d = json.load(urllib.request.urlopen(req, timeout=40))
        posts += d.get("posts", [])
        pg = d.get("pagination", {})
        if page >= pg.get("pages", 1):
            break
        page += 1
    return posts


def rows_for(ch, posts):
    rows = []
    for p in posts:
        st = p.get("status")
        if st not in ("scheduled", "published"):
            continue
        for pl in p.get("platforms", []) or [{}]:
            when = (pl.get("scheduledFor") or p.get("scheduledFor") or p.get("publishedAt") or "")[:16]
            if not when:
                continue
            psd = pl.get("platformSpecificData") or {}
            title = psd.get("title") or p.get("title") or (p.get("content") or "")[:70]
            plat = PLAT.get(pl.get("platform", "youtube"), (pl.get("platform") or "YT").upper())
            pst = pl.get("status") or st
            live = "live" if pst in ("published",) or st == "published" else "booked"
            a = pl.get("accountId"); aid = a.get("_id") if isinstance(a, dict) else a
            rch = ACCT_CH.get(aid, ch)
            kind = "short" if (rch == "B" or "#short" in (title or "").lower()) else "long"
            rows.append([when, rch, kind, title, plat, live])
    return rows


def norm(s):
    return re.sub(r"[^a-z0-9]", "", (s or "").lower())


def strip_volatile(doc):
    d = json.loads(json.dumps(doc))
    d.pop("asOf", None)
    if "sources" in d:
        for v in d["sources"].values():
            v.pop("at", None)
    if isinstance(d.get("watchdog"), dict):
        d["watchdog"].pop("checked", None)
    return d


# ---------------- cal2 ----------------
old_cal = load(os.path.join(STATE, "cal2.json"))
old_dash = load(os.path.join(STATE, "dash.json"))
if not old_cal or not old_dash:
    sys.exit("missing STATE/cal2.json or dash.json: pull board docs with ArtifactData first")

sources = json.loads(json.dumps(old_cal.get("sources", {})))
rows = [r for r in old_cal["posts"] if r[1] not in KEYS and r[1] != "B"]  # S and C kept from last board copy
for ch, path in KEYS.items():
    try:
        rows += rows_for(ch, zernio_posts(key(path)))
        sources[ch] = {"at": STAMP, "live": True}
    except Exception as e:  # keep last known rows for that channel
        rows += [r for r in old_cal["posts"] if r[1] == ch or (ch == "A" and r[1] == "B")]
        sources.setdefault(ch, {})["live"] = False
        print(f"warn {ch} pull failed: {type(e).__name__}", file=sys.stderr)
# booked Stormi/Clips rows whose time has passed count as live
for r in rows:
    if r[1] in ("S", "C") and r[5] == "booked" and r[0] <= NOW16:
        r[5] = "live"
seen, uniq = set(), []
for r in sorted(rows, key=lambda r: (r[0], r[1], r[4], r[3])):
    t = tuple(r)
    if t not in seen:
        seen.add(t); uniq.append(r)
cal = {"asOf": STAMP, "posts": uniq, "sources": sources}

# ---------------- dash ----------------
dash = json.loads(json.dumps(old_dash))
dash["asOf"] = STAMP
th = load(os.path.join(STATE, "threads.json"))
if th is not None:
    dash["needs"] = th

try:
    w = json.loads(subprocess.run(
        ["python3", PF + "/system/pipeline-watchdog/check.py", "--json", "--dry"],
        capture_output=True, text=True, timeout=90).stdout)
    nf = {}
    for k, ch in (("dumdown", "D"), ("finance", "F")):
        s = w["channels"][k].get("next_free_slot")
        if s:
            nf[ch] = s
    dash["watchdog"] = {"actions": w.get("actions", []), "checked": now.strftime("%Y-%m-%dT%H:%M+00:00"),
                        "nextFree": nf, "violations": w.get("violations", [])}
except Exception as e:
    print(f"warn watchdog: {type(e).__name__}", file=sys.stderr)

titles = {}
for ch in KEYS:
    pass  # titles for new pipeline items come from cal rows below
pipe = dash.get("pipeline", [])
idx = {}
for i, p in enumerate(pipe):
    idx[(p["ch"], p["num"] if p["ch"] == "F" else norm(p["name"]))] = i
for ch, pat in (("F", PF + "/finance-with-stromi/Videos/*/STATUS.json"),
                ("D", PF + "/dumdown/scripts/*/STATUS.json")):
    for f in sorted(glob.glob(pat)):
        s = load(f)
        if not s:
            continue
        folder = os.path.basename(os.path.dirname(f))
        if ch == "F":
            m = re.match(r"(\d+)\s+(.*)", folder)
            if not m:
                continue
            num, name, k = int(m.group(1)), m.group(2), ("F", int(m.group(1)))
        else:
            num, name = None, folder.replace("-", " ").title()
            k = ("D", norm(folder))
        booked = (s.get("booked_for") or "")[:16] or None
        note = (s.get("note") or "").split(" | ")[-1][:200]
        fields = {"state": s.get("state"), "feedback": bool(s.get("feedback")),
                  "qpos": s.get("queue_pos"), "updated": s.get("updated")}
        if booked:
            fields["booked"] = booked
        if k in idx:
            p = pipe[idx[k]]
            if p.get("updated") != s.get("updated"):
                p["note"] = note
            p.update(fields)
        else:
            new = {"booked": booked, "ch": ch, "feedback": False, "name": name, "note": note,
                   "num": num, "qpos": None, "state": None, "updated": None, "yt": None}
            new.update(fields)
            pipe.insert(0, new)
dash["pipeline"] = pipe

os.makedirs(OUT, exist_ok=True)
res = []
for name, new, old in (("dash", dash, old_dash), ("cal2", cal, old_cal)):
    json.dump(new, open(os.path.join(OUT, name + ".json"), "w"), ensure_ascii=False)
    res.append(("same " if strip_volatile(new) == strip_volatile(old) else "CHANGED ") + name)
print(" | ".join(res))
print(f"rows {len(uniq)} " + " ".join(f"{c}:{sum(1 for r in uniq if r[1]==c)}" for c in "SFDABC"))
