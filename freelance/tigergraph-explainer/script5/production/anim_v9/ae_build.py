"""v9 -> After Effects: writes build_TG_Script5_v9.jsx (run in AE: File > Scripts > Run Script File) next to the footage folder.
usage: python3 ae_build.py PKG_DIR   (PKG_DIR has ae.json, text_raw.json, footage/)"""
import json, sys, os, re, statistics, math
O = sys.argv[1]; AE = json.load(open(f"{O}/ae.json")); RAW = json.load(open(f"{O}/text_raw.json")); FPS = 30
fl = lambda t: math.floor(t * 30) / 30
stations = [dict(n=s['n'], pos=s['pos'], start=fl(s['on']), file=f"st{s['n']:02d}.mov") for s in AE['stations']]
carry = sorted(f for f in os.listdir(f"{O}/footage") if f.startswith('carry') and f.endswith('.mov'))
carry = [dict(file=f, start=float(f.split('_')[1][:-4])) for f in carry]
PS = {'700': 'Urbane-Bold', '600': 'Urbane-DemiBold', '500': 'Urbane-Medium', '300': 'Urbane-Light'}
texts = []; OFF = {s['n']: fl(s['off']) for s in AE['stations']}
for w in RAW:
    s = w['s']; vis = [i for i, v in enumerate(s) if v[0] > .02]
    if not vis: continue
    full = [v for v in s if v[0] >= .99] or [s[vis[len(vis) // 2]]]
    X = statistics.median(v[1] for v in full); Y = statistics.median(v[2] for v in full); Wd = statistics.median(v[3] for v in full)
    k = Wd / w['ow'] if w['ow'] else 1
    if abs(k - 1) < .02: k = 1
    i0, i1 = vis[0], vis[-1]; a = max(0, i0 - 1); b = min(len(s) - 1, i1 + 1)
    ok, pk = [], []
    for i in range(a, b + 1):
        t = round((w['f0'] + i) / FPS, 4); o = round(s[i][0] * 100, 1); p = [round(s[i][1], 1), round(s[i][2], 1)]
        prv = s[i - 1] if i > a else None; nxt = s[i + 1] if i < b else None
        if prv is None or nxt is None or abs(prv[0] - s[i][0]) > .002 or abs(nxt[0] - s[i][0]) > .002: ok.append([t, o])
        mv = lambda q: q is not None and (abs(q[1] - s[i][1]) > .15 or abs(q[2] - s[i][2]) > .15)
        if prv is None or nxt is None or mv(prv) or mv(nxt): pk.append([t, p[0], p[1]])
    c = [int(x) / 255 for x in re.findall(r'\d+', w['color'])[:3]]
    texts.append(dict(scene=w['scene'], text=w['text'], font=PS.get(str(w['weight']), 'Urbane-Bold'), size=round(w['size'] * k, 2), color=[round(x, 4) for x in c],
        track=round(w['ls'] / w['size'] * 1000, 1), x=round(X, 1), y=round(Y, 1), tin=round((w['f0'] + a) / FPS, 4), tout=round(min((w['f0'] + b + 1) / FPS, OFF[w['scene']]), 4), ok=ok, pk=pk))
data = dict(total=AE['total'], stations=stations, moves=AE['moves'], carry=carry, texts=texts)
jsx = r'''/* TigerGraph Script 5 v9: After Effects project builder.
   Run in After Effects: File > Scripts > Run Script File... and pick this file. Keep the "footage" folder next to it.
   Builds: comp "TG_Script5_v9" with the gradient ground, the network, 14 scene layers in 3D space, one camera rig
   (RIG = travel between scenes, DOLLY = pull-back and turn during each move), live headline text, carried objects, and audio stems.
   If the turn during camera moves looks mirrored, change TURN to 1 and run again in a new project. */
(function () {
  var TURN = -1;
  var D = __DATA__;
  var here = new File($.fileName).parent, F = new Folder(here.fsName + "/footage");
  if (!F.exists) { alert("Put the 'footage' folder next to this script, then run it again."); return; }
  app.beginUndoGroup("Build TG Script 5 v9");
  var proj = app.project || app.newProject();
  var bin = proj.items.addFolder("TG_Script5_v9 footage");
  var missing = [];
  function imp(name) {
    var f = new File(F.fsName + "/" + name);
    if (!f.exists) { missing.push(name); return null; }
    var it = proj.importFile(new ImportOptions(f)); it.parentFolder = bin; return it;
  }
  var comp = proj.items.addComp("TG_Script5_v9", 1920, 1080, 1, D.total, 30);
  comp.bgColor = [10 / 255, 38 / 255, 71 / 255];
  function place(item, start, name) { var l = comp.layers.add(item); l.startTime = start; if (name) l.name = name; return l; }
  function ease(prop, infl) {
    for (var k = 1; k <= prop.numKeys; k++) {
      var e = new KeyframeEase(0, infl), n = prop.propertyValueType === PropertyValueType.ThreeD_SPATIAL || prop.propertyValueType === PropertyValueType.TwoD_SPATIAL ? 1 : (prop.value instanceof Array ? prop.value.length : 1), a = [];
      for (var i = 0; i < n; i++) a.push(e);
      try { prop.setTemporalEaseAtKey(k, a, a); } catch (err) {}
      try { prop.setSpatialAutoBezierAtKey(k, false); prop.setSpatialTangentsAtKey(k, [0, 0, 0], [0, 0, 0]); } catch (err2) {}
    }
  }
  var i, k, it, l;
  // 1. ground (the gradient and its light changes are baked) and the network
  for (i = 1; i <= 4; i++) { it = imp("bg" + i + ".mp4"); if (it) { l = place(it, (i - 1) * 41, "GROUND " + i); l.audioEnabled = false; } }
  // the network: one editable colour solid per part, shown through a black-and-white matte clip (change the solid's colour to recolour the network)
  for (i = 1; i <= 4; i++) {
    it = imp("net" + i + "_matte.mp4"); if (!it) continue;
    var sol = comp.layers.addSolid([98 / 255, 178 / 255, 228 / 255], "NETWORK " + i + " (colour)", 1920, 1080, 1, it.duration); sol.startTime = (i - 1) * 41;
    var mt = place(it, (i - 1) * 41, "NETWORK " + i + " matte"); mt.audioEnabled = false; mt.moveBefore(sol);
    try { if (sol.setTrackMatte) sol.setTrackMatte(mt, TrackMatteType.LUMA); else sol.trackMatteType = TrackMatteType.LUMA; } catch (e0) { try { sol.trackMatteType = TrackMatteType.LUMA; } catch (e00) {} }
    mt.enabled = false;
  }
  // 2. camera rig
  var dolly = comp.layers.addNull(D.total); dolly.name = "DOLLY (pull-back + turn)"; dolly.threeDLayer = true; dolly.property("ADBE Transform Group").property("ADBE Position").setValue([960, 540, 0]);
  var rig = comp.layers.addNull(D.total); rig.name = "RIG (travel between scenes)"; rig.threeDLayer = true; rig.parent = dolly;
  var rp = rig.property("ADBE Transform Group").property("ADBE Position"); rp.setValue([0, 0, 0]);
  var dp = dolly.property("ADBE Transform Group").property("ADBE Position"), dry = dolly.property("ADBE Transform Group").property("ADBE Rotate Y"), drx = dolly.property("ADBE Transform Group").property("ADBE Rotate X");
  function rigPos(p) { return [-p[0], -p[1], p[2]]; }
  rp.setValueAtTime(0, rigPos(D.stations[0].pos));
  var byN = {};
  // 3. scene layers, each one a transparent plate placed in 3D
  for (i = 0; i < D.stations.length; i++) {
    var s = D.stations[i]; it = imp(s.file); if (!it) continue;
    l = place(it, s.start, "SCENE " + (s.n < 10 ? "0" : "") + s.n); l.threeDLayer = true; l.parent = rig; l.motionBlur = true;
    l.property("ADBE Transform Group").property("ADBE Position").setValue([s.pos[0], s.pos[1], -s.pos[2]]);
    byN[s.n] = l;
  }
  // 4. camera moves
  for (i = 0; i < D.moves.length; i++) {
    var m = D.moves[i]; if (m.d === "S") continue;
    rp.setValueAtTime(m.t0, rigPos(m.from)); rp.setValueAtTime(m.t0 + m.du, rigPos(m.to));
    if (m.d === "Z") {
      var prev = byN[m.n - 1];
      if (prev) { var op = prev.property("ADBE Transform Group").property("ADBE Opacity"); op.setValueAtTime(m.t0 + m.du * .5, 100); op.setValueAtTime(m.t0 + m.du * .7, 0); }
    } else {
      var sx = m.d === "R" ? 1 : m.d === "L" ? -1 : 0, sy = m.d === "D" ? 1 : m.d === "U" ? -1 : 0, h = m.du / 2;
      dp.setValueAtTime(m.t0, [960, 540, 0]); dp.setValueAtTime(m.t0 + h, [960, 540, 300]); dp.setValueAtTime(m.t0 + m.du, [960, 540, 0]);
      dry.setValueAtTime(m.t0, 0); dry.setValueAtTime(m.t0 + h, TURN * sx * 7); dry.setValueAtTime(m.t0 + m.du, 0);
      drx.setValueAtTime(m.t0, 0); drx.setValueAtTime(m.t0 + h, TURN * -sy * 6); drx.setValueAtTime(m.t0 + m.du, 0);
    }
  }
  ease(rp, 60); ease(dp, 45); ease(dry, 45); ease(drx, 45);
  var cam = comp.layers.addCamera("FILM CAMERA (fixed, move the RIG and DOLLY)", [960, 540]);
  cam.property("ADBE Transform Group").property("ADBE Position").setValue([960, 540, -1800]);
  try { cam.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([960, 540, 0]); } catch (e1) {}
  cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(1800);
  // 5. live headline text: one text layer per word or phrase, parented to its scene
  var fontMiss = false;
  for (i = 0; i < D.texts.length; i++) {
    var t = D.texts[i], par = byN[t.scene]; if (!par) continue;
    l = comp.layers.addText(t.text); l.name = "TXT S" + t.scene + " " + t.text;
    var sp = l.property("ADBE Text Properties").property("ADBE Text Document"), td = sp.value;
    td.resetCharStyle(); td.fontSize = t.size; td.fillColor = t.color; td.applyFill = true; td.applyStroke = false; td.tracking = t.track;
    try { td.font = t.font; } catch (e2) { fontMiss = true; }
    td.justification = ParagraphJustification.LEFT_JUSTIFY; sp.setValue(td);
    if (sp.value.font !== t.font) fontMiss = true;
    l.threeDLayer = true; l.parent = par; l.motionBlur = true;
    var tp = l.property("ADBE Transform Group").property("ADBE Position"), to = l.property("ADBE Transform Group").property("ADBE Opacity");
    tp.setValue([t.x, t.y, 0]);
    if (t.pk.length > 1) for (k = 0; k < t.pk.length; k++) tp.setValueAtTime(t.pk[k][0], [t.pk[k][1], t.pk[k][2], 0]);
    for (k = 0; k < t.ok.length; k++) to.setValueAtTime(t.ok[k][0], t.ok[k][1]);
    l.inPoint = t.tin; l.outPoint = Math.min(D.total, t.tout);
  }
  // 6. carried objects (baked to the original camera timing) on top
  for (i = 0; i < D.carry.length; i++) { it = imp(D.carry[i].file); if (it) place(it, D.carry[i].start, "CARRY " + (i + 1)); }
  // 7. audio stems
  var au = [["audio/vo.wav", "VOICE-OVER", 2.3], ["audio/music.wav", "MUSIC", -5.2], ["audio/sfx.wav", "SOUND EFFECTS", -3.1]];
  for (i = 0; i < au.length; i++) { it = imp(au[i][0]); if (it) { l = place(it, 0, au[i][1]); try { l.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([au[i][2], au[i][2]]); } catch (e3) {} } }
  comp.motionBlur = true; comp.openInViewer();
  app.endUndoGroup();
  alert("TG_Script5_v9 built." + (missing.length ? "\nMissing files: " + missing.join(", ") : "") + (fontMiss ? "\nInstall the Urbane fonts from the 'fonts' folder and run again for the right typeface." : ""));
})();
'''
open(f"{O}/build_TG_Script5_v9.jsx", "w").write(jsx.replace("__DATA__", json.dumps(data, separators=(',', ':'))))
print(len(stations), "stations", len(carry), "carry clips", len(texts), "text layers", os.path.getsize(f"{O}/build_TG_Script5_v9.jsx"), "bytes")
