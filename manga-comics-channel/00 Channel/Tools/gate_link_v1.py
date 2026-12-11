"""Hub upgrade U03: write GATE_<ID>_link_vN.json next to anime gates with title + youtube_id + zernio post id,
so lessons-hub hub.py perf can join gate score to real views. Never overwrites (next free _vN).
Run: python3 gate_link_v1.py   (re-run any time; new link versions only when the data changed)"""
import json, glob, os, re, sys
sys.path.insert(0, "/tmp/ska")
from z import api
V = "/mnt/project-files/manga-comics-channel/Videos"
# longs: ID -> (video folder, gate file, total/100, viral/10 or None, zernio post id or None)
LONGS = {
 "OP1201": ("10 One Piece Ch1201", "GATE_OP1201_v3.json", 89, None, "6b15c22bcb45d7337295c167"),
 "BC3":    ("05 Black Clover Series", "Part 3/06 Launch/GATE_BC3_v2.json", 78, None, "6b01cc86808cd1b68adf1573"),
 "OPT1202":("12 One Piece 1202 Theory", "GATE_OPT1202_video_v3.json", 65, 4.2, "6b1c1f77e0f59c593be5a30a"),
 "NLA":    ("13 Naruto Live Action", "GATE_NLA_script_v2.json", 87, 8.04, "6b1b3972a604b8e4d22ddca8"),
 "IMU":    ("14 One Piece Quien es Imu", "GATE_IMU_v2.json", 86, 7.5, "6b1b8136be1c4ef8beaeb14a"),
 "SM":     ("15 Boruto Sarada Mangekyo", "GATE_SM_v2.json", 67, 4.24, "6b1c4e42e2a13d11a897c6f2"),
 "GV":     ("15 One Piece God Valley", "GATE_GV_v2.json", 63, None, "6b1c4c4661fb1a50a3d50f21"),
 "DSIC2":  ("12 Demon Slayer Castillo Infinito Parte 2", "GATE_DSIC2_v14.json", 70, 5.9, None),
 "BO40T":  ("12 Boruto Ch40 Theory", "GATE_BO40T_v1.json", None, 4.93, None),
}
for n, pid in enumerate(["6b04119321ae6f0c6bdb486a","6b0411a521ae6f0c6bdb48ad","6b0465f44016ef3326c8a8d5","6b0466074016ef3326c8a946","6b04661e4016ef3326c8a9df","6b0466330746dda8aa5614a9","6b04664c1cb97450e2ce8fad"], 1):
    LONGS[f"GED{n}"] = ("06 Greatest Estate Developer", f"Ep 0{n}/06 Launch/GATE_GED{n}_v1.json", 79, None, pid)

def post(pid):
    try: p = api("GET", f"/posts/{pid}"); p = p.get("post", p)
    except Exception as e: return {"zernio_error": str(e)[:80]}
    yt = [x for x in p.get("platforms", []) if x.get("platform") == "youtube"]
    url = (yt[0].get("platformPostUrl") if yt else "") or ""
    t = (p.get("platformSpecificData") or {}).get("title") or ((yt[0].get("platformSpecificData") or {}).get("title") if yt else "") or p.get("content", "").split("\n")[0]
    m = re.search(r"(?:v=|shorts/|youtu\.be/)([\w-]{11})", url)
    return {"title": t[:100], "youtube_id": m.group(1) if m else None, "zernio_status": p.get("status"),
            "when": p.get("scheduledFor") or p.get("publishedAt")}

def write(folder, ID, rec):
    d = f"{V}/{folder}/06 Launch"; os.makedirs(d, exist_ok=True)
    old = sorted(glob.glob(f"{d}/GATE_{ID}_link_v*.json"), key=lambda f: int(re.findall(r"_v(\d+)", f)[-1]))
    if old and {k: v for k, v in json.load(open(old[-1])).items() if k != "linked"} == rec: return "same"
    n = int(re.findall(r"_v(\d+)", old[-1])[-1]) + 1 if old else 1
    from datetime import datetime, timezone
    json.dump({**rec, "linked": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ")}, open(f"{d}/GATE_{ID}_link_v{n}.json", "w"), ensure_ascii=False, indent=1)
    return f"v{n}"

out = []
for ID, (folder, gf, tot, vir, pid) in LONGS.items():
    rec = {"id": ID, "kind": "long", "gate_file": gf, "total": tot, "viral": vir, "zernio_post_id": pid, "result": None}
    if pid: rec.update(post(pid))
    rec["result"] = "POST" if (tot or 0) >= 85 and (vir is None or vir >= 7) else ("POSTED AS TEST" if rec.get("zernio_status") in ("scheduled", "published") else "DRAFT")
    out.append((ID, write(folder, ID, rec), rec.get("youtube_id"), rec.get("title", "")[:50]))
# shorts: scores from GATE_shorts_v*.json (latest wins), post ids from booking logs
SD = "11 Shorts Growth Dec"; L = f"{V}/{SD}/06 Launch"
score, ids = {}, {}
for f in sorted(glob.glob(f"{L}/GATE_shorts_v*.json"), key=lambda f: int(re.findall(r"_v(\d+)", f)[-1])):
    for s, v in json.load(open(f)).get("scores", {}).items():
        if isinstance(v, dict) and v.get("total") is not None: score[s] = (v["total"], v.get("decision"), os.path.basename(f))
vir = {}
vf = f"{L}/VIRAL_shorts_v1.json"
if os.path.exists(vf):
    for s, v in (json.load(open(vf)).get("scores") or json.load(open(vf))).items():
        if isinstance(v, dict): vir[s] = v.get("score") or v.get("weighted") or v.get("total")
for f in sorted(glob.glob(f"{L}/zernio_shorts_booked_v*.json")):
    j = json.load(open(f))
    items = j.items() if isinstance(j, dict) else [(x.get("id") or x.get("short"), x) for x in j if isinstance(x, dict)]
    for s, v in items:
        if isinstance(v, dict) and re.fullmatch(r"S\d+", str(s)) and (v.get("_id") or v.get("post_id")): ids[s] = v.get("_id") or v.get("post_id")
for s in sorted(set(score) & set(ids)):
    tot, dec, gf = score[s]
    rec = {"id": s, "kind": "short", "gate_file": gf, "total": tot, "viral": vir.get(s), "zernio_post_id": ids[s], "result": dec}
    rec.update(post(ids[s]))
    out.append((s, write(SD, s, rec), rec.get("youtube_id"), rec.get("title", "")[:50]))
for o in out: print(*o, sep=" | ")
