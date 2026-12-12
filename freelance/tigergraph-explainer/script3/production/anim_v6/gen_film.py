"""Script 3 v1: ONE page for the whole film (pages/film.html) + plan.json. Same engine as Script 5 v16.
VO beats (one per storyboard scene, vo/beats_v2.json) are grouped into STATIONS; each station is one scene script scenes/scNN.js.
window.W = [{w, t, b}] word times in station time (b = beat index inside the station), window.BEATS = beat starts. usage: python3 gen_film.py"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
B = json.load(open(os.path.join(H, "..", "vo", "beats_v2.json")))
ST = {1: 1, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6, 8: 6, 9: 6, 10: 6, 11: 6, 12: 7, 13: 8, 14: 9, 15: 10, 16: 11, 17: 12, 18: 12, 19: 13}
sc = {}
for b in B: sc.setdefault(ST[b["scene"]], []).append(b)
XF, last = .6, max(sc)
plan, tg, parts = [], 0.0, []
for n, bs in sc.items():
    W, t0, beats = [], 0.0, []
    for k, b in enumerate(bs):
        beats.append(round(t0, 3)); W += [dict(w=w, t=round(t0 + t, 3), b=k) for w, t in b["words"]]; t0 += b["dur"]
    T = round(t0, 3)
    p = dict(n=n, dur=T, tail=XF if n != last else 0, start=round(tg, 3), beats=beats, words=W, prev='')
    f = os.path.join(H, "scenes", f"sc{n:02d}.js")
    src = open(f).read() if os.path.exists(f) else "world('dark'); words('station %d', 0, 480, {size: 80}); finish();" % n
    src = src.replace("finish();", "finish(); SC.tl = tl;")
    parts.append(f"<script>beginScene({json.dumps(p)});\n(function(){{\n{src}\n}})();\nendScene();</script>")
    plan.append(dict(n=n, file="film.html", dur=T, tail=p["tail"], start=p["start"])); tg += T
html = ('<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../style.css"><link rel="stylesheet" href="../style3.css">'
        '<style>#BG,#NET,.scn{position:absolute;inset:0}#BG{background:#0a2647;overflow:hidden;isolation:isolate;z-index:0}.bgl{overflow:hidden}#NET{pointer-events:none}#STAGE{position:absolute;inset:0;perspective:1800px;perspective-origin:50% 50%}#DOLLY,#RIGR,#RIG{position:absolute;inset:0;transform-style:preserve-3d}.plate{position:absolute;inset:0;overflow:hidden;-webkit-mask-image:radial-gradient(circle at var(--cx) var(--cy),#000 calc(var(--r) * 1px - 620px),transparent calc(var(--r) * 1px));mask-image:radial-gradient(circle at var(--cx) var(--cy),#000 calc(var(--r) * 1px - 620px),transparent calc(var(--r) * 1px))}.bgl{z-index:2000}.bgl .bg{background:none!important}#PRING{display:none;position:absolute;left:calc(var(--cx) - var(--q) * 1px);top:calc(var(--cy) - var(--q) * 1px);width:calc(var(--q) * 2px);height:calc(var(--q) * 2px);border-radius:50%;border:9px solid #ec6408;box-shadow:0 0 60px rgba(236,100,8,.55),inset 0 0 60px rgba(236,100,8,.35);box-sizing:border-box}#RIG .scn{width:1920px;height:1080px}#CARRY{position:absolute;inset:0;z-index:45;pointer-events:none}#CAMW{position:absolute;inset:0;transform-origin:960px 540px}</style>'
        '<script src="../gsap.min.js"></script><script src="../lib.js"></script><script src="../lib3.js"></script><script src="../film.js"></script></head><body>'
        '<div id="BG"></div><div id="CAMW"><div id="NET"></div><div id="STAGE"><div id="DOLLY"><div id="RIGR"><div id="RIG"></div></div></div></div></div><div id="CARRY"></div>'
        + "\n".join(parts) + '<script>finalizeFilm();</script></body></html>')
open(os.path.join(H, "pages", "film.html"), "w").write(html)
json.dump(plan, open(os.path.join(H, "plan.json"), "w"), indent=1)
print(len(plan), "stations", round(tg, 2), "s"); [print(p["n"], p["start"], p["dur"]) for p in plan]
