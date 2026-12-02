/* Finance with Stromi 19 (The Shoebox): cast + props + sets.
   Cast (rubber-hose designs, all made up): Mabel young/mid/old, Dot 7/10/14, Wendell, Pip, Gus, Ray, Hank, Ms Okafor, banker,
   planner, mechanic (CH.mech), old owner, son, Stromi (CH.stromi).
   Sets: lawoffice19 (archive), laundry19 (new: hospital laundry basement), garage19 (garage3), kitchen19 (kitchen3), bank19 (bank14),
   laundromat19 (new: Suds & Sons), planner19 (office94), dinner19 (kitchen9), wallet19 (wallet13). */
'use strict';
const INK19 = '#1e1612';
const shades = (c, R, view) => { if (view === 'back' || view === 'qback') return; const fx = fxOf(view), af = Math.abs(fx), ex = fx * 0.62 * R, ey = -0.1 * R, gap = 0.2 * R * (1 - af * 0.5), r = 0.23 * R; c.save(); c.fillStyle = '#16161c'; c.strokeStyle = INK19; c.lineWidth = 0.05 * R;
  if (af > 0.8) { c.beginPath(); c.ellipse(ex, ey, r * 0.8, r * 0.8, 0, 0, TAU); c.fill(); c.stroke(); c.restore(); return; }
  for (const s of [-1, 1]) { c.beginPath(); c.ellipse(ex + s * gap, ey, r * (1 - (s * fx > 0 ? 0 : af * 0.5)), r * 0.82, 0, 0, TAU); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(ex - gap + r * 0.6, ey); c.lineTo(ex + gap - r * 0.6, ey); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 0.03 * R; c.beginPath(); c.moveTo(ex - gap - r * 0.4, ey - r * 0.3); c.lineTo(ex - gap - r * 0.1, ey - r * 0.5); c.stroke(); c.restore(); };
const scarf = col => (c, R, view) => { if (view === 'back') return; c.save(); c.fillStyle = col; c.strokeStyle = INK19; c.lineWidth = 0.04 * R; c.beginPath(); c.ellipse(0, -0.62 * R, 0.98 * R, 0.42 * R, 0, Math.PI, TAU); c.fill(); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(i * 0.32 * R, -0.78 * R, 0.06 * R, 0, TAU); c.fill(); } c.restore(); };
const woman = o => baseMan(Object.assign({ body: { shape: 'pear', w: 0.98, h: 1.0 }, legs: { color: '#3a3a44', len: 0.86, w: 0.84 } }, o));
CH.mabel = woman({ name: 'Mabel', skin: '#8a5a3c', head: { shape: 'round', w: 1.0, h: 1.0 }, hair: { style: 'bun', color: '#1e1612', ribbon: '#c2372d' }, hat: { type: 'none' }, top: { type: 'dress', color: '#5f8fa8', accent: '#f4efe6', pattern: 'none' }, eyeSize: 1.05, blush: true });
CH.mabel.postHead = scarf('#c2372d');
CH.mabelmid = woman({ name: 'Mabel', skin: '#84563a', head: { shape: 'round', w: 1.0, h: 1.0 }, hair: { style: 'bun', color: '#2a1e18', ribbon: '#d9a23a' }, hat: { type: 'none' }, top: { type: 'dress', color: '#7a4a6a', accent: '#f4efe6', pattern: 'dots' }, eyeSize: 1.02 });
CH.mabelold = woman({ name: 'Mabel', skin: '#80553a', head: { shape: 'round', w: 1.0, h: 0.98 }, hair: { style: 'bun', color: '#cfc8c0', ribbon: '#3f6b4f' }, hat: { type: 'none' }, top: { type: 'dress', color: '#4f6a4a', accent: '#f4efe6', pattern: 'none' }, legs: { color: '#4a3a3a', len: 0.82, w: 0.84 } });
CH.mabelold.postHead = specs;
const dotO = (top, acc) => ({ name: 'Dot', skin: '#6a4129', hair: { style: 'curls', color: '#1e1612' }, hat: { type: 'none' }, top: { type: 'tee', color: top, accent: acc, emblem: 'star' }, legs: { color: '#24303a' }, shoes: { color: '#2a1d17', sole: '#e8dcc0' }, blush: true, eyeSize: 1.1 });
CH.dot19 = baseMan(dotO('#d9a23a', '#c2372d')); CH.dot19s = baseMan(dotO('#3f9b5f', '#f2c83a')); CH.dot19w = baseMan(Object.assign(dotO('#5f8fa8', '#f4efe6'), { top: { type: 'overalls', color: '#5f8fa8', accent: '#f2c83a' } }));
CH.wendell19 = baseMan({ name: 'Wendell', skin: '#7a4c34', head: { shape: 'long', w: 0.94, h: 1.04 }, nose: 'long', hair: { style: 'slick', color: '#1e1612' }, hat: { type: 'none' }, body: { shape: 'slim', w: 0.96, h: 1.05 }, top: { type: 'tux', color: '#5a2a6a', accent: '#f2c83a' }, tie: 'none', legs: { color: '#24242c', len: 1.1, w: 0.85 }, shoes: { color: '#f4efe6', sole: '#c2372d' } });
CH.wendell19.postHead = shades;
CH.pip19 = baseMan({ name: 'Pip', skin: '#f1c9a0', freckles: true, hair: { style: 'tuft', color: '#1e1612' }, hat: { type: 'cap', color: '#5f8fa8' }, top: { type: 'overalls', color: '#5f8fa8', accent: '#f4efe6' }, legs: { color: '#5f8fa8' }, shoes: { color: '#7a2d22', sole: '#e8dcc0' } });
CH.pipold = baseMan({ name: 'Pip', skin: '#efc6a0', freckles: true, hair: { style: 'tuft', color: '#cfc8c0' }, hat: { type: 'cap', color: '#3f6b4f' }, top: { type: 'tee', color: '#8a6a4a', accent: '#f4efe6' }, legs: { color: '#4a4a52' }, shoes: { color: '#7a2d22', sole: '#e8dcc0' } });
CH.pipold.postHead = specs;
CH.gus19 = baseMan({ name: 'Gus', skin: '#b97d52', head: { shape: 'bean', w: 1.05, h: 0.98 }, nose: 'bulb', ears: 'big', hair: { style: 'slick', color: '#1e1612' }, hat: { type: 'none' }, body: { shape: 'barrel', w: 1.1, h: 1.05 }, top: { type: 'tux', color: '#2f4d6b', accent: '#f4efe6' }, tie: 'bow', tieColor: '#c2372d', legs: { color: '#2f4d6b', len: 0.85, w: 1.2 } });
CH.gus19.postHead = stache('#1e1612', true);
CH.ray19 = baseMan({ name: 'Ray', skin: '#6a4430', head: { shape: 'long', w: 0.96, h: 1.0 }, hair: { style: 'curls', color: '#1e1612' }, hat: { type: 'none' }, top: { type: 'tux', color: '#a8743a', accent: '#f2c83a' }, tie: 'none', legs: { color: '#3a3a5a', len: 1.0, w: 0.85 } });
CH.ray19.postHead = stache('#1e1612');
CH.hank19 = baseMan({ name: 'Hank', skin: '#e8b890', head: { shape: 'round', w: 1.08, h: 0.98 }, nose: 'bulb', hair: { style: 'bald', color: '#8a7a6a' }, hat: { type: 'none' }, body: { shape: 'barrel', w: 1.12, h: 1.0 }, top: { type: 'tux', color: '#4a5a6a', accent: '#f4efe6' }, tie: 'bow', tieColor: '#3f6b4f', legs: { color: '#3a3a44', len: 0.85, w: 1.0 } });
CH.okafor = woman({ name: 'Okafor', skin: '#5a3a28', head: { shape: 'long', w: 0.94, h: 1.02 }, hair: { style: 'bun', color: '#1e1612', ribbon: '#d9a23a' }, hat: { type: 'none' }, top: { type: 'dress', color: '#2a2a3a', accent: '#f4efe6', pattern: 'none' } });
CH.okafor.postHead = specs;
CH.banker19 = baseMan({ name: 'Banker', skin: '#efd2b0', head: { shape: 'round', w: 1.0, h: 1.0 }, hair: { style: 'slick', color: '#8a8a8a' }, hat: { type: 'none' }, top: { type: 'tux', color: '#24303a', accent: '#f4efe6' }, tie: 'bow', tieColor: '#2f4d6b' });
CH.banker19.postHead = specs;
CH.planner19 = woman({ name: 'Planner', skin: '#e8c09a', head: { shape: 'round', w: 0.98, h: 1.0 }, hair: { style: 'bun', color: '#8a4a2a', ribbon: '#3f6b4f' }, hat: { type: 'none' }, top: { type: 'dress', color: '#6a8a7a', accent: '#f4efe6', pattern: 'none' } });
CH.planner19.postHead = specs;
CH.owner19 = baseMan({ name: 'Owner', skin: '#e0b48c', head: { shape: 'round', w: 1.04, h: 0.98 }, hair: { style: 'bald', color: '#d8d0c8' }, hat: { type: 'cap', color: '#7a5a3a' }, body: { shape: 'barrel', w: 1.05, h: 1.0 }, top: { type: 'overalls', color: '#6a4a2a', accent: '#d8d0c8' }, legs: { color: '#6a4a2a', len: 0.82, w: 0.95 } });
CH.owner19.postHead = stache('#e8e2da', true);
CH.son19 = baseMan({ name: 'Son', skin: '#7a4a30', hair: { style: 'tuft', color: '#1e1612' }, hat: { type: 'cap', color: '#c2372d' }, top: { type: 'tee', color: '#3f6bb0', accent: '#f4efe6', emblem: 'bolt' }, legs: { color: '#24303a' }, shoes: { color: '#f4efe6', sole: '#1e1612' } });
CH.boy19 = baseMan({ name: 'Boy', skin: '#7a4a30', hair: { style: 'curls', color: '#1e1612' }, hat: { type: 'none' }, top: { type: 'tee', color: '#d9a23a', accent: '#c2372d', emblem: 'star' }, legs: { color: '#24303a' }, blush: true, eyeSize: 1.12 });
CH.worker19 = baseMan({ name: 'Worker', skin: '#c89a74', hair: { style: 'tuft', color: '#3a2a1a' }, hat: { type: 'cap', color: '#5f8fa8' }, top: { type: 'overalls', color: '#5f8fa8', accent: '#f4efe6' }, legs: { color: '#5f8fa8' } });
CH.cust1 = woman({ name: 'Customer', skin: '#e8b890', hair: { style: 'braids', color: '#8a4a2a', ribbon: '#3f9b5f' }, hat: { type: 'none' }, top: { type: 'dress', color: '#c2372d', accent: '#f4efe6', pattern: 'dots' } });
CH.cust2 = baseMan({ name: 'Customer', skin: '#5a3a28', hair: { style: 'curls', color: '#1e1612' }, hat: { type: 'cap', color: '#3f6b4f' }, top: { type: 'tee', color: '#e3c77a', accent: '#1e1612' }, legs: { color: '#3a3a5a' } });

/* ---------- props ---------- */
const P19 = {
  // industrial drum washer: steel cabinet, round porthole with a drum that can spin (userData.spin(t))
  bigWasher(label) { const g = new THREE.Group(); const steel = std(0xb8bcc0, { metalness: 0.55, roughness: 0.35 });
    g.add(box(1.5, 1.7, 1.2, steel, 0, 0.85, 0)); g.add(box(1.54, 0.12, 1.24, std(0x6a6e72, { metalness: 0.6 }), 0, 1.72, 0)); g.add(box(1.5, 0.12, 1.2, std(0x3a3e42), 0, 0.06, 0));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.07, 12, 40), std(0x2a2e32, { metalness: 0.7, roughness: 0.3 })); ring.position.set(0, 0.92, 0.61); g.add(ring);
    const T = canvasTex(256, 256); const glass = new THREE.Mesh(new THREE.CircleGeometry(0.44, 40), new THREE.MeshStandardMaterial({ map: T.t, roughness: 0.15, metalness: 0.1 })); glass.position.set(0, 0.92, 0.6); g.add(glass);
    const paint = (a, suds) => { const x = T.x; x.fillStyle = '#2a3a4a'; x.fillRect(0, 0, 256, 256); x.save(); x.translate(128, 128); x.rotate(a); for (let i = 0; i < 6; i++) { x.rotate(TAU / 6); x.fillStyle = ['#f4efe6', '#e8e0d0', '#cfd8e0'][i % 3]; x.beginPath(); x.ellipse(50, 0, 46, 26, 0.4, 0, TAU); x.fill(); } x.restore();
      if (suds) { x.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 30; i++) { x.beginPath(); x.arc(128 + Math.cos(i * 2.4 + a) * 90, 160 + Math.sin(i * 1.7) * 60, 10 + (i % 4) * 4, 0, TAU); x.fill(); } }
      const gr = x.createRadialGradient(90, 80, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); T.t.needsUpdate = true; };
    paint(0); g.userData.spin = (t, sp, suds) => paint(t * (sp == null ? 3 : sp), suds);
    const panel = board(0.9, 0.22, (x, w, h) => { x.fillStyle = '#24303a'; x.fillRect(0, 0, w, h); ltxt(x, label || 'WASHER 1', w * 0.06, h / 2, h * 0.42, '#f2c83a'); x.fillStyle = '#3fdb7f'; x.beginPath(); x.arc(w * 0.88, h / 2, h * 0.18, 0, TAU); x.fill(); }); panel.position.set(0, 1.55, 0.605); g.add(panel);
    g.add(cyl(0.05, 0.05, 0.9, std(0x8a8e92, { metalness: 0.6 }), 0.55, 1.78, -0.3)); return shadowy(g); },
  // coin-op front loader
  washer(col) { const g = new THREE.Group(); g.add(rbox(0.68, 0.9, 0.66, 0.04, std(col || 0xf4f2ee, { roughness: 0.4 }), 0, 0.45, 0)); g.add(box(0.68, 0.14, 0.04, std(0x8a9aa8), 0, 0.82, 0.33));
    const T = canvasTex(128, 128); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.22, 32), new THREE.MeshStandardMaterial({ map: T.t, roughness: 0.15 })); gl.position.set(0, 0.42, 0.335); g.add(gl);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.03, 10, 32), std(0x9aa0a6, { metalness: 0.6, roughness: 0.3 })); ring.position.set(0, 0.42, 0.335); g.add(ring);
    const paint = (a, on) => { const x = T.x; x.fillStyle = on ? '#3a6a8a' : '#1a2228'; x.fillRect(0, 0, 128, 128); if (on) { x.save(); x.translate(64, 64); x.rotate(a); for (let i = 0; i < 5; i++) { x.rotate(TAU / 5); x.fillStyle = ['#c2372d', '#f2c83a', '#f4efe6', '#3f9b5f', '#3f6bb0'][i]; x.beginPath(); x.ellipse(26, 0, 22, 12, 0.3, 0, TAU); x.fill(); } x.restore(); } T.t.needsUpdate = true; };
    paint(0, false); g.userData.spin = (t, on) => paint(t * 4, on);
    const oo = board(0.5, 0.2, (x, w, h) => { x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c2372d'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); ltxt(x, 'OUT OF ORDER', w / 2, h / 2, h * 0.36, '#c2372d', 'center'); }); oo.position.set(0, 0.7, 0.345); oo.rotation.z = -0.08; g.add(oo); g.userData.oo = oo; oo.visible = false;
    return shadowy(g); },
  cart(fill) { const g = new THREE.Group(); const m = std(0x6a7a8a, { metalness: 0.5, roughness: 0.4 }); g.add(box(0.9, 0.06, 0.6, m, 0, 0.25, 0)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { g.add(cyl(0.015, 0.015, 0.7, m, a * 0.42, 0.25, b * 0.27)); g.add(sph(0.05, std(0x1e1e1e), a * 0.4, 0.05, b * 0.25)); });
    for (let i = 0; i < (fill || 5); i++) g.add(rbox(0.8 - (i % 2) * 0.05, 0.1, 0.5, 0.04, std(0xf4f2ee, { roughness: 0.95 }), (i % 3 - 1) * 0.03, 0.34 + i * 0.1, 0)); return shadowy(g); },
  jar(label, col) { const g = new THREE.Group(); const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.26, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xcfe0e8, transparent: true, opacity: 0.35, roughness: 0.05, side: THREE.DoubleSide })); glass.position.y = 0.13; g.add(glass);
    g.add(cyl(0.105, 0.105, 0.04, std(col || 0xd9a23a, { metalness: 0.5 }), 0, 0.26, 0)); const fill = cyl(0.09, 0.09, 1, std(0x6a9a5a, { roughness: 0.9 }), 0, 0.005, 0); fill.scale.y = 0.02; g.add(fill); g.userData.fill = k => { fill.scale.y = Math.max(0.01, k) * 0.24; };
    const lab = board(0.16, 0.09, (x, w, h) => { x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, w, h); ltxt(x, label, w / 2, h / 2, h * 0.5, INK19, 'center'); }); lab.position.set(0, 0.13, 0.102); g.add(lab); return g; },
  shoebox() { const g = new THREE.Group(); const m = std(0xc89a6a, { roughness: 0.85 }); g.add(box(0.5, 0.18, 0.3, m, 0, 0.09, 0)); const lid = box(0.52, 0.04, 0.32, std(0xb8865a), 0, 0.2, 0); g.add(lid); g.userData.lid = lid;
    const lb = board(0.3, 0.08, (x, w, h) => { x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, w, h); ltxt(x, 'FOR DOT', w / 2, h / 2, h * 0.55, '#c2372d', 'center'); }); lb.position.set(0, 0.1, 0.152); g.add(lb); return shadowy(g); },
  noticeBoard(w, h) { const b = board(w, h, (x, cw, ch, o) => { o = o || {}; x.fillStyle = '#b8864a'; x.fillRect(0, 0, cw, ch); x.strokeStyle = '#6a4a2a'; x.lineWidth = 14; x.strokeRect(7, 7, cw - 14, ch - 14);
      (o.notes || []).forEach((n, i) => { const nx = cw * (0.06 + i * 0.31), ny = ch * 0.12, nw = cw * 0.28, nh = ch * 0.76; x.fillStyle = n.bg || '#f4ecd8'; x.fillRect(nx, ny, nw, nh); x.fillStyle = '#c2372d'; x.beginPath(); x.arc(nx + nw / 2, ny + 10, 8, 0, TAU); x.fill(); n.lines.forEach((l, j) => ltxt(x, l, nx + nw / 2, ny + nh * (0.2 + j * 0.16), nh * (j ? 0.09 : 0.12), j ? '#3a2a1a' : '#c2372d', 'center')); }); }); return b; },
};

Object.assign(SETB, {
  /* 2026 lawyer's office: archive shelves + desk, rain window, leather chairs, shoebox */
  lawoffice19() { const s = SETB.archive(); hideKeys(s, ['cork', 'trolley']); const S = s.S; const z0 = s.z0;
    const win = P3.window(1.8, 1.2, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5a6a7a'); g.addColorStop(1, '#2a3440'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#1e242c'; for (let i = 0; i < 7; i++) x.fillRect(w * (i / 7), h * (0.55 + (i % 3) * 0.08), w / 9, h); x.strokeStyle = 'rgba(200,220,240,0.45)'; x.lineWidth = 2; for (let i = 0; i < 70; i++) { const px = (i * 53) % w, py = (i * 97) % h; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 4, py + 18); x.stroke(); } });
    win.position.set(0, 1.95, z0 + 0.06); S.add(win); s.win = win;
    const lamp = P3.lamp ? P3.lamp('#2f6a4a') : null; if (lamp) { lamp.position.set(1.1, 0.8, z0 + 2.8); S.add(lamp); }
    const sb = P19.shoebox(); sb.position.set(-0.3, 0.8, z0 + 3.1); S.add(sb); s.shoebox = sb;
    const doc = board(0.5, 0.36, (x, w, h, o) => { o = o || {}; x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, w, h); ltxt(x, o.t || 'LAST WILL', w / 2, h * 0.14, h * 0.11, INK19, 'center'); (o.rows || []).forEach((r, i) => { ltxt(x, r[0], w * 0.08, h * (0.36 + i * 0.16), h * 0.09, '#3a2a1a'); ltxt(x, r[1], w * 0.92, h * (0.36 + i * 0.16), h * 0.1, r[2] || INK19, 'right'); }); });
    doc.rotation.x = -Math.PI / 2; doc.position.set(0.5, 0.805, z0 + 3.2); S.add(doc); s.doc = doc;
    [-2.4, 2.4].forEach((x, i) => { const c = group(rbox(0.8, 0.45, 0.75, 0.1, std(0x5a2a1a, { roughness: 0.5 }), 0, 0.42, 0), rbox(0.8, 0.8, 0.18, 0.1, std(0x5a2a1a, { roughness: 0.5 }), 0, 0.85, 0.35), rbox(0.15, 0.35, 0.75, 0.06, std(0x4a2214), -0.42, 0.6, 0), rbox(0.15, 0.35, 0.75, 0.06, std(0x4a2214), 0.42, 0.6, 0)); c.position.set(x, 0, z0 + 4.3); c.rotation.y = Math.PI + (i ? -0.35 : 0.35); S.add(shadowy(c)); });
    const fill = new THREE.HemisphereLight(0xe8f0ff, 0x3a2a1c, 0.5); S.add(fill); const pl = new THREE.PointLight(0xffe2b8, 6, 14, 1.3); pl.position.set(0, 2.8, z0 + 4.2); S.add(pl);
    return s; },

  /* 1985 hospital laundry basement: big drum washers, carts of sheets, pipes, notice board, clock, paper chain */
  laundry19() { const S = new THREE.Scene(); S.background = new THREE.Color(0x0a0c0c); const z0 = roomShell(S, { w: 10, d: 8, h: 3.4, floor: TX.tile('#8a9a94', '#7a8a84', [5, 4]), wall: TX.wall('#5a7a6a', '#4a6a5a', [4, 1]), trim: 0x2a3a30, right: true });
    const C = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 60); const s = { S, C, z0 };
    s.washers = [-3.0, -1.2, 0.6].map((x, i) => { const w = P19.bigWasher('WASHER ' + (i + 1)); w.position.set(x, 0, z0 + 0.75); S.add(w); return w; });
    const dryer = group(box(1.4, 1.8, 1.0, std(0x9aa0a6, { metalness: 0.5, roughness: 0.4 }), 0, 0.9, 0), new THREE.Mesh(new THREE.CircleGeometry(0.35, 32), std(0x1a1e22, { metalness: 0.4, roughness: 0.2 })));
    dryer.children[1].position.set(0, 1.0, 0.51); dryer.position.set(2.6, 0, z0 + 0.65); S.add(shadowy(dryer));
    for (let i = 0; i < 4; i++) { const p = cyl(0.08, 0.08, 9.6, std([0x8a6a3a, 0x6a7a8a, 0x8a3a2a, 0x6a7a8a][i], { metalness: 0.5, roughness: 0.4 }), 0, 0, 0); p.rotation.z = Math.PI / 2; p.position.set(0, 3.05 - i * 0.16, z0 + 0.3 + i * 0.12); S.add(p); }
    s.carts = [[-3.4, 3.3, 6], [3.3, 3.6, 4], [3.6, 2.2, 7]].map(([x, z, n]) => { const c = P19.cart(n); c.position.set(x, 0, z0 + z); c.rotation.y = 0.2 * x; S.add(c); return c; });
    const table = group(box(2.0, 0.08, 0.9, std(0xd8d0c0, { roughness: 0.6 }), 0, 0.88, 0), box(0.06, 0.88, 0.06, std(0x6a6a6a), -0.9, 0.44, -0.38), box(0.06, 0.88, 0.06, std(0x6a6a6a), 0.9, 0.44, -0.38), box(0.06, 0.88, 0.06, std(0x6a6a6a), -0.9, 0.44, 0.38), box(0.06, 0.88, 0.06, std(0x6a6a6a), 0.9, 0.44, 0.38));
    for (let i = 0; i < 4; i++) table.add(rbox(0.45, 0.06, 0.35, 0.03, std(0xf4f2ee, { roughness: 0.95 }), -0.6 + i * 0.4, 0.95 + (i % 2) * 0.06, 0)); table.position.set(0.2, 0, z0 + 3.0); S.add(shadowy(table)); s.table = table;
    const nb = P19.noticeBoard(1.7, 0.95); nb.position.set(-3.0, 2.25, z0 + 0.03); nb.position.set(4.97, 1.75, z0 + 3.4); nb.rotation.y = -Math.PI / 2; S.add(nb); s.notice = nb; nb.userData.draw({ notes: [{ lines: ['SAFETY', 'gloves on', 'no running'] }, { lines: ['ROTA', 'Pip: days', 'Mabel: days'] }, { lines: ['CAKE', 'Friday', 'break room'] }] });
    const clk = P3.clockWall ? P3.clockWall(0.28) : null; if (clk) { clk.position.set(2.6, 2.55, z0 + 0.05); S.add(clk); }
    const chain = board(2.6, 0.5, (x, w, h, o) => { o = o || {}; const n = o.n == null ? 24 : o.n; for (let i = 0; i < n; i++) { const cx = w * (0.03 + i * 0.04), cy = h * (0.35 + 0.25 * Math.sin(i / 23 * Math.PI)); x.strokeStyle = ['#c2372d', '#f2c83a', '#3f9b5f', '#3f6bb0'][i % 4]; x.lineWidth = 9; x.beginPath(); x.ellipse(cx, cy, w * 0.022, h * 0.17, 0, 0, TAU); x.stroke(); } }); chain.position.set(-1.2, 2.1, z0 + 0.04); S.add(chain); chain.visible = false; s.chain = chain;
    const suds = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ color: 0xf4f8fa, transparent: true, opacity: 0.85, roughness: 0.9 })); suds.rotation.x = -Math.PI / 2; suds.position.set(0, 0.06, z0 + 4); suds.visible = false; S.add(suds); s.suds = suds;
    const pile = group(); for (let i = 0; i < 22; i++) pile.add(rbox(0.9, 0.12, 0.7, 0.05, std(0xf4f2ee, { roughness: 0.95 }), (i % 3 - 1) * 0.15, 0.06 + i * 0.12, (i % 2) * 0.1)); pile.position.set(-3.5, 0, z0 + 2.3); pile.visible = false; S.add(shadowy(pile)); s.pile = pile;
    keyLight(S, 0xfff0d0, 55, [0, 3.2, z0 + 5.5], [0, 0.8, z0 + 2], 0.75, true); keyLight(S, 0xd8f0e0, 25, [-3.5, 3.2, z0 + 3], [-2, 0.5, z0 + 1], 0.6, false);
    S.add(new THREE.HemisphereLight(0xe8fff0, 0x2a3a30, 0.55)); const rl = new THREE.PointLight(0xfff0d8, 6, 9, 1.3); rl.position.set(3.6, 2.8, z0 + 4.2); S.add(rl); [-2.4, 1.2].forEach(x => { const l = P3.pendant ? P3.pendant(0xe0e8e0) : null; if (l) { l.position.set(x, 3.4, z0 + 2.5); S.add(l); } });
    dust(S, 0, 1.8, z0 + 2.5, 8, 2.2, 4, 90, 0xf4f8ff); return s; },

  /* rainy roadside garage, 1985 */
  garage19() { const s = SETB.garage3(); s.S.traverse(o => { const g = o.geometry && o.geometry.parameters; if (o.userData && o.userData.T && g && Math.abs(g.width - 3.4) < 0.01 && Math.abs(g.height - 0.7) < 0.01) { const T = o.userData.T, x = T.x, w = T.c.width, h = T.c.height; x.fillStyle = '#1e1612'; x.fillRect(0, 0, w, h); ltxt(x, 'ROUTE 9 AUTO', w / 2, h / 2, h * 0.55, '#e3c77a', 'center'); T.t.needsUpdate = true; } }); s.S.traverse(o => { const m = o.material, g = o.geometry; if (o.isMesh && m && m.color && m.metalness >= 0.75 && (m.color.r + m.color.g + m.color.b) < 0.3) { o.material = m.clone(); o.material.color.set(0x6f93a6); o.material.roughness = 0.15; o.material.metalness = 0.2; if (o.material.emissive) o.material.emissive.set(0x1a2a33); } }); s.S.add(new THREE.HemisphereLight(0xc8d8f0, 0x1a1a24, 0.35)); return s; },

  /* 1985 kitchen: kitchen3 + counter with sink, FLOOR jar, rotary phone, chalkboard, cake, suitcase */
  kitchen19() { const s = SETB.kitchen3(); hideKeys(s, ['cal', 'coin', 'coin2', 'env']); const S = s.S; const z0 = s.z0;
    S.children.forEach(o => { if (o.isGroup && Math.abs(Math.abs(o.position.x) - 0.6) < 0.15 && Math.abs(o.position.z - z0 - 2.4) < 0.3) o.visible = false; }); // chairs: people stand behind the table
    const ctr = group(box(1.9, 0.9, 0.6, std(0xd8c8a8, { roughness: 0.7 }), 0, 0.45, 0), box(1.95, 0.05, 0.64, std(0x8a6a4a, { roughness: 0.5 }), 0, 0.92, 0), box(0.6, 0.06, 0.4, std(0x9aa0a6, { metalness: 0.7, roughness: 0.25 }), 0.2, 0.93, 0));
    const tap = group(cyl(0.02, 0.02, 0.25, std(0xc0c4c8, { metalness: 0.8, roughness: 0.2 }), 0, 0, 0), box(0.18, 0.03, 0.03, std(0xc0c4c8, { metalness: 0.8, roughness: 0.2 }), 0.07, 0.25, 0)); tap.position.set(0.2, 0.94, -0.22); ctr.add(tap);
    ctr.position.set(-1.6, 0, z0 + 0.35); S.add(shadowy(ctr));
    const jar = P19.jar('FLOOR'); jar.position.set(-1.0, 0.95, z0 + 0.3); S.add(jar); s.jar = jar;
    const ph = P8.rotaryPhone ? P8.rotaryPhone() : null; if (ph) { ph.position.set(-2.2, 0.95, z0 + 0.35); ph.scale.setScalar(0.9); S.add(ph); }
    const chalk = board(1.2, 0.8, (x, w, h, o) => { o = o || {}; x.fillStyle = '#2a3a30'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a6a4a'; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16); (o.rows || []).forEach((r, i) => ltxt(x, r, w / 2, h * (0.2 + i * 0.2), h * 0.12, '#f4efe6', 'center')); }); chalk.position.set(3.96, 1.6, z0 + 2.4); chalk.rotation.y = -Math.PI / 2; S.add(chalk); s.chalk = chalk; chalk.userData.draw({ rows: [] });
    const stmt = board(0.6, 0.42, (x, w, h, o) => { o = o || {}; x.fillStyle = '#f4f0e6'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f4d6b'; x.fillRect(0, 0, w, h * 0.16); ltxt(x, 'CREDIT CARD STATEMENT', w / 2, h * 0.08, h * 0.08, '#fff', 'center'); (o.rows || []).forEach((r, i) => { ltxt(x, r[0], w * 0.06, h * (0.32 + i * 0.16), h * 0.085, '#3a2a1a'); ltxt(x, r[1], w * 0.94, h * (0.32 + i * 0.16), h * 0.1, r[2] || INK19, 'right'); }); });
    stmt.rotation.x = -Math.PI / 2; stmt.position.set(0.15, 0.815, z0 + 3.25); S.add(stmt); s.bill = stmt; stmt.userData.draw({ rows: [['BALANCE', '$3,900', '#c2372d'], ['APR', '18.7%'], ['MINIMUM DUE', '$78']] });
    const cake = group(cyl(0.2, 0.2, 0.16, std(0xf4e0e8, { roughness: 0.8 }), 0, 0, 0), cyl(0.21, 0.21, 0.02, std(0xc2372d), 0, 0.15, 0)); for (let i = 0; i < 5; i++) cake.add(cyl(0.008, 0.008, 0.08, std(0xf2c83a), Math.cos(i * 1.26) * 0.12, 0.17, Math.sin(i * 1.26) * 0.12)); cake.position.set(-0.4, 0.8, z0 + 3.2); cake.visible = false; S.add(shadowy(cake)); s.cake = cake;
    const sc = group(rbox(0.7, 0.5, 0.25, 0.04, std(0x7a3a2a, { roughness: 0.6 }), 0, 0.25, 0), box(0.2, 0.04, 0.04, std(0x2a1a10), 0, 0.53, 0)); sc.position.set(2.6, 0, z0 + 3.9); sc.visible = false; S.add(shadowy(sc)); s.suitcase = sc;
    const bkt = P8.bucket ? P8.bucket() : null; if (bkt) { bkt.position.set(-1.4, 0, z0 + 0.8); bkt.scale.setScalar(0.8); bkt.visible = false; S.add(bkt); s.bucket = bkt; }
    S.add(new THREE.HemisphereLight(0xfff0d8, 0x3a2a1c, 0.5)); const pl = new THREE.PointLight(0xffe2b8, 6, 14, 1.3); pl.position.set(0, 2.6, z0 + 4.5); S.add(pl);
    return s; },

  /* bank branch: bank14 + two fund brochures on the counter */
  bank19() { const s = SETB.bank14(); hideKeys(s, ['money', 'jet', 'bike', 'scis', 'bin', 'hy', 'hyL', 'tray']); const S = s.S; const z0 = s.z0;
    s.broch = [['STAR PICKS FUND', 'FEE 1.0% / YEAR', '#c2372d', '#f2c83a'], ['TOTAL MARKET INDEX', 'FEE 0.2% / YEAR', '#8a8e92', '#f4efe6']].map(([a, b, bg, fg], i) => { const p = board(0.42, 0.56, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); ltxt(x, a, w / 2, h * 0.25, h * 0.075, fg, 'center'); x.fillStyle = fg; if (i === 0) { for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(w * (0.2 + k * 0.15), h * 0.5, w * 0.05, 0, TAU); x.fill(); } } else x.fillRect(w * 0.15, h * 0.45, w * 0.7, h * 0.08); ltxt(x, b, w / 2, h * 0.78, h * 0.07, fg, 'center'); });
      p.position.set(-0.35 + i * 0.5, 1.05, z0 + 4.3); p.rotation.x = -0.5; S.add(p); return p; });
    const stand = group(box(1.1, 0.06, 0.5, std(0x6a4a2a), 0, 0.8, 0), cyl(0.04, 0.04, 0.8, std(0x3a2a1a), 0, 0, 0), cyl(0.25, 0.25, 0.03, std(0x3a2a1a), 0, 0, 0)); stand.position.set(-0.1, 0, z0 + 4.35); S.add(shadowy(stand));
    return s; },

  /* Suds & Sons laundromat: states dead | alive | flood */
  laundromat19() { const S = new THREE.Scene(); S.background = new THREE.Color(0x0a0a0c); const z0 = roomShell(S, { w: 10, d: 8, h: 3.2, floor: TX.tile('#d8d0c0', '#3a6a7a', [6, 5]), wall: TX.wall('#e3d6b8', '#d8c8a0', [4, 1]), trim: 0x3a6a7a, right: true });
    const C = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 60); const s = { S, C, z0 };
    s.wash = []; for (let i = 0; i < 6; i++) { const w = P19.washer(i % 2 ? 0xeef0f2 : 0xf4f2ee); w.position.set(-3.4 + i * 0.78, 0, z0 + 0.4); S.add(w); s.wash.push(w); }
    for (let i = 0; i < 6; i++) { const w = P19.washer(0xe8e4dc); w.position.set(-3.4 + i * 0.78, 0.92, z0 + 0.4); S.add(w); s.wash.push(w); }
    for (let i = 0; i < 4; i++) { const w = P19.washer(0xf4f2ee); w.position.set(-4.6, 0, z0 + 1.8 + i * 0.78); w.rotation.y = Math.PI / 2; S.add(w); s.wash.push(w); }
    const ft = group(box(2.2, 0.08, 0.8, std(0xc8b088, { roughness: 0.6 }), 0, 0.88, 0), box(2.0, 0.8, 0.7, std(0x3a6a7a, { roughness: 0.7 }), 0, 0.42, 0)); for (let i = 0; i < 3; i++) ft.add(rbox(0.4, 0.08 + i * 0.03, 0.32, 0.03, std([0xf2c83a, 0xc2372d, 0xf4efe6][i], { roughness: 0.95 }), -0.6 + i * 0.6, 0.95, 0)); ft.position.set(1.6, 0, z0 + 3.3); S.add(shadowy(ft)); s.ftable = ft;
    const till = group(box(1.4, 1.0, 0.6, std(0x8a5a3a, { roughness: 0.6 }), 0, 0.5, 0)); const reg = P8.register ? P8.register() : null; if (reg) { reg.position.set(0, 1.0, 0); reg.scale.setScalar(0.8); till.add(reg); } till.position.set(3.4, 0, z0 + 4.6); till.rotation.y = -0.6; S.add(shadowy(till)); s.till = till;
    s.chairs = [[-3.5, 5.0], [-2.7, 5.2]].map(([x, z]) => { const c = P3.chair ? P3.chair(0xf2c83a) : null; if (c) { c.position.set(x, 0, z0 + z); c.rotation.y = Math.PI; S.add(c); } return c; });
    const sign = board(2.6, 0.55, (x, w, h, o) => { o = o || {}; x.fillStyle = o.alive ? '#c2372d' : '#5a3a30'; x.fillRect(0, 0, w, h); ltxt(x, 'SUDS & SONS', w / 2, h * 0.5, h * 0.55, o.alive ? '#fff6d8' : '#a89080', 'center'); }); sign.position.set(2.6, 2.6, z0 + 0.05); S.add(sign); s.sign = sign;
    const side = board(1.4, 0.7, (x, w, h, o) => { o = o || {}; x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, w, h); x.strokeStyle = INK19; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); (o.rows || ['FOR SALE', 'ask inside']).forEach((r, i) => ltxt(x, r, w / 2, h * (0.32 + i * 0.36), h * (i ? 0.18 : 0.26), i ? '#3a2a1a' : '#c2372d', 'center')); }); side.position.set(2.6, 1.6, z0 + 0.05); S.add(side); s.side = side;
    const kids = group(rbox(1.0, 0.06, 1.0, 0.04, std(0x3f9b5f), 0, 0.03, 0)); [[0xc2372d, -0.25], [0xf2c83a, 0.1], [0x3f6bb0, 0.3]].forEach(([c, x], i) => kids.add(rbox(0.22, 0.22, 0.22, 0.03, std(c), x, 0.14 + (i === 1 ? 0.22 : 0), (i - 1) * 0.15))); kids.position.set(3.6, 0, z0 + 1.8); S.add(shadowy(kids)); s.kids = kids;
    const water = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ color: 0x3a5a7a, transparent: true, opacity: 0.6, roughness: 0.05, metalness: 0.3 })); water.rotation.x = -Math.PI / 2; water.position.set(0, 0.1, z0 + 4); S.add(water); s.water = water;
    const pipe = group(cyl(0.06, 0.06, 1.8, std(0x8a6a3a, { metalness: 0.5 }), 0, 0, 0)); pipe.position.set(4.9, 1.2, z0 + 2.4); S.add(pipe);
    const lights = [-2.2, 0.6, 3.0].map(x => { const l = new THREE.PointLight(0xfff4e0, 5, 9, 1.4); l.position.set(x, 2.9, z0 + 2.8); S.add(l); const t = box(1.2, 0.05, 0.25, basic(0xfff8e8), x, 3.15, z0 + 2.8, false); S.add(t); return [l, t]; });
    const hemi = new THREE.HemisphereLight(0xfff4e0, 0x3a2a1c, 0.5); S.add(hemi); keyLight(S, 0xfff0d8, 30, [0, 3.0, z0 + 6], [0, 0.6, z0 + 2], 0.8, true);
    const news = board(0.5, 0.35, (x, w, h) => { x.fillStyle = '#efe8d8'; x.fillRect(0, 0, w, h); ltxt(x, 'BANKS COLLAPSE', w / 2, h * 0.25, h * 0.13, INK19, 'center'); ltxt(x, 'MARKETS PLUNGE', w / 2, h * 0.5, h * 0.12, '#c2372d', 'center'); x.fillStyle = '#9a9488'; for (let i = 0; i < 5; i++) x.fillRect(w * 0.08, h * (0.66 + i * 0.06), w * 0.84, 3); }); news.rotation.x = -Math.PI / 2; news.position.set(0, 1.002, 0.1); till.add(news); s.news = news;
    s.state = (st, t) => { const alive = st !== 'dead'; s.sign.userData.draw({ alive }); s.side.userData.draw({ rows: alive ? ['WIFI + FOLDING', 'open 7am - 10pm'] : ['FOR SALE', 'ask inside'] }); s.kids.visible = alive && st !== 'flood'; s.water.visible = st === 'flood'; s.news.visible = st === 'flood';
      s.wash.forEach((w, i) => { const broken = st === 'dead' && i % 2 === 0; w.userData.oo.visible = broken; w.userData.spin(t + i, alive && st !== 'flood' && i % 3 !== 2); });
      const fl = st === 'dead' ? 0.55 + 0.45 * (Math.sin(t * 23) > 0.7 ? 0.2 : 1) : st === 'flood' ? (Math.sin(t * 17) > 0.6 ? 0.2 : 0.6) : 1; lights.forEach(([l, tb]) => { l.intensity = 5 * fl; tb.material.color.setScalar(fl); }); hemi.intensity = st === 'flood' ? 0.25 : 0.5; };
    s.state('dead', 0); return s; },

  /* planner's office: office94 + plants + whiteboard checklist, brighter */
  planner19() { const s = SETB.office94(); hideKeys(s, ['mag', 'coinA', 'coinB', 'dials', 'sign', 'mail', 'ccard', 'scroll', 'gauge', 'stamp', 'comp', 'ledger']); const S = s.S; const z0 = s.z0;
    const wb = board(1.7, 1.1, (x, w, h, o) => { o = o || {}; x.fillStyle = '#f8f8f4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8a8e92'; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14); ltxt(x, o.title || 'CHECK EVERYTHING', w / 2, h * 0.13, h * 0.11, '#2f4d6b', 'center');
      (o.rows || []).forEach((r, i) => { ltxt(x, (r[1] ? '✓ ' : '- ') + r[0], w * 0.08, h * (0.33 + i * 0.17), h * 0.1, r[1] ? '#3f9b5f' : '#3a3a3a'); }); });
    wb.position.set(-0.85, 2.0, z0 + 0.04); S.add(wb); s.wb = wb; wb.userData.draw({});
    [-3.6, 3.4].forEach(x => { const p = P3.plant ? P3.plant() : null; if (p) { p.position.set(x, 0, z0 + 1.0); p.scale.setScalar(1.3); S.add(p); } });
    const p2 = P3.plant ? P3.plant() : null; if (p2) { p2.position.set(1.0, 0.8, z0 + 2.2); p2.scale.setScalar(0.5); S.add(p2); }
    const form = board(0.42, 0.56, (x, w, h, o) => { o = o || {}; x.fillStyle = '#f4f0e6'; x.fillRect(0, 0, w, h); ltxt(x, '401(k) BENEFICIARY', w / 2, h * 0.1, h * 0.06, INK19, 'center'); ltxt(x, 'Primary:', w * 0.08, h * 0.32, h * 0.06, '#3a2a1a'); ltxt(x, o.name || 'RAY GREENE (1987)', w * 0.08, h * 0.44, h * 0.065, o.col || '#c2372d'); x.fillStyle = '#9a9488'; for (let i = 0; i < 5; i++) x.fillRect(w * 0.08, h * (0.58 + i * 0.07), w * 0.84, 3); });
    form.rotation.x = -Math.PI / 2; form.position.set(-0.3, 0.805, z0 + 2.5); S.add(form); s.form = form; form.userData.draw({});
    S.add(new THREE.HemisphereLight(0xfff8f0, 0x5a4a3a, 0.9)); const pl = new THREE.PointLight(0xfff0d8, 9, 16, 1.2); pl.position.set(0, 3.0, z0 + 4.4); S.add(pl);
    return s; },

  /* family dinner, 2019: kitchen9 dressed with plates + potatoes, three jars */
  dinner19() { const s = SETB.kitchen9(); hideKeys(s, ['flyer', 'key', 'r1', 'r2', 'phone', 'letter', 'letter2', 'note', 'cat', 'spoon']); const S = s.S; const z0 = s.z0;
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; const pl = cyl(0.13, 0.12, 0.02, std(0xf4f2ee, { roughness: 0.4 }), 0.3 + Math.cos(a) * 0.38, 0.79, z0 + 1.9 + Math.sin(a) * 0.38); S.add(pl); }
    const pot = cyl(0.16, 0.14, 0.12, std(0xc8a06a, { roughness: 0.6 }), 0.3, 0.79, z0 + 1.9); S.add(pot); for (let i = 0; i < 6; i++) S.add(sph(0.045, std(0xd8b070, { roughness: 0.9 }), 0.3 + Math.cos(i) * 0.08, 0.93, z0 + 1.9 + Math.sin(i) * 0.08));
    s.jars = [['FLOOR', 0x3f9b5f], ['ROBOT', 0x3f6bb0], ['DOORS', 0xc2372d]].map(([l, c], i) => { const j = P19.jar(l, c); j.position.set(0.0 + i * 0.3, 0.79, z0 + 1.6); j.visible = false; S.add(j); return j; });
    S.add(new THREE.HemisphereLight(0xfff0d8, 0x3a2a1c, 0.5)); const pl = new THREE.PointLight(0xffe2b8, 6, 12, 1.3); pl.position.set(0.3, 2.4, z0 + 3.2); S.add(pl);
    return s; },

  /* Stromi desk: six stamp cards */
  wallet19() { const s = SETB.wallet13(); hideKeys(s, ['doc', 'mag', 'jars', 'chute', 'fly', 'pie', 'cards']); keyLight(s.S, 0xffe6c8, 40, [0, 2.8, s.z0 + 4], [0, 1.0, s.dz || s.z0], 0.6, true);
    const Lb = ['1. BUILD A FLOOR', '2. PLUG THE LEAK', '3. HIRE A ROBOT', '4. GROW INCOME', '5. BUY A MONEY MAKER', '6. PROTECT + PASS ON'];
    s.cards = Lb.map((l, i) => { const b = board(1.3, 0.45, (x, w, h) => { x.fillStyle = ['#f4ecd8', '#f2a88a', '#cfe0ff', '#9fe0a8', '#f2d88a', '#d8c8f0'][i]; x.fillRect(0, 0, w, h); x.strokeStyle = INK19; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); ltxt(x, l, w / 2, h / 2, Math.min(h * 0.34, w * 1.9 / l.length), INK19, 'center'); }, true); b.visible = false; s.S.add(b); return b; });
    const jar = P19.jar('FLOOR'); jar.position.set(-0.7, 0.8, (s.dz || s.z0 + 1.2)); s.S.add(jar); jar.userData.fill(0.5);
    s.S.add(new THREE.HemisphereLight(0xfff0d8, 0x3a2a1c, 0.6)); return s; },
});
