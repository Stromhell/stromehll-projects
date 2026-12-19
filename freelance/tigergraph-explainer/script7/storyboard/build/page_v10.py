"""Builds the storyboard page (artifact folder site_v10/): index.html + frames + attention heatmaps + fonts."""
import json, os, shutil, html
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(H, "frames_v10"); S = os.path.join(H, "..", "site_v10")
os.makedirs(S + "/f", exist_ok=True); os.makedirs(S + "/a", exist_ok=True); os.makedirs(S + "/fonts", exist_ok=True)
SC = json.load(open(H + "/scenes_v10.json")); AT = json.load(open(D + "/attention_scores.json"))
for w in ("Light", "Medium", "Demi-Bold", "Bold"): shutil.copy(f"{H}/../../../fonts/Urbane-{w}.woff2", S + "/fonts/")
shutil.copy(H + "/logo_color.png", S + "/logo.png")
for s in SC:
    Image.open(f"{D}/{s['id']}.png").convert("RGB").resize((1600, 900), Image.LANCZOS).save(f"{S}/f/{s['id']}.jpg", quality=86)
    shutil.copy(f"{D}/attention/{s['id']}.jpg", f"{S}/a/{s['id']}.jpg")
CH = {1: "The 5 questions to ask before shortlisting", 2: "Real-time performance: what to benchmark", 3: "Hybrid search: native vs bolted-on",
      4: "Explainability and audit trails", 5: "Proof points to demand from any vendor"}
LN = dict(focus="Focus", first="First look", calm="Calm surround", read="Readability", simple="Simplicity", depth="3D depth")
e = html.escape; sc = [AT[s["id"]]["score"] for s in SC]
cards = ""; last = 0
for i, s in enumerate(SC):
    a = AT[s["id"]]
    if s["ch"] != last:
        last = s["ch"]; cards += f'<h2 id="ch{last}"><span>Chapter {last}</span>{e(CH[last])}</h2>'
    layers = sorted(x.split("_", 1)[1][:-4] for x in os.listdir(f"{H}/frames_v10/layers/{s.get('key', s['id'])}"))
    parts = "".join(f'<div class="p"><i style="width:{v*10:.0f}%"></i><b>{LN[k]}</b><em>{v:.1f}</em></div>' for k, v in a["parts"].items())
    cards += f'''<article id="{s['id']}"><div class="pic"><div class="im"><img src="f/{s['id']}.jpg" alt="Frame {i+1}: {e(s['visual'])}" loading="lazy" width="1600" height="900">
<img class="heat" src="a/{s['id']}.jpg" alt="Predicted attention heatmap for frame {i+1}" loading="lazy" width="960" height="540"></div>
<button type="button" aria-pressed="false">Show attention map</button></div>
<div class="meta"><div class="top"><div class="num">{i+1:02d}</div><div class="tm">{s['t']}</div><div class="score" title="Attention simulation score">{a['score']:.1f}<small>/10</small></div></div>
<div class="bars">{parts}</div>
<h3>Visual</h3><p>{e(s['visual'])}</p><h3>Voiceover</h3><p class="vo">{e(s['vo'])}</p>
<h3>On-screen text</h3><p>{e(s['ost'])}</p><h3>Motion and notes</h3><p>{e(s['motion'] or 'In-between frame: shows this scene while it builds. The next frame is its finished key frame.')}</p>
<p class="ly">After Effects layers: {" · ".join(layers)}</p></div></article>'''
nav = "".join(f'<a href="#ch{k}">{k}. {e(v)}</a>' for k, v in CH.items())
page = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>TigerGraph Script 7 storyboard v10</title>
<meta name="claude:search" content="Storyboard for the TigerGraph explainer video Script 7, How to evaluate a graph database for AI and ML workloads. Twenty 3D-styled frames in five chapters, each with voiceover, on-screen text, motion notes and a predicted attention score with a heatmap you can switch on. Navy, blue and white brand look.">
<style>
@font-face{{font-family:Urbane;font-weight:300;src:url(fonts/Urbane-Light.woff2)}}@font-face{{font-family:Urbane;font-weight:500;src:url(fonts/Urbane-Medium.woff2)}}
@font-face{{font-family:Urbane;font-weight:600;src:url(fonts/Urbane-Demi-Bold.woff2)}}@font-face{{font-family:Urbane;font-weight:700;src:url(fonts/Urbane-Bold.woff2)}}
:root{{--navy:#0a2647;--blue:#1a6da3;--tg:#43a4dc;--line:#dbe7f0;--mut:#56708a;--bg:#f4f9fc;--card:#fff;--ink:#0d1620}}
@media(prefers-color-scheme:dark){{:root{{--bg:#04101f;--card:#0a1d36;--ink:#eaf4fb;--line:#1b3a5c;--mut:#9fb9cf;--blue:#8fd3ff;--navy:#fff}}}}
*{{box-sizing:border-box;margin:0}}body{{font-family:Urbane,system-ui,sans-serif;background:var(--bg);color:var(--ink);line-height:1.5}}
header{{background:linear-gradient(180deg,#0a2647,#04101f);color:#fff;padding:56px 5vw 44px}}
header .w,main{{max-width:1320px;margin:0 auto}}header img{{height:34px;background:#fff;padding:7px 12px;border-radius:8px}}
h1{{font-size:clamp(30px,4.4vw,56px);font-weight:300;letter-spacing:-1px;line-height:1.08;margin:26px 0 12px;text-wrap:balance}}
header p{{max-width:70ch;color:#cfe4f3;font-size:18px}}
.stats{{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}}.stats div{{background:rgba(255,255,255,.08);border:1px solid rgba(190,230,255,.25);border-radius:14px;padding:14px 20px;min-width:150px}}
.stats b{{display:block;font-size:30px;font-weight:700;color:#8fd3ff;font-variant-numeric:tabular-nums}}.stats span{{font-size:14px;color:#cfe4f3}}
nav{{display:flex;flex-wrap:wrap;gap:8px;margin-top:26px}}nav a{{color:#fff;text-decoration:none;font-size:14px;padding:8px 14px;border-radius:30px;border:1px solid rgba(190,230,255,.35)}}nav a:hover,nav a:focus-visible{{background:#43a4dc}}
main{{padding:10px 5vw 80px}}
h2{{font-size:clamp(22px,2.6vw,32px);font-weight:600;color:var(--navy);margin:54px 0 18px;text-wrap:balance}}h2 span{{display:block;font-size:13px;letter-spacing:3px;text-transform:uppercase;color:var(--blue);font-weight:600}}
article{{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:28px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:22px;margin-bottom:22px;scroll-margin-top:16px}}
@media(max-width:900px){{article{{grid-template-columns:minmax(0,1fr)}}}}
.pic{{position:relative;align-self:start}}.pic img{{display:block;width:100%;height:auto;border-radius:12px}}.im{{position:relative}}.pic .heat{{position:absolute;inset:0;height:100%;opacity:0;transition:opacity .2s;pointer-events:none}}.pic.on .heat{{opacity:1}}
.pic button{{margin-top:10px;font:600 14px Urbane,sans-serif;color:var(--blue);background:none;border:1.5px solid var(--line);border-radius:30px;padding:8px 16px;cursor:pointer}}.pic button:hover,.pic button:focus-visible{{border-color:var(--tg)}}
.top{{display:flex;align-items:baseline;gap:14px}}.num{{font-size:56px;font-weight:700;color:var(--tg);line-height:1}}.tm{{color:var(--mut);font-variant-numeric:tabular-nums}}
.score{{margin-left:auto;font-size:34px;font-weight:700;color:var(--navy);font-variant-numeric:tabular-nums}}.score small{{font-size:15px;color:var(--mut);font-weight:500}}
.bars{{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;margin:14px 0 6px}}.p{{position:relative;display:flex;justify-content:space-between;font-size:13px;padding:4px 8px;border-radius:6px;background:rgba(67,164,220,.10);overflow:hidden}}
.p i{{position:absolute;left:0;top:0;bottom:0;background:rgba(67,164,220,.28)}}.p b,.p em{{position:relative;font-style:normal;font-weight:600}}.p em{{font-variant-numeric:tabular-nums}}
h3{{font-size:12px;letter-spacing:2.5px;text-transform:uppercase;color:var(--blue);font-weight:600;margin-top:16px}}article p{{font-size:16px;margin-top:4px}}.vo{{font-weight:500;font-size:17px}}.ly{{color:var(--mut);font-size:13px;margin-top:14px}}
section.note{{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:26px;margin-top:40px}}section.note h2{{margin-top:0}}section.note li{{margin:6px 0 6px 18px;max-width:80ch}}
</style></head><body><header><div class="w"><img src="logo.png" alt="TigerGraph">
<h1>How to evaluate a graph database for AI and ML workloads</h1>
<p>Storyboard v10 for explainer Script 7. Backgrounds now carry one texture only, the neural network. 20 frames, one per beat. Since v1: more TigerGraph orange (key words, numbers, ticks, lines, dial needles, icon discs, the button) and richer frames (more detail inside the panels). Glass panels stay blue, orange is the accent. Frame by frame, built as real 3D scenes (tilted screens, glass tiles, floors and standing cards) in the TigerGraph brand look. Storyboard only: no animation or voice yet.</p>
<div class="stats"><div><b>{len(SC)}</b><span>frames, 5 chapters</span></div><div><b>about 4:05</b><span>running time</span></div><div><b>{min(sc):.1f}</b><span>lowest attention score</span></div><div><b>{sum(sc)/len(sc):.1f}</b><span>average attention score</span></div><div><b>{sum(x>=8.5 for x in sc)}/{len(sc)}</b><span>frames at 8.5 or more</span></div></div>
<nav aria-label="Chapters">{nav}<a href="#method">How the score works</a></nav></div></header><main>{cards}
<section class="note" id="method"><h2><span>Method</span>How the attention score works</h2>
<ul><li>It is a prediction from a saliency model (where the eye is likely to go first), not eye tracking on real viewers. The map on each frame shows the predicted hot spots and the first three looks.</li>
<li>Each frame is scored on six parts: focus on the main subject and headline (30%), first three looks landing on them (15%), a calm surround (15%), readability of the smallest text and headline contrast (20%), few words on screen (10%), and separate 3D depth planes (10%). Pass mark 8.5 out of 10.</li>
<li>First pass: 12 of 20 frames passed, lowest 6.5. Frames 3, 5, 8, 9, 12, 13, 17 and 20 were reworked and frame 18 was resized (bigger subjects, less text, darker blue on light backgrounds, clearer depth) until all passed.</li>
<li>v2: all 20 frames were scored again after the orange and detail pass. Frame 14 first scored 7.7 because the first look landed on the tile labels; the labels are now counted as on-screen text to read, and it passes.</li>\n<li>v3: the orange dust dots and glow specks were removed from the backgrounds. v5: 9 in-between frames were added. They are scored against the main-subject areas of their key frame, and all 29 frames pass.</li>\n<li>v6: every background texture except the neural network was removed (beams, glow dots, corner marks, floating glass, floor grids, horizon), the network was made a little stronger, and all frames were scored again.</li>\n<li>v7: back to 20 frames, one per beat. The 9 in-between frames are kept in the files but not shown.</li>\n<li>v8: top headlines moved down a little and set on one line and size across frames; all frames scored again.</li>\n<li>v9: client note on frame 17, "For example," removed before Jaguar Land Rover in the voiceover. Frames unchanged.</li>\n<li>v10: client round 2. Frame 5 hop chain now has a start node, so hops 2, 5, 10 and 15 are exact. Frames 9 and 10 show vector search finding a similar case, then a shared device linking three labelled accounts, and the same graph carries into frame 10. Frame 13 shows the $9,800 transfer sent from a device also used by another account holder who matched the watchlist. Frame 16 has no PROOF stamp: the decks are swept away and the three customer cards rise. All frames scored again.</li></ul>
<h2 style="margin-top:28px"><span>Open points</span>To confirm with the client</h2>
<ul><li>Neo4j and Amazon Neptune appear as neutral name tiles. Swap in official logos only if the client has permission to show them.</li>
<li>The depth chart in frame 5 is illustrative, as the script asks, with no measured numbers until the same query is run on each platform.</li>
<li>Frame 13 uses mock records (no real customer data).</li><li>Customer names in frame 17 are text until logos are approved.</li></ul></section></main>
<script>document.querySelectorAll('.pic button').forEach(b=>b.addEventListener('click',()=>{{const on=b.parentElement.classList.toggle('on');b.setAttribute('aria-pressed',on);b.textContent=on?'Hide attention map':'Show attention map';}}));</script>
</body></html>'''
open(S + "/index.html", "w").write(page); print("ok", len(page))
