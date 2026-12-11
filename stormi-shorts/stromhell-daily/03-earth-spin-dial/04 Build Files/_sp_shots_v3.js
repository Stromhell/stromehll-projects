// "My Brother Made Earth Spin 17x Faster": Grandad's globe spins the real Earth. Day length 24 h -> 1.4 h, real spin physics. Every frame a pure function of t.
function signTex(text, bg, fg) { return canvasTex(512, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.fillStyle = fg; g.font = '78px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68); }); }
const U = (m) => m / 0.74; // metres -> scene units (kid 1.7 m = 2.3 u)
const G0 = V(600, 0, 0), SP0 = V(-600, 0, 0);
let kidC, broC, granC, cat;
const texCache = {};
const tcache = (k, f) => texCache[k] || (texCache[k] = f());
function earthTex() {
  return canvasTex(1024, 512, (g) => {
    g.fillStyle = '#1f6fc4'; g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.03 + hash(i) * 0.04})`; g.fillRect(hash(i + 3) * 1024, hash(i + 5) * 512, 60, 8); }
    const land = ['#4f9a3a', '#5aa845', '#8a7a3a', '#3f8a34'];
    // blocky continents (pixel-art style)
    const blobs = [[180, 150, 9, 7], [230, 300, 5, 9], [480, 140, 8, 5], [520, 270, 6, 9], [700, 150, 13, 7], [830, 330, 5, 4], [600, 450, 20, 2], [80, 470, 30, 2]];
    blobs.forEach(([cx, cy, w, h], b) => { for (let x = -w; x <= w; x++) for (let y = -h; y <= h; y++) { if ((x * x) / (w * w) + (y * y) / (h * h) > 1 + (hash(b * 97 + x * 13 + y) - 0.5) * 0.6) continue; g.fillStyle = land[(b + x + y + 40) % 4]; g.fillRect(cx + x * 16, cy + y * 16, 16, 16); } });
    g.fillStyle = '#f4f8ff'; g.fillRect(0, 0, 1024, 26); g.fillRect(0, 490, 1024, 22);
  });
}
function makeGlobe() {
  const gl = new THREE.Group(); scene.add(gl);
  const wood = P('#7a4a26', { roughness: 0.5 }), brass = M('#c8a25a', { metalness: 0.85, roughness: 0.28 });
  add(gl, mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.16, 32), wood), 0, 0.08, 0);
  add(gl, mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.5, 16), brass), 0, 0.4, 0);
  const tilt = new THREE.Group(); add(gl, tilt, 0, 1.12, 0); tilt.rotation.z = 0.41;
  const ring = add(tilt, mesh(new THREE.TorusGeometry(0.62, 0.025, 8, 48, Math.PI * 1.25), brass), 0, 0, 0); ring.rotation.z = -Math.PI * 0.62;
  const ball = new THREE.Group(); add(tilt, ball, 0, 0, 0);
  add(ball, mesh(new THREE.SphereGeometry(0.56, 48, 32), P('#ffffff', { map: earthTex(), roughness: 0.35, clearcoat: 0.6 })), 0, 0, 0);
  add(ball, mesh(new THREE.TorusGeometry(0.565, 0.012, 6, 64), new THREE.MeshBasicMaterial({ color: '#ff3b3b' })), 0, 0, 0).rotation.x = Math.PI / 2;
  add(tilt, mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.36, 8), brass), 0, 0, 0);
  const blurM = new THREE.MeshBasicMaterial({ color: '#4f9a8a', transparent: true, opacity: 0, depthWrite: false }); add(tilt, new THREE.Mesh(new THREE.SphereGeometry(0.585, 32, 20), blurM), 0, 0, 0);
  const disp = new THREE.MeshBasicMaterial({ map: signTex('24 h', '#08130c', '#5cff9a'), toneMapped: false });
  const dbox = add(gl, box(0.5, 0.2, 0.06, P('#1d2026'), 0.02), 0, 0.12, 0.47);
  add(gl, new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.13), disp), 0, 0.12, 0.505);
  gl.scale.setScalar(0.72); gl.visible = false; return { root: gl, ball, tilt, disp, blurM };
}
function globeAt(p, ry, spin, hrs, col = '#5cff9a', blur = 0) { const g = props.globe; g.blurM.opacity = 0.6 * clamp(blur); g.root.visible = true; g.root.position.copy(p); g.root.rotation.y = ry; g.ball.rotation.y = spin; g.disp.map = tcache('d' + hrs + col, () => signTex(hrs, '#08130c', col)); return g; }
function picket(len, mat) { const f = new THREE.Group(); for (let x = -len / 2; x <= len / 2; x += 0.42) add(f, box(0.24, 1.35, 0.08, mat, 0.03), x, 0.67, 0); add(f, box(len, 0.12, 0.06, mat, 0.02), 0, 0.4, -0.06); add(f, box(len, 0.12, 0.06, mat, 0.02), 0, 1.05, -0.06); return f; }
function palm(p, h = 7) { const g = new THREE.Group(); g.position.copy(p); scene.add(g); const tr = P('#8a6a42', { roughness: 0.8 }), lf = M('#3f9a3a', { roughness: 0.8 }); for (let i = 0; i < 8; i++) add(g, box(0.5 - i * 0.02, h / 8, 0.5 - i * 0.02, i % 2 ? tr : P('#7a5a36'), 0.06), Math.sin(i * 0.25) * 0.4, h / 16 + i * h / 8, 0); for (let i = 0; i < 7; i++) { const l = add(g, box(0.5, 0.08, 3.2, lf, 0.03), Math.sin(1.75) * 0.4, h + 0.1, 0); l.rotation.order = 'YXZ'; l.rotation.y = i * 0.9; l.rotation.x = 0.45; l.translateZ(1.4); } return g; }
function buildGarden() {
  const gd = new THREE.Group(); gd.position.copy(G0); scene.add(gd); props.garden = gd;
  const lawnT = canvasTex(512, 512, (g) => { g.fillStyle = '#5ca848'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; g.fillRect(0, i * 32, 512, 32); } for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(30,80,20,${hash(i) * 0.3})`; g.fillRect(hash(i + 1) * 512, hash(i + 2) * 512, 3, 6); } });
  add(gd, box(90, 0.1, 90, M('#ffffff', { map: rep(lawnT, 18, 18), roughness: 0.95 }), 0), 0, -0.05, 0);
  // house back wall
  const wall = M('#ffffff', { map: rep(wallTex('#f2d6a8', 'siding'), 4, 2) });
  add(gd, box(18, 7, 8, wall, 0.08), -4, 3.5, -16); add(gd, box(19, 0.5, 8.6, M('#f6efe2'), 0.06), -4, 7.2, -16);
  const roof = add(gd, box(19.4, 0.4, 6, P('#b8483a'), 0.05), -4, 8.6, -14.6); roof.rotation.x = -0.5;
  for (const x of [-10, -6, 2]) { add(gd, box(2, 2.2, 0.1, M('#ffffff'), 0.02), x, 3.6, -11.95); add(gd, box(1.7, 1.9, 0.12, M('#9fc8dd', { roughness: 0.05, metalness: 0.2 }), 0.02), x, 3.6, -11.9); }
  add(gd, box(2.2, 3.4, 0.14, P('#3a6a9a'), 0.03), -2, 1.7, -11.92);
  add(gd, box(6, 0.3, 3, M('#cfc9be'), 0.04), -2, 0.15, -10.4); // patio
  // shed (open front, faces +z) at x 8, z -5
  const sh = new THREE.Group(); add(gd, sh, 9, 0, -5); props.shed = sh;
  const plank = M('#ffffff', { map: rep(wallTex('#8a5a3a', 'siding'), 2, 1.4) });
  add(sh, box(5, 3.6, 0.15, plank, 0.03), 0, 1.8, -2); add(sh, box(0.15, 3.6, 4, plank, 0.03), -2.5, 1.8, 0); add(sh, box(0.15, 3.6, 4, plank, 0.03), 2.5, 1.8, 0);
  add(sh, box(5.6, 0.25, 4.8, P('#3d4a3a'), 0.04), 0, 3.75, 0.1).rotation.x = 0.12;
  add(sh, box(5, 0.1, 4, M('#6a4a30'), 0), 0, 0.05, 0);
  add(sh, box(3.4, 0.14, 1.2, P('#9a6a40', { roughness: 0.6 }), 0.03), 0.4, 1.35, -1.25); // workbench
  for (const [x, z] of [[-1.2, -1.75], [2, -1.75], [-1.2, -0.75], [2, -0.75]]) add(sh, box(0.12, 1.3, 0.12, P('#7a5232'), 0.02), x, 0.65, z);
  for (let i = 0; i < 6; i++) add(sh, box(0.08, 0.6 + hash(i) * 0.5, 0.04, M(['#c0392b', '#2f6fb0', '#888', '#e0a030'][i % 4], { metalness: 0.4 }), 0.01), -1.8 + i * 0.5, 2.6, -1.9); // tools on wall
  add(sh, box(4.4, 0.08, 0.5, P('#7a5232'), 0.02), 0, 2.15, -1.75);
  props.benchTop = V(G0.x + 9.4, 1.42, G0.z - 6.25);
  // fence along the front, gap-free, z = +8
  props.fence = add(gd, picket(22, P('#f4f2ec', { roughness: 0.6 })), 7, 0, 5); props.fence.rotation.y = Math.PI / 2;
  // pond
  add(gd, mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.18, 40), M('#9a948a', { roughness: 0.9 })), -6, 0.03, 2);
  props.pondW = add(gd, mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.2, 40), new THREE.MeshPhysicalMaterial({ color: '#2f86c8', roughness: 0.08, clearcoat: 1 })), -6, 0.06, 2);
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; add(gd, box(0.6, 0.35, 0.5, M('#8e8a82', { roughness: 0.9 }), 0.12), -6 + Math.cos(a) * 2.6, 0.18, 2 + Math.sin(a) * 2.6).rotation.y = a; }
  // flower beds + bushes
  for (let i = 0; i < 14; i++) { const x = -12 + i * 1.8; add(gd, mesh(new THREE.SphereGeometry(0.6, 10, 8), M('#3c8a3a', { roughness: 0.9, flatShading: true })), x, 0.45, -10.2).scale.set(1, 0.8, 1); add(gd, box(0.22, 0.22, 0.22, P(['#ff5a7a', '#ffd23a', '#ff8a2a', '#c86aff'][i % 4]), 0.06), x + 0.2, 0.95, -9.8); }
  // washing line, ball, bike
  add(gd, box(0.1, 2.6, 0.1, M('#888', { metalness: 0.5 }), 0.02), -12, 1.3, -3); add(gd, box(0.1, 2.6, 0.1, M('#888', { metalness: 0.5 }), 0.02), -12, 1.3, 4);
  add(gd, box(0.03, 0.03, 7, M('#ddd'), 0), -12, 2.5, 0.5); for (let i = 0; i < 4; i++) add(gd, box(0.05, 0.8, 0.7, P(['#ff6a6a', '#6ab0ff', '#ffe06a', '#ffffff'][i]), 0.02), -12, 2.05, -1.8 + i * 1.5);
  props.ball = add(gd, mesh(new THREE.SphereGeometry(0.3, 20, 14), P('#ff3b3b')), 3, 0.3, 4);
  props.pondBlob = mesh(new THREE.SphereGeometry(1, 32, 24), new THREE.MeshPhysicalMaterial({ color: '#3a98d8', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.82 })); scene.add(props.pondBlob); props.pondBlob.visible = false;
  props.fish = box(0.4, 0.18, 0.12, P('#ff8a2a'), 0.06); scene.add(props.fish); props.fish.visible = false;
  // palms + beach + sea beyond the fence
  for (const [x, z] of [[-16, -6], [-15, 6], [15, 4], [16, -9], [-20, 14], [20, 15], [6, 22], [-8, 24]]) palm(V(G0.x + x, 0, G0.z + z), 6 + hash(x) * 3);
  add(gd, box(200, 0.12, 30, M('#e8d39a', { roughness: 0.95 }), 0), 0, -0.02, 34);
  props.gSea = add(gd, box(400, 0.2, 200, new THREE.MeshPhysicalMaterial({ color: '#2a8ad0', roughness: 0.15, clearcoat: 0.8 }), 0), 0, -0.2, 145);
  // locked box (end)
  const lb = new THREE.Group(); scene.add(lb); props.lockbox = lb; lb.visible = false;
  add(lb, box(1.5, 1.1, 1.3, P('#7a4a26', { roughness: 0.55 }), 0.05), 0, 0.55, 0); for (const y of [0.25, 0.85]) add(lb, box(1.54, 0.08, 1.34, M('#3a3a40', { metalness: 0.7 }), 0.01), 0, y, 0);
  add(lb, mesh(new THREE.TorusGeometry(0.14, 0.04, 8, 20, Math.PI), M('#b0b4ba', { metalness: 0.9, roughness: 0.25 })), 0, 0.82, 0.7);
  add(lb, box(0.34, 0.3, 0.12, M('#d8b45a', { metalness: 0.85, roughness: 0.3 }), 0.03), 0, 0.66, 0.72);
  // weighing scale
  const sc = new THREE.Group(); scene.add(sc); props.scale = sc; sc.visible = false;
  add(sc, box(0.9, 0.12, 0.9, P('#f4f6f8'), 0.05), 0, 0.06, 0); props.scaleDisp = new THREE.MeshBasicMaterial({ map: signTex('-0%', '#08130c', '#5cff9a'), toneMapped: false });
  add(sc, new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.11), props.scaleDisp), 0, 0.125, 0.3).rotation.x = -Math.PI / 2;
}
function buildSpace() {
  const s = new THREE.Group(); s.position.copy(SP0); scene.add(s); props.space = s; s.visible = false;
  props.earth = add(s, mesh(new THREE.SphereGeometry(20, 96, 64), P('#ffffff', { map: earthTex(), roughness: 0.6, clearcoat: 0.3 }), false), 0, 0, 0);
  props.earth.rotation.z = 0.0;
  add(props.earth, mesh(new THREE.TorusGeometry(20.08, 0.12, 6, 160), new THREE.MeshBasicMaterial({ color: '#ff3b3b', toneMapped: false }), false), 0, 0, 0).rotation.x = Math.PI / 2;
  props.marker = add(props.earth, mesh(new THREE.SphereGeometry(0.7, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffcf2e', toneMapped: false }), false), 20.3, 0, 0);
  add(s, mesh(new THREE.SphereGeometry(21.2, 64, 48), new THREE.MeshBasicMaterial({ color: '#7fc4ff', transparent: true, opacity: 0.16, side: THREE.BackSide, depthWrite: false }), false), 0, 0, 0);
  const sg = new THREE.BufferGeometry(); const a = []; for (let i = 0; i < 1400; i++) { const th = hash(i * 3) * 6.28, ph = Math.acos(2 * hash(i * 5 + 1) - 1); a.push(Math.sin(ph) * Math.cos(th) * 300, Math.cos(ph) * 300, Math.sin(ph) * Math.sin(th) * 300); }
  sg.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); props.sstars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 1.4, sizeAttenuation: false, fog: false })); scene.add(props.sstars); props.sstars.visible = false;
  props.flyers = []; for (let i = 0; i < 10; i++) { const b = box(1.2, 1.2, 1.2, P(['#e8907a', '#86c4e0', '#f2d06b', '#a8d58c', '#d9a5e0'][i % 5]), 0.1); scene.add(b); b.visible = false; props.flyers.push(b); }
}
function buildExtra() {
  buildGarden(); buildSpace();
  props.globe = makeGlobe();
  props.sunBall = mesh(new THREE.SphereGeometry(18, 24, 16), new THREE.MeshBasicMaterial({ color: '#fffbe8', toneMapped: false, fog: false }), false); scene.add(props.sunBall); props.sunBall.add(new THREE.Mesh(new THREE.SphereGeometry(34, 24, 16), new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }))); props.sunBall.add(new THREE.Mesh(new THREE.SphereGeometry(60, 24, 16), new THREE.MeshBasicMaterial({ color: '#ffcf7a', transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })));
  props.streetWater = mesh(new THREE.BoxGeometry(240, 1, 30), new THREE.MeshPhysicalMaterial({ color: '#2f86c8', roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.88 }), false); props.streetWater.receiveShadow = true; scene.add(props.streetWater); props.streetWater.visible = false;
  cat = makeCat();
  kidC = makeChar({ noBulb: true, noCounter: true, shirt: '#f2b62e', pants: '#2b4a8a', hair: '#2a1a10', hairStyle: 'spiky' });
  broC = makeChar({ noBulb: true, noCounter: true, shirt: '#3aa05a', pants: '#3a3f6a', hair: '#5a2e18', hairStyle: 'spiky', scale: 0.72 });
  granC = makeChar({ noBulb: true, noCounter: true, shirt: '#8a6aa8', pants: '#4a4a52', hair: '#e2e2e2', skin: '#e8b890', scale: 1.04 });
  for (const m of [kidC.faceMat, broC.faceMat, granC.faceMat, cat.faceMat]) { m.transparent = false; m.alphaTest = 0.5; m.needsUpdate = true; }
}

// ---------- helpers ----------
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = (sh.words || []).find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };
function shake(amt, t) { if (amt <= 0) return; const o = V((hash(Math.floor(t * 40)) - 0.5) * amt, (hash(Math.floor(t * 40) + 9) - 0.5) * amt, 0); camera.position.add(o); }
let SUNA = null; // sun angle: 0 east horizon, PI/2 overhead, PI west horizon, >PI night
const gp = (x, y, z) => V(G0.x + x, y, G0.z + z);
// garden look at a given sun angle (fast days): sky, light, shadows sweep
function garden(a) {
  props.garden.visible = true; a = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); SUNA = a;
  const el = Math.sin(a), day = sm(clamp((el + 0.12) / 0.4)), low = 1 - clamp(Math.abs(el) / 0.35);
  setLook(Math.min(0.55, 1 - day), { sunK: 0.35 + 0.65 * day, lamps: 0, windows: 1 - day });
  if (day > 0.02) { skyMat.uniforms.bot.value.lerp(new THREE.Color('#ff9a5a'), low * day * 0.8); scene.fog.color.lerp(new THREE.Color('#f0a070'), low * day * 0.5); sun.color.lerp(new THREE.Color('#ff9a50'), low * 0.8); }
  scene.fog.near = 90; scene.fog.far = 420;
  const dir = V(Math.cos(a), Math.max(-0.3, el), -0.32).normalize();
  props.sunBall.visible = el > -0.1; props.sunBall.position.copy(camera.position).add(dir.clone().multiplyScalar(520));
  return { day, dir };
}
function space() { props.space.visible = true; props.sstars.visible = true; setLook(1, { lamps: 0, windows: 0 }); skyMat.uniforms.top.value.set('#02030a'); skyMat.uniforms.bot.value.set('#050814'); scene.fog.near = 5000; scene.fog.far = 9000; sun.intensity = 3.2; sun.color.set('#fff2dc'); hemi.intensity = 0.12; scene.environmentIntensity = 0.15; bloom.strength = 0.5; bloom.threshold = 0.8; SUNA = 'space'; }
const kid = (x, y, z, ry, fc = 'shock') => { const k = show(kidC, x, y, z, ry); face(k, fc); return k; };
const bro = (x, y, z, ry, fc = 'grin') => { const k = show(broC, x, y, z, ry); face(k, fc); return k; };
const gran = (x, y, z, ry, fc = 'shock') => { const k = show(granC, x, y, z, ry); face(k, fc); k.beard.visible = true; return k; };
function flail(k, t, a = 1) { k.armL.rotation.set(-2.2 + Math.sin(t * 13) * 0.6 * a, 0, -0.6); k.armR.rotation.set(-2.2 + Math.sin(t * 13 + 2) * 0.6 * a, 0, 0.6); k.legL.rotation.x = Math.sin(t * 11) * 0.5 * a; k.legR.rotation.x = -Math.sin(t * 11) * 0.5 * a; }
function floaty(k, t, a = 1) { k.armL.rotation.set(-0.4 + Math.sin(t * 1.7) * 0.5 * a, 0, -1.1); k.armR.rotation.set(-0.4 + Math.sin(t * 1.9 + 1) * 0.5 * a, 0, 1.1); k.legL.rotation.x = 0.4 + Math.sin(t * 1.3) * 0.3 * a; k.legR.rotation.x = -0.2 + Math.sin(t * 1.5 + 2) * 0.3 * a; }
function catAt(F, p, ry) { cat.root.visible = true; cat.root.scale.setScalar(F); cat.root.position.copy(p); cat.root.rotation.set(0, ry, 0); return cat; }
// globe sits on the workbench; the little brother stands on a crate in front of it
const GL = () => props.benchTop.clone();
function shedScene(t, hrs, spin, fcB = 'grin', col, blur = 0) {
  const g = globeAt(GL(), 0, spin, hrs, col, blur);
  const b = bro(GL().x + 0.95, 0.5, GL().z + 0.45, -Math.PI / 2 + 0.55, fcB); idle(b, t);
  add(props.garden, props.crate ??= box(1.0, 0.5, 0.8, P('#9a6a40', { roughness: 0.7 }), 0.03), 0, 0, 0); props.crate.visible = true; props.crate.position.set(GL().x + 0.95 - G0.x, 0.25, GL().z + 0.45 - G0.z);
  return { g, b };
}
// weight lost at a given day length (hours), real: a = w^2 R / g
const lighter = (h) => Math.pow(2 * Math.PI / (h * 3600), 2) * 6.371e6 / 9.81;
const KM = (h) => Math.round(40075 / h);

// 1 I'm floating over my own garden. My little brother made the Earth spin seventeen times faster.  (cold open)
S((t, d, sh) => {
  const tf = wordT(sh, /seventeen/i, d * 0.55);
  const a = 0.9 + t * 0.45; const L = garden(a);
  const k = kid(G0.x, 3.2 + Math.sin(t * 1.4) * 0.35, G0.z + 2, 0.3 + Math.sin(t * 0.5) * 0.2, t < tf ? 'shock' : 'scream'); floaty(k, t, 1.4); k.root.rotation.z = Math.sin(t * 0.7) * 0.25;
  const c = catAt(2.2, gp(2.6, 2.2 + Math.sin(t * 1.1 + 1) * 0.3, 0.8), t * 0.6); c.root.rotation.x = Math.sin(t) * 0.5; c.root.rotation.z = 0.6 + t * 0.3;
  const b = bro(G0.x + 5.2, 0, G0.z + 5.5, -0.6, 'grin'); idle(b, t); b.armR.rotation.x = -2.6;
  const e = seg(t, 0, d); cam(V(G0.x + lerp(-3, -1.5, e), lerp(0.6, 1.4, e), G0.z + lerp(12, 10, e)), V(G0.x + 0.6, lerp(4.2, 3.8, e), G0.z + 2), lerp(52, 46, e));
  return { big: t < tf ? { text: '1.4 HOUR DAY', sub: 'SUNSET EVERY 84 MINUTES', k: seg(t, 0.15, 0.45), col: '#ffcf2e' } : { text: '17x FASTER', sub: 'EARTH\'S SPIN', k: seg(t, tf, tf + 0.3), col: '#ff5a3a' } };
});
// 2 Rewind. Grandad's old globe isn't a toy. Spin it, and the real Earth spins too.
S((t, d, sh) => {
  const tg = wordT(sh, /Grandad/i, 0.9), ts = wordT(sh, /Spin/i, d * 0.6);
  if (t < tg) { const L = garden(1.1 + (tg - t) * 6); const k = kid(G0.x, 3.2 * (1 - seg(t, 0, tg)), G0.z + 2, 0.3 + t * 4, 'shock'); floaty(k, t * 4); cam(V(G0.x - 1.5, 1.4, G0.z + 10), V(G0.x, 2.2, G0.z + 2), 46); return { rewind: 1 }; }
  if (t < ts) { garden(1.2); shedScene(t, '24 h', 0.3 + t * 0.05, 'smile'); const e = seg(t, tg, ts); const p = GL(); cam(p.clone().add(V(lerp(-1.6, -0.6, e), lerp(1.5, 1.2, e), lerp(5.2, 4.2, e))), p.clone().add(V(0.45, 0.8, 0.2)), 42); return { label: { text: 'GRANDAD\'S GLOBE', k: seg(t, tg, tg + 0.3), small: true } }; }
  const e = seg(t, ts, d); const nud = sm(seg(t, ts, ts + 0.6)); garden(0.3 + nud * 0.45); const p = GL(); globeAt(p, 0, 0.3 + nud * 0.8, '24 h'); const g = gran(p.x + 0.95, 0, p.z + 0.55, -Math.PI / 2 + 0.5, 'grin'); aim(g, 'R', p.clone().add(V(0.12 - nud * 0.25, 0.85, 0.38))); g.head.rotation.y = -0.3;
  props.ball.visible = false; cam(gp(1, 1.0, 7), gp(10, lerp(3.2, 4.6, e), 1.5), 54);
  return { label: { text: 'THE SUN MOVES WITH IT', k: seg(t, ts, ts + 0.3), small: true, col: '#7ee8ff' } };
});
// 3 My brother flicked it. Twelve hour days. The Sun whipped across the sky. Here on the equator, the ground already moves faster than a jet. Now it was twice as fast.
S((t, d, sh) => {
  const tw = wordT(sh, /Twelve/i, 1.4), tsun = wordT(sh, /Sun/i, d * 0.3) - 0.15, te = wordT(sh, /Here/i, d * 0.5), tn = wordT(sh, /twice/i, d * 0.85) - 0.3;
  if (t < tsun) {
    garden(1.3); const fl = sm(seg(t, 0.35, 0.7)); const spin = fl * 6 + Math.max(0, t - 0.7) * 2.4; const hrs = t < tw ? '24 h' : '12 h';
    const { b } = shedScene(t, hrs, spin, t < 0.4 ? 'grin' : 'laugh', t < tw ? '#5cff9a' : '#ffcf2e');
    b.root.updateMatrixWorld(true); const p = GL(); aim(b, 'R', p.clone().add(V(lerp(0.35, -0.1, fl), 0.85, lerp(0.15, 0.4, fl))));
    const e = seg(t, 0, tsun); cam(p.clone().add(V(lerp(0.2, -0.2, e), 1.1, lerp(4.4, 3.7, e))), p.clone().add(V(0.5, 0.85, 0.2)), 42);
    return { big: t > tw ? { text: '12 HOURS', sub: 'DAY LENGTH, HALVED', k: seg(t, tw, tw + 0.3), col: '#ffcf2e' } : null, flash: 0.3 * Math.max(0, 1 - Math.abs(t - 0.55) * 6) };
  }
  if (t < te) { garden(0.3 + (t - tsun) * 1.6); const k = kid(G0.x + 0.5, 0, G0.z + 4, 0.2, 'shock'); idle(k, t); k.head.rotation.x = -0.5; k.root.rotation.y = 0.2 - (t - tsun) * 0.5; cam(V(G0.x + 1.6, 0.5, G0.z + 9.5), V(G0.x + 0.2, 3.6, G0.z + 2), 54); return { label: { text: 'SUN ON FAST-FORWARD', k: seg(t, tsun, tsun + 0.3), small: true, col: '#ffcf2e' } }; }
  space(); const dbl = t > tn; props.earth.rotation.y = t * (dbl ? 0.6 : 0.3); const e = seg(t, te, d); cam(SP0.clone().add(V(lerp(0, 20, e), lerp(8, 16, e), lerp(110, 98, e))), SP0.clone().add(V(0, 2, 0)), 40);
  return { big: { text: dbl ? '3,340 km/h' : '1,670 km/h', sub: dbl ? 'NOW: TWICE AS FAST' : 'EQUATOR: FASTER THAN A JET', k: dbl ? seg(t, tn, tn + 0.3) : seg(t, te, te + 0.3), col: dbl ? '#ff5a3a' : '#7ee8ff' } };
});
// 4 He flicked it again. Six hours. The Sun set before lunch. I was already five percent lighter.
S((t, d, sh) => {
  const t6 = wordT(sh, /Six/i, 1.0), ts = wordT(sh, /Sun/i, d * 0.4), tl = wordT(sh, /five/i, d * 0.7);
  if (t < t6 + 0.4) { garden(1.4); const fl = sm(seg(t, 0.2, 0.55)); const { b } = shedScene(t, t < t6 ? '12 h' : '6 h', 3 + fl * 6 + t * 3, 'laugh', '#ffcf2e'); const p = GL(); aim(b, 'R', p.clone().add(V(lerp(0.35, -0.1, fl), 0.85, lerp(0.15, 0.4, fl)))); cam(p.clone().add(V(-1.3, 0.7, 3.4)), p.clone().add(V(0.5, 1.0, 0.2)), 42); return { big: t > t6 ? { text: '6 HOURS', sub: 'DAY LENGTH', k: seg(t, t6, t6 + 0.3), col: '#ffcf2e' } : null }; }
  if (t < tl) { const a = 0.6 + (t - t6) * 1.25; garden(a); const k = kid(G0.x + 1, 0, G0.z + 1, 0.4, 'shock'); idle(k, t); k.head.rotation.x = -0.4; k.armR.rotation.x = -1.2; const sw = props.shed; cam(V(G0.x + 4, 1.2, G0.z + 9), V(G0.x, 3.4, G0.z - 2), 52); return { label: { text: 'SUNSET BEFORE LUNCH', k: seg(t, ts, ts + 0.3), small: true, col: '#ff9a3a' } }; }
  garden(1.5); const sc = props.scale; sc.visible = true; sc.position.copy(gp(1, 0, 3)); props.scaleDisp.map = tcache('s5', () => signTex('-5%', '#08130c', '#5cff9a'));
  const k = kid(G0.x + 1, 0.12, G0.z + 3, 0.2, 'grin'); idle(k, t); k.head.rotation.x = 0.45; const e = seg(t, tl, d); cam(V(G0.x + lerp(3.0, 2.4, e), lerp(1.4, 1.2, e), G0.z + lerp(10.6, 9.6, e)), V(G0.x + 1, 2.7, G0.z + 3), 44);
  return { big: { text: '-5%', sub: 'LIGHTER ALREADY', k: seg(t, tl, tl + 0.3), col: '#5cff9a' } };
});
// 5 Three hours. I lost a fifth of my weight. The sea climbed up our street, because faster spin flings the oceans toward the equator.
S((t, d, sh) => {
  const tf = wordT(sh, /fifth/i, 1.2), tsea = wordT(sh, /sea/i, d * 0.35), tb = wordT(sh, /oceans/i, d * 0.75) - 0.2;
  if (t < tsea) { const L = garden(2.0 + t * 1.0); const sc = props.scale; sc.visible = true; sc.position.copy(gp(1, 0, 3)); props.scaleDisp.map = tcache('s22', () => signTex('-22%', '#08130c', '#ffcf2e')); const k = kid(G0.x + 1, 0.12, G0.z + 3, -0.3, 'shock'); idle(k, t); k.head.rotation.x = 0.4; k.body.position.y += Math.abs(Math.sin(t * 3)) * 0.12; cam(V(G0.x - 1.6, 0.9, G0.z + 10.5), V(G0.x + 1, 2.1, G0.z + 3), 44); return { big: { text: '3 HOURS', sub: '-22% WEIGHT', k: seg(t, 0.1, 0.4), col: '#ffcf2e' } }; }
  if (t < tb) { setLook(0, { lamps: 0 }); const w = props.streetWater; w.visible = true; const r = sm(seg(t, tsea - 0.1, tsea + 1.4)); w.position.set(0, -0.5 + lerp(0.12, 0.85, r) + Math.sin(t * 3) * 0.03, 0); const k = kid(-2, 0.16, -7.0, 0.3, 'scream'); flail(k, t, 0.6); cam(V(3.2, 1.5, -0.5), V(-1.6, 1.2, -6.5), 50); return { label: { text: 'THE SEA', k: seg(t, tsea, tsea + 0.3), col: '#7ee8ff' } }; }
  space(); props.earth.rotation.y = t * 0.8; props.earth.scale.set(1.08, 0.92, 1.08); const e = seg(t, tb, d); cam(SP0.clone().add(V(0, lerp(4, 10, e), lerp(112, 100, e))), SP0, 40);
  return { big: { text: 'OCEANS', sub: 'FLUNG TO THE EQUATOR', k: seg(t, tb, tb + 0.3), col: '#7ee8ff' } };
});
// 6 Two hours. I weighed half as much. One jump, and I cleared the garden fence.
S((t, d, sh) => {
  const th = wordT(sh, /half/i, 1.0), tj = wordT(sh, /jump/i, d * 0.5);
  garden(1.2 + t * 1.3);
  if (t < tj - 0.3) { const sc = props.scale; sc.visible = true; sc.position.copy(gp(1, 0, 3)); props.scaleDisp.map = tcache('s50', () => signTex('-50%', '#08130c', '#ff8a2a')); const k = kid(G0.x + 1, 0.12, G0.z + 3, 0.3, 'laugh'); idle(k, t); k.head.rotation.x = 0.4; cam(V(G0.x + 3.4, 1.3, G0.z + 9.8), V(G0.x + 1, 2.0, G0.z + 3), 44); return { big: { text: '2 HOURS', sub: 'HALF MY WEIGHT', k: seg(t, 0.1, 0.4), col: '#ff8a2a' } }; }
  const j = seg(t, tj - 0.3, d - 0.3); const z = lerp(4.5, 11.5, j), y = Math.sin(j * Math.PI) * 3.4; const k = kid(G0.x + 2, y, G0.z + z, 0, y > 0.3 ? 'laugh' : 'grin');
  if (j > 0 && j < 1) { k.armL.rotation.x = -2.6; k.armR.rotation.x = -2.6; k.legL.rotation.x = -0.9; k.legR.rotation.x = 0.5; } else walk(k, t * 3);
  cam(V(G0.x + 10, 2.0, G0.z + 8.2), V(G0.x + 2, 1.6 + y * 0.5, G0.z + z), 44);
  return { label: { text: 'ONE JUMP', k: seg(t, tj, tj + 0.3), small: true } };
});
// 7 Then he spun it as hard as he could. One point four hours.
S((t, d, sh) => {
  const tp = wordT(sh, /One/i, d * 0.6); garden(1.0);
  const sp = sm(seg(t, 0.2, tp)); const spin = t * (4 + sp * 6);
  const hrs = sp < 0.25 ? '2 h' : sp < 0.5 ? '1.8 h' : sp < 0.8 ? '1.6 h' : '1.4 h';
  const { b } = shedScene(t, hrs, spin, 'determined', '#ff3b3b', sp); const p = GL();
  aim(b, 'R', p.clone().add(V(0.3 * Math.cos(t * 30), 0.82, 0.3 + 0.1 * Math.sin(t * 30)))); aim(b, 'L', p.clone().add(V(0.35, 0.95 + Math.sin(t * 30) * 0.08, 0.15)));
  const e = seg(t, 0, d); cam(p.clone().add(V(lerp(-0.4, 0.1, e), lerp(1.2, 1.0, e), lerp(4.0, 2.9, e))), p.clone().add(V(0.45, 0.9, 0.2)), 42); shake(0.03 * sp, t);
  return { big: t > tp ? { text: '1.4 HOURS', sub: '17x FASTER', k: seg(t, tp, tp + 0.3), col: '#ff3b3b' } : null, flash: t > tp ? 0.45 * (1 - seg(t, tp, tp + 0.3)) : 0 };
});
// 8 At that speed, the ground moves as fast as a space station. All my weight goes into just going round. I was in orbit, in my own garden.
S((t, d, sh) => {
  const tg = wordT(sh, /All/i, d * 0.4), ti = wordT(sh, /orbit,/i, d * 0.75) - 0.4;
  if (t < tg) { space(); props.earth.scale.setScalar(1); const ang = t * 1.6; props.marker.position.set(Math.cos(ang) * 20.3, 0, -Math.sin(ang) * 20.3); cam(SP0.clone().add(V(0, 50, 100)), SP0, 40); return { big: { text: '28,400 km/h', sub: 'SPACE STATION SPEED', k: seg(t, 0.1, 0.4), col: '#7ee8ff' } }; }
  if (t < ti) { garden(1.0 + t * 1.6); const up = sm(seg(t, tg + 0.3, ti)); const k = kid(G0.x, 0.02 + up * 1.6, G0.z + 2, 0.4, up > 0.1 ? 'shock' : 'worried'); if (up > 0.05) floaty(k, t, up); else idle(k, t); const e = seg(t, tg, ti); cam(V(G0.x + lerp(3, 2, e), lerp(0.6, 1.0, e), G0.z + lerp(10, 9, e)), V(G0.x, 2.6 + up, G0.z + 2), 44); return { big: { text: 'WEIGHT: 0', sub: 'ALL OF IT USED TO GO ROUND', k: seg(t, tg, tg + 0.3), col: '#ffcf2e' } }; }
  garden(1.0 + t * 1.6); const k = kid(G0.x, 1.6 + seg(t, ti, d) * 1.2 + Math.sin(t * 1.4) * 0.2, G0.z + 2, 0.4 + t * 0.2, 'laugh'); floaty(k, t, 1); k.root.rotation.z = Math.sin(t * 0.8) * 0.3;
  const e = seg(t, ti, d), a = lerp(0.3, 1.4, e); cam(V(G0.x + Math.sin(a) * 10, 1.2, G0.z + 2 + Math.cos(a) * 10), V(G0.x, 3.4, G0.z + 2), 46);
  return { label: { text: 'IN ORBIT. IN MY GARDEN.', k: seg(t, ti, ti + 0.3), small: true, col: '#7ee8ff' } };
});
// 9 The cat floated past. The pond lifted out like jelly. One more flick, and I'd be flung into space.
S((t, d, sh) => {
  const tp = wordT(sh, /pond/i, d * 0.3), to = wordT(sh, /One/i, d * 0.6);
  garden(2.0 + t * 1.6);
  if (t < tp) { const c = catAt(2.2, gp(lerp(-2.2, 1.0, seg(t, 0, tp)), 2.1 + Math.sin(t * 2) * 0.15, 3.2), t * 0.9); c.root.rotation.z = t * 0.8; c.root.rotation.x = 0.4; c.faceMat.map = cat.faces.open; const k = kid(G0.x + 0.9, 2.5, G0.z + 0.8, -0.4, 'shock'); floaty(k, t); cam(V(G0.x - 0.2, 2.0, G0.z + 8.6), V(G0.x - 0.1, 2.6, G0.z + 2.4), 42); return {}; }
  if (t < to) { const e = seg(t, tp, to); props.pondW.visible = e < 0.15; const b = props.pondBlob; b.visible = true; const y = lerp(0.3, 2.6, sm(e)); b.position.copy(gp(-6, y, 2)); b.scale.set(1.9 + Math.sin(t * 7) * 0.15, lerp(0.3, 1.5, sm(e)) + Math.sin(t * 7 + 1) * 0.12, 1.9 + Math.cos(t * 6) * 0.15); const f = props.fish; f.visible = true; f.position.copy(gp(-6 + Math.sin(t * 2) * 0.8, y + 0.1, 2 + Math.cos(t * 2) * 0.8)); f.rotation.y = -t * 2;
    const k = kid(G0.x - 2.6, 2.4, G0.z + 3.2, -0.9, 'laugh'); floaty(k, t); cam(V(G0.x - 1.5, 1.4, G0.z + 12.5), V(G0.x - 4.5, 2.2, G0.z + 2), 44); return { label: { text: 'POND JELLY', k: seg(t, tp, tp + 0.3), small: true, col: '#7ee8ff' } }; }
  const e = seg(t, to, d); const k = kid(G0.x, 3 + e * 6, G0.z + 2, 0.4, 'scream'); flail(k, t, 0.7); cam(V(G0.x + 2, 1.0, G0.z + 13), V(G0.x, 2.4 + e * 6, G0.z + 2), 50);
  return { big: { text: 'ONE MORE FLICK', sub: '= FLUNG INTO SPACE', k: seg(t, to, to + 0.3), col: '#ff3b3b' } };
});
// 10 Grandad grabbed the globe. But you can't stop the Earth fast. Everything would keep flying east at twenty-eight thousand kilometres an hour.
S((t, d, sh) => {
  const tb = wordT(sh, /But/i, d * 0.25), te = wordT(sh, /Everything/i, d * 0.5);
  if (t < tb) { garden(1.2); const p = GL(); globeAt(p, 0, t * 9, '1.4 h', '#ff3b3b', 1); const g = gran(p.x + lerp(1.6, 0.95, sm(seg(t, 0, 0.5))), 0, p.z + 0.55, -Math.PI / 2 + 0.5, 'shock'); const gk = sm(seg(t, 0.2, 0.6)); aim(g, 'R', p.clone().add(V(0.3, lerp(0.2, 0.8, gk), 0.3))); aim(g, 'L', p.clone().add(V(0.15, lerp(0.2, 1.05, gk), -0.1))); cam(p.clone().add(V(-1.4, 1.6, 5.0)), p.clone().add(V(0.6, 1.2, 0.3)), 44); return {}; }
  if (t < te) { garden(1.2); const p = GL(); globeAt(p, 0, t * 9, '1.4 h', '#ff3b3b', 1); const g = gran(p.x + 0.95, 0, p.z + 0.55, -Math.PI / 2 + 0.5, 'worried'); aim(g, 'R', p.clone().add(V(0.3, 0.8, 0.3))); aim(g, 'L', p.clone().add(V(0.15, 1.05, -0.1))); g.head.rotation.y = 0.6 + Math.sin(t * 5) * 0.25; g.body.position.y = Math.sin(t * 9) * 0.02; const e2 = seg(t, tb, te); cam(p.clone().add(V(lerp(-1.0, -0.6, e2), lerp(0.7, 0.6, e2), lerp(3.8, 3.0, e2))), p.clone().add(V(0.7, lerp(0.45, 0.6, e2), 0.4)), lerp(44, 38, e2)); shake(0.02, t); return { label: { text: 'DON\'T STOP IT FAST', k: seg(t, tb, tb + 0.3), small: true, col: '#ff5a3a' } }; }
  // what-if: Earth stops, everything keeps going east
  space(); props.earth.rotation.y = 0; const e = seg(t, te, d); props.flyers.forEach((f, i) => { f.visible = true; const a0 = -0.6 + i * 0.13; const r = 20.8 + e * (12 + hash(i) * 10); const a = a0 + e * 0.3; f.position.copy(SP0).add(V(Math.cos(a) * r, (hash(i + 4) - 0.5) * 8, Math.sin(-a) * r)); f.rotation.set(t * 3 + i, t * 2, 0); });
  cam(SP0.clone().add(V(20, 34, 96)), SP0.clone().add(V(12, 0, 0)), 42);
  return { big: { text: '28,000 km/h', sub: 'EVERYTHING FLIES EAST', k: seg(t, te, te + 0.3), col: '#ff3b3b' }, tint: 'rgba(255,40,40,0.10)', speed: 1 };
});
// 11 So he slowed it with one finger, over a whole week. Now the globe lives in a locked box.
S((t, d, sh) => {
  const tw = wordT(sh, /week/i, d * 0.45), tn = wordT(sh, /Now/i, d * 0.6);
  if (t < tn) { const e = seg(t, 0, tn); const hrs = (1.4 + 22.6 * sm(e)); garden(1.0 + t * lerp(5, 0.2, e)); const p = GL(); globeAt(p, 0, t * lerp(9, 0.5, e), hrs.toFixed(hrs < 10 ? 1 : 0) + ' h', hrs > 23 ? '#5cff9a' : '#ffcf2e', 1 - sm(e)); const g = gran(p.x + 0.95, 0, p.z + 0.55, -Math.PI / 2 + 0.5, 'determined'); aim(g, 'R', p.clone().add(V(0.12, 1.2, 0.36))); cam(p.clone().add(V(0.3, 1.3, 3.6)), p.clone().add(V(0.5, 1.1, 0.3)), 42); return { big: t > 0.4 ? { text: hrs.toFixed(hrs < 10 ? 1 : 0) + ' h', sub: 'ONE FINGER. ONE WEEK.', k: seg(t, 0.4, 0.7), col: hrs > 23 ? '#5cff9a' : '#ffcf2e' } : null }; }
  garden(1.3); props.globe.root.visible = false; const lb = props.lockbox; lb.visible = true; lb.position.copy(gp(4, 0, -0.5));
  const g = gran(lb.position.x + 1.1, 0, lb.position.z + 1.0, -Math.PI / 2 + 0.7, 'smile'); idle(g, t); g.armL.rotation.x = -0.8;
  const e = seg(t, tn, d); cam(lb.position.clone().add(V(lerp(-1.4, -0.9, e), lerp(1.8, 1.5, e), lerp(6.4, 5.4, e))), lb.position.clone().add(V(0.5, 1.3, 0)), 40);
  return { label: { text: 'LOCKED', k: seg(t, tn + 0.3, tn + 0.6), col: '#ffcf2e' } };
});
// 12 How short would you make the day? Twelve hours, or one point four?
S((t, d, sh) => {
  garden(1.25); props.ball.visible = false; const lb = props.lockbox; lb.visible = true; lb.position.copy(gp(4, 0, -0.5));
  const k = kid(lb.position.x - 0.9, 0, lb.position.z + 1.9, 0.5, 'grin'); idle(k, t); const b = bro(lb.position.x + 0.6, 0, lb.position.z + 1.8, -0.4, t > 1.6 ? 'grin' : 'sad'); idle(b, t + 1); b.armR.rotation.x = -1.4 * sm(seg(t, 1.6, 2.2));
  const e = seg(t, 0, d), a = lerp(-0.4, 0.3, e); cam(lb.position.clone().add(V(Math.sin(a) * 9.5, 1.5, 1 + Math.cos(a) * 9.5)), lb.position.clone().add(V(0, 1.9, 1.2)), 42);
  const ve = (sh.vo_end ?? sh.end) - sh.start;
  return t < ve + 0.5 ? { q: { a: '12 HOURS?', b: 'OR 1.4?', k: seg(t, 0.3, 0.6) } } : null;
});
