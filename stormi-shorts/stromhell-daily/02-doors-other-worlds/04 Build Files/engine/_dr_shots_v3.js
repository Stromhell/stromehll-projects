// "Every door in my house opens onto another world": five doors, real gravity/air numbers, dog Biscuit, neutron-star door. Every frame a pure function of t.
function signTex(text, bg, fg, w = 512, h = 128, fs = 78) { return canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `${fs}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h * 0.53); }); }
const HALL = V(600, 0, 0), MOON = V(1100, 0, 0), MARS = V(1600, 0, 0), TITAN = V(2100, 0, 0), JUP = V(2600, 0, 60);
const DOORX = [-6, -3, 0, 3, 6];
const WORLD_COL = ['#c9ccd4', '#e07a3c', '#e8a040', '#e8c89a', '#cfe6ff'];
let kidC, mum, STAR = 0;
const ADD = (g, m, x, y, z) => add(g, m, x, y, z);

function warnTex() { return canvasTex(256, 256, (g) => { g.fillStyle = '#f5c518'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#111'; for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(i * 40, 0); g.lineTo(i * 40 + 20, 0); g.lineTo(i * 40 + 20 + 60, 60); g.lineTo(i * 40 + 60, 60); g.fill(); g.beginPath(); g.moveTo(i * 40, 196); g.lineTo(i * 40 + 20, 196); g.lineTo(i * 40 + 80, 256); g.lineTo(i * 40 + 60, 256); g.fill(); } g.beginPath(); g.moveTo(128, 74); g.lineTo(178, 168); g.lineTo(78, 168); g.closePath(); g.lineWidth = 10; g.stroke(); g.font = '70px Anton'; g.textAlign = 'center'; g.fillText('!', 128, 150); g.font = '30px Anton'; g.fillText('DANGER', 128, 188); }); }
function frameTex(kind) { return canvasTex(256, 200, (g) => { g.fillStyle = '#f4ead8'; g.fillRect(0, 0, 256, 200); if (kind === 0) { g.fillStyle = '#0b0f1e'; g.fillRect(16, 16, 224, 168); g.fillStyle = '#d8dbe2'; g.beginPath(); g.arc(128, 100, 52, 0, 7); g.fill(); g.fillStyle = '#b8bcc6'; for (const [x, y, r] of [[110, 86, 10], [146, 112, 14], [124, 128, 7]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } } else if (kind === 1) { g.fillStyle = '#1a1a2e'; g.fillRect(16, 16, 224, 168); g.fillStyle = '#e8c08a'; g.beginPath(); g.arc(128, 100, 50, 0, 7); g.fill(); g.strokeStyle = '#d8b880'; g.lineWidth = 10; g.beginPath(); g.ellipse(128, 100, 96, 22, -0.2, 0, 7); g.stroke(); } else { g.fillStyle = '#7fb0d8'; g.fillRect(16, 16, 224, 168); g.fillStyle = '#4a8a4a'; g.fillRect(16, 130, 224, 54); g.fillStyle = '#c98a4a'; g.fillRect(100, 110, 50, 26); } }); }

function makeDoor(col, num, warn) {
  const g = new THREE.Group();
  const fr = P('#f4f0e6', { roughness: 0.5 });
  ADD(g, box(0.16, 3.05, 0.3, fr, 0.03), -0.7, 1.525, 0); ADD(g, box(0.16, 3.05, 0.3, fr, 0.03), 0.7, 1.525, 0); ADD(g, box(1.56, 0.16, 0.3, fr, 0.03), 0, 3.0, 0);
  const glowMat = new THREE.MeshBasicMaterial({ color: '#000000', toneMapped: false }); const glow = ADD(g, new THREE.Mesh(new THREE.PlaneGeometry(1.26, 2.92), glowMat), 0, 1.46, -0.05);
  const hinge = new THREE.Group(); ADD(g, hinge, -0.62, 0, 0.04);
  const pm = P(col, { roughness: 0.42 }); ADD(hinge, box(1.24, 2.9, 0.1, pm, 0.03), 0.62, 1.46, 0);
  for (const y of [0.85, 2.1]) ADD(hinge, box(0.9, 0.9, 0.03, P(col, { roughness: 0.5 }), 0.03), 0.62, y, 0.06);
  ADD(hinge, mesh(new THREE.SphereGeometry(0.07, 14, 10), M('#d8b45a', { metalness: 0.85, roughness: 0.3 })), 1.08, 1.4, 0.1);
  if (num) { const np = ADD(hinge, new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: signTex(String(num), '#1d2230', '#ffd76a', 128, 128, 100) })), 0.62, 2.55, 0.06); np.position.z = 0.08; }
  if (warn) { ADD(hinge, new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshStandardMaterial({ map: warnTex(), roughness: 0.6 })), 0.62, 1.55, 0.085); }
  return { g, hinge, glowMat, glow };
}
function openDoor(d, k) { d.hinge.rotation.y = -k * 1.75; }

function suitUp(k) {
  const white = P('#eef1f5'), org = P('#f07a2a'), grey = P('#9aa2ae', { metalness: 0.3 });
  ADD(k.body, box(0.7, 0.8, 0.32, white, 0.1), 0, 1.3, -0.36); ADD(k.body, box(0.5, 0.2, 0.06, grey, 0.03), 0, 1.5, -0.53);
  ADD(k.body, box(0.42, 0.24, 0.06, grey, 0.03), 0, 1.33, 0.23); for (const [x, c] of [[-0.1, '#ff4040'], [0.02, '#40ff70'], [0.14, '#4aa8ff']]) ADD(k.body, box(0.07, 0.07, 0.03, new THREE.MeshBasicMaterial({ color: c, toneMapped: false }), 0.01), x, 1.36, 0.27);
  ADD(k.body, box(0.86, 0.1, 0.46, org, 0.03), 0, 0.92, 0); for (const L of [k.legL, k.legR]) ADD(L, box(0.42, 0.08, 0.43, org, 0.02), 0, -0.42, 0);
  for (const A of [k.armL, k.armR]) ADD(A, box(0.32, 0.08, 0.38, org, 0.02), 0, -0.36, 0);
  const hel = new THREE.Group(); ADD(k.head, hel, 0, 0.32, 0);
  const glass = new THREE.MeshPhysicalMaterial({ color: '#cfe8ff', roughness: 0.05, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.22, depthWrite: false, envMapIntensity: 1.6 });
  ADD(hel, mesh(new THREE.SphereGeometry(0.6, 32, 22), glass, false), 0, 0.02, 0);
  const ring = ADD(hel, mesh(new THREE.TorusGeometry(0.42, 0.07, 10, 28), grey), 0, -0.4, 0); ring.rotation.x = Math.PI / 2;
  k.helmet = hel;
  // cardboard wings (Titan)
  const card = P('#c8995c', { roughness: 0.85, clearcoat: 0 }); k.wings = [];
  for (const [A, sx] of [[k.armL, -1], [k.armR, 1]]) { const w = new THREE.Group(); ADD(A, w, 0, -0.1, 0); ADD(w, box(0.05, 1.5, 0.75, card, 0.02), 0, -0.8, -0.12); for (let i = 0; i < 3; i++) ADD(w, box(0.06, 0.05, 0.6, P('#8a6a3c'), 0.01), 0, -0.4 - i * 0.4, -0.12); w.visible = false; k.wings.push(w); }
}
function dogSuit(d) {
  const glass = new THREE.MeshPhysicalMaterial({ color: '#cfe8ff', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.22, depthWrite: false, envMapIntensity: 1.6 });
  d.helmet = ADD(d.head, mesh(new THREE.SphereGeometry(0.34, 24, 16), glass, false), 0, 0.02, 0.06);
  ADD(d.root, box(0.54, 0.14, 0.6, P('#f07a2a'), 0.04), 0, 0.72, 0);
  const card = P('#c8995c', { roughness: 0.85, clearcoat: 0 }); d.wings = [];
  for (const sx of [-1, 1]) { const w = new THREE.Group(); ADD(d.root, w, sx * 0.26, 0.62, 0.05); ADD(w, box(0.7, 0.04, 0.42, card, 0.02), sx * 0.36, 0, 0); w.visible = false; d.wings.push(w); }
}

function buildHall() {
  const h = new THREE.Group(); scene.add(h); h.position.copy(HALL); props.hall = h;
  const floor = M('#a8703f', { map: rep(canvasTex(512, 512, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#b07a48', '#a8703f', '#b8845a', '#9e6a3c'][i % 4]; g.fillRect(0, i * 64, 512, 64); g.fillStyle = 'rgba(40,20,8,0.4)'; g.fillRect(0, i * 64, 512, 3); g.fillRect(hash(i) * 500, i * 64, 3, 64); } }), 6, 3), roughness: 0.5 });
  ADD(h, box(22, 0.1, 9, floor, 0), 0, -0.05, 1.5).castShadow = false;
  ADD(h, box(20, 0.02, 1.6, M('#8a2e3a', { roughness: 0.95 }), 0), 0, 0.01, 1.4).castShadow = false;
  ADD(h, box(20, 0.025, 1.3, M('#c8a04a', { roughness: 0.95 }), 0), 0, 0.012, 1.4).castShadow = false;
  const wall = M('#e9dcc2', { map: rep(wallTex('#e9dcc2', 'siding'), 6, 2), roughness: 0.85 });
  ADD(h, box(22, 4.4, 0.2, wall, 0), 0, 2.2, -0.3); ADD(h, box(0.2, 4.4, 9, wall, 0), -10, 2.2, 3.5); ADD(h, box(0.2, 4.4, 9, wall, 0), 10, 2.2, 3.5);
  ADD(h, box(22, 0.2, 9, M('#f6f0e4'), 0), 0, 4.4, 3.5);
  ADD(h, box(22, 0.22, 0.06, P('#ffffff'), 0), 0, 0.11, -0.17); ADD(h, box(22, 0.08, 0.08, P('#ffffff'), 0), 0, 1.0, -0.17);
  props.doors = [];
  const cols = ['#3d6fb0', '#c0492f', '#2f8a6a', '#8a5ab0', '#2b2f38'];
  DOORX.forEach((x, i) => { const d = makeDoor(cols[i], i + 1, i === 4); ADD(h, d.g, x, 0, -0.12); props.doors.push(d); });
  for (const [x, k] of [[-4.5, 0], [-1.5, 1], [1.5, 2], [4.5, 0]]) { ADD(h, box(0.95, 0.78, 0.05, P('#5a3a22'), 0.02), x, 2.6, -0.18); ADD(h, new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.64), new THREE.MeshStandardMaterial({ map: frameTex(k), roughness: 0.6 })), x, 2.6, -0.15); }
  for (const x of [-7.5, -1.5, 4.5]) { ADD(h, mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.12, 20), M('#fff6dc', { emissive: '#ffe2a8', emissiveIntensity: 1.2 })), x, 4.26, 2); const l = new THREE.PointLight('#ffe0b0', 6, 12, 1.6); ADD(h, l, x, 3.9, 2); }
  ADD(h, box(0.8, 1.0, 0.45, P('#7a5236'), 0.04), 8.4, 0.5, 0.2); ADD(h, mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.3, 16), P('#d2693c')), 8.4, 1.15, 0.2);
  for (let i = 0; i < 6; i++) { const l = ADD(h, box(0.07, 0.42, 0.02, P('#3f9a4a'), 0.01), 8.4 + (hash(i) - 0.5) * 0.14, 1.45, 0.2 + (hash(i + 3) - 0.5) * 0.14); l.rotation.set((hash(i + 1) - 0.5) * 0.9, i, (hash(i + 2) - 0.5) * 0.9); }
  ADD(h, box(0.5, 0.06, 0.3, P('#c0392b'), 0.02), -8.4, 0.03, 1.0); // dog bowl mat
  ADD(h, mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.1, 18), P('#c0392b')), -8.4, 0.1, 1.0);
  // neutron glare light behind door 5
  props.nLight = new THREE.PointLight('#bfe0ff', 0, 30, 1.2); ADD(h, props.nLight, 6, 1.6, -0.6);
  props.nLight2 = new THREE.SpotLight('#cfe8ff', 0, 30, 0.7, 0.6, 1); ADD(h, props.nLight2, 6, 1.6, -1.0); props.nLight2.target.position.set(HALL.x + 6, 0, 6); scene.add(props.nLight2.target);
}

function ground(g, col, tex, size = 260) { const m = mesh(new THREE.PlaneGeometry(size, size, 1, 1), M(col, { map: tex || null, roughness: 0.95 }), false); m.rotation.x = -Math.PI / 2; ADD(g, m, 0, 0, 0); return m; }
function speckTex(base, dots, n = 900, s = 1) { return canvasTex(1024, 1024, (g) => { g.fillStyle = base; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < n; i++) { g.fillStyle = dots[i % dots.length]; g.globalAlpha = 0.25 + hash(i + 3) * 0.4; g.beginPath(); g.arc(hash(i) * 1024, hash(i + 1) * 1024, (1 + hash(i + 2) * 7) * s, 0, 7); g.fill(); } g.globalAlpha = 1; }); }
function worldDoor(g, col, num) { const d = makeDoor(col, num, false); ADD(g, d.g, 0, 0, 0); d.glowMat.color.set('#ffd9a0'); openDoor(d, 1); return d; }
function rocks(g, col, n, R, seed, s = 1) { const mats = [P(col, { roughness: 0.9, clearcoat: 0 }), P(new THREE.Color(col).multiplyScalar(0.8), { roughness: 0.9, clearcoat: 0 })]; for (let i = 0; i < n; i++) { const a = hash(i + seed) * 6.28, r = 4 + hash(i + seed + 9) * R; const sz = (0.2 + hash(i + seed + 5) ** 2 * 1.6) * s; const m = ADD(g, mesh(new THREE.DodecahedronGeometry(sz, 0), mats[i % 2]), Math.cos(a) * r, sz * 0.4, Math.sin(a) * r - 6); m.rotation.set(i, i * 2, i * 3); m.scale.y = 0.6; } }
function buildMoon() {
  const g = new THREE.Group(); scene.add(g); g.position.copy(MOON); props.moon = g;
  ground(g, '#9a9da6', rep(speckTex('#9a9da6', ['#6e717a', '#c4c7cf', '#585b63']), 14, 14));
  const cm = P('#83868f', { roughness: 0.95, clearcoat: 0 }); for (let i = 0; i < 26; i++) { const a = hash(i + 50) * 6.28, r = 6 + hash(i + 51) * 70, R = 0.8 + hash(i + 52) * 4; const t = ADD(g, mesh(new THREE.TorusGeometry(R, R * 0.18, 6, 22), cm), Math.cos(a) * r, 0, Math.sin(a) * r - 10); t.rotation.x = Math.PI / 2; t.scale.z = 0.6; const f = ADD(g, mesh(new THREE.CircleGeometry(R, 22), M('#7d8089', { roughness: 1 }), false), t.position.x, 0.01, t.position.z); f.rotation.x = -Math.PI / 2; }
  rocks(g, '#8d9099', 40, 60, 3);
  props.moonDoor = worldDoor(g, '#3d6fb0', 1); props.moonDoor.g.position.set(-3, 0, -1); props.moonDoor.g.rotation.y = 0.35;
  // hoop: pole + backboard + rim at 3.05 m
  const hp = new THREE.Group(); ADD(g, hp, 2.2, 0, -1.2); props.hoop = hp; const rimY = 3.05 / 0.74;
  ADD(hp, box(0.16, rimY + 0.9, 0.16, M('#3a4250', { metalness: 0.6, roughness: 0.4 }), 0.03), 0, (rimY + 0.9) / 2, -0.9);
  ADD(hp, box(1.6, 1.05, 0.06, P('#f6f6f6'), 0.02), 0, rimY + 0.4, -0.6); ADD(hp, box(0.6, 0.45, 0.07, new THREE.MeshBasicMaterial({ color: '#e04a2a' }), 0.0), 0, rimY + 0.3, -0.57).scale.set(1, 1, 0.3);
  const rim = ADD(hp, mesh(new THREE.TorusGeometry(0.31, 0.03, 8, 24), M('#ff5a1a', { metalness: 0.4, roughness: 0.4 })), 0, rimY, -0.2); rim.rotation.x = Math.PI / 2; props.rimY = rimY;
  for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.28; const n = ADD(hp, box(0.02, 0.5, 0.02, M('#ffffff'), 0), Math.cos(a) * 0.27, rimY - 0.25, -0.2 + Math.sin(a) * 0.27); n.rotation.z = Math.cos(a) * 0.15; }
  props.earth = mesh(new THREE.SphereGeometry(9, 32, 24), new THREE.MeshBasicMaterial({ map: canvasTex(512, 256, (q) => { q.fillStyle = '#2a6fd0'; q.fillRect(0, 0, 512, 256); q.fillStyle = '#3f9a4a'; for (let i = 0; i < 18; i++) { q.beginPath(); q.ellipse(hash(i) * 512, 40 + hash(i + 1) * 176, 20 + hash(i + 2) * 50, 12 + hash(i + 3) * 30, hash(i + 4) * 3, 0, 7); q.fill(); } q.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 26; i++) { q.beginPath(); q.ellipse(hash(i + 40) * 512, hash(i + 41) * 256, 30 + hash(i + 42) * 50, 5, 0, 0, 7); q.fill(); } }), fog: false })); scene.add(props.earth);
  props.puff = []; const pm = new THREE.MeshStandardMaterial({ color: '#b8bbc4', roughness: 1, transparent: true, opacity: 0.7 }); for (let i = 0; i < 18; i++) { const m = mesh(new THREE.SphereGeometry(0.12, 8, 6), pm, false); m.visible = false; scene.add(m); props.puff.push(m); }
}
function buildMars() {
  const g = new THREE.Group(); scene.add(g); g.position.copy(MARS); props.mars = g;
  ground(g, '#b8552c', rep(speckTex('#b8552c', ['#8a3a1c', '#d8763c', '#6a2a14'], 1400), 14, 14));
  for (let i = 0; i < 9; i++) { const a = -1.2 + hash(i + 70) * 2.4, r = 70 + hash(i + 71) * 60, h = 6 + hash(i + 72) * 16; const m = ADD(g, mesh(new THREE.ConeGeometry(h * 2.2, h, 7), M('#a24a26', { roughness: 1, flatShading: true }), false), Math.sin(a) * r, h / 2 - 0.5, -Math.cos(a) * r); m.rotation.y = i; }
  rocks(g, '#9a4524', 60, 60, 11);
  props.marsDoor = worldDoor(g, '#c0492f', 2); props.marsDoor.g.position.set(-2.5, 0, -1); props.marsDoor.g.rotation.y = 0.3;
}
function buildTitan() {
  const g = new THREE.Group(); scene.add(g); g.position.copy(TITAN); props.titan = g;
  ground(g, '#6a4a2a', rep(speckTex('#6a4a2a', ['#4a3220', '#8a6a3a', '#3a2818'], 1200), 14, 14));
  const lake = ADD(g, mesh(new THREE.CircleGeometry(30, 40), new THREE.MeshPhysicalMaterial({ color: '#2a1a10', roughness: 0.05, metalness: 0.3, clearcoat: 1 }), false), 14, 0.02, -40); lake.rotation.x = -Math.PI / 2; lake.scale.set(1.6, 1, 1);
  rocks(g, '#5a4028', 40, 50, 21, 1.2);
  props.titanDoor = worldDoor(g, '#2f8a6a', 3); props.titanDoor.g.position.set(-3, 0, 0); props.titanDoor.g.rotation.y = 0.4;
}
function buildJup() {
  const g = new THREE.Group(); scene.add(g); g.position.copy(JUP); props.jup = g;
  const cols = ['#e8d2a8', '#c89a6a', '#f2e4c4', '#a8724a', '#ead8b0'];
  props.jclouds = [];
  for (let L = 0; L < 5; L++) for (let i = 0; i < 26; i++) { const m = new THREE.MeshStandardMaterial({ color: cols[(i + L) % 5], roughness: 1, emissive: cols[(i + L) % 5], emissiveIntensity: 0.15 }); const c = ADD(g, mesh(new THREE.SphereGeometry(1, 12, 8), m, false), (hash(i * 3 + L) - 0.5) * 120, -6 - L * 14 + (hash(i + L * 9) - 0.5) * 4, -10 - hash(i * 7 + L) * 90); c.scale.set(10 + hash(i + 2) * 14, 2.4 + hash(i + 5) * 2, 6 + hash(i + 6) * 6); c.userData.L = L; props.jclouds.push(c); }
  const pl = new THREE.Group(); ADD(g, pl, 0, 0, 0); props.jplat = pl;
  ADD(pl, box(5, 0.25, 3.4, M('#59606a', { metalness: 0.7, roughness: 0.35 }), 0.04), 0, -0.125, 0.5);
  for (const z of [-1.1, 2.1]) { ADD(pl, box(5, 0.08, 0.08, M('#d8b43a', { metalness: 0.6 }), 0.02), 0, 1.0, z); } for (const x of [-2.4, -1.2, 0, 1.2, 2.4]) ADD(pl, box(0.08, 1.0, 0.08, M('#d8b43a', { metalness: 0.6 }), 0.02), x, 0.5, 2.1);
  props.jupDoor = worldDoor(g, '#8a5ab0', 4); props.jupDoor.g.position.set(-1.5, 0, -0.9);
}
function buildNeutron() {
  // the view through door 5: a blinding blue-white star filling the doorway
  const g = new THREE.Group(); scene.add(g); g.position.copy(HALL).add(V(6, 0, -8)); props.nstar = g;
  props.nsMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#dff0ff').multiplyScalar(6), toneMapped: false });
  ADD(g, mesh(new THREE.SphereGeometry(4.5, 40, 28), props.nsMat, false), 0, 1.5, -1);
  g.visible = false;
  // spanner: shows the squash
  props.spoon = new THREE.Group(); scene.add(props.spoon); ADD(props.spoon, box(0.08, 0.04, 0.5, M('#c8ccd4', { metalness: 0.9, roughness: 0.25 }), 0.02), 0, 0, -0.25); ADD(props.spoon, mesh(new THREE.SphereGeometry(0.12, 16, 10), M('#c8ccd4', { metalness: 0.9, roughness: 0.25 })), 0, 0.02, 0.06).scale.set(1, 0.35, 1.3); ADD(props.spoon, mesh(new THREE.SphereGeometry(0.09, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#cfe8ff').multiplyScalar(4), toneMapped: false })), 0, 0.06, 0.06).scale.set(1, 0.5, 1.2); props.spoon.visible = false;
}
function buildExtra() {
  buildHall(); buildMoon(); buildMars(); buildTitan(); buildJup(); buildNeutron();
  props.shards = []; props.rings = []; props.dust = [];
  kidC = makeChar({ noBulb: true, noCounter: true, shirt: '#eef1f5', pants: '#e2e6ec', hair: '#2a1a10' }); suitUp(kidC);
  mum = makeChar({ noBulb: true, noCounter: true, shirt: '#3a8f9a', pants: '#3a3f6a', hair: '#6a3a1a', hairStyle: 'long', dress: true, scale: 1.05 });
  for (const m of [kidC.faceMat, mum.faceMat]) { m.transparent = false; m.alphaTest = 0.5; m.needsUpdate = true; }
}

// ---------- shot helpers ----------
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = (sh.words || []).find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };
function shake(amt, t) { if (amt <= 0) return; const o = V((hash(Math.floor(t * 40)) - 0.5) * amt, (hash(Math.floor(t * 40) + 9) - 0.5) * amt, 0); camera.position.add(o); }
function kid(x, y, z, ry, fc = 'smile', helmet = true) { const k = show(kidC, x, y, z, ry); face(k, fc); k.helmet.visible = helmet; k.wings.forEach((w) => (w.visible = false)); return k; }
function biscuit(x, y, z, ry, helmet = true) { const d = dog; if (!d.helmet) dogSuit(d); d.root.visible = true; d.root.position.set(x, y, z); d.root.rotation.set(0, ry, 0); d.head.rotation.set(0, 0, 0); d.legs.forEach((l) => l.rotation.set(0, 0, 0)); d.tail.rotation.set(0, 0, 0); d.helmet.visible = helmet; d.wings.forEach((w) => (w.visible = false)); return d; }
function look(w) {
  setLook(0, { bloomK: 0.5, expK: 1.0, hemiK: 1.0, envK: 1.2 }); STAR = 0; props.earth.visible = false;
  const sky = (a, b) => { skyMat.uniforms.top.value.set(a); skyMat.uniforms.bot.value.set(b); };
  if (w === 'hall') { props.hall.visible = true; sky('#e9dcc2', '#e9dcc2'); scene.fog.near = 4000; scene.fog.far = 9000; sun.intensity = 0.0; hemi.intensity = 0.9; scene.environmentIntensity = 0.55; fill.intensity = 0.3; }
  if (w === 'moon') { props.moon.visible = true; sky('#000004', '#05060c'); STAR = 1; scene.fog.near = 4000; scene.fog.far = 9000; sun.color.set('#ffffff'); sun.intensity = 4.2; hemi.intensity = 0.12; hemi.color.set('#9aa8c8'); hemi.groundColor.set('#555'); scene.environmentIntensity = 0.25; fill.intensity = 0.05; props.earth.visible = true; }
  if (w === 'mars') { props.mars.visible = true; sky('#c98a5a', '#e8b88a'); scene.fog.color.set('#d89a6a'); scene.fog.near = 30; scene.fog.far = 170; sun.color.set('#ffe6c8'); sun.intensity = 2.6; hemi.color.set('#f0c09a'); hemi.groundColor.set('#6a2a14'); hemi.intensity = 0.55; }
  if (w === 'titan') { props.titan.visible = true; sky('#b8742a', '#e8a04a'); scene.fog.color.set('#d88c3a'); scene.fog.near = 8; scene.fog.far = 70; sun.color.set('#ffb060'); sun.intensity = 1.3; hemi.color.set('#f0a050'); hemi.groundColor.set('#4a2a10'); hemi.intensity = 0.8; scene.environmentIntensity = 0.4; }
  if (w === 'jup') { props.jup.visible = true; sky('#8a5a3a', '#e8c89a'); scene.fog.color.set('#d8b080'); scene.fog.near = 30; scene.fog.far = 140; sun.color.set('#fff0d8'); sun.intensity = 2.4; hemi.color.set('#f4dcb0'); hemi.groundColor.set('#8a5a30'); hemi.intensity = 0.7; }
}
function nGlow(k) { props.nLight.intensity = k * 5; props.nLight2.intensity = k * 6; const d = props.doors[4]; d.glowMat.color.set('#7cc0ff').multiplyScalar(0.3 + k * 2.2); if (k > 0) { bloom.strength = 0.2 + k * 0.3; bloom.threshold = lerp(0.95, 0.88, k); } }
function hallDoors(t, openK = [0, 0, 0, 0, 0]) { props.doors.forEach((d, i) => { openDoor(d, openK[i]); d.glowMat.color.set(WORLD_COL[i]).multiplyScalar(i === 4 ? 0.3 : 1.4); }); }
function moonJump(t0, t1, t) { const k = seg(t, t0, t1); return Math.sin(k * Math.PI) ; }
function puffs(c, t, t0, sc = 1) { const k = seg(t, t0, t0 + 1.6); props.puff.forEach((m, i) => { if (k <= 0 || k >= 1) { m.visible = false; return; } m.visible = true; const a = hash(i) * 6.28, r = (0.3 + hash(i + 1) * 1.4) * eo(k) * sc; m.position.set(c.x + Math.cos(a) * r, 0.1 + Math.sin(k * Math.PI) * (0.3 + hash(i + 2) * 0.6) * sc, c.z + Math.sin(a) * r); m.scale.setScalar(0.6 + k * 1.5); m.material.opacity = 0.7 * (1 - k); }); }
function heavy(k, t, d) { k.legL.rotation.x = -0.5 + Math.sin(t * 2) * 0.15 * d; k.legR.rotation.x = -0.5 - Math.sin(t * 2) * 0.15 * d; k.body.position.y = -0.18; k.body.rotation.x = 0.35; k.armL.rotation.set(0.1, 0, -0.08); k.armR.rotation.set(0.1, 0, 0.08); k.head.rotation.x = 0.35; }
function flyPose(k, t, flap = 1) { const f = Math.sin(t * 9) * 0.35 * flap; k.armL.rotation.set(0, 0, -1.45 + f); k.armR.rotation.set(0, 0, 1.45 - f); k.legL.rotation.x = 0.15 + Math.sin(t * 5) * 0.1; k.legR.rotation.x = 0.15 - Math.sin(t * 5) * 0.1; k.wings.forEach((w) => (w.visible = true)); }
const H0 = HALL;

// 1 Behind door number five, one teaspoon of ground weighs a billion tonnes. And my dog just opened it.
S((t, d, sh) => {
  look('hall'); hallDoors(t, [0, 0, 0, 0, 0]); const tdog = wordT(sh, /dog/i, d * 0.7);
  const op = 0.3 * sm(seg(t, 0.2, 1.4)) + 0.7 * sm(seg(t, tdog - 0.4, tdog + 0.5)); openDoor(props.doors[4], op); nGlow(Math.min(1, op * 2.2));
  if (t < tdog - 0.3) { // teaspoon falls through the floor
    const sp = props.spoon; sp.visible = true; const f = seg(t, 0.2, 1.1); sp.position.set(H0.x + 4.7, lerp(3.2, 0.12, f * f), H0.z + 2.4); sp.rotation.set(0.3, 0.6 + t * 0.4, 0);
    if (f >= 1) { sp.position.y = 0.12 - 0.6 * seg(t, 1.1, 1.3); }
    const k = kid(H0.x + 3.6, 0, H0.z + 2.8, 0.6, f >= 1 ? 'shock' : 'worried', false); idle(k, t); k.head.rotation.y = 0.2; k.head.rotation.x = f < 1 ? -0.3 : 0.3;
    { const db = biscuit(H0.x + 6.9, 0, H0.z + 1.55, -Math.PI / 2 - 0.7, false); db.head.rotation.x = 0.2 + Math.sin(t * 6) * 0.08; db.tail.rotation.y = Math.sin(t * 10) * 0.5; db.legs[0].rotation.x = -0.6 - 0.4 * Math.max(0, Math.sin(t * 5)); }
    const e = seg(t, 0, tdog); cam(V(H0.x + lerp(5.35, 5.55, e), lerp(1.7, 1.8, e), H0.z + lerp(9.6, 9.0, e)), V(H0.x + 5.25, lerp(1.6, 1.1, seg(t, 0.4, 1.2)), H0.z + 1.0), 56);
    const crack = seg(t, 1.1, 1.3);
    const tbn = wordT(sh, /billion/i, d * 0.4); return { big: t < tbn ? { text: 'DOOR 5', sub: 'ONE TEASPOON OF GROUND...', k: seg(t, 0.1, 0.4), col: '#ffd23a' } : { text: '1 TEASPOON', sub: '= 1 BILLION TONNES', k: seg(t, tbn - 0.1, tbn + 0.2), col: '#9fd8ff' }, flash: crack > 0 && crack < 1 ? 0.5 * (1 - crack) : 0 };
  }
  const wk = sm(seg(t, tdog + 0.5, tdog + 1.6)); const dd = biscuit(lerp(H0.x + 6.9, H0.x + 6.05, wk), 0, H0.z + lerp(1.55, 0.55, wk), lerp(-Math.PI / 2 - 0.7, Math.PI, wk), false); dogWalk(dd, t * 0.6); dd.tail.rotation.y = Math.sin(t * 12) * 0.5;
  const k = kid(H0.x + 3.7, 0, H0.z + 3.2, 0.5, 'scream', false); k.armR.rotation.set(-1.5, 0, 0.2); k.armL.rotation.set(-0.4, 0, -0.3); k.legL.rotation.x = 0.4; k.legR.rotation.x = -0.4;
  const e = seg(t, tdog - 0.3, d); cam(V(H0.x + lerp(5.6, 5.7, e), lerp(1.8, 1.6, e), H0.z + lerp(9.2, 8.4, e)), V(H0.x + 5.25, 1.3, H0.z + 1.0), 56);
  return { big: { text: '1 TEASPOON', sub: '= 1 BILLION TONNES', k: 1, col: '#9fd8ff' } };
});
// 2 Every door in my house opens onto another world. Mum's rule: space suit on before every door. My dog Biscuit has one too.
S((t, d, sh) => {
  look('hall'); const tm = wordT(sh, /Mum/i, d * 0.42), tb = wordT(sh, /Biscuit/i, d * 0.78);
  const wave = (i) => sm(seg(t, 0.3 + i * 0.45, 0.9 + i * 0.45)) * (1 - sm(seg(t, tm - 0.6, tm)));
  hallDoors(t, [0, 1, 2, 3, 4].map((i) => (i < 4 ? wave(i) * 0.8 : 0)));
  if (t < tm) { const e = seg(t, 0, tm); const k = kid(H0.x - 6 + 12 * e, 0, H0.z + 2.2, Math.PI / 2, 'grin', false); walk(k, 12 * e * 1.6); const dd = biscuit(H0.x - 7.2 + 12 * e, 0, H0.z + 2.9, Math.PI / 2, false); dogWalk(dd, 12 * e * 1.6);
    cam(V(H0.x - 5 + 11 * e, 1.7, H0.z + 8), V(H0.x - 4.2 + 11 * e, 1.6, H0.z), 52); return null; }
  if (t < tb) { const e = seg(t, tm, tb); const k = kid(H0.x + 1, 0, H0.z + 2.2, -0.35, 'worried', true); idle(k, t);
    const m = show(mum, H0.x - 1.1, 0, H0.z + 2.75, 0.75); face(m, 'determined'); m.armR.rotation.set(-1.6, 0, 0.1); m.armL.rotation.set(0, 0, -0.1);
    const lower = sm(seg(t, tm, tm + 1.0)); k.helmet.position.y = 0.32 + (1 - lower) * 1.1; k.armL.rotation.set(-2.6 * (1 - lower), 0, -0.2); k.armR.rotation.set(-2.6 * (1 - lower), 0, 0.2);
    cam(V(H0.x + 0.5 + lerp(-0.6, 0, e), 2.0, H0.z + 6.4), V(H0.x + 0.4, 1.7, H0.z + 2.3), 40);
    return { label: { text: "MUM'S RULE: SUIT ON", k: seg(t, tm, tm + 0.3), small: true, col: '#ffcf2e' } }; }
  const e = seg(t, tb, d); const dd = biscuit(H0.x + 0.2, 0, H0.z + 2.6, 0.4, true); dd.tail.rotation.y = Math.sin(t * 14) * 0.6; dd.head.rotation.z = Math.sin(t * 3) * 0.15;
  const k = kid(H0.x + 1.6, 0, H0.z + 1.9, -0.3, 'laugh', true); idle(k, t);
  cam(V(H0.x + 0.2 + lerp(0.8, 0.5, e), 0.9, H0.z + 4.8), V(H0.x + 0.2, 0.75, H0.z + 2.6), 36);
  return { label: { text: 'BISCUIT', k: seg(t, tb, tb + 0.3), small: true, col: '#ffcf2e' } };
});
// 3 Door one. The Moon. Gravity is one sixth of Earth's. One jump and I touched the basketball rim.
S((t, d, sh) => {
  look('moon'); const tj = wordT(sh, /jump/i, d * 0.6), tr = wordT(sh, /rim/i, d * 0.9);
  const hp = props.hoop.getWorldPosition(new THREE.Vector3()); const base = V(hp.x, 0, hp.z + 0.75);
  props.earth.position.copy(camera.position).add(V(-60, 70, -260));
  const j0 = tj - 0.2, j1 = j0 + 3.2; const jk = seg(t, j0, j1); const hgt = Math.sin(jk * Math.PI) * 1.75;
  const k = kid(base.x - 1.6 * (1 - seg(t, 0, j0)) , hgt, base.z, Math.PI * 0.85 + 0.0, jk > 0 && jk < 1 ? 'grin' : 'smile', true);
  if (t < j0) { walk(k, t * 1.2, 0.35); k.body.position.y += Math.abs(Math.sin(t * 3)) * 0.25; }
  if (jk > 0 && jk < 1) { k.armR.rotation.set(-3.0, 0, 0.1); k.armL.rotation.set(-0.8, 0, -0.5); k.legL.rotation.x = -0.4; k.legR.rotation.x = 0.3; }
  puffs(base, t, j0); if (t > j1) puffs(base, t, j1);
  const dd = biscuit(base.x - 2.9, Math.max(0, Math.sin(t * 2.4)) * 0.6, base.z + 1.4, 0.6, true); dd.legs.forEach((l, i) => (l.rotation.x = (i % 2 ? 0.5 : -0.5)));
  if (t < j0) { const e = seg(t, 0, j0); cam(V(MOON.x - 6 + e * 1.5, 2.2, MOON.z + 7.5), V(MOON.x + 0.5, 2.2, MOON.z - 1), 46); }
  else { const e = seg(t, j0, d); cam(V(base.x - 4.0 + e * 0.6, 1.6 + hgt * 0.6, base.z + 5.2), V(base.x - 0.3, 2.3 + hgt * 0.5, base.z - 0.4), 44); }
  return { big: t < j0 + 0.4 ? { text: '1/6', sub: "OF EARTH'S GRAVITY", k: seg(t, 0.4, 0.7), col: '#e6e9f0' } : null, label: t > tr - 0.3 ? { text: 'RIM: 3.05 M', k: seg(t, tr - 0.3, tr), small: true, col: '#ff8a2a' } : null, capY: 0.7 };
});
// 4 Door two. Mars. The air is so thin, if I took my helmet off, the spit on my tongue would boil.
S((t, d, sh) => {
  look('mars'); const ta = wordT(sh, /thin/i, d * 0.3), th = wordT(sh, /helmet/i, d * 0.55);
  if (t < th) { const e = seg(t, 0, th); const k = kid(MARS.x - 2 + e * 3.2, 0, MARS.z + 1.0, 1.25, 'grin', true); walk(k, e * 3.2 * 1.5, 0.45); const dd = biscuit(MARS.x - 3 + e * 3.2, 0, MARS.z + 2.0, 1.3, true); dogWalk(dd, e * 4.5);
    cam(V(MARS.x - 3 + e * 3, 1.3, MARS.z + 7.5), V(MARS.x + e * 2, 1.6, MARS.z), 44);
    return { big: { text: '0.6%', sub: "OF EARTH'S AIR PRESSURE", k: seg(t, ta - 0.2, ta + 0.1), col: '#ffb07a' }, capY: 0.7 }; }
  const e = seg(t, th, d); const k = kid(MARS.x + 1.2, 0, MARS.z + 1.0, 0.25, 'shock', true); idle(k, t); k.armR.rotation.set(-2.4, 0, 0.6); k.armL.rotation.set(-2.4, 0, -0.6);
  k.root.updateMatrixWorld(true); const hd = k.head.localToWorld(V(0, 0.3, 0));
  cam(hd.clone().add(V(0.9 + e * 0.2, 0.15, 2.9 - e * 0.5)), hd.clone().add(V(0, -0.15, 0)), 40);
  return { label: { text: 'SPIT BOILS', k: seg(t, th + 0.6, th + 0.9), small: true, col: '#ff5a5a' }, capY: 0.72 };
});
// 5 Door three. Titan, Saturn's biggest moon. Minus one hundred and seventy-nine degrees. But the air is thick, and gravity is weak. So I strapped cardboard wings to my arms, and I flew.
S((t, d, sh) => {
  look('titan'); const tm = wordT(sh, /Minus/i, d * 0.2), tb = wordT(sh, /But/i, d * 0.45), ts = wordT(sh, /strapped/i, d * 0.7), tf = wordT(sh, /flew/i, d * 0.92);
  if (t < tb) { const e = seg(t, 0, tb); const k = kid(TITAN.x - 1, 0, TITAN.z + 1.2, 0.6, t > tm ? 'worried' : 'smile', true); idle(k, t); k.armL.rotation.set(-0.3, 0, -0.5); k.armR.rotation.set(-0.3, 0, 0.5); k.body.position.x = Math.sin(t * 40) * 0.01 * (t > tm ? 1 : 0);
    cam(V(TITAN.x - 1 + lerp(3.5, 2.2, e), lerp(2.6, 1.9, e), TITAN.z + lerp(9, 6, e)), V(TITAN.x - 1, 1.6, TITAN.z + 1.2), 44);
    return { big: t > tm - 0.2 ? { text: '-179°C', sub: 'TITAN, SATURN’S BIGGEST MOON', k: seg(t, tm - 0.2, tm + 0.1), col: '#9fe0ff' } : { text: 'TITAN', sub: 'DOOR 3', k: seg(t, 0.2, 0.5), col: '#ffb060' }, capY: 0.7 }; }
  if (t < tf - 0.4) { const e = seg(t, tb, tf - 0.4); const run = e * 7; const k = kid(TITAN.x - 1 + run, 0, TITAN.z + 1.2, Math.PI / 2, 'determined', true); if (t > ts) { flyPose(k, t, 0.6); walk(k, run * 1.4, 0.6); k.armL.rotation.x = 0; k.armR.rotation.x = 0; } else { walk(k, run * 1.4, 0.5); k.wings.forEach((w) => (w.visible = true)); }
    cam(V(TITAN.x + run - 1.4, 1.7, TITAN.z + 7.5), V(TITAN.x + run - 0.6, 1.5, TITAN.z + 1), 46);
    const tg2 = wordT(sh, /gravity/i, (tb + ts) / 2); return { label: { text: t > ts ? 'CARDBOARD WINGS' : t > tg2 ? 'GRAVITY: 0.14 G' : 'AIR: 1.5x EARTH', k: seg(t, t > ts ? ts : t > tg2 ? tg2 : tb, (t > ts ? ts : t > tg2 ? tg2 : tb) + 0.3), small: true, col: '#ffcf2e' }, capY: 0.7 }; }
  const e = seg(t, tf - 0.4, d); const x0 = TITAN.x + 6 + e * 9; const y = eo(e) * 4.5; const k = kid(x0, y + 0.2, TITAN.z + 1.2, Math.PI / 2, 'laugh', true); k.root.rotation.set(0, Math.PI / 2, 0); k.body.rotation.x = 1.15 * sm(seg(e, 0, 0.4)); flyPose(k, t, 1);
  cam(V(x0 - 2.5, 1.4 + y * 0.7, TITAN.z + 7.5), V(x0 + 0.5, 1.4 + y, TITAN.z + 1), 46);
  return { big: { text: 'I FLEW', sub: 'HUMAN-POWERED FLIGHT', k: seg(t, tf - 0.2, tf + 0.1), col: '#ffcf2e' }, capY: 0.7 };
});
// 6 Biscuit flew too. He did not like it.
S((t, d, sh) => {
  look('titan'); const tn = wordT(sh, /not/i, d * 0.5); const x0 = TITAN.x + 18 + t * 2.4;
  const dd = biscuit(x0, 4.2 + Math.sin(t * 3) * 0.3, TITAN.z + 2.6, Math.PI / 2, true); dd.wings.forEach((w, i) => { w.visible = true; w.rotation.z = (i ? -1 : 1) * Math.sin(t * 16) * 0.5; }); dd.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 18 + i * 1.7) * 0.9)); dd.root.rotation.z = Math.sin(t * 5) * 0.25; dd.head.rotation.x = 0.3 + Math.sin(t * 9) * 0.1;
  const k = kid(x0 + 2.4, 5.0, TITAN.z + 0.8, Math.PI / 2, t > tn ? 'laugh' : 'grin', true); k.body.rotation.x = 1.15; flyPose(k, t, 1);
  if (t < tn) cam(V(x0 + 0.6, 4.9, TITAN.z + 8.0), V(x0 + 0.4, 4.4, TITAN.z + 2.6), 40);
  else cam(V(x0 + 1.2, 5.4, TITAN.z + 8.5), V(x0 + 1.2, 4.6, TITAN.z + 1.6), 42);
  return { label: t > tn ? { text: 'NOT A FAN', k: seg(t, tn, tn + 0.3), col: '#ff5a5a' } : null, capY: 0.72 };
});
// 7 Door four. Jupiter. I weighed two and a half times as much. I could barely lift my legs. And there is no ground. Just clouds, getting hotter all the way down.
S((t, d, sh) => {
  look('jup'); const tw = wordT(sh, /heavier/i, d * 0.2), tg = wordT(sh, /ground/i, d * 0.62), tc = wordT(sh, /clouds/i, d * 0.75);
  props.jclouds.forEach((c, i) => { c.position.x += Math.sin(t * 0.2 + i) * 0.5; });
  if (t < tg - 0.3) { const e = seg(t, 0, tg - 0.3); const tj = wordT(sh, /jump/i, d * 0.4); const k = kid(JUP.x - 0.6 + Math.min(e, 0.5) * 1.4, 0, JUP.z + 0.6, 1.3, t > tj ? 'determined' : 'worried', true); heavy(k, t, 1); k.root.position.x += Math.sin(t * 2) * 0.03; if (t > tj - 0.5) { const c = seg(t, tj - 0.5, tj + 0.1), u = seg(t, tj + 0.1, tj + 0.5); const crouch = Math.sin(c * Math.PI * 0.5) * (1 - u); k.body.position.y = -0.18 - 0.25 * crouch + 0.04 * Math.sin(u * Math.PI); k.armL.rotation.x = -1.2 * Math.sin(u * Math.PI); k.armR.rotation.x = -1.2 * Math.sin(u * Math.PI); if (u >= 1) face(k, 'sad'); }
    const dd = biscuit(JUP.x - 1.4, 0, JUP.z + 1.3, 1.0, true); dd.root.scale.set(1.15, 0.62, 1.1); dd.legs.forEach((l, i) => (l.rotation.z = (i % 2 ? 0.9 : -0.9))); dd.head.rotation.x = 0.3;
    cam(V(JUP.x + lerp(1.5, 0.8, e), lerp(1.4, 1.1, e), JUP.z + lerp(7, 5.5, e)), V(JUP.x + e * 0.6, 1.0, JUP.z + 0.6), 44);
    return { big: t < tj + 0.6 ? { text: '2.5x', sub: 'MY WEIGHT ON JUPITER', k: seg(t, tw - 0.1, tw + 0.2), col: '#ffcf8a' } : { text: 'JUMP: 0 CM', sub: '', k: seg(t, tj + 0.6, tj + 0.9), col: '#ff5a5a' }, capY: 0.72 }; }
  // camera dives below the platform into clouds that turn hot
  const e = seg(t, tg - 0.3, d); const k = kid(JUP.x + 0.8, 0, JUP.z + 0.6, 1.3, 'worried', true); heavy(k, t, 0.3); biscuit(JUP.x - 1.4, 0, JUP.z + 1.3, 1.0, true);
  const dy = -eio(e) * 46; cam(V(JUP.x + 3, 1.0 + dy, JUP.z + 12 - e * 4), V(JUP.x, -3 + dy - 8 * e, JUP.z - 20), 50);
  const hot = seg(t, tc, d); scene.fog.color.set('#d8b080').lerp(new THREE.Color('#c0401a'), hot); skyMat.uniforms.bot.value.set('#e8c89a').lerp(new THREE.Color('#d04a1a'), hot); props.jclouds.forEach((c) => { if (c.userData.L >= 2) c.material.emissive.set('#ff5a1a'), (c.material.emissiveIntensity = 0.15 + hot * 0.9 * (c.userData.L / 4)); });
  return { label: { text: hot > 0 ? 'HOTTER ALL THE WAY DOWN' : 'NO GROUND', k: seg(t, hot > 0 ? tc : tg - 0.2, (hot > 0 ? tc : tg - 0.2) + 0.3), small: true, col: hot > 0 ? '#ff5a1a' : '#ffffff' }, tint: hot > 0 ? `rgba(200,40,0,${0.18 * hot})` : null, capY: 0.72 };
});
// 8 Door five has a warning sign. A neutron star. A teaspoon of it weighs more than every human on Earth. Get anywhere near it, and I'd be squashed thinner than an atom.
S((t, d, sh) => {
  look('hall'); hallDoors(t); const tn = wordT(sh, /neutron/i, d * 0.18), tt = wordT(sh, /teaspoon/i, d * 0.32), th = wordT(sh, /human/i, d * 0.5), tg = wordT(sh, /near/i, d * 0.68), ta = wordT(sh, /atom/i, d * 0.94);
  const D5 = props.doors[4]; const op = sm(seg(t, tn - 0.5, tn + 0.3)) * 0.8; openDoor(D5, op); nGlow(op * (t > tg ? 0.7 : 1.2)); props.nstar.visible = op > 0.01;
  if (t < tn - 0.4) { const e = seg(t, 0, tn - 0.4); const k = kid(H0.x + 4.4, 0, H0.z + 2.2, -0.5, 'worried', true); idle(k, t); cam(V(H0.x + 6 + lerp(0.6, 0.2, e), 1.8, H0.z + lerp(3.6, 2.8, e)), V(H0.x + 6.15, 1.6, H0.z), 40); return { label: { text: 'DOOR 5', k: seg(t, 0.2, 0.5), col: '#ffcf2e' }, capY: 0.72 }; }
  if (t < tt - 0.2) { const e = seg(t, tn - 0.4, tt); const k = kid(H0.x + 5.3, 0, H0.z + 1.9, Math.PI, 'shock', true); idle(k, t); cam(V(H0.x + 7.6 - e * 0.3, 2.0, H0.z + 5.4 - e * 0.6), V(H0.x + 5.8, 1.4, H0.z - 0.4), 42); return { big: { text: 'NEUTRON STAR', sub: 'BEHIND DOOR 5', k: seg(t, tn, tn + 0.3), col: '#cfe8ff' }, capY: 0.72 }; }
  if (t < tg - 0.2) { // a teaspoon of it on a scale: needle spins, crowd of people on the other pan
    const sp = props.spoon; sp.visible = true; sp.position.set(H0.x + 5.0, 1.25 + Math.sin(t * 2) * 0.03, H0.z + 2.4); sp.rotation.set(0.25, 0.7 + t * 0.3, 0); sp.scale.setScalar(1.3);
    const k = kid(H0.x + 3.7, 0, H0.z + 1.7, 0.7, 'shock', true); k.armR.rotation.set(-1.25, 0, 0.35); k.root.updateMatrixWorld(true);
    const e = seg(t, tt - 0.2, tg); cam(V(H0.x + 5.4 + e * 0.3, 1.7, H0.z + 6.6 - e * 0.5), V(H0.x + 4.8, 1.3, H0.z + 2.3), 40);
    return { big: t > th - 0.2 ? { text: '1 TEASPOON', sub: 'HEAVIER THAN ALL 8 BILLION OF US', k: seg(t, th - 0.2, th + 0.1), col: '#9fd8ff' } : { text: '1 TEASPOON', sub: '= 1 BILLION TONNES', k: seg(t, tt - 0.2, tt + 0.1), col: '#9fd8ff' }, capY: 0.72 }; }
  // get anywhere near it: squashed flat (imagined), clear view, no glare
  const e = seg(t, tg - 0.2, d); const k = kid(H0.x + 5.0, 0, H0.z + 2.4, 0.2, 'scream', true); k.armL.rotation.set(-0.3, 0, -1.2); k.armR.rotation.set(-0.3, 0, 1.2);
  const sq = sm(seg(t, tg + 0.3, tg + 0.7)); const sq2 = sm(seg(t, ta - 0.2, ta + 0.2)); const w = 1 + sq * 0.3 + sq2 * 0.2; k.body.scale.set(k.s * w, k.s * lerp(1, lerp(0.3, 0.07, sq2), sq), k.s * w);
  cam(V(H0.x + 5.1 + e * 0.2, lerp(1.6, 1.1, sq), H0.z + 6.6 - e * 0.4 - sq * 0.8), V(H0.x + 5.0, lerp(1.4, 0.3, sq), H0.z + 2.4), 40); shake(0.08 * (sq > 0 && sq < 1 ? 1 : 0), t);
  return { label: sq > 0.5 ? { text: 'THINNER THAN AN ATOM', k: seg(t, tg + 0.6, tg + 0.9), small: true, col: '#9fd8ff' } : { text: 'GRAVITY: 100 BILLION G', k: seg(t, tg - 0.2, tg + 0.1), small: true, col: '#ffffff' }, flash: sq > 0 && sq < 0.3 ? 0.3 : 0, capY: 0.72 };
});
// 9 I shut the door. Then I heard it click open behind me. Biscuit!
S((t, d, sh) => {
  look('hall'); hallDoors(t); const tc = wordT(sh, /click/i, d * 0.5), tb = wordT(sh, /Biscuit/i, d * 0.85);
  const D5 = props.doors[4];
  if (t < tc - 0.2) { const sh2 = sm(seg(t, 0, 0.6)); openDoor(D5, 0.35 * (1 - sh2)); nGlow(0.8 * (1 - sh2)); const e = seg(t, 0.6, tc - 0.2); const k = kid(H0.x + 5.2 - e * 3.0, 0, H0.z + 1.6 + e * 1.0, e > 0 ? -2.2 : -0.2, 'smile', true); if (e > 0) walk(k, e * 3.4 * 1.5, 0.4); else { k.armR.rotation.set(-1.4, 0, 0.1); }
    cam(V(H0.x + 2.0, 1.8, H0.z + 7.0), V(H0.x + 4.2, 1.4, H0.z + 1.2), 44); return { flash: t > 0.55 && t < 0.7 ? 0.15 : 0 }; }
  const op = sm(seg(t, tc - 0.2, tc + 0.4)); openDoor(D5, op); nGlow(op);
  const turn = sm(seg(t, tc + 0.2, tc + 0.7)); const k = kid(H0.x + 2.2, 0, H0.z + 2.6, lerp(-2.2, -0.9, turn), t > tb ? 'scream' : 'shock', true); if (t > tb) { k.armR.rotation.set(-1.6, 0, 0.1); }
  const dd = biscuit(H0.x + lerp(6.7, 5.95, sm(seg(t, tc + 0.45, tc + 1.2))), 0, H0.z + lerp(1.5, 0.45, seg(t, tc + 0.45, d)), Math.PI + 0.5 * (1 - sm(seg(t, tc + 0.45, tc + 1.2))), true); dogWalk(dd, t * 1.2); dd.tail.rotation.y = Math.sin(t * 12) * 0.5;
  if (t < tb) cam(V(H0.x + 0.6, 1.9, H0.z + 6.0), V(H0.x + 4.0, 1.4, H0.z + 1.4), 46); else { const e = seg(t, tb, d); cam(V(H0.x + 3.0 + e * 0.5, 1.2, H0.z + 5.0 - e * 0.6), V(H0.x + 5.8, 0.7, H0.z + 0.8), 40); }
  return { label: t > tc ? { text: t > tb ? 'BISCUIT!' : 'CLICK', k: seg(t, t > tb ? tb : tc, (t > tb ? tb : tc) + 0.25), col: t > tb ? '#ff5a5a' : '#ffffff' } : null };
});
// 10 Which door would you open first?  (Kid has grabbed Biscuit; door 5 swings shut; question card)
S((t, d, sh) => {
  look('hall'); const sh2 = sm(seg(t, 0.2, 1.0)); hallDoors(t, [0.6, 0.6, 0.6, 0.6, 0.5 * (1 - sh2)]); nGlow(0.8 * (1 - sh2));
  const k = kid(H0.x + 4.6, 0, H0.z + 2.0, -0.6, 'laugh', true); k.legL.rotation.x = -0.9; k.legR.rotation.x = 0.4; k.body.position.y = -0.25; k.armL.rotation.set(-1.0, 0, -0.1); k.armR.rotation.set(-1.0, 0, 0.1);
  const dd = biscuit(H0.x + 3.25, 0, H0.z + 3.0, -0.6, true); dd.tail.rotation.y = Math.sin(t * 14) * 0.6;
  const e = seg(t, 0, d); cam(V(H0.x + lerp(3.4, 3.0, e), lerp(1.9, 2.2, e), H0.z + lerp(8.0, 9.0, e)), V(H0.x + 4.0, 1.2, H0.z + 1.6), 48);
  const ve = (sh.vo_end ?? sh.end) - sh.start;
  return t < ve + 0.5 ? { q: { a: 'WHICH DOOR', b: 'WOULD YOU OPEN?', k: seg(t, 0.3, 0.6) } } : null;
});
