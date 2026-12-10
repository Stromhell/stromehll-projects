
// extra faces
faceCache.nighteyes = canvasTex(256, 256, (g) => {
  g.shadowColor = '#7ff6ff'; g.shadowBlur = 26; g.fillStyle = '#e8ffff';
  for (const x of [90, 166]) { g.beginPath(); g.ellipse(x, 116, 17, 21, 0, 0, 7); g.fill(); }
  g.shadowBlur = 0; g.fillStyle = '#0a2a30'; for (const x of [90, 166]) { g.beginPath(); g.ellipse(x, 116, 5, 15, 0, 0, 7); g.fill(); }
  g.strokeStyle = '#111'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(104, 184); g.lineTo(152, 182); g.stroke();
});
faceCache.shout = canvasTex(256, 256, (g) => {
  g.fillStyle = '#000'; g.strokeStyle = '#111'; g.lineCap = 'round';
  for (const x of [90, 166]) { g.beginPath(); g.ellipse(x, 112, 13, 17, 0, 0, 7); g.fill(); }
  g.lineWidth = 10; g.beginPath(); g.moveTo(68, 80); g.lineTo(106, 94); g.stroke(); g.beginPath(); g.moveTo(150, 94); g.lineTo(188, 80); g.stroke();
  g.beginPath(); g.ellipse(128, 186, 30, 34, 0, 0, 7); g.fill(); g.fillStyle = '#e8606a'; g.beginPath(); g.ellipse(128, 202, 16, 10, 0, 0, 7); g.fill();
});

// ---------- materials / helpers ----------
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.78, metalness: 0, ...o });
// toy plastic: glossy clear-coat like moulded ABS
const P = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.38, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.22, ...o });
function box(w, h, d, mat, r = 0.04) { const m = new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)) : new THREE.BoxGeometry(w, h, d), mat); m.castShadow = true; m.receiveShadow = true; return m; }
function add(parent, m, x, y, z) { m.position.set(x, y, z); parent.add(m); return m; }
function mesh(geo, mat, cast = true) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; }

const cntCache = {};
function counterTex(n, col) {
  const key = n + col; if (cntCache[key]) return cntCache[key];
  return (cntCache[key] = canvasTex(320, 160, (g) => {
    g.fillStyle = '#12151c'; g.beginPath(); g.roundRect(4, 4, 312, 152, 34); g.fill();
    g.strokeStyle = '#3b4250'; g.lineWidth = 8; g.stroke();
    const s = typeof n === 'number' ? n.toLocaleString('en-GB') : String(n);
    let fs = 118; g.font = `800 ${fs}px Inter`; while (g.measureText(s).width > 280 && fs > 30) { fs -= 4; g.font = `800 ${fs}px Inter`; }
    g.shadowColor = col; g.shadowBlur = 26; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 160, 86);
  }));
}
const money = (v) => '£' + Math.round(v).toLocaleString('en-GB');
// ---------- characters ----------
// Rig rule (Pushpam 9 Dec, L115-L118): arms are ONE chain hung from a shoulder ball that sits inside the torso edge,
// hand overlaps the sleeve so nothing floats; poses go through aim()/clampArms() so a hand never enters its own body.
const SH_X = 0.57, SH_Y = 1.5, ARM = 0.52;
function makeChar(o) {
  const s = o.scale || 1, skin = P(o.skin || '#f1c9a0'), shirt = P(o.shirt), pants = P(o.pants), shoe = P('#2a2a30');
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body); body.scale.setScalar(s);
  const legL = new THREE.Group(), legR = new THREE.Group();
  add(body, legL, -0.2, 0.8, 0); add(body, legR, 0.2, 0.8, 0);
  for (const L of [legL, legR]) { add(L, box(0.39, 0.68, 0.4, pants, 0.05), 0, -0.33, 0); add(L, box(0.41, 0.16, 0.47, shoe, 0.05), 0, -0.72, 0.03); }
  add(body, box(0.82, 0.12, 0.43, pants, 0.03), 0, 0.84, 0); // hips
  add(body, box(0.82, 0.78, 0.42, shirt, 0.07), 0, 1.25, 0);
  if (o.dress) add(body, box(0.9, 0.42, 0.5, shirt, 0.06), 0, 0.8, 0);
  const arms = {};
  for (const [k, sx] of [['L', -1], ['R', 1]]) {
    const A = new THREE.Group(); add(body, A, sx * SH_X, SH_Y, 0); arms[k] = A;
    add(A, box(0.3, 0.6, 0.36, o.sleeve === false ? skin : shirt, 0.12), 0, -0.2, 0); // one-piece arm, no visible joint
    add(A, box(0.27, 0.24, 0.3, skin, 0.1), 0, -ARM, 0); // hand overlaps sleeve by 0.04
  }
  const head = new THREE.Group(); add(body, head, 0, 1.64, 0);
  add(head, box(0.62, 0.58, 0.56, skin, 0.15), 0, 0.3, 0);
  add(head, box(0.3, 0.1, 0.3, skin, 0.03), 0, 0.0, 0); // neck
  const faceMat = new THREE.MeshBasicMaterial({ map: faceTex('smile'), transparent: true });
  const face = add(head, new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), faceMat), 0, 0.28, 0.285);
  const hm = P(o.hair || '#4a2c1a'); let top = 0.7;
  if (o.hairStyle === 'spiky') { add(head, box(0.66, 0.16, 0.6, hm, 0.05), 0, 0.62, -0.01); for (let i = 0; i < 5; i++) { const sp = add(head, box(0.16, 0.18, 0.2, hm, 0.04), -0.26 + i * 0.13, 0.72, -0.16 + (i % 2) * 0.06); sp.rotation.z = (i - 2) * 0.22; } add(head, box(0.66, 0.4, 0.14, hm, 0.05), 0, 0.45, -0.24); top = 0.74; }
  else if (o.hairStyle === 'bun') { add(head, box(0.66, 0.14, 0.6, hm, 0.05), 0, 0.62, 0); add(head, box(0.3, 0.24, 0.24, hm, 0.11), 0, 0.62, -0.36); add(head, box(0.12, 0.34, 0.5, hm, 0.04), -0.32, 0.45, -0.02); add(head, box(0.12, 0.34, 0.5, hm, 0.04), 0.32, 0.45, -0.02); }
  else if (o.hairStyle === 'long') { add(head, box(0.68, 0.16, 0.62, hm, 0.05), 0, 0.62, 0); add(head, box(0.7, 0.72, 0.16, hm, 0.05), 0, 0.3, -0.26); add(head, box(0.12, 0.6, 0.4, hm, 0.04), -0.35, 0.33, -0.05); add(head, box(0.12, 0.6, 0.4, hm, 0.04), 0.35, 0.33, -0.05); }
  else if (o.hairStyle !== 'none') { add(head, box(0.66, 0.16, 0.6, hm, 0.05), 0, 0.62, 0); add(head, box(0.66, 0.3, 0.14, hm, 0.05), 0, 0.5, -0.24); }
  // head light: brass socket + glass bulb, on top of the hair
  const bulb = new THREE.Group(); add(head, bulb, 0, top, 0); if (o.noBulb) bulb.visible = false;
  const brass = M('#b8945a', { metalness: 0.85, roughness: 0.3 });
  add(bulb, mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 24), brass), 0, 0.02, 0);
  add(bulb, mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 20), brass), 0, 0.12, 0);
  for (let i = 0; i < 3; i++) add(bulb, mesh(new THREE.TorusGeometry(0.118, 0.012, 6, 20), brass), 0, 0.08 + i * 0.045, 0).rotation.x = Math.PI / 2;
  const glassMat = new THREE.MeshPhysicalMaterial({ color: '#d8dde4', roughness: 0.08, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.85, emissive: new THREE.Color('#ffd27a'), emissiveIntensity: 0 });
  const glass = add(bulb, mesh(new THREE.SphereGeometry(0.21, 28, 20), glassMat), 0, 0.36, 0); glass.scale.set(1, 1.12, 1);
  const filMat = new THREE.MeshBasicMaterial({ color: '#6a5a48', toneMapped: false });
  add(bulb, new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 16, Math.PI), filMat), 0, 0.34, 0);
  let light = null; if (o.light) { light = new THREE.PointLight('#ffcf7a', 0, 9, 1.6); add(bulb, light, 0, 0.4, 0.15); }
  // chest follower counter
  const cntMat = new THREE.MeshBasicMaterial({ map: counterTex(0, '#ff3b3b'), toneMapped: false });
  let cnt = null;
  if (o.belt) { // speed dial on a belt buckle
    add(body, box(0.86, 0.14, 0.46, P('#2a1d14', { clearcoat: 0.3 }), 0.04), 0, 0.86, 0);
    add(body, box(0.5, 0.3, 0.1, P('#b8bec8', { metalness: 0.8, roughness: 0.3 }), 0.04), 0, 0.88, 0.22);
    cnt = add(body, new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.22), cntMat), 0, 0.88, 0.275);
  } else if (!o.noCounter) {
    add(body, box(0.56, 0.3, 0.06, P('#2a2f3a', { metalness: 0.4 }), 0.03), 0, 1.24, 0.21);
    cnt = add(body, new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), cntMat), 0, 1.24, 0.245);
  }
  if (o.bag) { add(body, box(0.3, 0.36, 0.16, P('#7a4a26'), 0.05), 0.48, 0.92, 0.12); }
  const beard = new THREE.Group(); add(head, beard, 0, 0, 0); add(beard, box(0.56, 0.07, 0.07, hm, 0.03), 0, 0.03, 0.27); for (const sx of [-1, 1]) add(beard, box(0.06, 0.3, 0.07, hm, 0.02), sx * 0.27, 0.17, 0.27); beard.visible = false;
  root.visible = false; scene.add(root);
  return { shirtMat: shirt, hm, beard, hair0: o.hair || '#4a2c1a', root, body, legL, legR, armL: arms.L, armR: arms.R, head, face, faceMat, bulb, glassMat, filMat, light, cntMat, s, o };
}
function show(c, x, y, z, ry = 0) {
  c.root.visible = true; c.root.position.set(x, y, z); c.root.rotation.set(0, ry, 0); c.body.rotation.set(0, 0, 0); c.body.position.set(0, 0, 0);
  for (const p of [c.legL, c.legR, c.armL, c.armR, c.head]) p.rotation.set(0, 0, 0);
  c.armL.rotation.z = -0.05; c.armR.rotation.z = 0.05; // rest: hands hang just clear of the hips
  c.bulb.scale.setScalar(1); c.bulb.rotation.set(0, 0, 0); c.beard.visible = false; c.hm.color.set(c.hair0); c.faceMat.map = faceTex('smile'); setLight(c, 0); setCount(c, 0); c.held = null; return c;
}
const face = (c, k) => (c.faceMat.map = faceTex(k));
function setCount(c, n) { const z = n === 0 || n === '£0'; c.cntMat.map = counterTex(typeof n === 'number' && c.o.money ? money(n) : n, z ? '#ff3b3b' : '#ffcf3a'); }
// level 0 = dark glass, 1 = full glow
function setLight(c, k, col = '#ffcf7a') {
  c.glassMat.emissive.set(col); c.glassMat.emissiveIntensity = k * 6; c.glassMat.opacity = 0.85 + 0.15 * clamp(k);
  c.filMat.color.set(k > 0.05 ? '#fff2c0' : '#6a5a48'); if (c.light) { c.light.intensity = k * 7 * (1 + NIGHT * 2); c.light.color.set(col); }
}
function walk(c, dist, amp = 0.5) { const ph = dist / (1.15 * c.s) * Math.PI * 2; const s = Math.sin(ph); c.legL.rotation.x = s * amp; c.legR.rotation.x = -s * amp; if (c.held !== 'L') c.armL.rotation.x = -s * amp * 0.8; if (c.held !== 'R') c.armR.rotation.x = s * amp * 0.8; c.body.position.y = Math.abs(Math.cos(ph)) * 0.05 * c.s; c.body.rotation.y = s * 0.03; }
function idle(c, t, k = 1) { c.body.position.y = Math.sin(t * 2.2) * 0.012 * k; c.armL.rotation.z = -0.07 - Math.sin(t * 2.2) * 0.02; c.armR.rotation.z = 0.07 + Math.sin(t * 2.2) * 0.02; c.head.rotation.y = Math.sin(t * 0.9) * 0.08 * k; }
// point an arm so the hand centre lands on a world point (d = R(x)R(z) * (0,-1,0))
function aim(c, side, wp) {
  const A = side === 'L' ? c.armL : c.armR; c.root.updateMatrixWorld(true);
  const lp = c.body.worldToLocal(wp.clone()).sub(A.position); const d = lp.normalize();
  const b = Math.asin(clamp(d.x, -1, 1)); const a = Math.atan2(-d.z, -d.y);
  A.rotation.set(a, 0, b);
}
// keep each hand out of its own torso: an arm hanging down may not swing inward
function clampArms(c) { for (const [A, sx] of [[c.armL, -1], [c.armR, 1]]) { if (Math.abs(A.rotation.x) < 0.55) { if (sx < 0) A.rotation.z = Math.min(A.rotation.z, -0.03); else A.rotation.z = Math.max(A.rotation.z, 0.03); } } }
// two characters hold hands: hands meet side by side (touching, never inside each other)
function holdHands(a, sa, b, sb) {
  a.root.updateMatrixWorld(true); b.root.updateMatrixWorld(true);
  const A = (sa === 'L' ? a.armL : a.armR).getWorldPosition(new THREE.Vector3()), B = (sb === 'L' ? b.armL : b.armR).getWorldPosition(new THREE.Vector3());
  const LA = ARM * a.s, LB = ARM * b.s, gap = 0.33 * (a.s + b.s) / 2;
  const hz = V(B.x - A.x, 0, B.z - A.z); const D = hz.length(); hz.normalize();
  let yBest = Math.min(A.y, B.y), lo = Math.max(A.y - LA, B.y - LB) + 0.001;
  for (let i = 0; i <= 60; i++) { const y = lerp(lo, Math.min(A.y, B.y), i / 60); const ra = Math.sqrt(Math.max(0, LA * LA - (A.y - y) ** 2)), rb = Math.sqrt(Math.max(0, LB * LB - (B.y - y) ** 2)); if (ra + rb + gap >= D) { yBest = y; break; } }
  const ra = Math.sqrt(Math.max(0, LA * LA - (A.y - yBest) ** 2)), rb = Math.sqrt(Math.max(0, LB * LB - (B.y - yBest) ** 2));
  const fwd = V(0.0, 0, 0);
  aim(a, sa, V(A.x + hz.x * ra, yBest, A.z + hz.z * ra).add(fwd)); aim(b, sb, V(B.x - hz.x * rb, yBest, B.z - hz.z * rb).add(fwd));
  a.held = sa; b.held = sb;
  return D - (ra + rb + gap); // > 0.05 means they stand too far apart
}

// dog
function makeDog() {
  const root = new THREE.Group(), fur = P('#c98a4a'), dark = P('#5a3a22');
  const body = add(root, box(0.5, 0.36, 0.9, fur, 0.1), 0, 0.5, 0);
  const head = new THREE.Group(); add(root, head, 0, 0.72, 0.5); add(head, box(0.38, 0.34, 0.34, fur, 0.1), 0, 0, 0); add(head, box(0.22, 0.16, 0.2, P('#e6c49a'), 0.05), 0, -0.06, 0.22); add(head, box(0.08, 0.07, 0.05, P('#111'), 0.02), 0, -0.02, 0.33);
  for (const x of [-0.17, 0.17]) { add(head, box(0.1, 0.2, 0.08, dark, 0.03), x, 0.18, -0.05); const e = add(head, new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: '#111' })), x * 0.6, 0.06, 0.17); }
  const legs = []; for (const [x, z] of [[-0.16, 0.3], [0.16, 0.3], [-0.16, -0.3], [0.16, -0.3]]) { const g = new THREE.Group(); add(root, g, x, 0.36, z); add(g, box(0.12, 0.34, 0.12, fur, 0.03), 0, -0.17, 0); legs.push(g); }
  const tail = new THREE.Group(); add(root, tail, 0, 0.62, -0.45); add(tail, box(0.07, 0.07, 0.3, fur, 0.03), 0, 0.05, -0.12).rotation.x = -0.6;
  root.visible = false; scene.add(root); return { root, head, legs, tail };
}
function makeCheetah() {
  const root = new THREE.Group(), fur = P('#e0a43a'), spot = P('#2a1a10'), belly = P('#f4dcae');
  const body = new THREE.Group(); add(root, body, 0, 0, 0);
  add(body, box(0.42, 0.36, 1.25, fur, 0.12), 0, 0.78, 0); add(body, box(0.36, 0.1, 1.0, belly, 0.04), 0, 0.6, 0);
  for (let i = 0; i < 14; i++) add(body, box(0.09, 0.02, 0.09, spot, 0.01), (hash(i) - 0.5) * 0.3, 0.965, (hash(i + 7) - 0.5) * 1.1);
  for (let i = 0; i < 10; i++) { const sx = i % 2 ? 1 : -1; add(body, box(0.02, 0.08, 0.08, spot, 0.01), sx * 0.215, 0.72 + (hash(i + 3) - 0.5) * 0.2, (hash(i + 11) - 0.5) * 1.0); }
  const head = new THREE.Group(); add(body, head, 0, 0.98, 0.72); add(head, box(0.34, 0.3, 0.32, fur, 0.1), 0, 0, 0); add(head, box(0.2, 0.14, 0.14, belly, 0.05), 0, -0.07, 0.18); add(head, box(0.07, 0.05, 0.04, P('#111'), 0.02), 0, -0.03, 0.26);
  for (const x of [-0.12, 0.12]) { add(head, box(0.08, 0.1, 0.05, fur, 0.02), x, 0.18, -0.04); add(head, new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: '#111' })), x * 0.7, 0.05, 0.165); add(head, box(0.025, 0.16, 0.02, spot, 0.005), x * 0.55, -0.04, 0.17); }
  const legs = []; for (const [x, z] of [[-0.14, 0.45], [0.14, 0.45], [-0.14, -0.45], [0.14, -0.45]]) { const g = new THREE.Group(); add(body, g, x, 0.66, z); add(g, box(0.11, 0.6, 0.11, fur, 0.03), 0, -0.3, 0); legs.push(g); }
  const tail = new THREE.Group(); add(body, tail, 0, 0.9, -0.62); add(tail, box(0.06, 0.06, 0.7, fur, 0.03), 0, 0, -0.33); add(tail, box(0.07, 0.07, 0.12, spot, 0.03), 0, 0, -0.66);
  root.visible = false; scene.add(root); return { root, body, head, legs, tail };
}
function cheetahRun(c, dist) { const ph = dist / 2.2 * Math.PI * 2; c.legs.forEach((l, i) => (l.rotation.x = Math.sin(ph + (i < 2 ? 0 : Math.PI * 0.8)) * 0.9)); c.body.rotation.x = Math.sin(ph) * 0.05; c.body.position.y = Math.abs(Math.sin(ph)) * 0.12; c.tail.rotation.x = 0.3 + Math.sin(ph) * 0.2; }
function makeConcorde() {
  const root = new THREE.Group(), wh = P('#f4f6f8', { metalness: 0.2, roughness: 0.3 }), dk = P('#20304a');
  const fus = add(root, mesh(new THREE.CylinderGeometry(0.55, 0.55, 22, 24), wh), 0, 0, 0); fus.rotation.z = Math.PI / 2;
  const nose = add(root, mesh(new THREE.ConeGeometry(0.55, 4, 24), wh), 13, -0.2, 0); nose.rotation.z = -Math.PI / 2 - 0.05;
  const wing = new THREE.Shape(); wing.moveTo(6, 0); wing.lineTo(-9, 6.5); wing.lineTo(-10.5, 6.5); wing.lineTo(-10.5, -6.5); wing.lineTo(-9, -6.5); wing.lineTo(6, 0);
  const wg = add(root, mesh(new THREE.ExtrudeGeometry(wing, { depth: 0.25, bevelEnabled: false }), wh), 0, -0.4, 0); wg.rotation.x = Math.PI / 2;
  const fin = new THREE.Shape(); fin.moveTo(-6.5, 0); fin.lineTo(-10.5, 4.5); fin.lineTo(-11.5, 4.5); fin.lineTo(-11, 0);
  add(root, mesh(new THREE.ExtrudeGeometry(fin, { depth: 0.18, bevelEnabled: false }), wh), 0, 0.3, -0.09);
  for (let i = 0; i < 16; i++) add(root, box(0.3, 0.18, 0.05, dk, 0.02), 8 - i * 1.0, 0.15, 0.53);
  for (const z of [-3, -1.6, 1.6, 3]) add(root, box(4.2, 0.6, 0.9, wh, 0.12), -6.5, -0.9, z);
  root.visible = false; scene.add(root); return { root };
}
function dogWalk(d, dist) { const ph = dist / 0.7 * Math.PI * 2; d.legs.forEach((l, i) => (l.rotation.x = Math.sin(ph + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * 0.5)); d.tail.rotation.y = Math.sin(ph * 2) * 0.4; }

// ---------- world ----------
function wallTex(base, kind) {
  return canvasTex(512, 512, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    if (kind === 'brick') { for (let y = 0; y < 512; y += 32) for (let x = (y / 32) % 2 ? -32 : 0; x < 512; x += 64) { g.fillStyle = `rgba(0,0,0,${0.04 + hash(x * 3 + y) * 0.07})`; g.fillRect(x + 2, y + 2, 60, 28); } g.fillStyle = 'rgba(255,255,255,0.12)'; for (let y = 0; y < 512; y += 32) g.fillRect(0, y, 512, 3); }
    else { for (let y = 0; y < 512; y += 26) { g.fillStyle = 'rgba(0,0,0,0.13)'; g.fillRect(0, y + 22, 512, 4); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, y, 512, 3); } }
  });
}
function rep(tex, rx, ry) { const t = tex.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; }
function pine(x, z, h = 6, snow = false) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  add(g, box(0.4, 1.4, 0.4, M('#5b3b24'), 0.05), 0, 0.7, 0);
  const col = ['#1f5a32', '#25683a', '#2c7442'];
  for (let i = 0; i < 4; i++) { const r = (1.9 - i * 0.4) * h / 6, y = 1.3 + i * 1.15 * h / 6; add(g, mesh(new THREE.ConeGeometry(r, 1.9 * h / 6, 9), M(col[i % 3], { roughness: 0.9, flatShading: true })), 0, y + 0.8 * h / 6, 0); if (snow) add(g, mesh(new THREE.ConeGeometry(r * 0.72, 0.7 * h / 6, 9), M('#eef4fb', { roughness: 0.6, flatShading: true })), 0, y + 1.45 * h / 6, 0); }
  props.trees.push(g); return g;
}
function buildTown() {
  const grass = M('#5c9e48', { roughness: 0.95 }), road = M('#3b3e45', { roughness: 0.9 }), walkM = M('#cfc9be'), curb = M('#e6e1d8');
  const g = mesh(new THREE.PlaneGeometry(700, 700), grass, false); g.rotation.x = -Math.PI / 2; scene.add(g);
  add(scene, box(230, 0.04, 9, road, 0), 0, 0.02, 0).castShadow = false;
  // sidewalk with paving joints
  const pav = canvasTex(256, 256, (q) => { q.fillStyle = '#d3cdc2'; q.fillRect(0, 0, 256, 256); q.strokeStyle = 'rgba(0,0,0,0.12)'; q.lineWidth = 4; q.strokeRect(2, 2, 252, 252); });
  for (const z of [-6.2, 6.2]) { add(scene, box(230, 0.16, 3.4, M('#ffffff', { map: rep(pav, 115, 2) }), 0), 0, 0.08, z).castShadow = false; add(scene, box(230, 0.2, 0.25, curb, 0), 0, 0.1, z > 0 ? 4.55 : -4.55).castShadow = false; }
  const dash = M('#f2c230'); for (let x = -110; x < 110; x += 4) add(scene, box(2, 0.05, 0.18, dash, 0), x, 0.045, 0).castShadow = false;
  const cols = ['#e8907a', '#86c4e0', '#f2d06b', '#a8d58c', '#d9a5e0', '#f0b26a', '#9fb4e8', '#ee8fa8'];
  const names = ['BAKERY', 'BOOKS', 'CAFE', 'TOYS', 'FLORIST', 'BIKES', 'DINER', 'MUSIC', 'GROCER', 'BARBER', 'PIZZA', 'HARDWARE'];
  props.windows = []; let k = 0;
  const glassDay = M('#9fc8dd', { roughness: 0.05, metalness: 0.2, envMapIntensity: 1.4 });
  for (const side of [1, -1]) for (let x = -84; x <= 84; x += 12) {
    const c = cols[(k * 3 + (side > 0 ? 1 : 0)) % cols.length], hgt = 7 + (k % 3) * 2.2, z = side * 12.5; const grp = new THREE.Group(); grp.position.set(x, 0, z); if (side < 0) grp.rotation.y = Math.PI; scene.add(grp);
    const wt = wallTex(c, k % 2 ? 'brick' : 'siding');
    add(grp, box(11.6, hgt, 8, M('#ffffff', { map: rep(wt, 3, hgt / 3.8) }), 0.08), 0, hgt / 2, 0);
    add(grp, box(11.9, 0.5, 8.3, M('#f6efe2'), 0.06), 0, hgt + 0.2, 0);
    const win = M('#3a3020', { emissive: new THREE.Color('#ffc46a'), emissiveIntensity: 0 }); props.windows.push(win);
    add(grp, box(4.2, 2.6, 0.12, glassDay, 0.02), -2.6, 1.75, -4.02); add(grp, box(4.0, 2.4, 0.05, win, 0), -2.6, 1.75, -3.94);
    add(grp, box(4.5, 2.9, 0.1, M('#f6efe2'), 0.02), -2.6, 1.75, -4.0);
    add(grp, box(2, 3, 0.14, P('#6b3d22'), 0.03), 2.8, 1.5, -4.02); add(grp, box(0.12, 0.12, 0.1, M('#d8b45a', { metalness: 0.8, roughness: 0.3 }), 0.02), 3.5, 1.5, -4.1);
    for (let wx = -3.6; wx <= 3.6; wx += 2.4) for (let wy = 4.6; wy < hgt - 0.8; wy += 2.2) { add(grp, box(1.5, 1.6, 0.1, M('#f6efe2'), 0.02), wx, wy, -4.0); add(grp, box(1.3, 1.4, 0.12, glassDay, 0.02), wx, wy, -4.04); add(grp, box(1.2, 1.3, 0.05, win, 0), wx, wy, -3.96); add(grp, box(1.6, 0.14, 0.3, M('#f6efe2'), 0.02), wx, wy - 0.85, -4.12); }
    const aw = add(grp, box(5.4, 0.18, 1.6, P(k % 2 ? '#d9475b' : '#2f7fc1'), 0.04), -2.6, 3.4, -4.8); aw.rotation.x = -0.3;
    const name = names[k % names.length]; const sm2 = new THREE.MeshBasicMaterial({ map: signTex(name, '#26303f', '#fff4d6') }); props.signs ??= []; props.signs.push(sm2);
    add(grp, new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), sm2), 0, 4.15, -4.32).rotation.y = Math.PI;
    k++;
  }
  // trees and street lamps sit at the BACK of the sidewalk, away from where people walk (z = +-6.2) and never at x in CLEAR
  props.trees = []; props.lamps = []; props.lampLights = [];
  const CLEAR = [[-14, 14]];
  const clear = (x) => CLEAR.some(([a, b]) => x > a - 1.5 && x < b + 1.5);
  for (let x = -90; x <= 90; x += 9) for (const z of [-8.2, 8.2]) { if (!clear(x + 4.5)) { const t = (hash(x + z) > 0.5) ? pine(x + 4.5, z, 5.5) : (() => { const tr = new THREE.Group(); tr.position.set(x + 4.5, 0, z); scene.add(tr); add(tr, box(0.35, 2.6, 0.35, M('#6b4a2e'), 0.05), 0, 1.3, 0); add(tr, box(2.2, 1.6, 2.2, M('#3f8f3a', { roughness: 0.9 }), 0.5), 0, 3.4, 0); add(tr, box(1.6, 1.2, 1.6, M('#4fa646', { roughness: 0.9 }), 0.45), 0.1, 4.5, 0.1); props.trees.push(tr); return tr; })(); } }
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: new THREE.Color('#ffd98a'), emissiveIntensity: 0.4 }); props.lampMat = lampMat;
  for (let x = -96; x <= 96; x += 16) for (const z of [-7.9, 7.9]) {
    if (clear(x)) continue;
    const lp = new THREE.Group(); lp.position.set(x, 0, z); scene.add(lp); props.lamps.push(lp);
    add(lp, box(0.16, 4.4, 0.16, M('#2b3340', { metalness: 0.6, roughness: 0.35 }), 0.03), 0, 2.2, 0); add(lp, box(0.9, 0.1, 0.12, M('#2b3340', { metalness: 0.6 }), 0.02), 0, 4.35, z > 0 ? -0.3 : 0.3).rotation.y = Math.PI / 2;
    add(lp, box(0.46, 0.36, 0.46, lampMat, 0.08), 0, 4.15, z > 0 ? -0.7 : 0.7);
  }
  for (const x of [-16, 0, 16]) for (const z of [-7.2, 7.2]) { const l = new THREE.PointLight('#ffcf8a', 0, 14, 1.5); l.position.set(x, 4, z); scene.add(l); props.lampLights.push(l); }
  // lunch: a standing food-truck counter (no seats) in front of CAFE side, x = -8
  const ct = new THREE.Group(); ct.position.set(-8, 0.16, -7.2); scene.add(ct); props.counter = ct;
  add(ct, box(3.2, 1.05, 0.8, P('#e7e0d0'), 0.06), 0, 0.53, 0); add(ct, box(3.4, 0.08, 1.0, P('#c0392b'), 0.03), 0, 1.09, 0);
  for (const [x, c] of [[-1, '#f2c230'], [0.1, '#e8604a'], [1.1, '#6fbf5a']]) { add(ct, box(0.36, 0.1, 0.36, P('#ffffff'), 0.05), x, 1.18, 0.1); add(ct, box(0.26, 0.12, 0.22, P(c), 0.05), x, 1.27, 0.1); }
  // clouds
  props.clouds = [];
  for (let i = 0; i < 14; i++) { const c = new THREE.Group(); const cm = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.5 }); for (let j = 0; j < 4; j++) add(c, box(6 + hash(i * 9 + j) * 5, 3 + hash(j + i) * 2, 5, cm, 1.4), j * 3.5 - 5, hash(i + j * 3) * 1.5, hash(i * 2 + j)); c.position.set(-120 + i * 18, 40 + hash(i) * 18, (hash(i * 7) - 0.5) * 140 - 30); scene.add(c); c.traverse((m) => (m.castShadow = false)); props.clouds.push(c); }
}
// dark room (x = -150): where Rin reads without a lamp
function buildRoom() {
  const r = new THREE.Group(); r.position.set(-150, 0, 0); scene.add(r); props.room = r;
  const wall = M('#4a5068', { map: rep(wallTex('#4a5068', 'siding'), 3, 2) });
  add(r, box(8, 0.2, 8, M('#5a4030', { roughness: 0.6 }), 0), 0, 0.1, 0); add(r, box(8, 5, 0.2, wall, 0), 0, 2.5, -3); add(r, box(0.2, 5, 8, wall, 0), -3.5, 2.5, 0); add(r, box(0.2, 5, 8, wall, 0), 3.5, 2.5, 0);
  add(r, box(3, 1.2, 1.6, P('#3a5a8a'), 0.15), -1.6, 0.7, -2.0); // bed
  add(r, box(1.1, 2.6, 0.5, P('#7a5236'), 0.04), 2.4, 1.4, -2.6); for (let i = 0; i < 4; i++) add(r, box(0.9, 0.06, 0.45, P('#5a3a22'), 0.02), 2.4, 0.5 + i * 0.6, -2.55);
  add(r, box(1.2, 1.4, 0.08, M('#18203a', { emissive: '#22305a', emissiveIntensity: 0.6 }), 0.02), 0.6, 2.8, -2.88); // night window
  props.roomLight = new THREE.PointLight('#9fb8ff', 0, 9, 1.5); add(r, props.roomLight, 0.6, 2.6, -1.6);
  props.book = new THREE.Group(); scene.add(props.book); add(props.book, box(0.36, 0.05, 0.26, P('#c0392b'), 0.02), -0.19, 0, 0).rotation.z = 0.25; add(props.book, box(0.36, 0.05, 0.26, P('#c0392b'), 0.02), 0.19, 0, 0).rotation.z = -0.25; add(props.book, box(0.33, 0.02, 0.24, M('#f4efe2'), 0), -0.18, 0.035, 0).rotation.z = 0.25; add(props.book, box(0.33, 0.02, 0.24, M('#f4efe2'), 0), 0.18, 0.035, 0).rotation.z = -0.25;
}
// frozen river (x = 200)
function buildRiver() {
  const r = new THREE.Group(); r.position.set(200, 0, 0); scene.add(r); props.river = r;
  const snow = M('#e9f0f8', { roughness: 0.85 });
  add(r, box(90, 0.3, 40, snow, 0), 0, 0.0, -24); add(r, box(90, 0.3, 40, snow, 0), 0, 0.0, 24);
  const ice = new THREE.MeshPhysicalMaterial({ color: '#9fc4dc', roughness: 0.12, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.2 });
  add(r, mesh(new THREE.PlaneGeometry(90, 8.4), ice, false), 0, 0.03, 0).rotation.x = -Math.PI / 2;
  // bridge at x = -6
  const wood = P('#7a5236', { roughness: 0.6, clearcoat: 0.1 });
  for (let i = 0; i < 18; i++) add(r, box(1.8, 0.12, 0.5, wood, 0.02), -6, 0.9 + Math.sin(i / 17 * Math.PI) * 0.6, -4.5 + i * 0.53);
  for (const x of [-6.85, -5.15]) { for (let i = 0; i < 6; i++) add(r, box(0.14, 1.2, 0.14, wood, 0.02), x, 1.2 + Math.sin(i / 5 * Math.PI) * 0.6, -4.3 + i * 1.72); add(r, box(0.12, 0.12, 9.4, wood, 0.02), x, 2.0 + 0.4, 0); }
  // old boat, upside down on the ice at x = 4, z = 1.6
  const boat = new THREE.Group(); boat.position.set(4, 0, 1.6); boat.rotation.y = 0.3; r.add(boat); props.boat = boat;
  const bw = P('#4a6a7a', { roughness: 0.7, clearcoat: 0.1 }), trim = P('#c9b48a', { roughness: 0.6 });
  const hull = add(boat, mesh(new THREE.CylinderGeometry(0.8, 0.8, 3.4, 20, 1, true, -Math.PI / 2, Math.PI), new THREE.MeshPhysicalMaterial({ color: '#4a6a7a', roughness: 0.7, side: THREE.DoubleSide })), 0, 0.03, 0); hull.rotation.z = Math.PI / 2; hull.scale.set(1, 1, 0.75);
  add(boat, box(3.5, 0.08, 0.12, trim, 0.02), 0, 0.82, 0); // keel
  for (const z of [-0.6, 0.6]) add(boat, box(3.4, 0.1, 0.1, trim, 0.02), 0, 0.06, z); // gunwales on the ice
  const bow = add(boat, mesh(new THREE.ConeGeometry(0.8, 1.0, 20, 1, true, -Math.PI / 2, Math.PI), new THREE.MeshPhysicalMaterial({ color: '#4a6a7a', roughness: 0.7, side: THREE.DoubleSide })), 2.2, 0.03, 0); bow.rotation.z = -Math.PI / 2; bow.scale.set(1, 1, 0.75);
  for (const [x, z] of [[-14, -6], [-10, -7.5], [-2, -6.8], [8, -7], [13, -6.2], [-16, 6.5], [-8, 7.2], [6, 6.8], [14, 7.4], [20, -8], [-20, 8]]) pine(200 + x, z, 6 + hash(x) * 2, true);
  props.crack = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(512, 512, (g) => { g.strokeStyle = 'rgba(235,248,255,0.95)'; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { let x = 256, y = 256, a = i / 9 * Math.PI * 2; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 6; s++) { a += (hash(i * 13 + s) - 0.5) * 0.9; x += Math.cos(a) * 34; y += Math.sin(a) * 34; g.lineWidth = 7 - s; g.lineTo(x, y); } g.stroke(); } }) }));
  props.crack.rotation.x = -Math.PI / 2; scene.add(props.crack);
}

// ---------- look: day / night ----------
function setLook(night, opt = {}) {
  NIGHT = clamp(night);
  const n = NIGHT;
  skyMat.uniforms.top.value.set('#3d8fe6').lerp(new THREE.Color('#070b1a'), n); skyMat.uniforms.bot.value.set('#cfe8f7').lerp(new THREE.Color('#1a2440'), n);
  scene.fog.color.set('#cfe3f2').lerp(new THREE.Color('#0d1428'), n); scene.fog.near = lerp(60, 18, n); scene.fog.far = lerp(240, 90, n);
  sun.color.set('#ffe0b0').lerp(new THREE.Color('#8fb0ff'), n); sun.intensity = lerp(3.0, 0.55, n) * (opt.sunK ?? 1);
  hemi.color.set('#cfe4ff').lerp(new THREE.Color('#3a4c80'), n); hemi.groundColor.set('#7a6648').lerp(new THREE.Color('#0c1020'), n); hemi.intensity = lerp(0.45, 0.35, n) * (opt.hemiK ?? 1);
  fill.intensity = lerp(0.22, 0.0, n);
  scene.environmentIntensity = lerp(0.28, 0.08, n) * (opt.envK ?? 1);
  renderer.toneMappingExposure = lerp(0.92, 1.15, n);
  for (const c of props.clouds) c.children.forEach((m) => { m.material.color.set('#ffffff').lerp(new THREE.Color('#1a2238'), n); m.material.emissiveIntensity = lerp(0.5, 0.0, n); });
  const lampsOn = opt.lamps ?? (n > 0.5 ? 1 : 0);
  props.lampMat.emissiveIntensity = lerp(0.15, 4, lampsOn * n); for (const l of props.lampLights) l.intensity = lampsOn * n * 18;
  for (const w of props.windows) w.emissiveIntensity = (opt.windows ?? lampsOn) * n * 2.2;
  for (const s of props.signs) s.color.setScalar(lerp(1, 0.18, n));
  bloom.strength = lerp(0.16, 0.85, n) * (opt.bloomK ?? 1); bloom.threshold = lerp(0.97, 0.6, n);
  if (opt.expK) renderer.toneMappingExposure *= opt.expK;
  SNOW = opt.snow ?? 0;
}

// ---------- init ----------
export async function init() {
  stage = document.getElementById('stage'); ctx = stage.getContext('2d');
  glc = document.createElement('canvas'); glc.width = W; glc.height = H;
  renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 900);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color('#3d8fe6') }, bot: { value: new THREE.Color('#cfe8f7') } },
    vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying vec3 p; void main(){ float k = smoothstep(-0.05, 0.6, p.y); gl_FragColor = vec4(mix(bot, top, k), 1.); }' });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), skyMat));
  // stars + moon (night only, scale with NIGHT)
  { const sg = new THREE.BufferGeometry(); const a = []; for (let i = 0; i < 900; i++) { const th = hash(i) * Math.PI * 2, ph = 0.08 + hash(i + 7) * 1.3; a.push(Math.cos(th) * Math.cos(ph) * 700, Math.sin(ph) * 700, Math.sin(th) * Math.cos(ph) * 700); } sg.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); props.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true, fog: false })); scene.add(props.stars); }
  scene.fog = new THREE.Fog('#cfe3f2', 60, 240);
  hemi = new THREE.HemisphereLight('#cfe4ff', '#7a6648', 0.75); scene.add(hemi);
  sun = new THREE.DirectionalLight('#ffe0b0', 3.1); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.025;
  const sc = sun.shadow.camera; sc.left = -15; sc.right = 15; sc.top = 15; sc.bottom = -15; sc.near = 1; sc.far = 120; scene.add(sun); scene.add(sun.target);
  fill = new THREE.DirectionalLight('#bcd6ff', 0.6); scene.add(fill); scene.add(fill.target); // cool sky bounce from the opposite side
  buildTown(); buildRoom(); buildExtra();
  // cast
  const NB = { noBulb: true, money: true, noCounter: true };
  chars.rin = makeChar({ ...NB, shirt: '#2f5d9a', pants: '#2b2f3a', hair: '#3b2416', hairStyle: 'spiky' });
  chars.leo = makeChar({ ...NB, shirt: '#2f8a5a', pants: '#2b2f3a', hair: '#3b2416', hairStyle: 'spiky' });
  chars.w1 = makeChar({ ...NB, shirt: '#e8604a', pants: '#2c4d8f', hair: '#d8c08a', scale: 1.08 });
  chars.w2 = makeChar({ ...NB, shirt: '#5aa0a0', pants: '#333', hair: '#555', skin: '#c98d62' });
  chars.w3 = makeChar({ ...NB, shirt: '#9b59d0', pants: '#2b2b2b', hair: '#c46a2b', hairStyle: 'long' });
  chars.w4 = makeChar({ ...NB, shirt: '#ffffff', pants: '#5a3a2a', hair: '#222', skin: '#7a4a2e', bag: true });
  chars.w6 = makeChar({ ...NB, shirt: '#e2453c', pants: '#2b2b55', hair: '#111', hairStyle: 'bun', skin: '#b9825a' });
  chars.kai = makeChar({ noBulb: true, belt: true, shirt: '#2f5d9a', pants: '#2b2f3a', hair: '#3b2416', hairStyle: 'spiky' });
  chars.bolt = makeChar({ noBulb: true, noCounter: true, skin: '#6b4228', shirt: '#f4d41c', pants: '#18803e', hair: '#151515' });
  chars.mia = makeChar({ noBulb: true, noCounter: true, shirt: '#e8609a', pants: '#3a3f6a', hair: '#5a2e18', hairStyle: 'bun', scale: 0.72 });
  dog = makeDog(); cheetah = makeCheetah(); concorde = makeConcorde();
  logoImg = new Image(); logoImg.src = 'logo.png'; await logoImg.decode();
  // post: ambient occlusion (contact shadows), bloom (glowing bulbs), shallow depth of field (toy-camera look)
  composer = new EffectComposer(renderer); composer.setSize(W, H);
  composer.addPass(new RenderPass(scene, camera));
  if (Q.get('ao') !== '0') { gtao = new GTAOPass(scene, camera, W, H); gtao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.5, thickness: 1, scale: 1.2, samples: 12 }); gtao.blendIntensity = 0.9; composer.addPass(gtao); }
  bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.3, 0.55, 0.9); composer.addPass(bloom);
  if (Q.get('dof') !== '0') { bokeh = new BokehPass(scene, camera, { focus: 5, aperture: 0.0025, maxblur: 0.006 }); composer.addPass(bokeh); }
  composer.addPass(new OutputPass());
  try { TIMING = await (await fetch('production/acts/act1/timing.json')).json(); } catch (e) { TIMING = null; }
  if (!TIMING) TIMING = fakeTiming();
  if (TIMING.words) for (const sh of TIMING.shots) sh.words = TIMING.words.filter((w) => w.s >= sh.start - 0.05 && w.s < sh.end);
  window.total = TIMING.shots[TIMING.shots.length - 1].end + END_CARD;
  window.renderAt = renderAt; window.TIMING = TIMING;
}
let dog;
function fakeTiming() {
  const lines = window.LINES || []; let t = 0.4; const shots = [];
  for (const L of lines) { const ws = L.split(/\s+/); const d = ws.length / 2.6 + 0.3; const words = ws.map((w, i) => ({ w, s: t + i / 2.6, e: t + (i + 1) / 2.6 })); shots.push({ start: t, end: t + d + 0.3, vo_start: t, vo_end: t + d, text: L, words }); t += d + 0.45; }
  return { shots };
}

// ---------- camera ----------
const camTarget = new THREE.Vector3();
function cam(from, to, fov = 40) { camera.position.copy(from); camera.lookAt(to); camTarget.copy(to); camera.fov = fov; camera.updateProjectionMatrix(); }
function camMove(k, f0, t0, f1, t1, fov0 = 40, fov1) { const e = eio(clamp(k)); cam(f0.clone().lerp(f1, e), t0.clone().lerp(t1, e), lerp(fov0, fov1 ?? fov0, e)); }
// camera in front of a character (in its facing direction), looking at height hy
function faceCam(c, dist, hy, fov = 34, side = 0, up = 0) { const p = c.root.position, a = c.root.rotation.y + side; cam(V(p.x + Math.sin(a) * dist, p.y + hy * c.s + up, p.z + Math.cos(a) * dist), V(p.x, p.y + hy * c.s, p.z), fov); }
