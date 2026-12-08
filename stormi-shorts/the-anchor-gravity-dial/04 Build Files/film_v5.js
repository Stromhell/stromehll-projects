// "The Anchor" — blocky-town story short, every frame a pure function of t.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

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

let renderer, scene, camera, glc, stage, ctx, sun, hemi, skyMat, rainOn = 0, logoImg;
let TIMING, END_CARD = 3.2;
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
const dialCache = {};
function dialTex(n) {
  const key = String(n);
  if (dialCache[key]) return dialCache[key];
  const col = n >= 10 ? '#ff2d3a' : n <= 0 ? '#e9f6ff' : n <= 3 ? '#38ff7a' : '#2fb6ff';
  return (dialCache[key] = canvasTex(256, 256, (g) => {
    g.fillStyle = '#15181f'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
    g.strokeStyle = '#3a404c'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.stroke();
    g.shadowColor = col; g.shadowBlur = 24; g.strokeStyle = col;
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.lineWidth = i % 2 ? 4 : 8; g.beginPath(); g.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.lineTo(128 + Math.cos(a) * 108, 128 + Math.sin(a) * 108); g.stroke(); }
    g.lineWidth = 9; g.beginPath(); g.arc(128, 128, 78, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(n / 12, 0.02, 1)); g.stroke();
    g.fillStyle = col; g.font = `800 ${String(n).length > 1 ? 82 : 104}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 128, 134);
  }));
}
function signTex(text, bg, fg) { return canvasTex(512, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.fillStyle = fg; g.font = '78px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68); }); }

// ---------- materials / helpers ----------
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, metalness: 0, ...o });
function box(w, h, d, mat, r = 0.04) { const m = new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)) : new THREE.BoxGeometry(w, h, d), mat); m.castShadow = true; m.receiveShadow = true; return m; }
function add(parent, m, x, y, z) { m.position.set(x, y, z); parent.add(m); return m; }

// ---------- characters ----------
function makeChar(o) {
  const s = o.scale || 1, skin = M(o.skin || '#f1c9a0'), shirt = M(o.shirt), pants = M(o.pants), shoe = M('#2a2a30');
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body); body.scale.setScalar(s);
  const legL = new THREE.Group(), legR = new THREE.Group();
  add(body, legL, -0.2, 0.8, 0); add(body, legR, 0.2, 0.8, 0);
  for (const L of [legL, legR]) { add(L, box(0.38, 0.66, 0.4, pants, 0.05), 0, -0.33, 0); add(L, box(0.4, 0.16, 0.46, shoe, 0.05), 0, -0.72, 0.03); }
  const torso = add(body, box(0.82, 0.82, 0.42, shirt, 0.07), 0, 1.21, 0);
  if (o.dress) add(body, box(0.9, 0.42, 0.5, shirt, 0.06), 0, 0.78, 0);
  const armL = new THREE.Group(), armR = new THREE.Group();
  add(body, armL, -0.6, 1.56, 0); add(body, armR, 0.6, 1.56, 0);
  for (const A of [armL, armR]) { add(A, box(0.34, 0.5, 0.38, o.sleeve === false ? skin : shirt, 0.06), 0, -0.22, 0); add(A, box(0.32, 0.3, 0.36, skin, 0.08), 0, -0.6, 0); }
  const head = new THREE.Group(); add(body, head, 0, 1.64, 0);
  add(head, box(0.62, 0.58, 0.56, skin, 0.14), 0, 0.3, 0);
  const faceMat = new THREE.MeshBasicMaterial({ map: faceTex('smile'), transparent: true });
  const face = add(head, new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), faceMat), 0, 0.28, 0.285);
  const hm = M(o.hair || '#4a2c1a');
  if (o.hairStyle === 'spiky') { add(head, box(0.66, 0.16, 0.6, hm, 0.05), 0, 0.62, -0.01); for (let i = 0; i < 5; i++) { const sp = add(head, box(0.18, 0.22, 0.22, hm, 0.04), -0.24 + i * 0.12, 0.72, 0.12 - (i % 2) * 0.16); sp.rotation.z = (i - 2) * 0.2; } add(head, box(0.66, 0.4, 0.14, hm, 0.05), 0, 0.45, -0.24); }
  else if (o.hairStyle === 'bun') { add(head, box(0.66, 0.14, 0.6, hm, 0.05), 0, 0.62, 0); add(head, box(0.3, 0.26, 0.26, hm, 0.12), 0, 0.78, -0.12); add(head, box(0.12, 0.34, 0.5, hm, 0.04), -0.32, 0.45, -0.02); add(head, box(0.12, 0.34, 0.5, hm, 0.04), 0.32, 0.45, -0.02); }
  else if (o.hairStyle === 'long') { add(head, box(0.68, 0.16, 0.62, hm, 0.05), 0, 0.62, 0); add(head, box(0.7, 0.7, 0.16, hm, 0.05), 0, 0.3, -0.26); add(head, box(0.12, 0.6, 0.4, hm, 0.04), -0.34, 0.33, -0.05); add(head, box(0.12, 0.6, 0.4, hm, 0.04), 0.34, 0.33, -0.05); }
  else if (o.hairStyle !== 'none') { add(head, box(0.66, 0.16, 0.6, hm, 0.05), 0, 0.62, 0); add(head, box(0.66, 0.3, 0.14, hm, 0.05), 0, 0.5, -0.24); }
  let hat = null;
  if (o.hat === 'cap') { hat = new THREE.Group(); add(head, hat, 0, 0.64, 0); add(hat, box(0.68, 0.18, 0.62, M(o.hatColor), 0.06), 0, 0.04, 0); add(hat, box(0.6, 0.05, 0.3, M(o.hatColor), 0.02), 0, -0.04, 0.4); }
  if (o.hat === 'sun') { hat = new THREE.Group(); add(head, hat, 0, 0.66, 0); const hm2 = M(o.hatColor); add(hat, new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.04, 24), hm2), 0, 0, 0).castShadow = true; add(hat, new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.24, 20), hm2), 0, 0.12, 0).castShadow = true; add(hat, new THREE.Mesh(new THREE.CylinderGeometry(0.345, 0.345, 0.06, 20), M('#d9475b')), 0, 0.05, 0); }
  if (o.bag) { const b = add(body, box(0.3, 0.36, 0.16, M('#7a4a26'), 0.05), 0.48, 0.92, 0.12); add(body, box(0.06, 0.9, 0.44, M('#5a3518'), 0.02), 0.05, 1.3, 0).rotation.z = 0.7; }
  // chest dial
  const dialMat = new THREE.MeshBasicMaterial({ map: dialTex(5), transparent: true, toneMapped: false });
  const dial = add(body, new THREE.Mesh(new THREE.CircleGeometry(0.22, 40), dialMat), 0, 1.2, 0.215);
  const rim = add(body, new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.03, 10, 40), M('#9aa3b2', { metalness: 0.7, roughness: 0.3 })), 0, 1.2, 0.215);
  add(body, box(0.84, 0.08, 0.44, M('#202228'), 0.02), 0, 0.82, 0);
  root.visible = false; scene.add(root);
  return { root, body, legL, legR, armL, armR, head, face, faceMat, dial, dialMat, hat, s };
}
function show(c, x, y, z, ry = 0) { c.root.visible = true; c.root.position.set(x, y, z); c.root.rotation.set(0, ry, 0); c.body.rotation.set(0, 0, 0); c.body.position.set(0, 0, 0); for (const p of [c.legL, c.legR, c.armL, c.armR, c.head]) p.rotation.set(0, 0, 0); if (c.hat) { c.hat.position.set(0, 0.64, 0); c.hat.rotation.set(0, 0, 0); } c.faceMat.map = faceTex('smile'); c.dialMat.map = c.dialN ?? dialTex(5); return c; }
const face = (c, k) => (c.faceMat.map = faceTex(k));
const dialN = (c, n) => (c.dialMat.map = dialTex(n));
// walk: phase from distance travelled, so feet never glide (stride 1.15 m per full cycle at scale 1)
function walk(c, dist, amp = 0.55) { const ph = dist / (1.15 * c.s) * Math.PI * 2; const s = Math.sin(ph); c.legL.rotation.x = s * amp; c.legR.rotation.x = -s * amp; c.armL.rotation.x = -s * amp * 0.9; c.armR.rotation.x = s * amp * 0.9; c.body.position.y = Math.abs(Math.cos(ph)) * 0.05 * c.s; c.body.rotation.y = s * 0.04; }
function idle(c, t, k = 1) { c.body.position.y = Math.sin(t * 2.2) * 0.012 * k; c.armL.rotation.z = -0.06 - Math.sin(t * 2.2) * 0.02; c.armR.rotation.z = 0.06 + Math.sin(t * 2.2) * 0.02; c.head.rotation.y = Math.sin(t * 0.9) * 0.08 * k; }
function floatPose(c, t, k = 1) { c.legL.rotation.x = 0.25 + Math.sin(t * 3) * 0.2 * k; c.legR.rotation.x = 0.1 - Math.sin(t * 3) * 0.2 * k; c.armL.rotation.z = -1.1 - Math.sin(t * 4) * 0.25 * k; c.armR.rotation.z = 1.1 + Math.sin(t * 4 + 1) * 0.25 * k; }
function handOnDial(c, side = 'R') { const A = side === 'R' ? c.armR : c.armL; A.rotation.x = -1.25; A.rotation.z = side === 'R' ? -0.55 : 0.55; }

// ---------- town ----------
function buildTown() {
  const grass = M('#5fae45'), road = M('#3b3e45', { roughness: 0.95 }), walkM = M('#c9c4bb'), curb = M('#e3dfd6');
  const g = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), grass); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g);
  const r = add(scene, box(400, 0.04, 9, road, 0), 0, 0.02, 0); r.castShadow = false;
  for (const z of [-6.2, 6.2]) { add(scene, box(400, 0.16, 3.4, walkM, 0), 0, 0.08, z).castShadow = false; add(scene, box(400, 0.2, 0.25, curb, 0), 0, 0.1, z > 0 ? 4.55 : -4.55).castShadow = false; }
  const dash = M('#f2c230'); for (let x = -200; x < 200; x += 4) add(scene, box(2, 0.05, 0.18, dash, 0), x, 0.045, 0).castShadow = false;
  // crosswalk at x=14
  for (let i = 0; i < 7; i++) add(scene, box(1.2, 0.05, 0.7, M('#f4f4f4'), 0), 14, 0.05, -3.6 + i * 1.2).castShadow = false;
  // shops on both sides
  const cols = ['#e8907a', '#86c4e0', '#f2d06b', '#a8d58c', '#d9a5e0', '#f0b26a', '#9fb4e8', '#ee8fa8'];
  const names = ['BAKERY', 'BOOKS', 'CAFE', 'TOYS', 'FLORIST', 'BIKES', 'DINER', 'MUSIC', 'GROCER', 'BARBER', 'PIZZA', 'HARDWARE'];
  let k = 0;
  for (const side of [1, -1]) for (let x = -84; x <= 84; x += 12) {
    const c = cols[(k * 3 + (side > 0 ? 1 : 0)) % cols.length], hgt = 7 + (k % 3) * 2.2, z = side * 12.5; const grp = new THREE.Group(); grp.position.set(x, 0, z); if (side < 0) grp.rotation.y = Math.PI; scene.add(grp);
    add(grp, box(11.6, hgt, 8, M(c), 0.08), 0, hgt / 2, 0);
    add(grp, box(11.8, 0.5, 8.2, M('#f6efe2'), 0.06), 0, hgt + 0.2, 0);
    const glass = M('#9fd3f0', { roughness: 0.1, metalness: 0.3, emissive: '#2a4a60', emissiveIntensity: 0.4 });
    add(grp, box(4.2, 2.6, 0.12, glass, 0.02), -2.6, 1.75, -4.02);
    add(grp, box(2, 3, 0.14, M('#6b3d22'), 0.03), 2.8, 1.5, -4.02);
    for (let wx = -3.6; wx <= 3.6; wx += 2.4) for (let wy = 4.6; wy < hgt - 0.8; wy += 2.2) { add(grp, box(1.3, 1.4, 0.12, glass, 0.02), wx, wy, -4.02); add(grp, box(1.55, 0.14, 0.3, M('#f6efe2'), 0.02), wx, wy - 0.78, -4.08); }
    const aw = add(grp, box(5.4, 0.18, 1.6, M(k % 2 ? '#d9475b' : '#2f7fc1'), 0.04), -2.6, 3.4, -4.8); aw.rotation.x = -0.3;
    const name = names[k % names.length]; const sm2 = new THREE.MeshBasicMaterial({ map: signTex(name, '#26303f', '#fff4d6') });
    add(grp, new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), sm2), 0, 3.95 + 0.2, -4.32).rotation.y = Math.PI;
    if (name === 'BAKERY' && side === 1 && !props.bakery) props.bakery = grp;
    k++;
  }
  // trees + lamp posts along walk
  props.trees = [];
  for (let x = -90; x <= 90; x += 9) for (const z of [-7.4, 7.4]) {
    const clear = (px) => Math.abs(px) < 8 || Math.abs(px - 40.5) < 7 || Math.abs(px - 14) < 3;
    if (!clear(x + 4.5)) {
    const tr = new THREE.Group(); tr.position.set(x + 4.5, 0, z); scene.add(tr);
    add(tr, box(0.35, 2.6, 0.35, M('#6b4a2e'), 0.05), 0, 1.3, 0);
    const top = new THREE.Group(); add(tr, top, 0, 2.6, 0);
    add(top, box(2.2, 1.6, 2.2, M('#3f8f3a'), 0.4), 0, 0.8, 0); add(top, box(1.6, 1.2, 1.6, M('#4fa646'), 0.35), 0.1, 1.9, 0.1);
    tr.userData.top = top; props.trees.push(tr); }
    if (clear(x)) continue;
    const lp = new THREE.Group(); lp.position.set(x, 0, z * 0.92); scene.add(lp); add(lp, box(0.16, 4.2, 0.16, M('#2b3340', { metalness: 0.5 }), 0.03), 0, 2.1, 0); add(lp, box(0.5, 0.4, 0.5, M('#fff3c4', { emissive: '#ffd98a', emissiveIntensity: 0.6 }), 0.08), 0, 4.3, 0);
  }
  // town square: flagpole + clock tower at x = 40, z = -9 side
  const fp = new THREE.Group(); fp.position.set(40, 0, -6.4); scene.add(fp); props.flagpole = fp;
  add(fp, box(1.2, 0.3, 1.2, M('#bfbab0'), 0.05), 0, 0.3, 0);
  const pole = add(fp, new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 9, 16), M('#d8dde3', { metalness: 0.8, roughness: 0.25 })), 0, 4.5, 0); pole.castShadow = true;
  add(fp, new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), M('#e6c35c', { metalness: 0.8, roughness: 0.3 })), 0, 9.1, 0);
  const flag = add(fp, box(2.2, 1.3, 0.04, M('#2f7fc1'), 0.01), 1.15, 8.2, 0); props.flag = flag;
  const ct = new THREE.Group(); ct.position.set(52, 0, 13); scene.add(ct); props.tower = ct;
  add(ct, box(5, 20, 5, M('#c98f6b'), 0.1), 0, 10, 0); add(ct, box(5.6, 0.6, 5.6, M('#f3ead8'), 0.1), 0, 20.2, 0);
  const roof = add(ct, new THREE.Mesh(new THREE.ConeGeometry(4, 4, 4), M('#5b6fa8')), 0, 22.4, 0); roof.rotation.y = Math.PI / 4; roof.castShadow = true;
  const clock = canvasTex(256, 256, (g) => { g.fillStyle = '#fffbea'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#333'; g.lineWidth = 10; g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillStyle = '#333'; g.fillRect(128 + Math.cos(a) * 100 - 5, 128 + Math.sin(a) * 100 - 5, 10, 10); } g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 50); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(180, 150); g.stroke(); });
  add(ct, new THREE.Mesh(new THREE.CircleGeometry(1.8, 40), new THREE.MeshBasicMaterial({ map: clock })), 0, 16, -2.56).rotation.y = Math.PI;
  // clouds
  props.clouds = [];
  for (let i = 0; i < 14; i++) { const c = new THREE.Group(); const cm = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.35 }); for (let j = 0; j < 4; j++) add(c, box(6 + hash(i * 9 + j) * 5, 3 + hash(j + i) * 2, 5, cm, 1.2), j * 3.5 - 5, hash(i + j * 3) * 1.5, hash(i * 2 + j)); c.position.set(-120 + i * 18, 40 + hash(i) * 18, (hash(i * 7) - 0.5) * 140 - 30); scene.add(c); c.traverse((m) => (m.castShadow = false)); props.clouds.push(c); }
  // balloon + letters + debris
  props.balloon = new THREE.Group(); scene.add(props.balloon); add(props.balloon, new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 18), M('#e8343f', { roughness: 0.3 })), 0, 0, 0).scale.y = 1.2; add(props.balloon, box(0.02, 2, 0.02, M('#eee'), 0), 0, -1.6, 0);
  props.letters = []; for (let i = 0; i < 6; i++) { const l = box(0.42, 0.04, 0.3, M('#fff7e6'), 0.01); scene.add(l); props.letters.push(l); }
  props.debris = []; const dcol = ['#d64b3c', '#f2c230', '#4fa646', '#e8e2d6', '#8b5a2b']; for (let i = 0; i < 26; i++) { const d = box(0.3 + hash(i) * 0.4, 0.05, 0.25 + hash(i + 3) * 0.3, M(dcol[i % 5]), 0.01); scene.add(d); props.debris.push(d); }
  props.hat2 = new THREE.Group(); scene.add(props.hat2); add(props.hat2, box(0.68, 0.18, 0.62, M('#3d5a2a'), 0.06), 0, 0, 0); add(props.hat2, box(0.6, 0.05, 0.3, M('#3d5a2a'), 0.02), 0, -0.08, 0.4);
  // crack decal
  props.crack = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(512, 512, (g) => { g.strokeStyle = 'rgba(25,22,20,0.9)'; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { let x = 256, y = 256, a = i / 9 * Math.PI * 2; g.lineWidth = 9; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 6; s++) { a += (hash(i * 13 + s) - 0.5) * 0.9; x += Math.cos(a) * 34; y += Math.sin(a) * 34; g.lineWidth = 9 - s * 1.3; g.lineTo(x, y); } g.stroke(); } }) }));
  props.crack.rotation.x = -Math.PI / 2; scene.add(props.crack);
  // dust ring
  props.ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.0, 48), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false, side: THREE.DoubleSide })); props.ring.rotation.x = -Math.PI / 2; scene.add(props.ring);
}

// ---------- init ----------
export async function init() {
  stage = document.getElementById('stage'); ctx = stage.getContext('2d');
  glc = document.createElement('canvas'); glc.width = W; glc.height = H;
  renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 900);
  // sky dome
  skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { top: { value: new THREE.Color('#2f7fe0') }, bot: { value: new THREE.Color('#bfe3ff') } },
    vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying vec3 p; void main(){ float k = smoothstep(-0.05, 0.55, p.y); gl_FragColor = vec4(mix(bot, top, k), 1.); }' });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), skyMat); scene.add(sky); props.sky = sky;
  scene.fog = new THREE.Fog('#bfe3ff', 70, 260);
  hemi = new THREE.HemisphereLight('#cfe8ff', '#5a7a3a', 1.1); scene.add(hemi);
  sun = new THREE.DirectionalLight('#fff1d6', 2.8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  const sc = sun.shadow.camera; sc.left = -22; sc.right = 22; sc.top = 22; sc.bottom = -22; sc.near = 1; sc.far = 160; scene.add(sun); scene.add(sun.target);
  buildTown();
  // cast
  chars.theo = makeChar({ shirt: '#26324a', pants: '#3a5a8a', hair: '#3b2416', hairStyle: 'spiky' });
  chars.kit = makeChar({ shirt: '#f4c430', pants: '#2f6f5e', hair: '#e07b2e', hairStyle: 'short', hat: 'cap', hatColor: '#e0512e', scale: 0.78 });
  chars.mail = makeChar({ shirt: '#2f6fc1', pants: '#1d2f55', hair: '#2a1a10', hat: 'cap', hatColor: '#1d2f55', bag: true, skin: '#c98d62' });
  chars.patel = makeChar({ shirt: '#8a3fa8', pants: '#8a3fa8', dress: true, hair: '#d9d9d9', hairStyle: 'bun', hat: 'sun', hatColor: '#f2e2b0', skin: '#b9825a' });
  chars.ava = makeChar({ shirt: '#ff7fb0', pants: '#3a4ea0', hair: '#1c1c1c', hairStyle: 'long', skin: '#8d5a3b' });
  chars.big = makeChar({ shirt: '#f08a24', pants: '#2c4d8f', hair: '#d8c08a', scale: 1.12 });
  chars.kid1 = makeChar({ shirt: '#3fbf6a', pants: '#444', hair: '#7a4a1a', scale: 0.8 });
  chars.kid2 = makeChar({ shirt: '#e2453c', pants: '#2b2b55', hair: '#111', hairStyle: 'long', scale: 0.78, skin: '#c98d62' });
  chars.man1 = makeChar({ shirt: '#5aa0a0', pants: '#333', hair: '#555', hat: 'cap', hatColor: '#3d5a2a' });
  chars.ext1 = makeChar({ shirt: '#9b59d0', pants: '#2b2b2b', hair: '#c46a2b', hairStyle: 'long' });
  chars.ext2 = makeChar({ shirt: '#ffffff', pants: '#5a3a2a', hair: '#222', skin: '#7a4a2e' });
  logoImg = new Image(); logoImg.src = 'logo.png'; await logoImg.decode();
  try { TIMING = await (await fetch('production/acts/act1/timing.json')).json(); } catch (e) { TIMING = null; }
  if (!TIMING) TIMING = fakeTiming();
  if (TIMING.words) for (const sh of TIMING.shots) sh.words = TIMING.words.filter((w) => w.s >= sh.start - 0.05 && w.s < sh.end);
  window.total = TIMING.shots[TIMING.shots.length - 1].end + END_CARD;
  window.renderAt = renderAt;
  window.TIMING = TIMING;
}
function fakeTiming() {
  const lines = window.LINES || []; let t = 0.6; const shots = [];
  for (const L of lines) { const ws = L.split(/\s+/); const d = ws.length / 2.6 + 0.3; const words = ws.map((w, i) => ({ w, s: t + i / 2.6, e: t + (i + 1) / 2.6 })); shots.push({ start: t, end: t + d + 0.3, vo_start: t, vo_end: t + d, text: L, words }); t += d + 0.55; }
  return { shots };
}

// ---------- camera ----------
function cam(from, to, fov = 42) { camera.position.copy(from); camera.lookAt(to); camera.fov = fov; camera.updateProjectionMatrix(); }
function camMove(k, f0, t0, f1, t1, fov0 = 42, fov1) { const e = eio(clamp(k)); cam(f0.clone().lerp(f1, e), t0.clone().lerp(t1, e), lerp(fov0, fov1 ?? fov0, e)); }

function dialCam(c, dist = 1.3, fov = 30) { const p = c.root.position, yy = p.y + 1.2 * c.s; const a = c.root.rotation.y; cam(V(p.x + Math.sin(a) * dist, yy, p.z + Math.cos(a) * dist), V(p.x, yy, p.z), fov); }
// ---------- weather ----------
function setWeather(storm) {
  const s = clamp(storm);
  skyMat.uniforms.top.value.set('#2f7fe0').lerp(new THREE.Color('#3e4858'), s); skyMat.uniforms.bot.value.set('#bfe3ff').lerp(new THREE.Color('#8a94a3'), s);
  scene.fog.color.set('#bfe3ff').lerp(new THREE.Color('#8a94a3'), s); scene.fog.near = lerp(70, 25, s); scene.fog.far = lerp(260, 140, s);
  sun.intensity = lerp(2.8, 1.5, s); hemi.intensity = lerp(1.1, 1.05, s); sun.color.set('#fff1d6').lerp(new THREE.Color('#b8c6d8'), s);
  for (const c of props.clouds) c.children.forEach((m) => { m.material.color.set('#ffffff').lerp(new THREE.Color('#4a505c'), s); m.material.emissiveIntensity = lerp(0.35, 0.05, s); });
  rainOn = s;
}
function treeWind(t, s) { for (const tr of props.trees) { const w = Math.sin(t * 7 + tr.position.x) * 0.08 * s + 0.22 * s; tr.userData.top.rotation.z = w; tr.userData.top.position.x = w * 1.2; } props.flag.rotation.y = Math.sin(t * (4 + s * 10)) * (0.15 + 0.35 * s); }

// ---------- shots ----------
// each returns overlay spec { dial: {n,col}, flash, rings:[...], speed:[...] }
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = sh.words.find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };

// 0 In my town, everybody is born with a gravity dial on their chest.
S((t, d, sh, T) => {
  const ppl = [[chars.ava, -1.6, 0.9, 3], [chars.big, 1.5, 0.95, 5], [chars.ext1, -0.2, 0.85, 4], [chars.ext2, 2.4, 0.8, 7], [chars.man1, -2.6, 0.9, 6]];
  ppl.forEach(([c, z, sp, n], i) => { const x = 8 - i * 1.8 + t * sp; show(c, x, 0.16, -6.2 + z * 0.35, Math.PI / 2); walk(c, t * sp + i); dialN(c, n); face(c, i % 2 ? 'smile' : 'grin'); });
  { const ax = 8 + t * 0.9; camMove(t / d, V(14.5, 2.6, -2.2), V(9.2, 1.5, -6.2), V(ax + 2.2, 1.7, -2.4), V(ax, 1.3, -6.0), 40, 38); }
  return { rings: d - t < 1.2 ? [{ x: 0.5, y: 0.52, k: seg(t, d - 1.2, d - 0.3) }] : [] };
});
// 1 Turn it down, and you float.
S((t, d) => {
  const c = show(chars.ava, 0, 0.16, -6.2, 0); const lift = sm(seg(t, 0.55, d)) * 2.6; c.root.position.y = 0.16 + lift; handOnDial(c);
  if (t > 0.55) { floatPose(c, t, 1); c.armR.rotation.x = 0; } dialN(c, t < 0.35 ? 5 : t < 0.5 ? 3 : 1); face(c, t < 0.6 ? 'smile' : 'laugh'); c.body.rotation.z = Math.sin(t * 2) * 0.06;
  show(chars.ext2, 2.2, 0.16, -7, -0.4); idle(chars.ext2, t); face(chars.ext2, 'shock'); dialN(chars.ext2, 6);
  camMove(t / d, V(0.4, 0.9, 1.8), V(0, 1.7, -6.2), V(0.6, 0.5, 2.6), V(0, 3.6, -6.2), 38, 44);
  return { rings: t > 0.45 && t < 1.3 ? [{ x: 0.5, y: 0.55, k: seg(t, 0.45, 1.3), col: '#38ff7a' }] : [] };
});
// 2 Turn it up, and you get heavy.
S((t, d) => {
  const c = show(chars.big, 0, 0.16, -6.2, 0.2); handOnDial(c); dialN(c, t < 0.45 ? 5 : t < 0.6 ? 7 : 9);
  const hit = 0.75; const sq = t > hit ? Math.exp(-(t - hit) * 7) * Math.sin((t - hit) * 30) * 0.05 : 0; c.body.scale.set(c.s * (1 + sq), c.s * (1 - sq * 1.5 - (t > hit ? 0.04 : 0)), c.s * (1 + sq));
  if (t > hit) { c.armR.rotation.x = 0; c.legL.rotation.z = 0.12; c.legR.rotation.z = -0.12; face(c, 'determined'); } else face(c, 'grin');
  props.crack.position.set(0, 0.17, -6.2); props.crack.visible = t > hit; props.crack.scale.setScalar(t > hit ? eo(seg(t, hit, hit + 0.25)) : 0.01);
  props.ring.visible = t > hit && t < hit + 0.7; props.ring.position.set(0, 0.2, -6.2); props.ring.scale.setScalar(1 + seg(t, hit, hit + 0.7) * 3); props.ring.material.opacity = 1 - seg(t, hit, hit + 0.7);
  const shake = t > hit ? Math.exp(-(t - hit) * 6) * 0.08 : 0;
  camMove(t / d, V(-1.2 + Math.sin(t * 60) * shake, 0.6, -1.4), V(0, 1.4, -6.2), V(-1.8, 0.45 + Math.cos(t * 55) * shake, -2.2), V(0, 1.3, -6.2), 46, 40);
  return { flash: t > hit && t < hit + 0.12 ? 0.35 : 0 };
});
// 3 The mailman flies his whole route on a one.
S((t, d) => {
  const c = show(chars.mail, -4 + t * 2.2, 1.6 + Math.sin(t * 2) * 0.2, -5.8, Math.PI / 2 - 0.5); floatPose(c, t, 0.4); c.armR.rotation.x = -1.4; c.armR.rotation.z = 0.2; dialN(c, 1); face(c, 'grin'); c.body.rotation.z = -0.15;
  props.letters.forEach((l, i) => { const lt = t - i * 0.4; l.visible = lt > 0; l.position.set(-4 + (i * 0.4) * 2.2 + 0.8 + lt * 0.9, 2.3 - lt * 1.1 + Math.sin(lt * 5 + i) * 0.15, -5.4 + lt * 0.5); l.rotation.set(lt * 3 + i, lt * 2, lt * 4); });
  { const mx = -4 + t * 2.2; cam(V(mx + 0.6, 1.3, -1.2), V(mx + 0.2, 2.3, -5.8), 46); }
  return {};
});
// 4 Old Mrs. Patel keeps hers on five, so the wind can't steal her hat.
S((t, d, sh) => {
  const c = show(chars.patel, 0, 0.16, -6.2, 0.3); idle(c, t); dialN(c, 5); face(c, 'smile'); treeWind(t, 0.5);
  const tw = wordT(sh, /wind/i, d * 0.45);
  const m = show(chars.man1, 2.1, 0.16, -6.6, -0.4); idle(m, t); dialN(m, 2); m.hat.visible = t < tw; face(m, t < tw ? 'smile' : 'shock'); if (t > tw) { m.armL.rotation.x = -2.6; }
  props.hat2.visible = t >= tw; const ht = t - tw; props.hat2.position.set(2.1 + ht * 3.5, 2.6 * m.s + ht * 1.4, -6.6 + ht * 1.2); props.hat2.rotation.set(ht * 5, ht * 3, ht * 2);
  if (t > tw) { c.head.rotation.z = 0.05; c.armR.rotation.x = -2.9; c.armR.rotation.z = -0.3; face(c, 'grin'); }
  camMove(t / d, V(0.8, 1.9, -1.4), V(0.6, 1.9, -6.2), V(1.4, 2.1, -0.6), V(1.2, 2.2, -6.2), 40, 44);
  return { wind: t > tw - 0.3 ? 0.8 : 0.3 };
});
// 5 Nobody ever goes below zero. Because at zero... you don't come back down.
S((t, d, sh) => {
  const tb = wordT(sh, /because/i, d * 0.45);
  if (t < tb) { const c = show(chars.ext1, 0, 0.16, -6.2, 0); dialN(c, t < tb * 0.5 ? 1 : 0); face(c, 'worried'); handOnDial(c, 'L'); dialCam(c, lerp(2.2, 1.6, eio(t / tb)), 30); return { vignette: 0.4 }; }
  const k = (t - tb) / (d - tb); props.balloon.visible = true; props.balloon.position.set(0, 3 + k * 14, -6); props.balloon.rotation.z = Math.sin(t * 2) * 0.15;
  camMove(k, V(0, 1.2, 4), V(0, 4, -6), V(0, 1.2, 4), V(0, 14, -6), 50, 54);
  return { vignette: 0.3 };
});
// 6 My dial has been stuck on ten since the day I was born.
S((t, d) => { const c = show(chars.theo, 0, 0.16, -6.2, 0); idle(c, t); dialN(c, 10); face(c, 'sad'); camMove(t / d, V(0.2, 2.0, -1.2), V(0, 1.9, -6.2), V(0.1, 1.6, -3.6), V(0, 1.55, -6.2), 40, 40); return {}; });
// 7 I can't jump. I can't swim. The kids call me Anchor.
S((t, d, sh) => {
  const c = show(chars.theo, 0, 0.16, -6.2, 0); dialN(c, 10); const tj = 0.25; const jk = seg(t, tj, tj + 0.6);
  const crouch = Math.sin(jk * Math.PI) * 0.12; c.body.position.y = -crouch + (jk > 0.4 && jk < 0.7 ? 0.04 : 0); c.legL.rotation.x = -crouch * 2; c.legR.rotation.x = -crouch * 2; c.armL.rotation.x = c.armR.rotation.x = -jk * 2.2 * (1 - jk) * 2;
  face(c, t < 1.4 ? 'determined' : 'sad');
  const tk = wordT(sh, /kids/i, d * 0.55);
  for (const [k, x, r] of [[chars.kid1, -1.7, 0.5], [chars.kid2, 1.7, -0.5]]) { show(k, x, 0.16, -5.4, r); dialN(k, k === chars.kid1 ? 3 : 4); if (t > tk) { face(k, 'laugh'); k.armR.rotation.x = -1.5; k.armR.rotation.y = 0; k.armR.rotation.z = r > 0 ? -0.6 : 0.6; k.body.rotation.x = -0.1 + Math.sin(t * 18) * 0.04; } else { idle(k, t); face(k, 'smile'); } }
  camMove(t / d, V(0, 1.5, 0.6), V(0, 1.3, -6), V(0, 1.5, -0.2), V(0, 1.3, -6), 58, 58);
  return { label: t > wordT(sh, /anchor/i, d) - 0.05 ? { text: 'ANCHOR', k: seg(t, wordT(sh, /anchor/i, d) - 0.05, wordT(sh, /anchor/i, d) + 0.25) } : null };
});
// 8 My little brother Kit lives on a two.
S((t, d) => { const c = show(chars.kit, 0, 0.16, -6.2, 0); const b = Math.abs(Math.sin(t * 3.2)); c.root.position.y = 0.16 + b * 1.4; c.legL.rotation.x = c.legR.rotation.x = -(1 - b) * 0.5; c.armL.rotation.z = -0.6 - b * 0.8; c.armR.rotation.z = 0.6 + b * 0.8; dialN(c, 2); face(c, 'grin'); camMove(t / d, V(0, 1.2, -2.6), V(0, 1.3, -6.2), V(0, 1.4, -3.2), V(0, 1.6, -6.2), 42, 42); return {}; });
// 9 He bounces to school every morning, and waits for me at every corner.
S((t, d, sh) => {
  const tw = wordT(sh, /waits/i, d * 0.5);
  const k = chars.kit, th = chars.theo; const kx = Math.min(t, tw) * 3.6; const hopping = t < tw;
  show(k, kx, 0.16, -6, Math.PI / 2); dialN(k, 2); face(k, 'grin');
  if (hopping) { const b = Math.abs(Math.sin(t * 3.6)); k.root.position.y = 0.16 + b * 1.3; k.armL.rotation.z = -0.5 - b; k.armR.rotation.z = 0.5 + b; } else { k.root.rotation.y = -Math.PI / 2 + 0.6; k.armR.rotation.z = 2.6 + Math.sin(t * 12) * 0.3; idle(k, t); }
  show(th, -3 + t * 0.9, 0.16, -6.4, Math.PI / 2); walk(th, t * 0.9); dialN(th, 10); face(th, 'smile');
  { const cx = (kx + th.root.position.x) / 2, sp = Math.abs(kx - th.root.position.x); cam(V(cx, 1.6, 3.2), V(cx, 1.7, -6.2), clamp(40 + sp * 7.5, 40, 80)); }
  return {};
});
// 10 Then the storm came.
S((t, d) => { const s = sm(seg(t, 0, d * 0.8)); setWeather(s); treeWind(t, s); show(chars.theo, 0, 0.16, -6.2, 0.3); idle(chars.theo, t); face(chars.theo, 'worried'); dialN(chars.theo, 10); show(chars.kit, 1.3, 0.16, -6, -0.3); idle(chars.kit, t); face(chars.kit, 'worried'); dialN(chars.kit, 2); chars.theo.head.rotation.x = -0.35 * seg(t, 0.3, 1); chars.kit.head.rotation.x = -0.4 * seg(t, 0.3, 1); camMove(t / d, V(0.6, 1.2, -1.6), V(0.6, 1.8, -6.2), V(0.6, 0.9, -2.4), V(0.6, 2.4, -6.2), 44, 48); return { flash: t > d * 0.7 && t < d * 0.7 + 0.1 ? 0.7 : 0, wind: s }; });
// 11 The wind tore down Main Street, and Kit's dial spun. Two. One. Zero.
S((t, d, sh) => {
  setWeather(1); treeWind(t, 1); const t2 = wordT(sh, /^two/i, d * 0.6);
  if (t < t2 - 0.15) { const k = show(chars.kit, 0, 0.16, -6.2, 0.2); face(k, 'shock'); dialN(k, 2); k.armL.rotation.z = -1.2 + Math.sin(t * 20) * 0.2; k.armR.rotation.z = 1.4; k.body.rotation.z = Math.sin(t * 9) * 0.08; k.hat.rotation.z = 0.4; camMove(t / t2, V(-1, 1.0, -3.2), V(0, 1.1, -6.2), V(-0.6, 1.0, -3.8), V(0, 1.1, -6.2), 44, 40); return { wind: 1 }; }
  const n = t < wordT(sh, /^one/i, d * 0.75) ? 2 : t < wordT(sh, /^zero/i, d * 0.9) ? 1 : 0;
  const k = show(chars.kit, 0, 0.16, -6.2, 0); dialN(k, n); face(k, 'shock');
  dialCam(k, 1.25, 30);
  return { flash: n === 0 && t < wordT(sh, /^zero/i, d) + 0.12 ? 0.6 : 0, wind: 1, spin: true };
});
// 12 He went up. Past the bakery. Past the clock tower.
S((t, d) => {
  setWeather(1); treeWind(t, 1); const k = show(chars.kit, 6 + t * 1.6, 0.16 + eio(seg(t, 0, d)) * 22 + t * 0.6, 2, -0.4); floatPose(k, t * 2, 1.4); face(k, 'shock'); dialN(k, 0); k.body.rotation.z = Math.sin(t * 3) * 0.4; k.body.rotation.x = Math.sin(t * 2.3) * 0.3;
  const ky = k.root.position.y; cam(V(k.root.position.x - 1.5, Math.max(1.2, ky - 2.2), 6.6), V(k.root.position.x, ky + 0.8, 2), 54);
  return { wind: 1, rain: 1 };
});
// 13 Everyone turned their dials down to reach him, but the wind just threw them back.
S((t, d, sh) => {
  setWeather(1); treeWind(t, 1); const tb = wordT(sh, /wind/i, d * 0.55);
  [[chars.big, 0], [chars.ava, 1], [chars.mail, 2], [chars.man1, 3]].forEach(([c, i]) => { const up = sm(seg(t, 0.2 + i * 0.15, tb)) * (3 + i); const back = t > tb ? eo(seg(t, tb, d)) : 0; show(c, -3 + i * 2.1 - back * (8 + i * 3), 0.16 + up + back * 1.5, -6 + i * 0.5, 0.4 - back * 2); floatPose(c, t + i, 1); c.body.rotation.z = back * (1.5 + i * 0.4); dialN(c, t < 0.4 + i * 0.15 ? 5 : 1); face(c, t > tb ? 'shock' : 'determined'); handOnDial(c, t < 0.5 ? 'R' : 'L'); });
  camMove(t / d, V(1, 1.4, 6), V(0, 3, -6), V(-1, 2.4, 8), V(-5, 5, -6), 54, 56);
  return { wind: 1, rain: 1, speed: t > tb };
});
// 14 I was the only one it couldn't move.
S((t, d) => { setWeather(1); treeWind(t, 1); const c = show(chars.theo, 0, 0.16, -6.2, 0); dialN(c, 10); face(c, 'determined'); c.legL.rotation.z = 0.18; c.legR.rotation.z = -0.18; c.body.rotation.x = 0.12; c.armL.rotation.x = -0.4; c.armR.rotation.x = -0.4;
  props.debris.forEach((p, i) => { const pt = (t * (6 + hash(i) * 5) + hash(i + 1) * 20) % 20; p.visible = true; p.position.set(-10 + pt + 4, 0.4 + hash(i + 7) * 3.2, -6.2 + (hash(i + 9) - 0.5) * 6); p.rotation.set(pt * 2, pt * 3, i); });
  camMove(t / d, V(0.4, 0.3, -3.2), V(0, 2.0, -6.2), V(0.6, 0.35, -3.8), V(0, 2.0, -6.2), 48, 44); return { wind: 1, rain: 1, speed: true }; });
// 15 So I hooked my arm round the flagpole, and turned my dial past ten. Eleven. Twelve.
S((t, d, sh) => {
  setWeather(1); treeWind(t, 1); const t11 = wordT(sh, /eleven/i, d * 0.7), t12 = wordT(sh, /twelve/i, d * 0.85), tp = wordT(sh, /turned/i, d * 0.45);
  const c = show(chars.theo, 40.55, 0.16, -6.4, Math.PI / 2); c.armR.rotation.x = 0.5; c.armR.rotation.z = -0.9; face(c, 'determined');
  const n = t < t11 - 0.08 ? 10 : t < t12 - 0.08 ? 11 : 12; dialN(c, n);
  if (t < tp) { camMove(t / tp, V(44.5, 1.7, -2.4), V(40.4, 1.7, -6.4), V(43.6, 1.5, -3.2), V(40.4, 1.6, -6.4), 44, 44); return { wind: 1, rain: 1 }; }
  handOnDial(c, 'L'); c.armL.rotation.y = 0;
  props.crack.visible = n > 10; props.crack.position.set(40.55, 0.18, -6.4); props.crack.scale.setScalar(n > 11 ? 1.4 : 0.9);
  dialCam(c, lerp(2.0, 1.4, seg(t, tp, d)), 32);
  return { wind: 1, rain: 1, flash: (Math.abs(t - t11) < 0.08 || Math.abs(t - t12) < 0.08) ? 0.5 : 0, sparks: n > 10 };
});
// 16 And as Kit blew past, I grabbed his ankle.
S((t, d, sh) => {
  setWeather(1); treeWind(t, 1); const tg = wordT(sh, /grabbed/i, d * 0.6);
  const c = show(chars.theo, 40.55, 0.16, -6.4, Math.PI / 2 + 0.3); face(c, 'determined'); dialN(c, 12); c.armL.rotation.z = 1.4;
  const kx = t < tg ? 32 + t / tg * 8.6 : 40.6 + Math.sin(t * 8) * 0.15;
  const k = show(chars.kit, kx, 2.1 + Math.sin(t * 4) * 0.15, -6.2, Math.PI / 2); k.body.rotation.x = Math.PI / 2 - 0.2; floatPose(k, t * 2, 1.2); face(k, t < tg ? 'shock' : 'worried'); dialN(k, 0);
  if (t > tg - 0.2) { c.armR.rotation.x = -2.6; c.armR.rotation.z = 0.1; }
  camMove(t / d, V(41.6, 1.9, 0.8), V(41.6, 1.9, -6.3), V(41.9, 1.9, 0.2), V(41.9, 1.9, -6.3), 58, 56);
  return { wind: 1, rain: 1, flash: t > tg && t < tg + 0.1 ? 0.4 : 0, speed: t < tg };
});
// 17 The wind pulled. I didn't move.
S((t, d) => {
  setWeather(1); treeWind(t, 1);
  const c = show(chars.theo, 40.55, 0.16, -6.4, Math.PI / 2 + 0.3); face(c, 'determined'); dialN(c, 12); c.armL.rotation.z = 1.4; c.armR.rotation.x = -2.6; c.armR.rotation.z = 0.1;
  const k = show(chars.kit, 41.3, 2.15, -6.3, Math.PI / 2); k.body.rotation.x = Math.PI / 2 - 0.2 + Math.sin(t * 9) * 0.1; floatPose(k, t * 3, 1.4); face(k, 'worried'); dialN(k, 0);
  props.crack.visible = true; props.crack.position.set(40.55, 0.18, -6.4); props.crack.scale.setScalar(1.4);
  const a = 1.35 + t / d * 0.45; cam(V(41.8 + Math.cos(a) * 7.2, 1.5, -6.4 + Math.sin(a) * 7.2), V(41.8, 1.9, -6.4), 56);
  return { wind: 1, rain: 1, speed: true };
});
// 18 For the first time in my life, being heavy was the best thing about me.
S((t, d) => {
  const clear = 1 - sm(seg(t, 0.2, d * 0.6)); setWeather(clear); treeWind(t, clear);
  const c = show(chars.theo, 40.3, 0.16, -6.2, 0.2); dialN(c, t < d * 0.5 ? 12 : 10); face(c, 'smile');
  const down = eo(seg(t, 0, d * 0.45)); const k = show(chars.kit, 40.3 + 0.75, 0.16 + (1 - down) * 2.2, -6.0, -0.4); dialN(k, t < d * 0.5 ? 0 : 3); face(k, t > d * 0.45 ? 'laugh' : 'worried');
  if (down >= 1) { k.armL.rotation.z = -0.3; k.armL.rotation.x = -1.2; c.armR.rotation.x = -1.0; c.armR.rotation.z = -0.5; } else floatPose(k, t, 0.6);
  camMove(t / d, V(41, 1.6, -2), V(40.6, 1.4, -6.1), V(40.9, 1.5, -2.8), V(40.6, 1.4, -6.1), 44, 40);
  return {};
});
// 19 Now every morning, Kit turns his dial up to ten, just to walk next to me.
S((t, d, sh) => {
  setWeather(0); const tu = wordT(sh, /^up/i, d * 0.4);
  const th = show(chars.theo, -2 + t * 0.9, 0.16, -6.4, Math.PI / 2); walk(th, t * 0.9); dialN(th, 10); face(th, 'smile');
  const k = show(chars.kit, -2 + t * 0.9, 0.16, -5.5, Math.PI / 2); walk(k, t * 0.9); dialN(k, t < tu ? 2 : t < tu + 0.15 ? 6 : 10); face(k, 'grin'); if (t > tu - 0.4 && t < tu + 0.4) { handOnDial(k); }
  camMove(t / d, V(3, 1.5, -1.5), V(-1, 1.3, -6), V(5, 1.4, -2.0), V(2.2, 1.3, -6), 44, 40);
  return {};
});
// 20 Come on, Anchor, he says. I don't mind.
S((t, d, sh) => {
  setWeather(0); const ti = wordT(sh, /^I$/i, d * 0.6);
  const th = show(chars.theo, 0, 0.16, -6.4, 0.25); idle(th, t); dialN(th, 10);
  const k = show(chars.kit, 0.95, 0.16, -6.0, -0.5); idle(k, t); dialN(k, 10); face(k, 'grin'); k.head.rotation.x = -0.2; k.armR.rotation.x = -0.5;
  face(th, t > ti ? 'grin' : 'smile');
  if (t < ti) cam(V(0.0, 1.45, -4.3), V(0.95, 1.5, -6.0), 40); else camMove((t - ti) / (d - ti + END_CARD), V(0.2, 2.1, -3.8), V(0.1, 1.95, -6.4), V(0.4, 2.0, -1.6), V(0.3, 1.6, -6.4), 40, 44);
  return {};
});

// ---------- overlay ----------
function drawOverlay(t, ov, sh, inShot) {
  const g = ctx;
  if (ov.vignette || rainOn > 0.05) { const vg = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,10,${(ov.vignette || 0) + rainOn * 0.22})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
  if (rainOn > 0.05) { g.strokeStyle = `rgba(210,225,255,${0.22 * rainOn})`; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 90; i++) { const x = (hash(i) * W * 1.3 + t * 900) % (W * 1.3) - W * 0.15, y = (hash(i + 50) * H + t * 2600 * (0.8 + hash(i + 9) * 0.4)) % H; g.moveTo(x, y); g.lineTo(x - 26, y + 70); } g.stroke(); }
  if (ov.wind) { g.strokeStyle = `rgba(255,255,255,${0.5 * ov.wind})`; g.lineCap = 'round'; for (let i = 0; i < 14; i++) { const y = hash(i * 3) * H * 0.8 + H * 0.05, len = 120 + hash(i) * 260, x = ((t * (1400 + hash(i + 2) * 900) + hash(i + 4) * 3000) % (W + 900)) - 450; g.lineWidth = 3 + hash(i + 6) * 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + len * 0.5, y - 18, x + len, y + 6); g.stroke(); } }
  if (ov.speed) { g.strokeStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 30; i++) { const a = hash(i) * Math.PI * 2, r0 = 520 + hash(i + 3) * 300 - ((t * 900 + hash(i) * 400) % 200); g.lineWidth = 4; g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * r0, H / 2 + Math.sin(a) * r0); g.lineTo(W / 2 + Math.cos(a) * (r0 + 260), H / 2 + Math.sin(a) * (r0 + 260)); g.stroke(); } }
  for (const r of ov.rings || []) { const rad = 80 + eo(r.k) * 520; g.strokeStyle = r.col || '#9fe8ff'; g.globalAlpha = 1 - r.k; g.lineWidth = 14 * (1 - r.k) + 2; g.shadowColor = r.col || '#9fe8ff'; g.shadowBlur = 30; g.beginPath(); g.arc(W * r.x, H * r.y, rad, 0, 7); g.stroke(); g.globalAlpha = 1; g.shadowBlur = 0; }
  if (ov.sparks) { for (let i = 0; i < 24; i++) { const a = hash(i) * Math.PI * 2, rr = ((t * 700 + hash(i + 1) * 500) % 500) + 300; g.fillStyle = i % 2 ? '#ff4a3a' : '#ffd36a'; g.shadowColor = '#ff4a3a'; g.shadowBlur = 20; g.fillRect(W / 2 + Math.cos(a) * rr, H * 0.5 + Math.sin(a) * rr, 10, 10); } g.shadowBlur = 0; }
  if (ov.spin) { g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 10; g.shadowColor = '#fff'; g.shadowBlur = 30; const a0 = t * 14; g.beginPath(); g.arc(W / 2, H / 2, 470, a0, a0 + 1.2); g.stroke(); g.beginPath(); g.arc(W / 2, H / 2, 470, a0 + Math.PI, a0 + Math.PI + 1.2); g.stroke(); g.shadowBlur = 0; }
  if (ov.label) { const s = backOut(clamp(ov.label.k)); g.save(); g.translate(W / 2, H * 0.2); g.rotate(-0.06); g.scale(s, s); g.font = '150px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = '#1a1a1a'; g.strokeText(ov.label.text, 0, 0); g.fillStyle = '#ffcf2e'; g.fillText(ov.label.text, 0, 0); g.restore(); }
  if (ov.flash) { g.fillStyle = `rgba(255,255,255,${ov.flash})`; g.fillRect(0, 0, W, H); }
  // caption: one word at a time
  if (inShot && sh && !window.NOCAP) { const w = sh.words.find((x) => t >= x.s - 0.03 && t < x.e + 0.12) || null; if (w) { const k = seg(t, w.s - 0.03, w.s + 0.09); const sc = 0.82 + 0.18 * backOut(k); g.save(); g.translate(W / 2, H * 0.665); g.scale(sc, sc); g.font = '800 84px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = 'rgba(0,0,0,0.9)'; const txt = w.w.replace(/[.,!?…"]+$/g, '').replace(/^"/, ''); g.strokeText(txt, 0, 0); g.fillStyle = '#ffffff'; g.fillText(txt, 0, 0); g.restore(); } }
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
export function renderAt(t) { window.__chars = chars; window.__cam = camera;
  for (const c of Object.values(chars)) { c.root.visible = false; c.body.scale.setScalar(c.s); if (c.hat) c.hat.visible = true; }
  for (const k of ['balloon', 'hat2', 'crack', 'ring']) props[k].visible = false; props.letters.forEach((l) => (l.visible = false)); props.debris.forEach((p) => (p.visible = false));
  setWeather(0); treeWind(t, 0);
  const shots = TIMING.shots; let i = shots.findIndex((s, j) => t < (shots[j + 1] ? shots[j + 1].start : Infinity)); if (i < 0) i = shots.length - 1;
  const sh = shots[i], next = shots[i + 1]; const st = i === 0 ? 0 : sh.start, en = next ? next.start : sh.end + END_CARD;
  // sun is fixed per shot (aimed where the shot's camera looks at its middle) so shadow texels never crawl
  SHOTS[i]((en - st) * 0.5, en - st, { ...sh, start: st }, st + (en - st) * 0.5);
  const tgt = new THREE.Vector3(); camera.getWorldDirection(tgt); tgt.multiplyScalar(8).add(camera.position); tgt.y = 0;
  tgt.x = Math.round(tgt.x); tgt.z = Math.round(tgt.z);
  for (const c of Object.values(chars)) { c.root.visible = false; c.body.scale.setScalar(c.s); if (c.hat) c.hat.visible = true; }
  for (const k of ['balloon', 'hat2', 'crack', 'ring']) props[k].visible = false; props.letters.forEach((l) => (l.visible = false)); props.debris.forEach((p) => (p.visible = false));
  setWeather(0); treeWind(t, 0);
  const ov = SHOTS[i](t - st, en - st, { ...sh, start: st }, t) || {};
  sun.target.position.copy(tgt); sun.position.copy(tgt).add(V(-18, 30, 14));
  for (const c of props.clouds) { c.userData.x0 ??= c.position.x; c.position.x = ((c.userData.x0 + 140 + t * 0.6) % 280) - 140; }
  renderer.render(scene, camera);
  ctx.drawImage(glc, 0, 0, W, H);
  drawOverlay(t, ov, sh, true);
  const lastEnd = shots[shots.length - 1].vo_end ?? shots[shots.length - 1].end; if (t > lastEnd + 0.4) drawEndCard(seg(t, lastEnd + 0.4, lastEnd + 1.0));
  // logo watermark, top-right inside safe zone
  if (!window.NOCAP) ctx.globalAlpha = 0.85, ctx.drawImage(logoImg, W - 60 - 150, 230, 150, 150); ctx.globalAlpha = 1;
}
