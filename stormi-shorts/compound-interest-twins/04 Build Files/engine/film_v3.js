// "I Have 0 Followers" (head-light story) — blocky-town story short, every frame a pure function of t.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const W = 1080, H = 1920, FPS = 30;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const sm = (k) => k * k * (3 - 2 * k);
const eo = (k) => 1 - Math.pow(1 - k, 3);
const eio = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const backOut = (k, s = 1.7) => 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

let renderer, scene, camera, glc, stage, ctx, sun, hemi, skyMat, logoImg, composer, gtao, bloom, bokeh, fill;
let NIGHT = 0, SNOW = 0;
let TIMING, END_CARD = 3.2;
const Q = new URLSearchParams(location.search);
const chars = {};
const props = {};

// ---------- textures ----------
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const faceCache = {};
function faceTex(kind) {
  if (faceCache[kind]) return faceCache[kind];
  return (faceCache[kind] = canvasTex(256, 256, (g) => {
    g.fillStyle = '#000'; g.strokeStyle = '#111'; g.lineCap = 'round'; g.lineWidth = 12;
    const eye = (x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - rx * 0.3, y - ry * 0.4, rx * 0.35, 0, 7); g.fill(); g.fillStyle = '#000'; };
    const brow = (x1, y1, x2, y2) => { g.lineWidth = 10; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
    if (kind === 'shock') { eye(88, 110, 16, 22); eye(168, 110, 16, 22); g.beginPath(); g.ellipse(128, 180, 22, 28, 0, 0, 7); g.fill(); brow(68, 72, 104, 64); brow(152, 64, 188, 72); return; }
    if (kind === 'sad') { eye(90, 115, 13, 17); eye(166, 115, 13, 17); brow(70, 80, 106, 92); brow(150, 92, 186, 80); g.lineWidth = 10; g.beginPath(); g.arc(128, 200, 30, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); return; }
    if (kind === 'determined') { eye(90, 118, 14, 15); eye(166, 118, 14, 15); brow(66, 86, 108, 100); brow(148, 100, 190, 86); g.lineWidth = 10; g.beginPath(); g.moveTo(100, 182); g.lineTo(156, 178); g.stroke(); return; }
    if (kind === 'laugh') { g.lineWidth = 10; g.beginPath(); g.arc(90, 118, 16, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.beginPath(); g.arc(166, 118, 16, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      g.beginPath(); g.moveTo(84, 158); g.quadraticCurveTo(128, 236, 172, 158); g.closePath(); g.fill(); g.fillStyle = '#e8606a'; g.beginPath(); g.ellipse(128, 194, 20, 10, 0, 0, 7); g.fill(); return; }
    if (kind === 'worried') { eye(90, 116, 13, 18); eye(166, 116, 13, 18); brow(72, 84, 106, 76); brow(150, 76, 184, 84); g.lineWidth = 9; g.beginPath(); g.moveTo(102, 186); g.quadraticCurveTo(116, 176, 128, 186); g.quadraticCurveTo(140, 196, 154, 186); g.stroke(); return; }
    if (kind === 'grin') { eye(90, 112, 14, 18); eye(166, 112, 14, 18); g.beginPath(); g.moveTo(86, 160); g.quadraticCurveTo(128, 222, 170, 160); g.quadraticCurveTo(128, 178, 86, 160); g.fill(); return; }
    // smile
    eye(90, 112, 13, 17); eye(166, 112, 13, 17); g.lineWidth = 10; g.beginPath(); g.arc(128, 150, 40, Math.PI * 0.2, Math.PI * 0.8); g.stroke();
  }));
}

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
  add(body, box(0.56, 0.3, 0.06, P('#2a2f3a', { metalness: 0.4 }), 0.03), 0, 1.24, 0.21);
  const cnt = add(body, new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), cntMat), 0, 1.24, 0.245);
  if (o.bag) { add(body, box(0.3, 0.36, 0.16, P('#7a4a26'), 0.05), 0.48, 0.92, 0.12); }
  const beard = new THREE.Group(); add(head, beard, 0, 0, 0); add(beard, box(0.56, 0.07, 0.07, hm, 0.03), 0, 0.03, 0.27); for (const sx of [-1, 1]) add(beard, box(0.06, 0.3, 0.07, hm, 0.02), sx * 0.27, 0.17, 0.27); beard.visible = false;
  root.visible = false; scene.add(root);
  return { hm, beard, hair0: o.hair || '#4a2c1a', root, body, legL, legR, armL: arms.L, armR: arms.R, head, face, faceMat, bulb, glassMat, filMat, light, cntMat, s, o };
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
  const NB = { noBulb: true, money: true };
  chars.rin = makeChar({ ...NB, shirt: '#2f5d9a', pants: '#2b2f3a', hair: '#3b2416', hairStyle: 'spiky' });
  chars.leo = makeChar({ ...NB, shirt: '#2f8a5a', pants: '#2b2f3a', hair: '#3b2416', hairStyle: 'spiky' });
  chars.w1 = makeChar({ ...NB, shirt: '#e8604a', pants: '#2c4d8f', hair: '#d8c08a', scale: 1.08 });
  chars.w2 = makeChar({ ...NB, shirt: '#5aa0a0', pants: '#333', hair: '#555', skin: '#c98d62' });
  chars.w3 = makeChar({ ...NB, shirt: '#9b59d0', pants: '#2b2b2b', hair: '#c46a2b', hairStyle: 'long' });
  chars.w4 = makeChar({ ...NB, shirt: '#ffffff', pants: '#5a3a2a', hair: '#222', skin: '#7a4a2e', bag: true });
  chars.w6 = makeChar({ ...NB, shirt: '#e2453c', pants: '#2b2b55', hair: '#111', hairStyle: 'bun', skin: '#b9825a' });
  dog = makeDog();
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

function signTex(text, bg, fg) { return canvasTex(512, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.fillStyle = fg; g.font = '78px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68); }); }
// "Same job, same pay": compound interest story. Every frame a pure function of t.
const LEO65 = 708000, RIN65 = 342000;
function buildExtra() {
  const gold = M('#d9a93a', { metalness: 0.85, roughness: 0.4 });
  props.coins = []; for (let i = 0; i < 64; i++) { const c = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.045, 28), gold); c.rotation.x = Math.PI / 2; c.visible = false; scene.add(c); props.coins.push(c); }
  props.boxes = []; const bc = ['#e8604a', '#2f7fc1', '#f2c230', '#6fbf5a', '#9b59d0', '#ee8fa8'];
  for (let i = 0; i < 12; i++) { const g = new THREE.Group(); add(g, box(0.62, 0.28, 0.4, P(bc[i % 6]), 0.03), 0, 0.14, 0); add(g, box(0.64, 0.06, 0.42, P('#f4efe2'), 0.02), 0, 0.29, 0); g.visible = false; scene.add(g); props.boxes.push(g); }
  // jar on the counter for savings
  props.jar = new THREE.Group(); scene.add(props.jar); add(props.jar, mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.5, 28, 1, true), new THREE.MeshPhysicalMaterial({ color: '#dfeef5', roughness: 0.05, transmission: 0, transparent: true, opacity: 0.35, side: THREE.DoubleSide })), 0, 0.25, 0); add(props.jar, mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.04, 28), M('#cfd6dc')), 0, 0.01, 0);
  props.jarFill = add(props.jar, mesh(new THREE.CylinderGeometry(0.19, 0.19, 1, 28), gold), 0, 0.03, 0);
  // bed covers for the sleeping shot
  props.blanket = new THREE.Group(); scene.add(props.blanket); add(props.blanket, box(1.7, 0.32, 1.25, P('#e9d9b0', { clearcoat: 0 }), 0.12), 0, 0, 0); add(props.blanket, box(0.7, 0.16, 1.0, P('#ffffff', { clearcoat: 0 }), 0.07), -1.6, -0.32, 0);
  // apron for the "same job" shot
  props.aprons = [0, 1].map(() => { const a = new THREE.Group(); add(a, box(0.6, 0.62, 0.03, P('#c0392b'), 0.02), 0, 0, 0); a.visible = false; scene.add(a); return a; });
}

// ---------- shots ----------
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = (sh.words || []).find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };
const CROWD = () => [[chars.w1, 9, 0.9, -5.6, 12000], [chars.w2, 5, 1.0, -6.8, 254000], [chars.w3, -6, -0.85, -5.5, 87000], [chars.w4, -10, -0.95, -6.7, 452000], [chars.w6, 14, 1.05, -6.2, 0]];
function twins(t, rx = -0.95, lx = 0.95, z = -6.0) {
  const r = show(chars.rin, rx, 0.16, z, 0.15); idle(r, t); const l = show(chars.leo, lx, 0.16, z - 0.1, -0.15); idle(l, t + 1.3); return [r, l];
}
function coinsAt(list) { list.forEach((p, i) => { const c = props.coins[i]; if (!c) return; c.visible = true; c.position.copy(p.p); c.rotation.set(Math.PI / 2 + (p.rx || 0), 0, p.rz || 0); c.scale.setScalar(p.s ?? 1); }); }

// 1 My chest says I'll have zero at sixty-five. My twin brother's says seven hundred thousand pounds.
S((t, d, sh) => {
  setLook(0); const tz = wordT(sh, /twin/i, d * 0.45);
  const [r, l] = twins(t); face(r, 'sad'); setCount(r, 0); face(l, 'grin'); setCount(l, t > tz ? Math.round(lerp(0, LEO65, sm(seg(t, tz, tz + 1.4)))) : LEO65);
  const k = sm(seg(t, tz - 0.3, tz + 0.5));
  camMove(t / d, V(-0.3, 2.0, 1.4), V(0.0, 1.6, -6.0), V(0.0, 2.0, 0.4), V(0.0, 1.65, -6.0), 36, 36);
  if (k > 0) cam(camera.position.clone().lerp(V(0.95, 1.9, -1.8), k * 0.45), camTarget.clone().lerp(V(0.95, 1.55, -6.1), k * 0.5), camera.fov);
  return { foot: 'At 65, if we keep living like today' };
});
// 2 Same job. Same pay. Same flat.
S((t, d, sh) => {
  setLook(0); const tj = wordT(sh, /job/i, 0.4), tp = wordT(sh, /pay/i, 1.1), tf = wordT(sh, /flat/i, 1.8);
  const [r, l] = twins(t, -9.2, -6.8, -6.4); r.root.rotation.y = 0; l.root.rotation.y = 0; setCount(r, 0); setCount(l, LEO65); face(r, 'smile'); face(l, 'smile');
  props.aprons.forEach((a, i) => { const c = i ? l : r; a.visible = true; a.position.set(c.root.position.x, 1.18, c.root.position.z + 0.245); });
  props.counter.position.set(-8, 0.16, -5.2); props.counter.rotation.y = Math.PI;
  const lab = t > tf ? ['SAME FLAT', tf] : t > tp ? ['SAME PAY', tp] : t > tj ? ['SAME JOB', tj] : null;
  camMove(t / d, V(-8.0, 2.3, 1.2), V(-8.0, 1.5, -6.2), V(-8.0, 2.1, 0.2), V(-8.0, 1.5, -6.2), 40, 40);
  return { label: lab ? { text: lab[0], k: seg(t, lab[1] - 0.05, lab[1] + 0.25) } : null };
});
// 3 Our chests show what we'll have at sixty-five.
S((t, d) => {
  setLook(0);
  CROWD().forEach(([c, x0, sp, z, n], i) => { const x = x0 * 0.5 + t * sp; show(c, x, 0.16, z, sp > 0 ? Math.PI / 2 : -Math.PI / 2); walk(c, Math.abs(t * sp) + i); setCount(c, n); face(c, i % 2 ? 'smile' : 'grin'); });
  const r = show(chars.rin, 1.0, 0.16, -7.3, -0.2); idle(r, t); setCount(r, 0); face(r, 'worried');
  camMove(t / d, V(-5, 3.2, 2.5), V(1, 1.4, -6.2), V(-2.2, 2.3, 0.6), V(1.0, 1.5, -6.6), 46, 40);
  return {};
});
// 4 Every payday, I bought new trainers. My number never moved.
S((t, d, sh) => {
  setLook(0); const tn = wordT(sh, /number/i, d * 0.6);
  const r = show(chars.rin, -1.0, 0.16, -6.0, 0.25); idle(r, t, 0.5); setCount(r, 0); face(r, t > tn ? 'worried' : 'grin');
  const n = Math.min(10, Math.floor(t * 3.2)); // a box lands every ~0.3 s, stacked beside him (not touching him)
  for (let i = 0; i < n; i++) { const b = props.boxes[i]; b.visible = true; const col = i % 2, row = Math.floor(i / 2); const k = sm(seg(t, i / 3.2, i / 3.2 + 0.18)); b.position.set(0.3 + col * 0.7, 0.16 + row * 0.34 + (1 - k) * 1.2, -6.2); b.rotation.y = (hash(i) - 0.5) * 0.3; }
  if (t < tn) { r.armR.rotation.z = 0.5 + Math.sin(t * 6) * 0.15; }
  camMove(t / d, V(-0.2, 1.9, -1.2), V(-0.2, 1.4, -6.0), V(-0.3, 2.0, -0.6), V(-0.3, 1.5, -6.0), 42, 42);
  return { label: t < 0.9 ? { text: 'PAYDAY', k: seg(t, 0.05, 0.35), col: '#7dff9a' } : null };
});
// 5 At twenty, Leo put two hundred pounds a month into an index fund. His number jumped.
S((t, d, sh) => {
  setLook(0); const tj = wordT(sh, /jumped/i, d * 0.8), ti = wordT(sh, /index/i, d * 0.5);
  const l = show(chars.leo, -8.6, 0.16, -6.0, 0.35); idle(l, t, 0.5); face(l, t > tj ? 'grin' : 'determined');
  setCount(l, t > tj ? Math.round(lerp(0, LEO65, eo(seg(t, tj, tj + 0.6)))) : 0);
  props.counter.position.set(-8.0, 0.16, -7.2); props.counter.rotation.y = 0;
  props.jar.visible = true; props.jar.position.set(-7.6, 1.29, -7.0); const fill = clamp(t / d) * 0.42 + 0.02; props.jarFill.scale.y = fill; props.jarFill.position.y = 0.03 + fill / 2;
  // coins drop from his hand into the jar
  const L = []; for (let i = 0; i < 6; i++) { const k = ((t * 1.4 + i / 6) % 1); L.push({ p: V(-7.6, 1.29 + 0.6 - k * 0.5, -7.0), rz: k * 4 }); } coinsAt(L);
  aim(l, 'R', V(-7.75, 2.0, -7.0)); l.held = 'R';
  camMove(t / d, V(-6.6, 2.3, -0.6), V(-8.1, 1.5, -6.6), V(-7.0, 2.1, -1.4), V(-8.1, 1.5, -6.6), 40, 40);
  return { label: t > ti && t < tj ? { text: 'INDEX FUND', k: seg(t, ti - 0.05, ti + 0.25) } : null, flash: t > tj ? Math.max(0, 0.3 - (t - tj)) : 0 };
});
// 6 Even while he slept, his money kept working.
S((t, d) => {
  setLook(1, { lamps: 0, windows: 0, sunK: 0.1, hemiK: 1.4, envK: 1.5 }); props.roomLight.intensity = 6;
  const l = show(chars.leo, -150.25, 1.51, -2.0, 0); l.root.rotation.order = 'YXZ'; l.root.rotation.set(-Math.PI / 2, Math.PI / 2, 0); face(l, 'smile'); setCount(l, LEO65);
  props.blanket.visible = true; props.blanket.position.set(-151.0, 1.62, -2.0);
  const L = []; const n = Math.min(40, Math.floor(2 + t * 7)); for (let i = 0; i < n; i++) { const a = hash(i) * Math.PI * 2, rr = 0.3 + hash(i + 4) * 0.9; L.push({ p: V(-151.3 + Math.cos(a) * rr, 2.4 + hash(i + 9) * 0.9 + Math.sin(t * 2 + i) * 0.05, -2.0 + Math.sin(a) * rr * 0.5), rz: t * 2 + i, s: 0.6 * sm(seg(t, i / 7 - 0.2, i / 7)) }); } coinsAt(L);
  camMove(t / d, V(-147.6, 3.4, 3.2), V(-151.3, 1.9, -2.0), V(-148.2, 3.1, 2.2), V(-151.3, 2.0, -2.0), 42, 40);
  return { zzz: 1 };
});
// 7 That's compound interest. Your money earns money, and then that money earns money too.
S((t, d, sh) => {
  setLook(0, { bloomK: 0.3, expK: 0.9, envK: 0.6 }); const ta = wordT(sh, /then/i, d * 0.55);
  const l = show(chars.leo, 0.0, 0.16, -6.4, 0); idle(l, t, 0.3); face(l, 'grin'); setCount(l, LEO65);
  // coins double: 1 -> 2 -> 4 -> 8 -> 16 -> 32 above his open hands
  const gen = Math.min(5, Math.floor(seg(t, 0.4, d - 0.3) * 6)); const n = 2 ** gen; const L = [];
  for (let i = 0; i < n; i++) { const cols = Math.ceil(Math.sqrt(n * 1.6)); const x = (i % cols - (cols - 1) / 2) * 0.36, y = Math.floor(i / cols) * 0.36; L.push({ p: V(x, 2.9 + y, -5.6), rx: 0, rz: 0 }); } coinsAt(L);
  l.armL.rotation.z = -0.35; l.armR.rotation.z = 0.35; l.head.rotation.x = -0.25;
  camMove(t / d, V(0, 2.6, -1.6), V(0, 2.4, -6.0), V(0, 2.8, -0.8), V(0, 2.7, -6.0), 44, 44);
  return { label: t < ta ? { text: 'COMPOUND INTEREST', k: seg(t, 0.05, 0.4), small: true } : null, capY: 0.9 };
});
// 8 At thirty, I finally copied him. Same two hundred a month.
S((t, d) => {
  setLook(0);
  const r = show(chars.rin, -8.6, 0.16, -6.0, 0.35); idle(r, t, 0.5); face(r, 'determined'); setCount(r, 0); r.beard.visible = true;
  props.counter.position.set(-8.0, 0.16, -7.2); props.counter.rotation.y = 0;
  props.jar.visible = true; props.jar.position.set(-7.6, 1.29, -7.0); const fill = 0.02 + clamp(t / d) * 0.2; props.jarFill.scale.y = fill; props.jarFill.position.y = 0.03 + fill / 2;
  const L = []; for (let i = 0; i < 6; i++) { const k = ((t * 1.4 + i / 6) % 1); L.push({ p: V(-7.6, 1.29 + 0.6 - k * 0.5, -7.0), rz: k * 4 }); } coinsAt(L);
  aim(r, 'R', V(-7.75, 2.0, -7.0)); r.held = 'R';
  camMove(t / d, V(-6.6, 2.3, -0.6), V(-8.1, 1.5, -6.6), V(-7.0, 2.1, -1.4), V(-8.1, 1.5, -6.6), 40, 40);
  return { label: t < 1.2 ? { text: 'AGE 30', k: seg(t, 0.05, 0.35) } : null };
});
// 9 My number climbed to three hundred and forty thousand. Not bad, right?
S((t, d, sh) => {
  setLook(0, { bloomK: 0.3, expK: 0.9 }); const tn = wordT(sh, /Not/i, d * 0.65);
  const r = show(chars.rin, 0, 0.16, -6.0, 0); idle(r, t, 0.4); r.beard.visible = true; setCount(r, Math.round(lerp(0, RIN65, eo(seg(t, 0.2, tn - 0.2))))); face(r, t > tn ? 'grin' : 'shock');
  if (t > tn) { r.armR.rotation.z = 2.5; r.armR.rotation.x = -0.2; } // fist up, out to the side, clear of the head
  faceCam(r, lerp(5.0, 4.4, sm(t / d)), 1.05, 36);
  return {};
});
// 10 But Leo's ten year head start only cost him twenty-four thousand more.
S((t, d, sh) => {
  setLook(0); const tc = wordT(sh, /cost/i, d * 0.5);
  const [r, l] = twins(t); r.beard.visible = true; l.beard.visible = true; setCount(r, RIN65); setCount(l, LEO65); face(r, 'smile'); face(l, 'smile');
  camMove(t / d, V(0.0, 2.0, 0.8), V(0.0, 1.6, -6.0), V(0.0, 2.0, 0.2), V(0.0, 1.6, -6.0), 36, 36);
  return { big: t > tc ? { text: '+£24,000', sub: 'more paid in', k: seg(t, tc, tc + 0.3), col: '#ffffff' } : null, foot: 1 };
});
// 11 And at sixty-five, it's worth over three hundred and sixty thousand more.
S((t, d, sh) => {
  setLook(0); const tw = wordT(sh, /worth/i, d * 0.4);
  const [r, l] = twins(t); for (const c of [r, l]) { c.hm.color.set('#c9c9c9'); c.beard.visible = true; } setCount(r, RIN65); setCount(l, LEO65); face(r, 'shock'); face(l, 'grin');
  camMove(t / d, V(0.0, 2.0, 0.2), V(0.0, 1.6, -6.0), V(0.0, 2.0, -0.4), V(0.0, 1.6, -6.0), 36, 36);
  return { big: t > tw ? { text: '+£366,000', sub: 'more at 65', k: seg(t, tw, tw + 0.3), col: '#ffcf2e' } : null, label: t < 1.0 ? { text: 'AGE 65', k: seg(t, 0.05, 0.35) } : null, foot: 1 };
});
// 12 He never earned more than me. He just started first.
S((t, d) => {
  setLook(0); const sp = 0.85, x = -1.5 + t * sp;
  const r = show(chars.rin, x, 0.16, -5.3, Math.PI / 2), l = show(chars.leo, x + 0.1, 0.16, -7.1, Math.PI / 2); walk(r, t * sp); walk(l, t * sp + 0.3);
  setCount(r, RIN65); setCount(l, LEO65); face(r, 'smile'); face(l, 'smile'); r.head.rotation.y = -0.3; l.head.rotation.y = 0.3;
  cam(V(x + 1.6, 2.0, -1.2), V(x + 0.2, 1.5, -6.2), 42);
  return {};
});
// 13 So, what would your chest say?  (loops to the opening two-shot)
S((t, d) => {
  setLook(0, { bloomK: 0.3, expK: 0.9 });
  const r = show(chars.rin, 0.0, 0.16, -6.0, 0); idle(r, t); face(r, 'grin'); setCount(r, '£?');
  faceCam(r, lerp(5.2, 4.4, sm(t / d)), 1.05, 36);
  return {};
});

// ---------- overlay ----------
function pill(g, text, y, size, col) { g.font = `800 ${size}px Inter`; const w = g.measureText(text).width + 60; g.fillStyle = 'rgba(10,14,24,0.78)'; g.beginPath(); g.roundRect(W / 2 - w / 2, y - size * 0.75, w, size * 1.5, size * 0.4); g.fill(); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, W / 2, y); }
function drawOverlay(t, ov, sh, inShot) {
  const g = ctx;
  if (ov.dark) { g.fillStyle = `rgba(0,0,8,${ov.dark})`; g.fillRect(0, 0, W, H); }
  { const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,10,${0.18 + NIGHT * 0.25})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
  if (ov.zzz) { g.font = '90px Anton'; g.fillStyle = '#ffffff'; g.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; g.globalAlpha = Math.sin(k * Math.PI); g.fillText('Z', W * 0.32 - k * 80 + i * 10, H * 0.5 - k * 260); } g.globalAlpha = 1; }
  if (ov.label) { const s = backOut(clamp(ov.label.k)); g.save(); g.translate(W / 2, H * 0.2); g.rotate(-0.05); g.scale(s, s); g.font = `${ov.label.small ? 104 : 140}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = '#1a1a1a'; g.strokeText(ov.label.text, 0, 0); g.fillStyle = ov.label.col || '#ffcf2e'; g.fillText(ov.label.text, 0, 0); g.restore(); }
  if (ov.big) { const s = backOut(clamp(ov.big.k)); g.save(); g.translate(W / 2, H * 0.22); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '170px Anton'; g.lineWidth = 20; g.strokeStyle = '#111'; g.strokeText(ov.big.text, 0, 0); g.fillStyle = ov.big.col; g.fillText(ov.big.text, 0, 0); g.font = '800 58px Inter'; g.lineWidth = 12; g.strokeText(ov.big.sub, 0, 120); g.fillStyle = '#fff'; g.fillText(ov.big.sub, 0, 120); g.restore(); }
  if (ov.foot === 1) { pill(g, 'Assumes 7% a year growth after inflation.', H * 0.885, 32, '#e8edf5'); pill(g, 'Not guaranteed. Not financial advice.', H * 0.925, 32, '#e8edf5'); } else if (ov.foot) pill(g, ov.foot, H * 0.9, 32, '#e8edf5');
  if (ov.flash) { g.fillStyle = `rgba(255,240,200,${ov.flash})`; g.fillRect(0, 0, W, H); }
  if (inShot && sh && !window.NOCAP) { const w = (sh.words || []).find((x) => t >= x.s - 0.03 && t < x.e + 0.12) || null; if (w) { const k = seg(t, w.s - 0.03, w.s + 0.09); const sc = 0.82 + 0.18 * backOut(k); g.save(); g.translate(W / 2, H * (ov.capY || 0.665)); g.scale(sc, sc); g.font = '800 84px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = 'rgba(0,0,0,0.9)'; const txt = w.w.replace(/[.,!?…"]+$/g, '').replace(/^"/, ''); g.strokeText(txt, 0, 0); g.fillStyle = '#ffffff'; g.fillText(txt, 0, 0); g.restore(); } }
}
function drawEndCard(k) {
  const g = ctx; g.fillStyle = `rgba(8,12,24,${0.78 * k})`; g.fillRect(0, 0, W, H);
  const s = backOut(clamp(k * 1.2)); g.save(); g.translate(W / 2, H * 0.5); g.scale(s, s); g.globalAlpha = clamp(k * 2);
  g.drawImage(logoImg, -150, -420, 300, 300);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 62px Inter'; g.fillStyle = '#fff'; g.fillText('Watch the full video', 0, -40); g.fillText('on our YouTube channel', 0, 40);
  g.font = '96px Anton'; g.lineWidth = 12; g.strokeStyle = '#111'; g.strokeText('STORMI EXPLAIN EVERYTHING', 0, 170); g.fillStyle = '#ffcf2e'; g.fillText('STORMI EXPLAIN EVERYTHING', 0, 170);
  g.restore(); g.globalAlpha = 1;
}

// ---------- frame ----------
function resetFrame() {
  for (const c of Object.values(chars)) { c.root.visible = false; c.body.scale.setScalar(c.s); c.root.rotation.order = 'XYZ'; }
  dog.root.visible = false; props.book.visible = false; props.roomLight.intensity = 0; SNOW = 0;
  props.coins.forEach((c) => (c.visible = false)); props.boxes.forEach((b) => (b.visible = false)); props.jar.visible = false; props.blanket.visible = false; props.aprons.forEach((a) => (a.visible = false));
  props.counter.position.set(-8, 0.16, -7.2); props.counter.rotation.y = 0;
}
window.__dbg = () => ({ sun, scene, renderer });
export function renderAt(t) {
  window.__chars = chars; window.__cam = camera;
  const shots = TIMING.shots; let i = shots.findIndex((s, j) => t < (shots[j + 1] ? shots[j + 1].start : Infinity)); if (i < 0) i = shots.length - 1;
  const sh = shots[i], next = shots[i + 1]; const st = i === 0 ? 0 : sh.start, en = next ? next.start : sh.end + END_CARD;
  resetFrame(); SHOTS[i]((en - st) * 0.5, en - st, { ...sh, start: st }, st + (en - st) * 0.5);
  const tgt = camTarget.clone(); tgt.x = Math.round(tgt.x); tgt.z = Math.round(tgt.z); tgt.y = 0;
  resetFrame(); const ov = SHOTS[i](t - st, en - st, { ...sh, start: st }, t) || {};
  for (const c of Object.values(chars)) if (c.root.visible) clampArms(c);
  sun.target.position.copy(tgt); sun.position.copy(tgt).add(NIGHT > 0.5 ? V(14, 26, 18) : (Q.get('sun') ? V(...Q.get('sun').split(',').map(Number)) : V(-10, 18, 9)));
  fill.target.position.copy(tgt); fill.position.copy(tgt).add(V(14, 10, 12));
  props.stars.material.opacity = NIGHT; props.stars.visible = NIGHT > 0.05;
  for (const c of props.clouds) { c.userData.x0 ??= c.position.x; c.position.x = ((c.userData.x0 + 140 + t * 0.6) % 280) - 140; }
  if (bokeh) { const f = camera.position.distanceTo(camTarget); bokeh.uniforms.focus.value = f; bokeh.uniforms.aperture.value = 0.0022 / Math.max(1, f / 4); }
  if (Q.get('fx') === '0') renderer.render(scene, camera); else composer.render();
  ctx.drawImage(glc, 0, 0, W, H);
  drawOverlay(t, ov, sh, true);
  const lastEnd = shots[shots.length - 1].vo_end ?? shots[shots.length - 1].end; if (t > lastEnd + 0.6) drawEndCard(seg(t, lastEnd + 0.6, lastEnd + 1.2));
  if (!window.NOCAP) { ctx.globalAlpha = 0.85; ctx.drawImage(logoImg, W - 60 - 150, 230, 150, 150); ctx.globalAlpha = 1; }
}
// thumbnail scene: twins close, no captions
window.renderThumb = () => {
  resetFrame(); setLook(0); const [r, l] = twins(0.3, -0.78, 0.78); r.root.rotation.y = 0.12; l.root.rotation.y = -0.12; face(r, 'shock'); face(l, 'grin'); setCount(r, 0); setCount(l, LEO65); r.armL.rotation.z = -0.35; l.armR.rotation.z = 0.45;
  cam(V(0, 1.95, 0.2), V(0, 1.7, -6.0), 42); sun.target.position.set(0, 0, -6); sun.position.set(-16, 22, 10); fill.target.position.set(0, 0, -6); fill.position.set(14, 10, 6);
  if (bokeh) { bokeh.uniforms.focus.value = 4.4; bokeh.uniforms.aperture.value = 0.002; }
  composer.render(); ctx.drawImage(glc, 0, 0, W, H);
};

// QA helper: real overlaps (vertices of one part inside another part's own box), not axis-aligned guesses
window.__overlaps = () => {
  const vis = Object.entries(chars).filter(([, c]) => c.root.visible); const out = [];
  const meshes = (c) => { const a = []; c.root.traverse((m) => { if (m.isMesh && m.geometry.type !== 'PlaneGeometry' && !(m.parent === c.bulb)) a.push(m); }); return a; };
  const inside = (pts, m, tol) => { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox.clone().expandByScalar(-tol); const inv = m.matrixWorld.clone().invert(); let n = 0; for (const p of pts) if (b.containsPoint(p.clone().applyMatrix4(inv))) n++; return n; };
  const pts = (m) => { const a = m.geometry.attributes.position, r = []; for (let i = 0; i < a.count; i += 3) r.push(new THREE.Vector3().fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld)); return r; };
  for (const [, c] of vis) c.root.updateMatrixWorld(true);
  for (let a = 0; a < vis.length; a++) for (let b = a + 1; b < vis.length; b++) {
    const A = vis[a][1], B = vis[b][1]; if (A.root.position.distanceTo(B.root.position) > 3) continue;
    const MA = meshes(A), MB = meshes(B); let worst = 0;
    for (const mb of MB) { const P = pts(mb); for (const ma of MA) worst = Math.max(worst, inside(P, ma, 0.03)); }
    if (worst > 2) out.push(`${vis[a][0]}~${vis[b][0]} ${worst}`);
  }
  for (const [n, c] of vis) { const torso = c.body.children.find((m) => m.isMesh && Math.abs(m.position.y - 1.25) < 0.01); for (const A of [c.armL, c.armR]) { const hand = A.children[A.children.length - 1]; const k = inside(pts(hand), torso, 0.03); if (k > 2) out.push(`${n} hand-in-torso ${k}`); } }
  return out;
};

window.__overlapsDetail = () => {
  const vis = Object.entries(chars).filter(([, c]) => c.root.visible); const out = [];
  const name = (c, m) => { if (c.armL.children.includes(m)) return 'armL' + c.armL.children.indexOf(m); if (c.armR.children.includes(m)) return 'armR' + c.armR.children.indexOf(m); if (c.legL.children.includes(m) || c.legR.children.includes(m)) return 'leg'; if (m.parent === c.head) return 'head'; return 'body' + c.body.children.indexOf(m); };
  const meshes = (c) => { const a = []; c.root.traverse((m) => { if (m.isMesh && m.geometry.type !== 'PlaneGeometry' && !(m.parent === c.bulb)) a.push(m); }); return a; };
  const pts = (m) => { const a = m.geometry.attributes.position, r = []; for (let i = 0; i < a.count; i += 3) r.push(new THREE.Vector3().fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld)); return r; };
  for (let a = 0; a < vis.length; a++) for (let b = a + 1; b < vis.length; b++) { const A = vis[a][1], B = vis[b][1]; if (A.root.position.distanceTo(B.root.position) > 3) continue;
    for (const mb of meshes(B)) { const P = pts(mb); for (const ma of meshes(A)) { ma.geometry.computeBoundingBox(); const bb = ma.geometry.boundingBox.clone().expandByScalar(-0.03); const inv = ma.matrixWorld.clone().invert(); let n = 0; for (const p of P) if (bb.containsPoint(p.clone().applyMatrix4(inv))) n++; if (n > 2) out.push(`${vis[a][0]}.${name(A, ma)}<${vis[b][0]}.${name(B, mb)} ${n}`); } } }
  return out.join(' | ') + ' err=' + (window.__holdErr ?? '');
};
