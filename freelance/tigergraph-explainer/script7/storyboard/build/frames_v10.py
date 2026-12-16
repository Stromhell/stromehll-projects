"""TigerGraph Script 7 storyboard v2 (more orange accents, Pushpam 9 Dec): How to evaluate a graph database for AI and ML workloads.
Look: real CSS 3D (perspective stage, floors, standing cards, glass cubes, tilted screens) after the
client's Pinterest refs (floating glass icon tiles, tilted UI screens, glowing horizon arcs).
Every element carries data-l = bg | net | floor | mid | hero | text  -> per-layer PNGs for After Effects.
frames_v1.py -> frames_v1/*.html + scenes_v1.json ; node shoot_v1.js -> full PNG + layer PNGs."""
import json, os, random, math, sys
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(H, sys.argv[1] if len(sys.argv) > 1 else "frames_v2")
BLUE, ORANGE, NAVY, INK = "#43a4dc", "#ec6408", "#0a2647", "#0d1620"
F = "../../../../fonts/"

CSS = f"""
@font-face{{font-family:Urbane;font-weight:300;src:url({F}Urbane-Light.woff2)}}
@font-face{{font-family:Urbane;font-weight:500;src:url({F}Urbane-Medium.woff2)}}
@font-face{{font-family:Urbane;font-weight:600;src:url({F}Urbane-Demi-Bold.woff2)}}
@font-face{{font-family:Urbane;font-weight:700;src:url({F}Urbane-Bold.woff2)}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1920px;height:1080px;overflow:hidden;position:relative;font-family:Urbane,sans-serif;color:#fff;background:#020a16}}
.L{{position:absolute;inset:0;transform-style:preserve-3d}}
.W{{position:absolute;inset:0;perspective:1700px;perspective-origin:50% 42%;transform-style:preserve-3d}}
.o{{position:absolute;transform-style:preserve-3d}}
.bgd{{background:radial-gradient(1300px 760px at 50% -8%,rgba(67,164,220,.42),transparent 66%),linear-gradient(180deg,#0a2647 0%,#051429 55%,#020a16 100%)}}
.bgl{{background:radial-gradient(1100px 700px at 50% 112%,rgba(67,164,220,.5),transparent 70%),linear-gradient(180deg,#ffffff 0%,#eaf5fc 55%,#c6e5f7 100%)}}
.bgb{{background:radial-gradient(1000px 700px at 50% 0%,rgba(255,255,255,.42),transparent 70%),linear-gradient(180deg,#6cc0ec 0%,#43a4dc 50%,#1f6fa3 100%)}}
.lt{{color:{NAVY}}}
.floor{{width:4200px;height:2600px;background:
 repeating-linear-gradient(0deg,rgba(110,190,240,.34) 0 2px,transparent 2px 130px),
 repeating-linear-gradient(90deg,rgba(110,190,240,.34) 0 2px,transparent 2px 130px);
 -webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 0%,rgba(0,0,0,.5) 40%,transparent 72%)}}
.lt .floor{{background:repeating-linear-gradient(0deg,rgba(67,164,220,.30) 0 2px,transparent 2px 130px),repeating-linear-gradient(90deg,rgba(67,164,220,.30) 0 2px,transparent 2px 130px)}}
.arc{{width:2900px;height:1500px;border-radius:50%;background:radial-gradient(ellipse at 50% 0%,#0d3a66 0%,#04101f 55%,#020a16 100%);
 box-shadow:0 -6px 0 rgba(150,215,255,.85),0 -30px 120px rgba(67,164,220,.75),inset 0 30px 90px rgba(67,164,220,.45),inset 0 8px 0 -2px rgba(255,138,60,.55),inset 0 60px 120px -30px rgba(236,100,8,.35)}}
.gt{{border-radius:36px;border:2px solid transparent;
 background:linear-gradient(160deg,rgba(38,82,132,.92),rgba(7,22,44,.97)) padding-box,
 linear-gradient(140deg,#bfe9ff 0%,rgba(67,164,220,.55) 35%,rgba(67,164,220,.15) 58%,#ff8a3c 100%) border-box;
 box-shadow:inset 0 2px 0 rgba(255,255,255,.35),inset 0 -14px 34px rgba(67,164,220,.22),0 12px 0 -3px #071a33,0 0 46px rgba(67,164,220,.35),0 46px 90px rgba(0,0,0,.6)}}
.gw{{border-radius:34px;background:linear-gradient(150deg,rgba(255,255,255,.98),rgba(226,242,252,.94));border:1.5px solid #fff;
 box-shadow:inset 0 2px 0 #fff,0 10px 0 -3px #b9dcf1,0 0 0 1px rgba(67,164,220,.2),0 40px 80px rgba(10,38,71,.25);color:{NAVY}}}
.hl{{position:absolute;font-weight:700;letter-spacing:-1.5px;line-height:1.04;text-shadow:0 6px 30px rgba(0,0,0,.45)}}
.lt .hl{{color:{NAVY};text-shadow:none}}
.hl em{{font-style:normal;color:{ORANGE}}} .hl b{{color:#ff7a1f}} .lt .hl b,.lt .hl em{{color:#d95a00}} .hl em{{color:#ff7a1f}}
.kick{{position:absolute;font-size:25px;letter-spacing:5px;text-transform:uppercase;font-weight:600;color:#8fd3ff}}
.lt .kick{{color:#1a6da3}}
.cap{{font-size:30px;font-weight:600;color:#d6eefb;white-space:nowrap}}
.lt .cap{{color:{NAVY}}}
.pill{{display:inline-flex;align-items:center;gap:12px;padding:14px 28px;border-radius:50px;font-size:28px;font-weight:600;white-space:nowrap}}
.disc{{display:flex;align-items:center;justify-content:center;border-radius:50%;font-weight:700;flex:none}}
.ill{{position:absolute;padding:8px 16px;border-radius:10px;font-size:24px;letter-spacing:2px;text-transform:uppercase;font-weight:600;background:rgba(255,255,255,.12);color:#cfe9f8;border:1px solid rgba(190,230,255,.35)}}
svg{{overflow:visible}}
.gt{{position:relative}}
.gt::after{{content:"";position:absolute;left:12%;right:12%;bottom:-2px;height:4px;border-radius:4px;background:linear-gradient(90deg,transparent,#ff7a1f 30%,#ffc59c 50%,#ff7a1f 70%,transparent);box-shadow:0 0 18px 2px rgba(236,100,8,.65)}}
.gt::before{{content:"";position:absolute;left:14px;top:14px;width:26px;height:26px;border-left:2.5px solid rgba(191,233,255,.7);border-top:2.5px solid rgba(191,233,255,.7);border-radius:9px 0 0 0}}
.gw::after{{content:"";position:absolute;left:10%;right:10%;bottom:-3px;height:5px;border-radius:5px;background:linear-gradient(90deg,transparent,#ec6408 30%,#ff9a4d 50%,#ec6408 70%,transparent);box-shadow:0 6px 22px rgba(236,100,8,.45)}}
.hud i{{position:absolute;display:block}}
"""

# ---------- icons ----------
P = {
 "search": '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/>',
 "graph": '<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><circle cx="12" cy="10" r="2.2"/><path d="M7 7l3 2M17 7l-3 2M12 12.2v3.6"/>',
 "depth": '<circle cx="4" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><path d="M6 12h4M14 12h4"/><path d="M4 5v2M12 5v2M20 5v2"/>',
 "grow": '<path d="M4 20V10M10 20V6M16 20v-8M22 20V3"/>',
 "ai": '<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/><path d="M9.5 14.5l2.5-5 2.5 5M10.3 13h3.4"/>',
 "code": '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',
 "shield": '<path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 "lock": '<rect x="4.5" y="10.5" width="15" height="11" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 15v2.5"/>',
 "key": '<circle cx="7.5" cy="14.5" r="4.5"/><path d="M10.8 11.2L20 2M16 6l3 3M14 8l2.5 2.5"/>',
 "log": '<path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9 11h6M9 14.5h6M9 18h4"/>',
 "users": '<circle cx="9" cy="8" r="3.3"/><path d="M3 20c.6-3.6 3-5.6 6-5.6s5.4 2 6 5.6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.2c2.6.2 4.2 2 4.6 5"/>',
 "live": '<path d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6"/><path d="M17.7 2.5v4h-4M6.3 21.5v-4h4"/>',
 "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 "alert": '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5v.5"/>',
 "user": '<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.4 4-7 8-7s7.2 2.6 8 7"/>',
 "card": '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
 "tx": '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
 "phone": '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 "list": '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="4.5" cy="18" r="1.3"/>',
 "bank": '<path d="M3 9.5L12 4l9 5.5z"/><path d="M5 10v8M9.7 10v8M14.3 10v8M19 10v8M3 21h18"/>',
 "car": '<path d="M3 16v-3.5l2.2-5A2 2 0 0 1 7 6.3h10a2 2 0 0 1 1.8 1.2l2.2 5V16"/><path d="M3 16h18v2.5H3z"/><circle cx="7" cy="16" r="1.6"/><circle cx="17" cy="16" r="1.6"/>',
 "ad": '<rect x="2.5" y="4.5" width="19" height="14" rx="2"/><path d="M6.5 15l2.5-6.5 2.5 6.5M7.3 13h3.4M14.5 8.5v6.5h1.5a3.2 3.2 0 0 0 0-6.5z"/>',
 "check": '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 "doc": '<path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9 12h6M9 16h6"/>',
 "db": '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
}
_gid = [0]
def icon(n, size=56, col=None, sw=2):
    _gid[0] += 1; g = f"g{_gid[0]}"
    stroke = col or f"url(#{g})"
    defs = "" if col else f'<defs><linearGradient id="{g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f7ff"/><stop offset=".55" stop-color="#8fd3ff"/><stop offset="1" stop-color="{BLUE}"/></linearGradient></defs>'
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" style="display:block">{defs}{P[n]}</svg>'

# ---------- placement ----------
def o(x, y, inner, z=0, rx=0, ry=0, rz=0, l="mid", w=None, h=None, cls="", st="", blur=0, op=1):
    t = f"translate(-50%,-50%) translate3d(0,0,{z}px) rotateX({rx}deg) rotateY({ry}deg) rotateZ({rz}deg)"
    sz = (f"width:{w}px;" if w else "") + (f"height:{h}px;" if h else "")
    fx = f"filter:blur({blur}px);" if blur else ""
    return f'<div class="o {cls}" data-l="{l}" style="left:{x}px;top:{y}px;{sz}transform:{t};opacity:{op};{fx}{st}">{inner}</div>'

def stand(x, y, inner, tilt, l="mid", z=0):
    """element standing upright on a tilted floor plane (plane coords)"""
    return (f'<div class="o" data-l="{l}" style="left:{x}px;top:{y}px;transform:translate(-50%,-100%) translateZ({z}px) rotateX({-tilt}deg);transform-origin:50% 100%">{inner}</div>')

def plane(x, y, w, h, inner, tilt=62, l="mid", rz=0, svg="", sc=1):
    return (f'<div class="o" data-l="{l}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;transform:translate(-50%,-50%) scale({sc}) rotateX({tilt}deg) rotateZ({rz}deg)">'
            f'<svg width="{w}" height="{h}" style="position:absolute;left:0;top:0">{svg}</svg>{inner}</div>')

def floor(y=980, tilt=80, l="floor", op=1):
    return ""  # v6
    r = random.Random(y * 7 + tilt); p = ""
    for i in range(16):
        horiz = i % 2 == 0; gx = 1300 + r.randrange(0, 13) * 130; gy = 1500 + r.randrange(0, 8) * 130; L = r.choice([120, 200, 300])
        p += (f'<div style="position:absolute;left:{gx}px;top:{gy-1}px;width:{L}px;height:4px;border-radius:4px;background:linear-gradient(90deg,transparent,#ff7a1f);box-shadow:0 0 14px #ec6408"></div>' if horiz else
              f'<div style="position:absolute;left:{gx-1}px;top:{gy}px;width:4px;height:{L}px;border-radius:4px;background:linear-gradient(180deg,transparent,#8fd3ff);box-shadow:0 0 14px #43a4dc"></div>')
    return o(960, y, f'<div class="floor"></div>{p}', rx=tilt, l=l, w=4200, h=2600, op=op)

def arc(top=840, l="floor", op=1):
    return ""  # v6
    return f'<div class="o arc" data-l="{l}" style="left:-490px;top:{top}px;opacity:{op}"></div>'

def net(seed=1, dark=True, op=1.0, clear=(560, 1360, 220, 860)):
    """faint graph network behind everything; keeps the middle clear"""
    r = random.Random(seed); pts = []
    while len(pts) < 60:
        x, y = r.uniform(30, 1890), r.uniform(30, 1050)
        if clear[0] < x < clear[1] and clear[2] < y < clear[3]: continue
        pts.append((x, y))
    col = "#8fd3ff" if dark else BLUE
    s = []
    for i, (x, y) in enumerate(pts):
        d = sorted(range(len(pts)), key=lambda j: (pts[j][0]-x)**2 + (pts[j][1]-y)**2)[1:4]
        for j in d:
            if j > i: s.append(f'<line x1="{x:.0f}" y1="{y:.0f}" x2="{pts[j][0]:.0f}" y2="{pts[j][1]:.0f}" stroke="{col}" stroke-width="1.6" opacity=".34"/>')
    for x, y in pts:
        s.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r.uniform(2.5,5):.1f}" fill="{col}" opacity=".7"/>')
    return f'<svg data-l="net" width="1920" height="1080" style="position:absolute;left:0;top:0;opacity:{op}">{"".join(s)}</svg>'

def decor(theme, fid):
    return ""  # v6: neural network texture only
    """rich environment: light beams, depth bokeh (blue + orange), HUD ticks and corners, far glass shards, floor pulses"""
    r = random.Random("d" + fid); dark = theme == "dark"; out = ""
    if theme == "blue": dark = False
    # light beams
    bc = "rgba(120,200,255,.10)" if dark else "rgba(255,255,255,.55)"
    oc = "rgba(236,100,8,.10)" if dark else "rgba(236,100,8,.07)"
    out += (f'<div data-l="bg" style="position:absolute;inset:0;background:linear-gradient(112deg,transparent 18%,{bc} 30%,transparent 44%),linear-gradient(72deg,transparent 56%,{oc} 70%,transparent 84%)"></div>')
    # bokeh
    b = ""
    for i in range(54):
        x, y = r.uniform(0, 1920), r.uniform(0, 1080)
        if 420 < x < 1500 and 200 < y < 880 and r.random() < .8: continue
        sz = r.choice([6, 8, 10, 14, 22, 34, 60]); org = r.random() < .42
        c = ("255,138,60" if org else "143,211,255") if dark else ("236,100,8" if org else "67,164,220")
        a = (.5 if sz < 20 else .16) * (1 if dark else .8)
        if org: continue  # v3: no orange dust
        b += f'<i style="left:{x:.0f}px;top:{y:.0f}px;width:{sz}px;height:{sz}px;border-radius:50%;background:radial-gradient(circle,rgba({c},{a}) 0%,rgba({c},{a*.5:.2f}) 55%,transparent 72%);filter:blur({0 if sz<12 else sz/14:.1f}px)"></i>'
    out += f'<div class="hud" data-l="net" style="position:absolute;inset:0">{b}</div>'
    # HUD: corner brackets + tick rulers + orange markers (no text)
    hc = "rgba(191,233,255,.42)" if dark else ("rgba(255,255,255,.7)" if theme == "blue" else "rgba(26,109,163,.38)")
    h = ""
    for (x, y, bx, by) in ((28, 28, "left", "top"), (1852, 28, "right", "top"), (28, 1012, "left", "bottom"), (1852, 1012, "right", "bottom")):
        h += f'<i style="left:{x}px;top:{y}px;width:40px;height:40px;border-{bx}:3px solid {hc};border-{by}:3px solid {hc}"></i>'
    for k in range(25):
        L = 22 if k % 6 == 0 else 10
        h += f'<i style="left:28px;top:{300+k*20}px;width:{L}px;height:2px;background:{hc}"></i><i style="right:28px;top:{300+k*20}px;width:{L}px;height:2px;background:{hc}"></i>'
    my = 300 + r.randrange(2, 22) * 20
    h += f'<i style="left:28px;top:{my-4}px;width:34px;height:10px;border-radius:5px;background:#ec6408;box-shadow:0 0 14px #ec6408"></i><i style="right:28px;top:{1080-my-4}px;width:34px;height:10px;border-radius:5px;background:#ec6408;box-shadow:0 0 14px #ec6408"></i>'
    for k in range(9):
        h += f'<i style="left:{880+k*20}px;bottom:26px;width:2px;height:{16 if k==4 else 8}px;background:{hc}"></i>'
    out += f'<div class="hud" data-l="net" style="position:absolute;inset:0">{h}</div>'
    # far glass shards + data cubes floating in depth (dark frames)
    if dark:
        for i in range(7):
            x = r.choice([r.uniform(40, 330), r.uniform(1590, 1880)]); y = r.uniform(120, 960); z = r.uniform(-900, -350); w = r.uniform(70, 150)
            org = i % 3 == 0
            bd = "rgba(255,138,60,.75)" if org else "rgba(143,211,255,.55)"
            inner = (f'<div style="width:{w:.0f}px;height:{w*r.uniform(.6,1):.0f}px;border-radius:{w*.2:.0f}px;border:2px solid {bd};background:linear-gradient(150deg,rgba(67,164,220,.20),rgba(7,22,44,.5));'
                     f'box-shadow:inset 0 0 26px {"rgba(236,100,8,.35)" if org else "rgba(67,164,220,.35)"}"></div>')
            out += o(x, y, inner, z=z, rx=r.uniform(-30, 30), ry=r.uniform(-50, 50), rz=r.uniform(-25, 25), l="floor", blur=2.2, op=.7)
    return out

def hl(x, y, text, size=76, align="left", w=None, l="text", anchor="tl"):
    tr = {"tl": "", "tc": "translateX(-50%)", "c": "translate(-50%,-50%)"}[anchor]
    return f'<div class="hl" data-l="{l}" style="left:{x}px;top:{y}px;font-size:{size}px;text-align:{align};{f"width:{w}px;" if w else "white-space:nowrap;"}transform:{tr}">{text}</div>'

def kick(x, y, text, anchor="tl"):
    tr = "translateX(-50%)" if anchor == "tc" else ""
    return f'<div class="kick" data-l="text" style="left:{x}px;top:{y}px;transform:{tr};white-space:nowrap"><span style="display:inline-block;width:44px;height:5px;border-radius:3px;background:#ec6408;vertical-align:middle;margin-right:16px"></span>{text}</div>'

def gtile(ic=None, label="", w=200, h=200, text="", fs=34, cls="gt", sub="", col=None):
    inner = ""
    if ic: inner += f'<div style="display:flex;justify-content:center">{icon(ic, int(min(w,h)*.42), col)}</div>'
    if text: inner += f'<div style="font-size:{fs}px;font-weight:700;text-align:center;line-height:1.05;letter-spacing:-.5px">{text}</div>'
    if sub: inner += f'<div style="font-size:{int(fs*.55)}px;font-weight:500;text-align:center;opacity:.75;margin-top:6px">{sub}</div>'
    lab = f'<div class="cap" style="position:absolute;top:{h+22}px;left:50%;transform:translateX(-50%)">{label}</div>' if label else ""
    return f'<div class="{cls}" style="position:relative;width:{w}px;height:{h}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">{inner}{lab}</div>'

def tg_tile(w=330, h=190):
    return (f'<div class="gt" style="width:{w}px;height:{h}px;display:flex;align-items:center;justify-content:center;'
            f'box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 12px 0 -3px #071a33,0 0 70px rgba(236,100,8,.0),0 0 60px rgba(67,164,220,.55),0 46px 90px rgba(0,0,0,.6)">'
            f'<img src="../logo_white_tight.png" style="width:{w*.78:.0f}px"></div>')

def name_tile(name, w=330, h=190, fs=40, badge=False):
    b = (f'<div class="pill" style="position:absolute;z-index:2;left:50%;bottom:-30px;transform:translateX(-50%);font-size:27px;padding:10px 20px;white-space:nowrap;'
         f'background:#0d3a66;border:1.5px solid #8fd3ff;color:#dff3ff">{icon("search",26,"#8fd3ff",2.4)} Vector search <span style="color:#ff8a3c">&#10003;</span></div>') if badge else ""
    return (f'<div class="gt" style="position:relative;width:{w}px;height:{h}px;display:flex;align-items:center;justify-content:center">'
            f'<div style="display:flex;align-items:center;gap:14px">{icon("db", int(fs*1.15))}<span style="font-size:{fs}px;font-weight:700;letter-spacing:-.5px">{name}</span></div>{b}</div>')

CHECK = ["Fast at depth, at your scale", "Native hybrid graph + vector", "Explainable and auditable",
         "Production proof at your scale", "Tested on your own data"]

def checklist(ticked, hi, rows=4, w=900):
    rs = []
    for i in range(rows):
        on = i < ticked; h = i == hi
        disc_bg = (ORANGE if h else BLUE) if on else "rgba(255,255,255,.08)"
        mark = icon("check", 34, "#fff", 3.2) if on else f'<span style="font-size:24px;opacity:.5">{i+1}</span>'
        txt = (f'<span style="font-size:{40 if h else 32}px;font-weight:{700 if h else 600};opacity:{1 if on else 0}">{CHECK[i]}</span>'
               + ("" if on else '<span style="position:absolute;left:96px;top:50%;width:380px;height:14px;margin-top:-7px;border-radius:7px;background:rgba(255,255,255,.10)"></span>'))
        glow = "background:rgba(67,164,220,.20);box-shadow:0 0 0 2px #8fd3ff,0 0 50px rgba(67,164,220,.6);" if h else ""
        rs.append(f'<div style="position:relative;display:flex;align-items:center;gap:26px;padding:22px 26px;border-radius:24px;{glow}">'
                  f'<div class="disc" style="width:64px;height:64px;background:{disc_bg};border:2px solid {("#ffc59c" if h else "#bfe9ff") if on else "rgba(255,255,255,.2)"};{"box-shadow:0 0 26px rgba(236,100,8,.8)" if h else ""}">{mark}</div>{txt}</div>')
    head = (f'<div style="display:flex;align-items:center;gap:16px;margin:0 26px 14px;font-size:22px;letter-spacing:4px;text-transform:uppercase;font-weight:600;color:#8fd3ff">'
            f'{icon("list",30,"#8fd3ff")} Evaluation checklist<span style="margin-left:auto;display:flex;gap:8px">' + "".join(f'<i style="display:block;width:46px;height:10px;border-radius:5px;background:{"#ff7a1f" if k < ticked else "rgba(255,255,255,.14)"};box-shadow:{"0 0 12px #ec6408" if k < ticked else "none"}"></i>' for k in range(5)) + '</span></div>')
    return f'<div class="gt" style="width:{w}px;padding:40px 34px">{head}{"".join(rs)}</div>'

def page(theme, body, fid="f00"):
    body = decor(theme, fid) + body
    bg = {"dark": "bgd", "light": "bgl", "blue": "bgb"}[theme]
    return (f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head>'
            f'<body class="{"lt" if theme=="light" else ""}"><div class="L {bg}" data-l="bg"></div><div class="W">{body}</div></body></html>')

FR = {}
def fr(fid, theme):
    def deco(fn):
        FR[fid] = (theme, fn); return fn
    return deco

# ===================== CHAPTER 1 =====================
@fr("f01", "dark")
def f01():
    tiles = [  # far cloud of tiles (shuffling), x,y,z,rx,ry,rz,kind
        (250, 250, -900, 12, 30, -8, "graph"), (1650, 220, -1000, -10, -28, 10, "db"), 
         (960, 120, -1300, 0, 0, 4, "depth"), (110, 560, -500, 0, 40, -4, "code"),
        (1820, 560, -560, 0, -40, 6, "shield"), (560, 80, -1100, 30, 10, 0, "grow"), (1380, 60, -1150, 30, -10, 0, "live"),
    ]
    s = arc(860) + net(1)
    for x, y, z, rx, ry, rz, ic in tiles:
        s += o(x, y, gtile(ic, w=170, h=170), z=z, rx=rx, ry=ry, rz=rz, l="mid", blur=2.5 if z < -900 else 1, op=.75)
    s += o(450, 440, name_tile("Neo4j"), z=60, rx=8, ry=24, rz=-6, l="hero")
    s += o(1470, 440, name_tile("Amazon Neptune", w=430, fs=36), z=20, rx=8, ry=-24, rz=5, l="hero")
    s += o(960, 350, tg_tile(), z=200, rx=10, ry=0, rz=-2, l="hero")
    s += o(760, 210, name_tile("Others", w=240, h=150, fs=30), z=-380, rx=-4, ry=14, rz=-10, l="mid", blur=1, op=.85)
    s += o(1200, 190, name_tile("Others", w=240, h=150, fs=30), z=-420, rx=-4, ry=-14, rz=8, l="mid", blur=1, op=.8)
    s += hl(960, 690, 'Which graph database for <b>AI</b>?', 96, "center", anchor="tc")
    s += kick(960, 640, "Chapter 1 &middot; The 5 questions to ask", "tc")
    return s

@fr("f02", "dark")
def f02():
    s = arc(860, op=.9) + net(1, op=.7)
    for x, y, z, ry, rz, t, w in [(420, 300, -500, 24, -6, "Neo4j", 330), (1500, 300, -540, -24, 5, "Amazon Neptune", 430), (300, 860, -800, 30, 4, "Others", 240), (1640, 880, -820, -30, -6, "Others", 240)]:
        s += o(x, y, name_tile(t, w=w), z=z, rx=6, ry=ry, rz=rz, l="mid", blur=3, op=.55)
    s += o(960, 200, tg_tile(), z=-620, rx=6, rz=-2, l="mid", blur=3, op=.55)
    # the light line that freezes the shuffle
    s += o(960, 690, '<div style="width:1500px;height:4px;border-radius:2px;background:linear-gradient(90deg,transparent,#ff9a4d 20%,#fff 50%,#ff9a4d 80%,transparent);box-shadow:0 0 30px #ff7a1f,0 0 80px rgba(236,100,8,.75)"></div>', l="hero")
    s += hl(960, 400, 'Match the <em>workload</em>,', 112, "center", anchor="tc")
    s += hl(960, 540, 'not the brand', 112, "center", anchor="tc")
    return s

@fr("f03", "dark")
def f03():
    q = [("depth", "Query depth", "How deep do queries go?"), ("grow", "Size and change", "How big? How fast does it change?"),
         ("ai", "AI retrieval", "Will AI models retrieve from it?"), ("code", "Query language", "Who writes queries, in what?"),
         ("shield", "Governance", "What do security and audit demand?")]
    s = floor(1010, 80) + net(3, op=.8, clear=(380, 1540, 150, 960))
    # staircase of slabs receding back and up (one at a time)
    for i, (ic, t, sub) in enumerate(q):
        z = -i * 170; y = 900 - i * 150; x = 1130 + i * 30
        card = (f'<div class="gt" style="width:820px;height:140px;display:flex;align-items:center;gap:30px;padding:0 38px">'
                f'<div class="disc" style="width:72px;height:72px;background:{ORANGE};font-size:36px;box-shadow:0 0 26px rgba(236,100,8,.75)">{i+1}</div>'
                f'{icon(ic,62)}<div style="font-size:56px;font-weight:700;letter-spacing:-.5px;white-space:nowrap">{t}</div></div>')
        s += o(x, y, card, z=z, rx=14, ry=-16, l="hero", op=1)
    s += hl(110, 380, 'Before you<br>shortlist:<br><b>5 questions</b>', 84)
    return s

# ===================== CHAPTER 2 =====================
@fr("f04", "light")
def f04():
    bars = "".join(f'<div style="flex:1;height:{h}%;border-radius:10px 10px 0 0;background:linear-gradient(180deg,#5fd39a,#22b573);box-shadow:0 0 18px rgba(34,181,115,.45)"></div>' for h in (62, 70, 78, 84, 90, 95))
    screen = (f'<div class="gw" style="width:980px;height:620px;padding:46px 54px;position:relative;overflow:hidden">'
              f'<div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:30px;font-weight:700">Vendor benchmark</div>'
              f'<div class="pill" style="font-size:22px;padding:10px 20px;background:#e8f7ef;color:#178a55">All green &#10003;</div></div>'
              f'<div style="position:absolute;left:54px;right:54px;bottom:60px;top:150px;display:flex;align-items:flex-end;gap:26px;border-bottom:3px solid rgba(10,38,71,.15)">{bars}</div>'
              f'<div style="position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.75) 75%,rgba(255,255,255,.95));"></div></div>')
    s = floor(1010, 80) + net(4, dark=False, op=.8, clear=(300, 1700, 120, 1000))
    s += o(1230, 520, screen, z=-40, rx=6, ry=-26, l="hero")
    s += o(1340, 200, '<div style="padding:16px 34px;border:6px solid #ec6408;border-radius:18px;color:#ec6408;font-size:46px;font-weight:700;letter-spacing:5px;background:rgba(255,255,255,.85)">SYNTHETIC TEST</div>', z=120, ry=-26, rz=-7, l="hero")
    # fading dust on the right edge of the screen
    r = random.Random(7)
    dust = "".join(f'<div style="position:absolute;left:{r.uniform(0,300):.0f}px;top:{r.uniform(0,600):.0f}px;width:{r.uniform(6,16):.0f}px;height:{r.uniform(6,16):.0f}px;border-radius:3px;background:#7fd4a6;opacity:{r.uniform(.25,.7):.2f}"></div>' for _ in range(40))
    s += o(1700, 560, f'<div style="position:relative;width:300px;height:600px">{dust}</div>', z=40, ry=-26, l="mid")
    s += hl(110, 300, 'Synthetic<br><span style="color:#ec6408">&ne;</span> your<br>workload', 104)
    s += o(330, 840, '<div style="display:flex;gap:14px"><span class="pill" style="background:#fff;color:#0a2647;box-shadow:0 10px 30px rgba(10,38,71,.15)">Simple lookups</span><span class="pill" style="background:#fff;color:#0a2647;box-shadow:0 10px 30px rgba(10,38,71,.15)">Small data</span></div>', l="text", cls="ost")
    s += kick(110, 230, "Chapter 2 &middot; Real-time performance")
    return s

@fr("f05", "dark")
def f05():
    W_, H_ = 1240, 620; X0, Y0, X1, Y1 = 150, 80, 1180, 520
    xs = {2: 0, 5: .22, 10: .6, 15: 1.0}
    def px(d): return X0 + (X1 - X0) * xs[d]
    typ = [(2, .12), (5, .36), (10, .72), (15, .97)]; bfd = [(2, .08), (5, .1), (10, .13), (15, .16)]
    def path(pts): return " ".join(f'{"M" if i==0 else "L"}{px(d):.0f},{Y1-(Y1-Y0)*v:.0f}' for i, (d, v) in enumerate(pts))
    def curve(pts):
        p = [(px(d), Y1 - (Y1 - Y0) * v) for d, v in pts]; s = f"M{p[0][0]:.0f},{p[0][1]:.0f}"
        for a, b in zip(p, p[1:]):
            mx = (a[0] + b[0]) / 2; s += f" C{mx:.0f},{a[1]:.0f} {mx:.0f},{b[1]:.0f} {b[0]:.0f},{b[1]:.0f}"
        return s
    ticks = "".join(f'<line x1="{px(d):.0f}" y1="{Y0}" x2="{px(d):.0f}" y2="{Y1}" stroke="#8fd3ff" stroke-opacity=".14" stroke-width="2"/>'
                    f'<text x="{px(d):.0f}" y="{Y1+50}" fill="#ff9a4d" font-size="32" font-weight="700" text-anchor="middle">{d}</text>' for d in xs)
    dots = "".join(f'<circle cx="{px(d):.0f}" cy="{Y1-(Y1-Y0)*v:.0f}" r="11" fill="#9aa9b8"/>' for d, v in typ)
    dots += "".join(f'<circle cx="{px(d):.0f}" cy="{Y1-(Y1-Y0)*v:.0f}" r="12" fill="{BLUE}" stroke="#e8f7ff" stroke-width="4"/>' for d, v in bfd)
    svg = (f'<svg width="{W_}" height="{H_}" style="position:absolute;left:0;top:0;font-family:Urbane">{ticks}'
           f'<line x1="{X0}" y1="{Y1}" x2="{X1+20}" y2="{Y1}" stroke="#d6eefb" stroke-width="3"/><line x1="{X0}" y1="{Y0-20}" x2="{X0}" y2="{Y1}" stroke="#d6eefb" stroke-width="3"/>'
           f'<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ec6408" stop-opacity=".42"/><stop offset="1" stop-color="#ec6408" stop-opacity="0"/></linearGradient><linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#43a4dc" stop-opacity=".5"/><stop offset="1" stop-color="#43a4dc" stop-opacity="0"/></linearGradient></defs>'
           f'<path d="{curve(typ)} L{X1},{Y1} L{X0},{Y1} Z" fill="url(#ga)"/><path d="{curve(bfd)} L{X1},{Y1} L{X0},{Y1} Z" fill="url(#gb)"/>'
           + "".join(f'<line x1="{X0}" y1="{Y1-(Y1-Y0)*k/5:.0f}" x2="{X1}" y2="{Y1-(Y1-Y0)*k/5:.0f}" stroke="#8fd3ff" stroke-opacity=".12" stroke-width="2" stroke-dasharray="4 10"/>' for k in range(1, 6)) +
           f'<line x1="{X1}" y1="{Y1-(Y1-Y0)*.97+16:.0f}" x2="{X1}" y2="{Y1-(Y1-Y0)*.16-16:.0f}" stroke="#ff7a1f" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>'
           f'<circle cx="{X1}" cy="{Y1-(Y1-Y0)*.97:.0f}" r="26" fill="none" stroke="#ff7a1f" stroke-width="4" opacity=".9"/><circle cx="{X1}" cy="{Y1-(Y1-Y0)*.97:.0f}" r="42" fill="none" stroke="#ff7a1f" stroke-width="2" opacity=".45"/>'
           f'<path d="{curve(typ)}" stroke="#c3ccd6" stroke-width="8" fill="none" stroke-linecap="round"/>'
           f'<path d="{curve(bfd)}" stroke="{BLUE}" stroke-width="26" opacity=".25" fill="none"/><path d="{curve(bfd)}" stroke="#7fd0ff" stroke-width="9" fill="none" stroke-linecap="round"/>{dots}'
           f'<text x="{X1-10}" y="{Y1-(Y1-Y0)*.97-30}" fill="#c9d3dc" font-size="30" font-weight="700" text-anchor="end">Typical database</text>'
           f'<text x="{X1-10}" y="{Y1-(Y1-Y0)*.16-34}" fill="#8fd3ff" font-size="32" font-weight="700" text-anchor="end">Built for depth</text>'
           f'<text x="{(X0+X1)/2:.0f}" y="{Y1+100}" fill="#d6eefb" font-size="26" font-weight="600" text-anchor="middle" letter-spacing="3">QUERY DEPTH (STEPS)</text>'
           f'<text x="{X0-50}" y="{(Y0+Y1)/2:.0f}" fill="#d6eefb" font-size="26" font-weight="600" text-anchor="middle" letter-spacing="3" transform="rotate(-90 {X0-50} {(Y0+Y1)/2:.0f})">RESPONSE TIME</text></svg>')
    panel = f'<div class="gt" style="position:relative;width:{W_}px;height:{H_+70}px">{svg}<div class="ill" style="left:190px;top:26px">Illustrative</div></div>'
    s = floor(1040, 80) + net(5, op=.7, clear=(200, 1720, 120, 1000))
    s += o(1040, 590, panel, z=-160, rx=14, ry=-16, l="hero")
    # hop chain under the depth axis: start node + 15 hops (16 nodes, 15 links); lit nodes = hops 2, 5, 10, 15
    HOT = (2, 5, 10, 15)
    def hnode(i):
        if i == 0:
            return f'<div class="disc" style="position:absolute;left:{i*80-6}px;top:-6px;width:52px;height:52px;background:#0a2647;border:5px solid #8fd3ff;box-sizing:border-box;box-shadow:0 0 18px #43a4dc"></div><div style="position:absolute;left:-40px;top:50px;width:120px;text-align:center;font:700 30px Urbane;color:#8fd3ff;letter-spacing:2px">START</div>'
        hot = i in HOT
        lab = f'<div style="position:absolute;left:{i*80-30}px;top:50px;width:100px;text-align:center;font:800 40px Urbane;color:#ff9a4a">{i}</div>' if hot else ''
        return f'<div class="disc" style="position:absolute;left:{i*80}px;top:0;width:40px;height:40px;background:{"#ff7a1f" if hot else "rgba(143,211,255,.35)"};box-shadow:0 0 {22 if hot else 0}px #ec6408"></div>{lab}'
    hops = "".join(hnode(i) for i in range(16))
    s += o(1100, 945, f'<div style="position:relative;width:1360px;height:100px"><div style="position:absolute;left:80px;right:80px;top:18px;height:4px;background:rgba(143,211,255,.45)"></div><div style="position:absolute;left:60px;top:0;width:1240px;height:100px">{hops}</div></div>', rx=48, z=160, l="mid")
    s += hl(110, 112, 'Test at depth: <b>5, 10, 15 steps</b>', 72)
    return s

def dial(label, ic, val, sub):
    r = 170; L = math.pi * (r - 24)
    a = math.pi * (1 - val)
    nx, ny = r + (r - 50) * math.cos(a), r - (r - 50) * math.sin(a)
    ticks = "".join(f'<line x1="{r+(r-60)*math.cos(math.pi*k/10):.0f}" y1="{r-(r-60)*math.sin(math.pi*k/10):.0f}" x2="{r+(r-74)*math.cos(math.pi*k/10):.0f}" y2="{r-(r-74)*math.sin(math.pi*k/10):.0f}" stroke="#d6eefb" stroke-opacity=".5" stroke-width="3"/>' for k in range(11))
    g = (f'<svg width="{2*r}" height="{r+10}" style="display:block;margin:0 auto">{ticks}'
         f'<path d="M4,{r} A{r-4},{r-4} 0 0 1 {2*r-4},{r}" stroke="rgba(143,211,255,.35)" stroke-width="2" fill="none" stroke-dasharray="2 8"/>'
         f'<path d="M{r+(r-24)*math.cos(math.pi*.22):.0f},{r-(r-24)*math.sin(math.pi*.22):.0f} A{r-24},{r-24} 0 0 1 {2*r-24},{r}" stroke="#ec6408" stroke-width="26" fill="none" stroke-linecap="round" opacity=".85"/>'
         f'<path d="M24,{r} A{r-24},{r-24} 0 0 1 {2*r-24},{r}" stroke="rgba(255,255,255,.12)" stroke-width="26" fill="none" stroke-linecap="round"/>'
         f'<path d="M24,{r} A{r-24},{r-24} 0 0 1 {2*r-24},{r}" stroke="#7fd0ff" stroke-width="26" fill="none" stroke-linecap="round" stroke-dasharray="{L*val:.0f} 2000" style="filter:drop-shadow(0 0 10px #43a4dc)"/>'
         f'<line x1="{r}" y1="{r}" x2="{nx:.0f}" y2="{ny:.0f}" stroke="#ff7a1f" stroke-width="10" stroke-linecap="round" style="filter:drop-shadow(0 0 8px #ec6408)"/><circle cx="{r}" cy="{r}" r="17" fill="#ff7a1f"/></svg>')
    return (f'<div class="gt" style="width:440px;height:400px;padding:34px 20px;border-radius:50px;display:flex;flex-direction:column;align-items:center;gap:14px">'
            f'<div style="display:flex;align-items:center;gap:14px">{icon(ic,46)}<span style="font-size:36px;font-weight:700">{label}</span></div>{g}'
            f'<div style="font-size:24px;font-weight:500;opacity:.8;text-align:center">{sub}</div></div>')

@fr("f06", "dark")
def f06():
    s = arc(900) + net(6, op=.7, clear=(120, 1800, 160, 960))
    s += o(430, 600, dial("Concurrency", "users", .78, "Hundreds of users at once"), z=90, rx=10, ry=26, l="hero")
    s += o(960, 560, dial("Live updates", "live", .6, "Data changing mid-query"), z=230, rx=10, l="hero")
    s += o(1490, 600, dial("Latency", "clock", .4, "Under production load"), z=90, rx=10, ry=-26, l="hero")
    s += hl(960, 112, 'Test under <b>real conditions</b>', 72, "center", anchor="tc")
    return s

def check_frame(n, seed):
    s = floor(1030, 80) + net(seed, op=.75, clear=(380, 1700, 80, 1000))
    s += o(1100, 540, checklist(n, n - 1), z=0, rx=8, ry=-20, l="hero")
    s += o(1100, 540, '<div style="width:1000px;height:600px;border-radius:50%;background:radial-gradient(closest-side,rgba(67,164,220,.35),transparent)"></div>', z=-300, l="mid")
    s += o(300, 215, f'<div style="font-weight:700;line-height:1;white-space:nowrap;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.45)"><span style="font-size:150px;color:#ff7a1f">{n}</span><span style="font-size:60px;opacity:.6"> / 5</span></div>', z=150, ry=14, l="text", cls="ost")
    s += hl(110, 330, CHECK[n-1].replace(", ", ",<br>").replace(" + ", "<br>+ ").replace(" and ", "<br>and "), 58, w=480)
    return s

@fr("f07", "dark")
def f07(): return check_frame(1, 7)

# ===================== CHAPTER 3 =====================
@fr("f08", "dark")
def f08():
    s = floor(1000, 80) + net(8, op=.7, clear=(100, 1820, 300, 900))
    names = [("Neo4j", 340), ("Amazon Neptune", 430), ("TigerGraph", 340), ("Others", 300), ("Others", 300)]
    for i, (n, w) in enumerate(names):
        z = 230 - i * 100; x = 330 + i * 330; y = 580 - i * 8
        t = tg_tile(w, 210) if n == "TigerGraph" else None
        if n == "TigerGraph":
            t = t[:-6] + (f'<div class="pill" style="position:absolute;z-index:2;left:50%;bottom:-30px;transform:translateX(-50%);font-size:27px;padding:10px 20px;white-space:nowrap;background:#0d3a66;border:1.5px solid #8fd3ff;color:#dff3ff">{icon("search",26,"#8fd3ff",2.4)} Vector search <span style="color:#ff8a3c">&#10003;</span></div></div>')
            t = t.replace('class="gt" style="', 'class="gt" style="position:relative;', 1)
        else:
            t = name_tile(n, w=w, h=210, fs=38, badge=True)
        s += o(x, y, t, z=z, rx=6, ry=-28, l="hero" if i < 3 else "mid", blur=0 if i < 3 else 1.2)
    s += hl(960, 150, 'AI-ready <span style="opacity:.55">vs</span> <b>traditional</b>?', 84, "center", anchor="tc")
    s += kick(960, 96, "Chapter 3 &middot; Hybrid search: native vs bolted-on", "tc")
    s += o(960, 950, '<div class="pill" style="font-size:34px;background:rgba(255,255,255,.1);border:1.5px solid rgba(190,230,255,.4);color:#dff3ff">&ldquo;Does it have vectors?&rdquo; is the <span style="color:#ff8a3c;margin-left:.3em">wrong question</span></div>', l="text", cls="ost")
    return s

def cube(sz=380, label="One engine"):
    h = sz / 2
    face = (f'position:absolute;left:0;top:0;width:{sz}px;height:{sz}px;border-radius:26px;background:linear-gradient(150deg,rgba(143,211,255,.30),rgba(10,38,71,.55));'
            f'border:3px solid rgba(191,233,255,.95);box-shadow:inset 0 0 70px rgba(67,164,220,.75),0 0 40px rgba(67,164,220,.35)')
    tf = [f"translateZ({h}px)", f"rotateY(180deg) translateZ({h}px)", f"rotateY(90deg) translateZ({h}px)",
          f"rotateY(-90deg) translateZ({h}px)", f"rotateX(90deg) translateZ({h}px)", f"rotateX(-90deg) translateZ({h}px)"]
    faces = "".join(f'<div style="{face};transform:{t}"></div>' for t in tf)
    core = f'<div style="position:absolute;left:{h-70}px;top:{h-70}px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,#ffffff 0%,#8fd3ff 30%,rgba(67,164,220,.0) 70%)"></div>'
    front = (f'<div style="position:absolute;left:0;top:0;width:{sz}px;height:{sz}px;transform:translateZ({h+1}px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">'
             f'{icon("graph",90)}<div style="font-size:46px;font-weight:700">{label}</div><div style="font-size:28px;opacity:.85">graph + vector</div></div>')
    return f'<div style="position:relative;width:{sz}px;height:{sz}px;transform-style:preserve-3d">{core}{faces}{front}</div>'

# ---- v10: shared labelled graph for frames 9 and 10 (client round 2) ----
LG_NODES = [("doc", "Similar case", "C-2291"), ("phone", "Shared device", "D-41"),
            ("user", "Account", "1042"), ("user", "Account", "2210"), ("user", "Account", "3175")]

def lg_svg(w=500, h=300):
    """flat labelled graph for the answer card: case -> device -> 3 accounts"""
    P = [(70, h/2), (220, h/2), (390, 52), (390, h/2), (390, h-52)]
    e = "".join(f'<line x1="{P[a][0]}" y1="{P[a][1]}" x2="{P[b][0]}" y2="{P[b][1]}" stroke="{"#7fd0ff" if a==0 else "#ff8a3c"}" stroke-width="5"/>' for a, b in ((0,1),(1,2),(1,3),(1,4)))
    n = "".join(f'<circle cx="{x}" cy="{y}" r="{24 if i<2 else 20}" fill="{"#ec6408" if i>=2 else "#0a2647"}" stroke="#bfe9ff" stroke-width="5"/>' for i, (x, y) in enumerate(P))
    t = (f'<text x="{P[0][0]}" y="{P[0][1]-68}" text-anchor="middle" font-size="23" fill="#cfe9f8" font-weight="600">Similar case</text>'
         f'<text x="{P[0][0]}" y="{P[0][1]-40}" text-anchor="middle" font-size="23" fill="#fff" font-weight="700">C-2291</text>'
         f'<text x="{P[1][0]}" y="{P[1][1]+56}" text-anchor="middle" font-size="23" fill="#cfe9f8" font-weight="600">Shared device</text>'
         f'<text x="{P[1][0]}" y="{P[1][1]+84}" text-anchor="middle" font-size="23" fill="#fff" font-weight="700">D-41</text>'
         + "".join(f'<text x="{P[k][0]+34}" y="{P[k][1]+9}" font-size="25" fill="#fff" font-weight="700">Acct {lab}</text>' for k, lab in ((2,"1042"),(3,"2210"),(4,"3175"))))
    return f'<svg width="{w}" height="{h+40}" style="font-family:Urbane;overflow:visible">{e}{n}{t}</svg>'

@fr("f09", "dark")
def f09():
    s = net(9, op=.6, clear=(80, 1840, 180, 900))
    r = random.Random(9)
    cloud = "".join(f'<div style="position:absolute;left:{r.gauss(130,60):.0f}px;top:{r.gauss(110,48):.0f}px;width:14px;height:14px;border-radius:50%;background:#bfe9ff;box-shadow:0 0 12px #43a4dc;opacity:{r.uniform(.3,.8):.2f}"></div>' for _ in range(38))
    cloud += ('<div style="position:absolute;left:150px;top:96px;width:34px;height:34px;border-radius:50%;background:#ff7a1f;box-shadow:0 0 26px #ec6408"></div>'
              '<div style="position:absolute;left:142px;top:88px;width:50px;height:50px;border-radius:50%;border:3px solid #ffb27a"></div>')
    s += o(330, 380, f'<div style="position:relative;width:260px;height:220px">{cloud}</div>', z=-120, ry=24, l="hero")
    s += o(330, 215, '<div class="cap"><b style="color:#ff8a3c">1</b> &nbsp;Vector search</div>', z=-120, ry=24, l="text", cls="ost")
    s += o(330, 555, '<div style="font-size:26px;font-weight:600;color:#ffd2b0;white-space:nowrap">Similar case C-2291 &middot; 0.94</div>', z=-120, ry=24, l="text", cls="ost")
    path = (f'<svg width="300" height="200"><path d="M30,100 L150,100 M150,100 L270,30 M150,100 L270,100 M150,100 L270,170" stroke="#7fd0ff" stroke-width="6" fill="none"/>'
            + "".join(f'<circle cx="{x}" cy="{y}" r="16" fill="{"#ec6408" if x==270 else "#0a2647"}" stroke="#bfe9ff" stroke-width="5"/>' for x, y in ((30,100),(150,100),(270,30),(270,100),(270,170))) + '</svg>')
    s += o(330, 760, path, z=-120, ry=24, l="hero")
    s += o(330, 895, '<div class="cap"><b style="color:#ff8a3c">2</b> &nbsp;Graph traversal</div>', z=-120, ry=24, l="text", cls="ost")
    s += f'<svg data-l="mid" width="1920" height="1080" style="position:absolute;left:0;top:0"><path d="M520,380 C700,390 760,480 820,520" stroke="#ff8a3c" stroke-width="6" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/><path d="M520,760 C700,740 760,610 820,560" stroke="#ff8a3c" stroke-width="6" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/><path d="M1060,540 L1230,540" stroke="#ff8a3c" stroke-width="6" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/></svg>'
    s += o(900, 540, cube(), z=-230, rx=-18, ry=32, l="hero")
    ans = (f'<div class="gt" style="width:580px;padding:28px 34px 20px"><div style="font-size:25px;letter-spacing:3px;font-weight:600;color:#8fd3ff">ANSWER + PATH</div>'
           f'<div style="font-size:42px;font-weight:700;margin:8px 0 14px">3 linked accounts</div>{lg_svg()}</div>')
    s += o(1530, 560, ans, z=0, rx=6, ry=-16, l="hero")
    s += hl(960, 112, 'Can <b>one query</b> do both?', 72, "center", anchor="tc")
    chips = "".join(f'<span class="pill" style="background:rgba(255,255,255,.1);border:1.5px solid rgba(190,230,255,.4);color:#dff3ff">{t}</span>' for t in ("One query?", "Updated together?", "Connected context?"))
    s += o(960, 1000, f'<div style="display:flex;gap:18px">{chips}</div>', l="text", cls="ost")
    return s

@fr("f10", "dark")
def f10():
    s = net(10, op=.6, clear=(60, 1860, 200, 960))
    r = random.Random(4); pile = ""
    for i in range(9):
        pile += (f'<div class="o" style="left:{r.uniform(-120,120):.0f}px;top:{r.uniform(-60,140):.0f}px;transform:translate3d(0,0,{i*14}px) rotateZ({r.uniform(-28,28):.0f}deg)">'
                 f'<div style="width:250px;height:150px;border-radius:16px;background:linear-gradient(160deg,#5c6b7a,#2d3946);border:1.5px solid #8a99a8;padding:22px;box-shadow:0 14px 30px rgba(0,0,0,.5)">'
                 + "".join(f'<div style="height:10px;border-radius:5px;background:#a9b6c3;opacity:.6;margin-bottom:12px;width:{r.uniform(55,95):.0f}%"></div>' for _ in range(5)) + '</div></div>')
    s += o(440, 560, f'<div style="position:relative;width:250px;height:150px;transform-style:preserve-3d">{pile}</div>', rx=48, rz=-8, l="hero", st="transform-origin:50% 50%")
    s += o(440, 870, '<div class="cap" style="color:#c9d3dc;font-size:38px">A pile of similar text</div>', l="text", cls="ost")
    # the same labelled graph as frame 9, now in 3D: case -> shared device -> 3 accounts
    P = [(-470, 0), (-170, 0), (230, -250), (230, 0), (230, 250)]
    E = ((0, 1), (1, 2), (1, 3), (1, 4))
    W2, H2 = 1000, 700; cx, cy = 500, 350
    sv = "".join(f'<line x1="{cx+P[a][0]}" y1="{cy+P[a][1]}" x2="{cx+P[b][0]}" y2="{cy+P[b][1]}" stroke="{"#7fd0ff" if a==0 else "#ff8a3c"}" stroke-width="8"/>' for a, b in E)
    nd = ""
    for i, ((ic, k, v), (x, y)) in enumerate(zip(LG_NODES, P)):
        w = 120 if i < 2 else 100
        hot = i >= 2
        tile = gtile(ic, w=w, h=w, col="#ff8a3c" if hot else None)
        lab = (f'<div style="position:absolute;left:{w+18}px;top:50%;transform:translateY(-50%);white-space:nowrap"><div style="font-size:24px;font-weight:600;color:#cfe9f8">{k}</div><div style="font-size:34px;font-weight:700;color:{"#ff9a4a" if hot else "#fff"}">{v}</div></div>'
               if hot else
               f'<div style="position:absolute;top:{w+14}px;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap"><div style="font-size:24px;font-weight:600;color:#cfe9f8">{k}</div><div style="font-size:34px;font-weight:700">{v}</div></div>')
        nd += f'<div class="o" style="left:{cx+x-w/2}px;top:{cy+y-w/2}px;transform:translateZ({30 if i==1 else 14}px)"><div style="position:relative">{tile}{lab}</div></div>'
    s += o(1360, 520, f'<div style="position:relative;width:{W2}px;height:{H2}px;transform-style:preserve-3d"><svg width="{W2}" height="{H2}" style="position:absolute;left:0;top:0">{sv}</svg>{nd}</div>', z=-220, rx=30, ry=-10, l="hero")
    s += o(1330, 900, '<div class="cap" style="color:#ff8a3c;font-size:38px">Connected context: 1 shared device, 3 accounts</div>', l="text", cls="ost")
    s += o(745, 440, '<div style="font-size:54px;font-weight:700;opacity:.5">vs</div>', l="text")
    s += hl(960, 112, 'What does the <b>AI</b> actually get?', 72, "center", anchor="tc")
    return s

@fr("f11", "dark")
def f11(): return check_frame(2, 11)

# ===================== CHAPTER 4 =====================
@fr("f12", "light")
def f12():
    scr = (f'<div class="gw" style="width:900px;height:560px;padding:40px 44px;position:relative">'
           f'<div style="display:flex;gap:10px;margin-bottom:28px">' + "".join(f'<span style="width:16px;height:16px;border-radius:50%;background:{c}"></span>' for c in ("#ff7b6b", "#ffc35a", "#66d18f")) + '</div>'
           f'<div style="display:flex;align-items:center;gap:24px">{gtile("user", w=110, h=110)}<div><div style="font-size:26px;letter-spacing:3px;font-weight:600;color:#1a6da3">CUSTOMER 48213</div>'
           f'<div style="font-size:40px;font-weight:700">Account review</div></div>'
           f'<div class="pill" style="margin-left:auto;background:#ec6408;color:#fff">{icon("alert",30,"#fff")} Flagged</div></div>'
           f'<div style="margin-top:52px;font-size:54px;font-weight:700;line-height:1.1;color:#0a2647">Why did the system<br>flag this customer?</div>'
           f'<div style="position:absolute;right:52px;bottom:44px;width:30px;height:56px;border-left:4px solid #43a4dc;animation:none"></div></div>')
    s = floor(1010, 80) + net(12, dark=False, op=.8, clear=(260, 1760, 100, 1000))
    s += o(1330, 540, scr, z=0, rx=10, ry=-22, l="hero")
    s += hl(110, 250, '&ldquo;Why did it<br><em>decide</em> that?&rdquo;', 88)
    tags = "".join(f'<span class="pill" style="background:#fff;color:#0a2647;box-shadow:0 10px 30px rgba(10,38,71,.15)">{t}</span>' for t in ("Banking", "Healthcare", "Government"))
    s += o(110, 860, f'<div style="display:flex;gap:14px">{tags}</div>', l="text", cls="ost", st="transform:translate(0,-50%)")
    s += kick(110, 190, "Chapter 4 &middot; Explainability and audit")
    return s

@fr("f13", "dark")
def f13():
    recs = [("alert", "Alert A-1187", "Rule v3.2 &middot; 12 Nov", True), ("user", "Customer 48213", "CRM &middot; 02 Nov"),
            ("tx", "Transfer $9,800", "Core banking &middot; 11 Nov"), ("phone", "Device D-77", "Sent from &middot; Device log &middot; 10 Nov"),
            ("user", "Holder 50977", "Also uses D-77 &middot; CRM &middot; 08 Nov"), ("list", "Watchlist match", "Holder 50977 &middot; Sanctions &middot; 09 Nov", True)]
    pos = [(260, 1280), (680, 900), (1100, 1220), (1520, 840), (1940, 1160), (2360, 800)]
    T = 64
    lines = "".join(f'<line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}" stroke="#ff7a1f" stroke-width="11"/><line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}" stroke="#ec6408" stroke-width="40" opacity=".22"/>' for a, b in zip(pos, pos[1:]))
    lines += "".join(f'<ellipse cx="{x}" cy="{y}" rx="120" ry="120" fill="rgba(67,164,220,.25)" stroke="#8fd3ff" stroke-width="4"/>' for x, y in pos)
    cards = ""
    for i, ((ic, t, sub, *hot), (x, y)) in enumerate(zip(recs, pos)):
        hotc = "box-shadow:0 0 0 3px #ec6408,0 12px 0 -3px #071a33,0 0 50px rgba(236,100,8,.45),0 46px 90px rgba(0,0,0,.6);" if hot else ""
        c = (f'<div class="gt" style="width:{460 if i>=3 else 400}px;padding:26px 28px;{hotc}"><div style="display:flex;align-items:center;gap:18px">{icon(ic,52, "#ec6408" if hot else None)}'
             f'<div style="font-size:36px;font-weight:700;line-height:1.1">{t}</div></div>'
             f'<div style="margin-top:14px;font-size:28px;font-weight:500;color:#cfe9f8;white-space:nowrap">{sub}</div></div>')
        cards += stand(x, y - 30, c, T, l="hero")
    s = net(13, op=.6, clear=(60, 1860, 120, 1000))
    s += plane(1010, 700, 2620, 2000, cards, tilt=T, rz=-5, svg=lines, l="mid", sc=.66)
    s += o(1560, 150, '<div class="pill" style="background:rgba(255,255,255,.1);border:1.5px solid rgba(190,230,255,.45);color:#dff3ff;font-size:28px">Saved alert, replayed as it was</div>', l="text", cls="ost")
    s += hl(110, 112, 'The <b>path</b> behind<br>every answer', 72)
    return s

@fr("f14", "dark")
def f14():
    s = arc(880) + net(14, op=.7, clear=(160, 1760, 160, 940))
    for x, z, ry, rz, ic, lab in ((400, 120, 24, -6, "lock", "Access control"), (960, 260, 0, 0, "key", "Encryption"), (1520, 120, -24, 6, "log", "Audit logs")):
        s += o(x, 540, gtile(ic, label=lab, w=330, h=330, col="#fff").replace("display:flex;justify-content:center", "display:flex;justify-content:center;align-items:center;width:214px;height:214px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#ffb27a 0%,#ec6408 55%,#b84a00 100%);box-shadow:0 0 50px rgba(236,100,8,.7),inset 0 3px 0 rgba(255,255,255,.5)").replace('class="cap" style="', 'class="cap ost" style="font-size:40px;color:#fff;'), z=z, rx=12, ry=ry, rz=rz, l="hero")
    s += hl(960, 112, 'Then check <b>the basics</b>', 72, "center", anchor="tc")
    return s

@fr("f15", "dark")
def f15(): return check_frame(3, 15)

# ===================== CHAPTER 5 =====================
@fr("f16", "light")
def f16():
    r = random.Random(16); decks = ""
    titles = ["Benchmark deck", "Roadmap", "Why us", "Performance claims", "Vision 2027"]
    for i, t in enumerate(titles):
        k = i / (len(titles) - 1)
        decks += (f'<div class="o" style="left:{-80+k*560:.0f}px;top:{70-k*420:.0f}px;opacity:{.85-k*.6:.2f};transform:translate3d(0,0,{i*30}px) rotateZ({r.uniform(-30,30)+k*40:.0f}deg)">'
                  f'<div class="gw" style="width:380px;height:216px;border-radius:18px;padding:26px"><div style="height:22px;width:62%;border-radius:8px;background:#9fc4dc"></div>'
                  f'<div style="margin-top:20px;height:12px;width:70%;border-radius:6px;background:#cfe6f4"></div><div style="margin-top:12px;height:12px;width:50%;border-radius:6px;background:#cfe6f4"></div></div></div>')
    trails = "".join(f'<path d="M{x0},{y0} C{x0+180},{y0-60} {x0+320},{y0-200} {x0+420},{y0-330}" stroke="#43a4dc" stroke-width="5" stroke-opacity=".35" fill="none" stroke-dasharray="3 16" stroke-linecap="round"/>' for x0, y0 in ((1080, 860), (1180, 930), (980, 800)))
    s = net(16, dark=False, op=.8, clear=(200, 1800, 100, 1000))
    s += f'<svg data-l="mid" width="1920" height="1080" style="position:absolute;left:0;top:0">{trails}</svg>'
    s += o(1350, 560, f'<div style="position:relative;width:380px;height:216px;transform-style:preserve-3d">{decks}</div>', z=-260, rx=40, rz=-8, l="mid")
    cards = ""
    for ic, who, x, ry in (("bank", "Global bank", 1000, 26), ("car", "Jaguar Land Rover", 1340, 0), ("ad", "Xandr", 1680, -26)):
        c = (f'<div class="gt" style="width:300px;height:330px;padding:32px 28px;display:flex;flex-direction:column;background:linear-gradient(160deg,#0f3a66,#0a2647)">'
             f'{icon(ic,64)}<div style="margin-top:auto;font-size:30px;font-weight:700;color:#fff">{who}</div>'
             f'<div style="margin-top:10px;height:10px;width:60%;border-radius:5px;background:#ff7a1f"></div></div>')
        s += o(x, 740, c, z=120, rx=10, ry=ry, l="hero")
    s += o(110, 650, '<div class="pill" style="background:#ec6408;color:#fff;font-size:30px">Production customers, workloads like yours</div>', l="text", cls="ost", st="transform:translate(0,-50%)")
    s += hl(110, 300, 'Not slides.<br><b>Production proof</b><br>at your scale', 86)
    s += kick(110, 230, "Chapter 5 &middot; Proof to demand")
    return s

@fr("f17", "dark")
def f17():
    cases = [("bank", "Top global bank", "50M", "transactions a day, analysed for fraud"),
             ("car", "Jaguar Land Rover", "3 weeks<br>&rarr; 45 min", "supply chain analysis"),
             ("ad", "Xandr", "15", "properties, customer data connected")]
    s = arc(900) + net(17, op=.7, clear=(100, 1820, 160, 960))
    for (ic, who, big, sub), x, ry, z in zip(cases, (430, 960, 1490), (28, 0, -28), (-170, 110, -170)):
        c = (f'<div class="gt" style="width:470px;height:560px;padding:44px 40px;display:flex;flex-direction:column">'
             f'<div style="display:flex;align-items:center;gap:18px">{icon(ic,58)}<div style="font-size:32px;font-weight:700">{who}</div></div>'
             f'<div style="position:absolute;right:26px;top:120px;opacity:.16">{icon(ic,230,"#ff8a3c",1.2)}</div>'
             f'<div style="margin-top:auto;font-size:{96 if len(big)<6 else 64}px;font-weight:700;color:#ff7a1f;line-height:1;letter-spacing:-1px">{big}</div>'
             f'<div style="margin-top:16px;font-size:28px;font-weight:500;line-height:1.3">{sub}</div></div>')
        s += o(x, 560, c, z=z, rx=8, ry=ry, l="hero")
    s += hl(960, 112, 'What <b>TigerGraph</b> customers run', 72, "center", anchor="tc")
    s += o(960, 1010, '<div class="ill" style="position:static">TigerGraph customer examples</div>', l="text", z=0)
    return s

@fr("f18", "dark")
def f18():
    T = 58
    rows = ("Correct result?", "Latency target met?", "Original alert reproduced?")
    def col(name, tg=False):
        head = (f'<img src="../logo_white_tight.png" style="height:40px">' if tg else f'<div style="display:flex;align-items:center;gap:12px">{icon("db",44)}<span style="font-size:36px;font-weight:700">{name}</span></div>')
        rr = "".join(f'<div style="display:flex;align-items:center;gap:18px;padding:18px 0;border-top:1.5px solid rgba(190,230,255,.22)"><div style="width:42px;height:42px;border-radius:10px;border:3px solid #ff8a3c;flex:none"></div><span style="font-size:27px;font-weight:600">{t}</span></div>' for t in rows)
        return f'<div class="gt" style="width:470px;padding:34px 34px 22px"><div style="height:64px;display:flex;align-items:center;justify-content:center;margin-bottom:14px">{head}</div>{rr}</div>'
    cards = stand(560, 1050, col("Neo4j"), T, l="hero") + stand(1150, 1050, col("Amazon Neptune"), T, l="hero") + stand(1740, 1050, col("", True), T, l="hero")
    lines = "".join(f'<rect x="{x-300}" y="980" width="600" height="160" rx="40" fill="rgba(67,164,220,.18)" stroke="#8fd3ff" stroke-width="3"/>' for x in (560, 1150, 1740))
    s = net(18, op=.6, clear=(60, 1860, 150, 1000))
    s += plane(960, 560, 2300, 1400, cards, tilt=T, svg=lines, l="mid", sc=.8)
    s += floor(1060, 80, op=.8)
    s += hl(960, 112, 'Same <b>scorecard</b> for every platform', 72, "center", anchor="tc")
    return s

@fr("f19", "dark")
def f19():
    s = floor(1030, 80) + net(19, op=.75, clear=(380, 1700, 60, 1020))
    s += o(1100, 540, checklist(5, 4, rows=5), z=0, rx=8, ry=-20, l="hero")
    s += o(1100, 540, '<div style="width:1000px;height:600px;border-radius:50%;background:radial-gradient(closest-side,rgba(67,164,220,.35),transparent)"></div>', z=-300, l="mid")
    s += o(300, 215, '<div style="font-weight:700;line-height:1;white-space:nowrap;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.45)"><span style="font-size:150px;color:#ff7a1f">5</span><span style="font-size:60px;opacity:.6"> / 5</span></div>', z=150, ry=14, l="text", cls="ost")
    s += hl(110, 330, 'The only<br>benchmark<br>that <em>counts</em>', 64, w=480)
    return s

@fr("f20", "blue")
def f20():
    s = net(20, op=.5, clear=(300, 1620, 200, 880))
    s += o(960, 1640, '<div style="width:3000px;height:1500px;border-radius:50%;background:radial-gradient(ellipse at 50% 0%,#ffffff 0%,#d8eefa 35%,#9fd3f2 100%);box-shadow:0 -30px 120px rgba(255,255,255,.7)"></div>', rx=0, l="floor")
    s += o(960, 380, '<img src="../logo_white.png" style="width:900px;display:block">', l="hero", z=170)
    s += hl(960, 540, 'Match the platform to the workload.', 64, "center", anchor="tc")
    s += o(960, 720, f'<div class="pill" style="background:#e65c00;color:#fff;font-size:36px;font-weight:700;padding:20px 54px;box-shadow:0 20px 50px rgba(8,40,70,.35)">Start free &rarr;</div>', l="text", cls="ost", z=80)
    return s

# ===================== scenes data =====================
SC = [
 ("f01", 1, "0:00", "Logo tiles shuffle in 3D depth: TigerGraph, Neo4j, Amazon Neptune and others swap places on a glowing horizon.",
  "Neo4j. Amazon Neptune. TigerGraph. Choosing a graph database for AI used to be a developer's call. Now it's an AI infrastructure decision. So what should enterprises evaluate when choosing a graph database for AI and ML workloads?",
  "Which graph database for AI?", "Tiles orbit and swap depth (Z shuffle), camera slow push. Name tiles are placeholders: final uses the official logos."),
 ("f02", 1, "0:17", "The tiles freeze and fall back out of focus; a line of light cuts across.",
  "Start with your workload, not the brand. Before you shortlist anyone, find the answers to these questions.",
  "Match the workload, not the brand", "Tiles freeze, rack-focus back in Z; light line draws left to right; 'workload' lights orange."),
 ("f03", 1, "0:25", "Five questions stack up one at a time as glass slabs on a staircase going back into depth.",
  "How deep do your queries go? How big will your graph get, and how fast does it change? Will AI models retrieve from it? Who writes the queries, and in what language? And what do your security and audit rules demand?",
  "1. Query depth 2. Size and change 3. AI retrieval 4. Query language 5. Governance", "Each slab rises from the floor on its spoken line; camera cranes up the stairs."),
 ("f04", 2, "0:50", "A vendor's demo chart, all green, on a tilted screen, stamped 'Synthetic test'. It dissolves to dust.",
  "Which capabilities matter most for both analytics and AI workloads? Start with performance. Every vendor has a fast benchmark. Most of them test simple lookups on small data.",
  "Synthetic ≠ your workload", "Bars grow, stamp drops with a small shake, then the screen breaks into particles to the right."),
 ("f05", 2, "1:03", "Latency chart on a 3D panel: query depth 2, 5, 10, 15 steps; grey 'Typical database' climbs steeply, blue 'Built for depth' stays low. A 15-hop chain runs along the floor.",
  "So benchmark the queries your business actually runs. The key test is depth. Most databases are quick one or two steps out. The question is what happens at five, ten or fifteen steps, across billions of connections.",
  "Test at depth: 5, 10, 15 steps", "Illustrative only: no measured numbers until the client runs the same transfer-tracing query on each platform. Hops light up at 2, 5, 10, 15 as each line draws."),
 ("f06", 2, "1:18", "Three speedometer dials in a curved 3D row: concurrency, live updates, latency under load.",
  "Then add real conditions. Hundreds of users at once. Data changing while you query it. Latency under production load, not on an idle server.",
  "Concurrency · Live updates · Latency under load", "Dials rise in turn, needles swing on each spoken condition; no numbers on the dials."),
 ("f07", 2, "1:30", "The evaluation checklist panel, line 1 ticks.",
  "That's where purpose-built, distributed graph platforms separate from the rest.",
  "✓ Fast at depth, at your scale", "Tick draws, row glows; the same panel returns at the end of every chapter."),
 ("f08", 3, "1:40", "A row of database tiles going back into depth, each with a 'Vector search ✓' badge.",
  "So what separates an AI-ready graph database from a traditional one? Today, most graph databases offer vector search. So \"does it have vectors?\" isn't the right question.",
  "AI-ready vs traditional?", "Badges pop on one after another down the row; camera tracks along it."),
 ("f09", 3, "1:52", "One query flows through one glass engine (3D cube), combining a vector cloud and a graph path, and returns an answer with its path.",
  "Ask how vectors and graph work together. Like, can one query combine similarity with multi-step connections? Do they update together?",
  "One query? · Updated together? · Connected context?", "Both streams pour into the cube, the cube turns, the answer card slides out with its path."),
 ("f10", 3, "2:05", "Split in depth: a messy pile of similar text on the left, a connected 3D subgraph on the right.",
  "Or does the AI get connected context, or just a pile of similar text?",
  "Connected context?", "Left pile enters from the left and slumps; right graph links up node by node from the right."),
 ("f11", 3, "2:12", "Checklist, line 2 ticks.",
  "That's what makes a graph database AI-ready, rather than a traditional graph with a vector index attached.",
  "✓ Native hybrid graph + vector", "Same panel, second tick."),
 ("f12", 4, "2:20", "A tilted review screen: Customer 48213 flagged. The screen asks: 'Why did the system flag this customer?'",
  "In banking, healthcare, or government, someone at some point will ask why the system made a certain decision.",
  "\"Why did it decide that?\"", "Question types on, cursor blinks; sector pills land on each word."),
 ("f13", 4, "2:30", "Mock: last month's saved alert replayed. The answer expands into a path of linked records standing on a 3D floor, each with source, time and the rule version.",
  "So check whether the database can show the path behind each answer: which records, which connections, and when the data changed.",
  "The path behind every answer", "Mock data (no real customer). Camera flies along the path from the alert back to the watchlist record; each card stands up as the line reaches it."),
 ("f14", 4, "2:44", "Lock, key and audit-log glass icons float in 3D.",
  "Then check the basics: role-based access, encryption, and full audit logs.",
  "Access control · Encryption · Audit logs", "Icons rise on each word, slow idle float and rim glow."),
 ("f15", 4, "2:52", "Checklist, line 3 ticks.",
  "If a platform can't explain its answers, it can't be trusted with regulated AI.",
  "✓ Explainable and auditable", "Same panel, third tick."),
 ("f16", 5, "3:00", "A 'PROOF' stamp slams onto a pile of slide decks.",
  "Finally, ask for proof. Not slides: production customers running workloads like yours, at your scale.",
  "Production proof at your scale", "Decks drop onto the pile, stamp slams down in Z with a camera shake."),
 ("f17", 5, "3:10", "Three case cards fan out in 3D: a top global bank, Jaguar Land Rover, Xandr.",
  "For TigerGraph, that means a top global bank analysing 50 million transactions a day for fraud. For example, Jaguar Land Rover cutting supply chain analysis from three weeks to 45 minutes. And Xandr connecting customer data across 15 properties.",
  "Global bank: 50M transactions/day · JLR: 3 weeks → 45 min · Xandr: 15 properties", "Cards flip in one by one; numbers count up. Source: TigerGraph customer examples (client link). Company names as text until logos are approved."),
 ("f18", 5, "3:32", "Three neutral columns standing on a 3D floor: Neo4j, Amazon Neptune, TigerGraph, each with the same empty scorecard.",
  "Give every platform the same scorecard. Does it return the correct result? Does it meet your latency target? Can it reproduce the original alert?",
  "Same scorecard for every platform: Correct result? · Latency target met? · Original alert reproduced?", "Neutral: same colour, same size, no ticks filled. Rows light across all three columns together on each question."),
 ("f19", 5, "3:47", "The full checklist: four lines ticked, then a fifth: 'Tested on your own data'.",
  "Then test your shortlist on your own data. Because that's the only benchmark that counts.",
  "✓ Tested on your own data", "Line 4 (production proof) ticks, then line 5 slides in and ticks with the strongest glow."),
 ("f20", 5, "3:56", "End card: TigerGraph logo on TG Blue. CTA: Start free.",
  "Match the platform to the workload. TigerGraph.",
  "Match the platform to the workload.", "Clean hold, soft glow only."),
]

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for fid, (theme, fn) in FR.items():
        open(os.path.join(OUT, fid + ".html"), "w").write(page(theme, fn(), fid))
    json.dump([dict(id=a, ch=b, t=c, visual=d, vo=e, ost=f, motion=g) for a, b, c, d, e, f, g in SC],
              open(os.path.join(H, "scenes_v10_frames_dump.json"), "w"), indent=1, ensure_ascii=False)
    print(len(FR), "frames ->", OUT)
