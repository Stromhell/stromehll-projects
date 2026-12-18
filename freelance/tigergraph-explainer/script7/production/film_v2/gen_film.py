"""TigerGraph Script 7 film v2 (slow VO .76, mini-scenes): builds pages/film.html = ONE page, ONE 3D world, ONE camera.
The 20 storyboard frames (storyboard/build/frames_v10/*.html, client round 2) become 20 STATIONS placed at
different positions and angles in one CSS 3D space; a single camera flies between them (film.js).
usage: python3 gen_film.py [FRAMES_DIR]   (default: ../frames_v10_src or the storyboard build folder)"""
import json, math, os, re, sys
H = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else next(p for p in [os.path.join(H, "..", "frames_v10_src"), os.path.join(H, "..", "..", "storyboard", "build", "frames_v10")] if os.path.isdir(p))
BEATS = json.load(open(os.path.join(H, "vo", "beats_v2.json")))
# v2: shorter final hold on the end card (review: slightly shorter final hold)
BEATS[-1]["dur"] = round(BEATS[-1]["vo"] + 3.2, 3)
REST = {b["id"]: round(b["dur"] - .35 - b["vo"], 3) for b in BEATS}

# hand-off from station i to i+1, as a step in station i's own frame: (dx, dy, dz, turnY, turnX)
KIND = {"R": (2900, 120, -1100, 34, 0), "L": (-2900, -120, -1100, -34, 0), "D": (300, 1900, -700, 8, -16), "U": (-300, -1900, -700, -8, 16),
        "F": (1700, 160, -2300, -12, 0), "G": (-1700, -160, -2300, 12, 0), "Z": (0, 0, -2600, 0, 0)}
MOVES = ["Z", "R", "D", "R", "F", "U", "L", "G", "R", "D", "R", "F", "R", "U", "L", "D", "R", "U", "R"]

def rot(v, ry, rx):
    x, y, z = v; a, b = math.radians(ry), math.radians(rx)
    y, z = y * math.cos(b) - z * math.sin(b), y * math.sin(b) + z * math.cos(b)
    x, z = x * math.cos(a) + z * math.sin(a), -x * math.sin(a) + z * math.cos(a)
    return [x, y, z]

css, stations, pos, ry, rx = [], [], [0, 0, 0], 0, 0
for i, b in enumerate(BEATS):
    h = open(os.path.join(SRC, b["id"] + ".html"), encoding="utf8").read()
    for line in re.search(r"<style>(.*?)</style>", h, re.S).group(1).split("\n"):
        if line.strip() and line not in css: css.append(line)
    th = re.search(r'<div class="L (bg[dlb])"', h).group(1)[-1]
    lt = "lt" if '<body class="lt"' in h else ""
    w = h[h.find('<div class="W">') + 15: h.rfind("</div></body>")]
    w = re.sub(r'<svg data-l="net".*?</svg>', "", w, count=1, flags=re.S).replace('src="../', 'src="../assets/')
    stations.append(dict(id=b["id"], th=th, pos=[round(v, 1) for v in pos], ry=ry, rx=rx, t0=b["start"], t1=round(b["start"] + b["dur"], 3), mv=MOVES[i] if i < len(MOVES) else "", rest=REST[b["id"]], words=b["words"]))
    html = f'<div class="st {lt}" id="st{b["id"][1:]}" style="transform:translate3d({pos[0]:.1f}px,{pos[1]:.1f}px,{pos[2]:.1f}px) rotateY({ry}deg) rotateX({rx}deg)">{w}</div>'
    stations[-1]["html"] = html
    if i < len(MOVES):
        dx, dy, dz, ty, tx = KIND[MOVES[i]]; d = rot([dx, dy, dz], ry, rx); pos = [pos[k] + d[k] for k in range(3)]; ry += ty; rx += tx
body = "\n".join(s.pop("html") for s in stations)
CSS = "\n".join(css).replace("../../../../fonts/", "../fonts/")
CSS = re.sub(r"body\{[^}]*\}", "", CSS, count=1)
total = stations[-1]["t1"]
json.dump([dict(id=s["id"], start=s["t0"], dur=round(s["t1"] - s["t0"], 3)) for s in stations], open(os.path.join(H, "plan.json"), "w"))
page = f"""<!doctype html><html><head><meta charset="utf8"><style>{CSS}</style><link rel="stylesheet" href="../film.css"></head>
<body><div id="BG"><div class="pl bgd" id="plD"><i class="au a1"></i><i class="au a2"></i><div class="nt n1"></div><div class="nt n2"></div></div><div class="pl bgl" id="plL"><div class="nt n1"></div><div class="nt n2"></div></div><div class="pl bgb" id="plB"><div class="nt n1"></div></div></div>
<div id="VIEW"><div id="WORLD">
{body}
<div id="RAILS"></div></div></div><div id="VIG"></div>
<script>window.STN={json.dumps(stations)};window.DURATION={total};</script>
<script src="../gsap.min.js"></script><script src="../film.js"></script><script src="../minis.js"></script><script src="../cues.js"></script><script>FILM.build()</script></body></html>"""
os.makedirs(os.path.join(H, "pages"), exist_ok=True)
open(os.path.join(H, "pages", "film.html"), "w", encoding="utf8").write(page)
print("film.html", len(page) // 1024, "KB,", len(stations), "stations,", total, "s")
