// "I Jumped Through the Earth for £1,000,000": a gravity-tunnel fall, UK -> New Zealand in 38 min, then forever back and forth. Every frame a pure function of t.
function signTex(text, bg, fg) { return canvasTex(512, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.fillStyle = fg; g.font = '78px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68); }); }
const H0 = V(1200, 0, 0), T0 = V(-1200, 0, 0), S0 = V(0, 0, 1500);
let jmp, bil, fish;
const texCache = {};
const tcache = (k, f) => texCache[k] || (texCache[k] = f());
const SOLIDS = []; // prop meshes characters must never enter (checked by __overlaps)

// ---------- textures ----------
function rockTex(kind) {
  const pal = {
    crust: ['#6b5a4a', '#7a6856', '#5a4a3c', '#857262', '#4c4036'], mantle: ['#5a1a10', '#7a2614', '#8e3416', '#4a140c', '#a8441a'],
    core: ['#ff8a1a', '#ffa22a', '#ff6a10', '#ffbe48', '#ff7a14'], inner: ['#fff2c0', '#ffe08a', '#fff8de', '#ffd06a', '#ffeaa8'],
  }[kind];
  return canvasTex(256, 512, (g) => {
    for (let y = 0; y < 512; y += 16) for (let x = 0; x < 256; x += 16) { g.fillStyle = pal[Math.floor(hash(x * 7 + y * 13 + kind.length) * pal.length)]; g.fillRect(x, y, 16, 16); }
    if (kind === 'crust') { for (let y = 0; y < 512; y += 64) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, y, 256, 5); } g.strokeStyle = '#ff7a2a'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); let x = hash(i) * 256, y = hash(i + 9) * 512; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (hash(i * 9 + k) - 0.5) * 40; y += 18; g.lineTo(x, y); } g.stroke(); } }
    if (kind === 'mantle') { g.strokeStyle = '#ffb040'; g.lineWidth = 5; for (let i = 0; i < 12; i++) { g.beginPath(); let x = hash(i * 3) * 256, y = hash(i + 4) * 512; g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (hash(i * 5 + k) - 0.5) * 50; y += 22; g.lineTo(x, y); } g.stroke(); } }
    if (kind === 'core') { for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,${200 + Math.floor(hash(i) * 55)},120,0.55)`; g.fillRect(0, hash(i + 2) * 512, 256, 4 + hash(i + 5) * 10); } }
  });
}
function chequeTex() {
  return canvasTex(512, 240, (g) => {
    g.fillStyle = '#f8f4e6'; g.fillRect(0, 0, 512, 240); g.strokeStyle = '#2a6a3a'; g.lineWidth = 10; g.strokeRect(8, 8, 496, 224);
    g.fillStyle = '#2a6a3a'; g.font = '34px Anton'; g.textAlign = 'left'; g.fillText('PAY THE JUMPER', 30, 56);
    g.fillStyle = '#111'; g.font = '92px Anton'; g.textAlign = 'center'; g.fillText('£1,000,000', 256, 150);
    g.font = '26px Anton'; g.fillStyle = '#555'; g.fillText('ONLY IF YOU LAND ON THE OTHER SIDE', 256, 206);
  });
}
function seaTex() {
  return canvasTex(512, 512, (g) => { g.fillStyle = '#1e6aa8'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.04 + hash(i) * 0.12})`; g.fillRect(hash(i + 1) * 512, hash(i + 2) * 512, 18 + hash(i + 3) * 40, 3); } for (let i = 0; i < 120; i++) { g.fillStyle = 'rgba(10,40,80,0.18)'; g.fillRect(hash(i + 7) * 512, hash(i + 8) * 512, 30, 6); } });
}

// ---------- sets ----------
function buildSite() { // UK end: a field with the drilled hole, rig, banner
  const s = new THREE.Group(); s.position.copy(H0); scene.add(s); props.site = s;
  const grassT = canvasTex(512, 512, (g) => { g.fillStyle = '#5ca848'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(30,80,20,${hash(i) * 0.3})`; g.fillRect(hash(i + 1) * 512, hash(i + 2) * 512, 3, 6); } });
  const ring = mesh(new THREE.RingGeometry(2.0, 160, 48, 1), M('#ffffff', { map: rep(grassT, 60, 60), roughness: 0.95, side: THREE.DoubleSide }), false); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.0; s.add(ring);
  const rim = add(s, mesh(new THREE.CylinderGeometry(2.45, 2.45, 0.3, 48, 1, true), P('#c9c4b8', { side: THREE.DoubleSide })), 0, 0.15, 0);
  const rimTop = mesh(new THREE.RingGeometry(2.0, 2.45, 48), P('#d8d2c4', { side: THREE.DoubleSide })); rimTop.rotation.x = -Math.PI / 2; rimTop.position.y = 0.3; s.add(rimTop);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const st = add(s, box(0.5, 0.06, 0.3, P(i % 2 ? '#f2c230' : '#1a1a1a'), 0.01), Math.cos(a) * 2.23, 0.33, Math.sin(a) * 2.23); st.rotation.y = -a; }
  const shaftM = new THREE.MeshStandardMaterial({ color: '#ffffff', map: rep(rockTex('crust'), 4, 6), side: THREE.BackSide, roughness: 0.9 });
  add(s, mesh(new THREE.CylinderGeometry(2.0, 2.0, 40, 32, 1, true), shaftM, false), 0, -20, 0);
  const glow = mesh(new THREE.CircleGeometry(2.0, 32), new THREE.MeshBasicMaterial({ color: '#ff8a2a', toneMapped: false })); glow.rotation.x = -Math.PI / 2; glow.position.y = -39; s.add(glow);
  props.holeLight = new THREE.PointLight('#ff9a40', 0, 14, 1.4); add(s, props.holeLight, 0, -1.5, 0);
  // drill rig (behind left)
  const rig = new THREE.Group(); add(s, rig, -6.5, 0, -6); const steel = P('#d8452f', { metalness: 0.3, roughness: 0.45 });
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = add(rig, box(0.25, 12, 0.25, steel, 0.03), x * (1 - 0) , 6, z); l.rotation.z = -x * 0.06; l.rotation.x = z * 0.06; }
  for (let y = 1.5; y < 12; y += 1.8) { add(rig, box(2.2, 0.14, 0.14, steel, 0.02), 0, y, -1); add(rig, box(2.2, 0.14, 0.14, steel, 0.02), 0, y, 1); add(rig, box(0.14, 0.14, 2.2, steel, 0.02), -1, y, 0); add(rig, box(0.14, 0.14, 2.2, steel, 0.02), 1, y, 0); }
  add(rig, box(3, 1.4, 2.4, P('#2f3a48'), 0.08), 0, 0.7, 0); add(rig, box(1.4, 0.6, 1.4, P('#f2c230'), 0.06), 0, 12.2, 0);
  // banner on posts (behind right)
  const ban = new THREE.Group(); add(s, ban, 4.2, 0, -5.5); ban.rotation.y = -0.35;
  for (const x of [-2.4, 2.4]) add(ban, box(0.2, 4.2, 0.2, P('#5a3a22'), 0.03), x, 2.1, 0);
  add(ban, new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.3), new THREE.MeshBasicMaterial({ map: signTex('£1M JUMP', '#c0392b', '#fff4d6') })), 0, 3.4, 0.11);
  // cones + crowd barrier
  for (let i = 0; i < 6; i++) { const a = 0.4 + i * 0.5; const c = add(s, mesh(new THREE.ConeGeometry(0.22, 0.6, 12), P('#ff7a1a')), Math.cos(a) * 3.6, 0.3, Math.sin(a) * 3.6 + 0.2); }
  for (let i = 0; i < 4; i++) { const t = new THREE.Group(); add(s, t, -14 + i * 9, 0, -16 - (i % 2) * 4); add(t, box(0.4, 2.4, 0.4, M('#6b4a2e'), 0.05), 0, 1.2, 0); add(t, box(2.6, 2, 2.6, M('#3f8f3a', { roughness: 0.9 }), 0.5), 0, 3.2, 0); }
  // big cheque, held by the billionaire (placed per shot)
  props.cheque = mesh(new THREE.BoxGeometry(1.7, 0.8, 0.05), [M('#e8e2d0'), M('#e8e2d0'), M('#e8e2d0'), M('#e8e2d0'), new THREE.MeshStandardMaterial({ map: chequeTex(), roughness: 0.6 }), M('#e8e2d0')]); scene.add(props.cheque); SOLIDS.push(props.cheque);
  props.rim = rim;
}
function buildTunnel() {
  const g = new THREE.Group(); g.position.copy(T0); scene.add(g); props.tunnel = g;
  props.tmats = {};
  for (const k of ['crust', 'mantle', 'core', 'inner']) { const tx = rockTex(k); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(5, 8); props.tmats[k] = new THREE.MeshStandardMaterial({ color: '#ffffff', map: tx, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: 0, side: THREE.BackSide, roughness: 0.85 }); }
  props.tube = add(g, mesh(new THREE.CylinderGeometry(2.7, 2.7, 80, 28, 1, true), props.tmats.crust, false), 0, 0, 0);
  props.debris = []; for (let i = 0; i < 26; i++) { const a = hash(i) * Math.PI * 2; const m = add(g, box(0.3 + hash(i + 1) * 0.5, 0.3 + hash(i + 2) * 0.9, 0.3 + hash(i + 3) * 0.4, M('#5a4a3c'), 0.05), Math.cos(a) * 2.45, 0, Math.sin(a) * 2.45); m.userData = { y0: hash(i + 4) * 80, a }; props.debris.push(m); }
  props.sparks = []; const spM = new THREE.MeshBasicMaterial({ color: '#ffd27a', toneMapped: false }); for (let i = 0; i < 60; i++) { const m = add(g, box(0.06, 0.32, 0.06, spM, 0), 0, 0, 0); m.userData = { y0: hash(i + 30) * 40, r: 0.4 + hash(i + 31) * 2.0, a: hash(i + 32) * 7 }; props.sparks.push(m); }
  props.bullet = new THREE.Group(); g.add(props.bullet); add(props.bullet, mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.26, 16), M('#c8963a', { metalness: 0.9, roughness: 0.25 })), 0, 0, 0); add(props.bullet, mesh(new THREE.ConeGeometry(0.07, 0.16, 16), M('#b87a3a', { metalness: 0.9, roughness: 0.25 })), 0, -0.21, 0).rotation.x = Math.PI;
  props.tlight = new THREE.PointLight('#ff8a3a', 0, 16, 1.2); add(g, props.tlight, 0, 2, 1.2);
  props.ball = add(g, mesh(new THREE.SphereGeometry(5.5, 40, 28), new THREE.MeshStandardMaterial({ color: '#fff4c8', emissive: '#ffb050', emissiveIntensity: 0.7, side: THREE.BackSide })), 0, 0, 0); props.ball.visible = false;
}
function buildSea() {
  const s = new THREE.Group(); s.position.copy(S0); scene.add(s); props.sea = s;
  const tx = seaTex(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(40, 40); props.seaTex = tx;
  const w = mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: tx, roughness: 0.18, clearcoat: 0.8, metalness: 0.05 }), false); w.rotation.x = -Math.PI / 2; s.add(w);
  // fishing boat (faces -x toward the jumper), at +3.6
  const b = new THREE.Group(); add(s, b, 3.7, 0, -0.4); b.rotation.y = 0.15; props.boat = b;
  const hull = add(b, box(3.6, 0.8, 1.6, P('#f2f0ea'), 0.12), 0, 0.05, 0); SOLIDS.push(hull);
  add(b, box(3.7, 0.18, 1.7, P('#2f6fb0'), 0.04), 0, 0.42, 0); add(b, box(0.9, 0.5, 1.2, P('#c0392b'), 0.06), 1.1, 0.7, 0);
  add(b, box(0.08, 2.6, 0.08, P('#5a3a22'), 0.02), 1.3, 1.6, 0);
  props.rod = new THREE.Group(); scene.add(props.rod); add(props.rod, mesh(new THREE.CylinderGeometry(0.02, 0.035, 2.6, 8), P('#3a2a1a')), 0, 1.3, 0);
  // far islands (New Zealand coast)
  for (let i = 0; i < 5; i++) { const isl = add(s, mesh(new THREE.ConeGeometry(18 + hash(i) * 20, 10 + hash(i + 1) * 14, 7), M('#3f7a3a', { flatShading: true, roughness: 0.9 })), -60 + i * 38, 2, -150 - hash(i + 2) * 60); isl.castShadow = false; }
  props.splash = []; const spM = new THREE.MeshStandardMaterial({ color: '#e8f6ff', roughness: 0.3, transparent: true, opacity: 0.9 }); for (let i = 0; i < 40; i++) { const m = add(s, box(0.14, 0.14, 0.14, spM, 0.04), 0, 0, 0); m.userData = { a: hash(i + 50) * 7, v: 2 + hash(i + 51) * 4, up: 4 + hash(i + 52) * 5 }; props.splash.push(m); }
  props.foam = add(s, mesh(new THREE.RingGeometry(0.6, 1.1, 32), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8, side: THREE.DoubleSide }), false), 0, 0.03, 0); props.foam.rotation.x = -Math.PI / 2;
}
function buildExtra() {
  buildSite(); buildTunnel(); buildSea();
  jmp = makeChar({ noBulb: true, noCounter: true, shirt: '#c9ced6', pants: '#b4bac4', hair: '#aeb3bc', skin: '#f1c9a0' });
  add(jmp.body, box(0.84, 0.1, 0.44, P('#ff7a1a'), 0.02), 0, 1.38, 0); // fireproof suit stripe
  bil = makeChar({ noBulb: true, noCounter: true, shirt: '#1d2230', pants: '#1d2230', hair: '#d8d8d8', skin: '#e8b890', scale: 1.05 });
  add(bil.head, box(0.5, 0.08, 0.5, P('#111'), 0.02), 0, 0.7, 0); add(bil.head, box(0.36, 0.42, 0.36, P('#111'), 0.03), 0, 0.92, 0); // top hat
  add(bil.body, box(0.16, 0.5, 0.05, P('#c0392b'), 0.01), 0, 1.3, 0.22); // tie
  fish = makeChar({ noBulb: true, noCounter: true, shirt: '#f2c230', pants: '#2b3a5a', hair: '#f2c230', skin: '#d9a07a' });
  for (const c of [jmp, bil, fish]) { c.faceMat.transparent = false; c.faceMat.alphaTest = 0.5; c.faceMat.needsUpdate = true; }
  // props on the jumper
  props.phone = new THREE.Group(); jmp.body.add(props.phone); props.phone.position.set(0.24, 0.98, 0.24);
  add(props.phone, box(0.2, 0.34, 0.05, P('#15171c'), 0.02), 0, 0, 0); props.phoneScr = add(props.phone, box(0.17, 0.28, 0.01, new THREE.MeshStandardMaterial({ color: '#2a6ad8', emissive: '#2a6ad8', emissiveIntensity: 0.6 }), 0), 0, 0, 0.03);
  props.drips = []; const dm = new THREE.MeshBasicMaterial({ color: '#ffb040', toneMapped: false }); for (let i = 0; i < 5; i++) { const d = add(props.phone, box(0.05, 0.09, 0.05, dm, 0.02), -0.06 + i * 0.03, -0.2, 0); props.drips.push(d); }
  props.crisps = new THREE.Group(); scene.add(props.crisps); add(props.crisps, box(0.42, 0.56, 0.14, P('#d8282a'), 0.05), 0, 0, 0); add(props.crisps, box(0.3, 0.2, 0.15, P('#f2c230'), 0.03), 0, 0.02, 0);
  props.chips = []; const cm = P('#f6c845', { roughness: 0.6 }); for (let i = 0; i < 18; i++) { const c = add(scene, box(0.16, 0.025, 0.12, cm, 0.01), 0, 0, 0); props.chips.push(c); }
}

// ---------- helpers ----------
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = (sh.words || []).find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };
function shake(amt, t) { if (amt <= 0) return; const o = V((hash(Math.floor(t * 40)) - 0.5) * amt, (hash(Math.floor(t * 40) + 9) - 0.5) * amt, 0); camera.position.add(o); }
function flail(k, t, a = 1) { k.armL.rotation.set(-2.4 + Math.sin(t * 13) * 0.5 * a, 0, -0.5); k.armR.rotation.set(-2.4 + Math.sin(t * 13 + 2) * 0.5 * a, 0, 0.5); k.legL.rotation.x = Math.sin(t * 11) * 0.5 * a; k.legR.rotation.x = -Math.sin(t * 11) * 0.5 * a; }
function floaty(k, t, a = 1) { k.armL.rotation.set(-0.4 + Math.sin(t * 1.7) * 0.5 * a, 0, -1.1); k.armR.rotation.set(-0.4 + Math.sin(t * 1.9 + 1) * 0.5 * a, 0, 1.1); k.legL.rotation.x = 0.4 + Math.sin(t * 1.3) * 0.3 * a; k.legR.rotation.x = -0.2 + Math.sin(t * 1.5 + 2) * 0.3 * a; }
function skydive(k, t) { k.armL.rotation.set(-0.3, 0, -1.9 + Math.sin(t * 6) * 0.15); k.armR.rotation.set(-0.3, 0, 1.9 - Math.sin(t * 6 + 1) * 0.15); k.legL.rotation.x = 0.5 + Math.sin(t * 5) * 0.15; k.legR.rotation.x = 0.3 - Math.sin(t * 5) * 0.15; k.legL.rotation.z = -0.25; k.legR.rotation.z = 0.25; }
const J = (p, ry, fc = 'shock') => { const k = show(jmp, p.x, p.y, p.z, ry); face(k, fc); return k; };
const B = (p, ry, fc = 'grin') => { const k = show(bil, p.x, p.y, p.z, ry); face(k, fc); return k; };
const FI = (p, ry, fc = 'shock') => { const k = show(fish, p.x, p.y, p.z, ry); face(k, fc); k.beard.visible = true; return k; };
const hp = (x, y, z) => V(H0.x + x, y, H0.z + z);
const tp = (x, y, z) => V(T0.x + x, y, T0.z + z);
const sp = (x, y, z) => V(S0.x + x, y, S0.z + z);
function site() { props.site.visible = true; setLook(0, { lamps: 0, windows: 0 }); scene.fog.near = 80; scene.fog.far = 300; }
// tunnel look: kind, scroll position (units fallen), heat 0..1
function tunnel(kind, fall, heat) {
  props.tunnel.visible = true; setLook(1, { lamps: 0, windows: 0 });
  const m = props.tmats[kind]; props.tube.material = m; m.map.offset.y = (fall / 80 * 8) % 1; m.emissiveIntensity = { crust: 0.1, mantle: 0.55, core: 0.75, inner: 0.85 }[kind] * heat;
  skyMat.uniforms.top.value.set('#000000'); skyMat.uniforms.bot.value.set('#000000'); scene.fog.color.set({ crust: '#1a120c', mantle: '#3a0e06', core: '#a8440c', inner: '#ff9a40' }[kind]); scene.fog.near = 4; scene.fog.far = kind === 'inner' ? 30 : 46;
  hemi.color.set('#ffb070'); hemi.groundColor.set('#ff5a20'); hemi.intensity = 0.35 + heat * 0.5; sun.intensity = 0.4; sun.color.set('#ffb080'); fill.intensity = 0.15; scene.environmentIntensity = 0.12;
  props.tlight.intensity = 3 + heat * 4; props.tlight.color.set(kind === 'crust' ? '#ff9a5a' : '#ff8a2a');
  bloom.strength = 0.22 + heat * 0.12; bloom.threshold = 0.88; renderer.toneMappingExposure = 0.95;
  for (const d of props.debris) { d.visible = kind !== 'inner'; d.position.y = (((d.userData.y0 + fall) % 80) + 80) % 80 - 40; d.material.color.set(kind === 'crust' ? '#5a4a3c' : '#3a1a10'); }
  for (const s of props.sparks) s.visible = false;
}
function sparks(on, t, fall) { for (const s of props.sparks) { s.visible = on; const u = s.userData; s.position.set(Math.cos(u.a + t) * u.r, ((u.y0 + fall * 1.2) % 40) - 20, Math.sin(u.a + t) * u.r); } }
function sea(t) { props.sea.visible = true; setLook(0, { lamps: 0, windows: 0 }); scene.fog.color.set('#bcd8ec'); scene.fog.near = 60; scene.fog.far = 420; props.seaTex.offset.set(t * 0.01, t * 0.006); props.boat.position.y = Math.sin(t * 1.6) * 0.06; props.boat.rotation.z = Math.sin(t * 1.2) * 0.04; }
// billionaire holding the cheque with both hands (hands touch the cheque's side edges)
function bilCheque(p, ry, fc, t, lift = 0) {
  const b = B(p, ry, fc); idle(b, t, 0.5); b.root.updateMatrixWorld(true);
  const c = props.cheque; c.visible = true; const fwd = V(Math.sin(ry), 0, Math.cos(ry)), side = V(Math.cos(ry), 0, -Math.sin(ry));
  const ctr = p.clone().add(fwd.clone().multiplyScalar(0.62)).add(V(0, 1.42 + lift, 0)); c.position.copy(ctr); c.rotation.set(0, ry, 0);
  aim(b, 'L', ctr.clone().add(side.clone().multiplyScalar(-0.92))); aim(b, 'R', ctr.clone().add(side.clone().multiplyScalar(0.92))); b.held = 'LR';
  return b;
}
function fisher(t, fc) {
  const bp = props.boat.position.clone().add(S0); const f = FI(V(bp.x + 0.15, props.boat.position.y + 0.52, bp.z + 0.1), -Math.PI / 2 + 0.15, fc); idle(f, t, 0.4);
  f.root.updateMatrixWorld(true); const hand = f.root.localToWorld(V(0.35, 1.0, 0.45)); aim(f, 'R', hand);
  props.rod.visible = true; props.rod.position.copy(hand); props.rod.rotation.set(-0.9, f.root.rotation.y, 0); return f;
}
// 1D fall model on the real Earth (PREM-ish): fraction of the way (0 UK .. 1 NZ) -> depth km, speed km/s
const RE = 6371;
const speedAt = (r) => { // r = distance from centre, km; v^2 = 2 * integral g dr
  const g = (x) => (x > 3480 ? 9.8 + (x < 5700 ? 0.6 : 0) : 10.7 * x / 3480);
  let s = 0; const n = 60; for (let i = 0; i < n; i++) { const x = r + (RE - r) * (i + 0.5) / n; s += g(x) * (RE - r) / n * 1000; } return Math.sqrt(2 * s) / 1000;
};
function tcam(a, hy = 1.35, dist = 2.4, fov = 58) { cam(tp(Math.sin(a) * 2.5, 0.95, Math.cos(a) * 2.5), tp(0, 1.3, 0), 76); }
const statFor = (depth) => { const r = Math.abs(RE - depth); return { depth: Math.round(depth), v: speedAt(Math.min(RE, r)) }; };

// 1 I'm falling through the middle of the Earth. For one million pounds.  (cold open, mantle)
S((t, d, sh) => {
  const tm = wordT(sh, /million/i, d * 0.65);
  const fall = t * 42; tunnel('mantle', fall, 0.85);
  const a1 = lerp(0.5, 0.15, seg(t, 0, d)); const k = J(tp(Math.sin(t * 1.3) * 0.1, Math.sin(t * 2) * 0.08, 0), a1 + Math.sin(t * 0.8) * 0.12, t < tm ? 'scream' : 'shock'); flail(k, t, 1.2); k.root.rotation.z = Math.sin(t * 0.9) * 0.2;
  tcam(a1, 1.3, lerp(2.5, 2.2, seg(t, 0, d)), 60); shake(0.04, t);
  const depth = 1200 + t * 120;
  return { speed: 0.5, stat: statFor(depth), big: t < tm ? { text: 'FALLING THROUGH EARTH', col: '#ffcf2e', k: seg(t, 0.1, 0.4) } : { text: '£1,000,000', col: '#5cff7a', k: seg(t, tm, tm + 0.3) } };
});
// 2 A billionaire drilled a hole straight through the planet. He'd pay a million to anyone who lands on the other side. So I jumped.
S((t, d, sh) => {
  const th = wordT(sh, /hole/i, 1.4), tpay = wordT(sh, /pay/i, d * 0.45), tj = wordT(sh, /jumped/i, d - 0.9);
  site(); props.holeLight.intensity = 2;
  const b = bilCheque(hp(-3.0, 0, -0.6), 0.5, t > tpay ? 'grin' : 'smile', t, Math.sin(t * 3) * 0.03);
  const jk = seg(t, tj - 0.25, tj + 0.45); const edge = hp(0.9, 0, 2.6);
  let k;
  if (jk <= 0) { k = J(edge, -0.25 + (t > tpay ? -0.5 : 0), t > tpay ? 'determined' : 'worried'); idle(k, t); if (t > tpay) { k.armL.rotation.x = -0.4; k.armR.rotation.x = -0.4; } }
  else { const p = edge.clone().lerp(hp(0, 0, 0), sm(jk)); const drop = Math.max(0, t - (tj + 0.45)); p.y = 1.3 * Math.sin(Math.PI * Math.min(1, jk)) - 6 * drop * drop - 2.2 * drop; k = J(p, -0.25, jk < 0.5 ? 'determined' : 'scream'); flail(k, t, jk); }
  const e = seg(t, 0, tj - 0.3), e2 = seg(t, tj - 0.3, d);
  if (t < tj - 0.3) cam(hp(lerp(2.8, 2.2, e), lerp(2.4, 2.2, e), lerp(9.0, 7.8, e)), hp(-0.8, 1.3, 0.6), 50);
  else camMove(e2, hp(2.2, 2.2, 7.8), hp(-0.8, 1.3, 0.6), hp(1.2, 6.5, 4.6), hp(0.1, -0.5, 0.4), 50, 46);
  if (t < tpay) return { label: { text: t < th ? 'A BILLIONAIRE' : '12,742 KM HOLE', k: seg(t, t < th ? 0.1 : th, (t < th ? 0.1 : th) + 0.3), small: true } };
  if (t < tj - 0.2) return { label: { text: 'LAND ON THE OTHER SIDE = £1M', k: seg(t, tpay, tpay + 0.3), small: true, col: '#5cff7a' } };
  return { big: { text: 'SO I JUMPED', col: '#ffcf2e', k: seg(t, tj - 0.2, tj + 0.1) } };
});
// 3 Thirty-five kilometres. Red hot rock. My phone melted in my pocket. Good thing the suit is fireproof.
S((t, d, sh) => {
  const tr = wordT(sh, /Red/i, 1.6), tph = wordT(sh, /phone/i, d * 0.4), tg = wordT(sh, /Good/i, d * 0.75);
  const fall = 30 + t * 30; const hot = t >= tr - 0.15; tunnel(hot ? 'mantle' : 'crust', fall, hot ? 0.75 : 0.35);
  const k = J(tp(0, Math.sin(t * 2) * 0.08, 0), 0.35, t < tph ? 'shock' : t < tg ? 'scream' : 'grin'); k.root.rotation.z = Math.sin(t * 0.9) * 0.1;
  if (t < tg) skydive(k, t); else { skydive(k, t); k.armR.rotation.set(-1.6, 0, 0.3); }
  const melt = seg(t, tph, tph + 1.4); props.phone.visible = true; props.phone.scale.set(1 + melt * 0.3, 1 - melt * 0.55, 1); props.phoneScr.material.color.set(melt > 0.2 ? '#ff7a1a' : '#2a6ad8'); props.phoneScr.material.emissive.set(melt > 0.2 ? '#ff5a10' : '#2a6ad8'); props.phoneScr.material.emissiveIntensity = 0.6 + melt * 1.5;
  props.drips.forEach((dp, i) => { dp.visible = melt > 0.15; dp.position.y = -0.2 - ((t * 1.2 + i * 0.37) % 1.2); });
  const depth = 33 + seg(t, 0, tr) * 2 + Math.max(0, t - tr) * 6;
  if (t < tph - 0.2) { const e = seg(t, 0, tph); tcam(lerp(0.0, 0.35, e), 1.3, 2.4); }
  else if (t < tg - 0.1) { k.root.updateMatrixWorld(true); const pp = k.body.localToWorld(V(0.24, 0.98, 0.24)); const e = seg(t, tph - 0.2, tg); cam(pp.clone().add(V(lerp(0.9, 0.6, e), lerp(0.25, 0.15, e), lerp(1.3, 1.05, e))), pp, 46); }
  else { const e = seg(t, tg - 0.1, d); tcam(lerp(0.35, 0.7, e), 1.4, 2.3); }
  const lab = t < tr - 0.1 ? { text: '35 KM: THE CRUST ENDS', k: seg(t, 0.1, 0.4), small: true } : t < tph - 0.2 ? { text: 'RED HOT ROCK', k: seg(t, tr - 0.1, tr + 0.2), small: true, col: '#ff6a3a' } : t < tg - 0.1 ? { text: 'PHONE: MELTED', k: seg(t, tph - 0.2, tph + 0.1), small: true, col: '#ff6a3a' } : { text: 'FIREPROOF SUIT', k: seg(t, tg - 0.1, tg + 0.2), small: true, col: '#5cff7a' };
  return { speed: 0.35, stat: statFor(depth), cut: { pos: depth / 12742 }, label: lab };
});
// 4 Two thousand nine hundred kilometres. The core. A sea of liquid iron. I'm already faster than a bullet.
S((t, d, sh) => {
  const tc = wordT(sh, /core/i, 1.6), tb = wordT(sh, /faster/i, d * 0.65);
  const fall = 60 + t * 55; tunnel(t < tc - 0.2 ? 'mantle' : 'core', fall, 1); sparks(t >= tc - 0.2, t, fall);
  const a4 = lerp(-0.4, 0.2, seg(t, 0, d)); const k = J(tp(Math.sin(t * 1.7) * 0.08, 0, 0), a4 + Math.sin(t) * 0.1, t < tb ? 'shock' : 'grin'); skydive(k, t * 1.4); k.root.rotation.z = Math.sin(t * 1.1) * 0.15;
  props.bullet.visible = t > tb - 0.4; props.bullet.position.copy(tp(0.9, 1.4 + Math.max(0, t - tb + 0.4) * 2.2, 0.5)); props.bullet.rotation.set(0, 0, 0);
  tcam(a4, 1.35, 2.45, 60); shake(0.03, t);
  const depth = 2860 + t * 40;
  return { speed: 0.6, stat: statFor(depth), cut: { pos: depth / 12742 }, label: t < tb - 0.2 ? { text: '2,900 KM: LIQUID IRON CORE', k: seg(t, tc - 0.3, tc), small: true, col: '#ffcf2e' } : null, vs: t >= tb - 0.2 ? { k: seg(t, tb - 0.2, tb + 0.2) } : null };
});
// 5 The very centre. As hot as the surface of the Sun. Gravity pulls every way at once. I weigh nothing. My crisps float out of the packet.
S((t, d, sh) => {
  const th = wordT(sh, /hot/i, 1.2), tg = wordT(sh, /Gravity/i, d * 0.35), tw = wordT(sh, /weigh/i, d * 0.55), tc = wordT(sh, /crisps/i, d * 0.72);
  tunnel('inner', 100 + t * 3, 1); props.tube.visible = false; props.ball.visible = true; sparks(true, t * 0.3, 100 + t * 2);
  const k = J(tp(0, 0.2 + Math.sin(t * 1.1) * 0.15, 0), 0.3 + t * 0.25, t < tw ? 'shock' : 'grin'); skydive(k, t * 0.5); k.armL.rotation.x = -0.9; k.root.rotation.z = Math.sin(t * 0.5) * 0.35; k.root.rotation.x = Math.sin(t * 0.4) * 0.2;
  // crisps packet in the left hand; chips drift out in a slow spiral
  k.root.updateMatrixWorld(true); const hand = k.armL.localToWorld(V(0, -0.62, 0.1)); props.crisps.visible = t > tc - 1.2; props.crisps.position.copy(hand); props.crisps.rotation.set(0.3, k.root.rotation.y, 0.4);
  props.chips.forEach((c, i) => { const u = seg(t, tc + i * 0.06, tc + i * 0.06 + 2.5); c.visible = u > 0; const a = i * 2.1 + t * 0.6, r = 0.15 + u * (0.9 + hash(i) * 0.7); c.position.copy(hand).add(V(Math.cos(a) * r, (hash(i + 5) - 0.3) * u * 1.2, Math.sin(a) * r)); c.rotation.set(t * (1 + hash(i)), t * 0.7 + i, 0); });
  const e = seg(t, 0, d); const a5 = 0.3 + e * 1.4; k.root.rotation.y = a5 + Math.sin(t) * 0.2; cam(tp(Math.sin(a5) * 4.4, lerp(1.7, 1.3, e), Math.cos(a5) * 4.4), tp(0, 1.2, 0), 52);
  const depth = 6371;
  const lab = t < th - 0.1 ? { text: 'THE CENTRE: 6,371 KM', k: seg(t, 0.1, 0.4), small: true } : t < tg - 0.1 ? { text: '5,200°C: AS HOT AS THE SUN', k: seg(t, th - 0.1, th + 0.2), small: true, col: '#ff8a2a' } : t < tc - 0.2 ? { text: 'I WEIGH 0 KG', k: seg(t, tw - 0.1, tw + 0.2), small: true, col: '#7ee8ff' } : { text: 'FLOATING CRISPS', k: seg(t, tc - 0.2, tc + 0.1), small: true, col: '#ffcf2e' };
  return { stat: { depth, v: 9.7 }, cut: { pos: 0.5 }, label: lab, garrows: t > tg - 0.2 && t < tc ? { k: seg(t, tg - 0.2, tg + 0.3) } : null };
});
// 6 Now the whole planet pulls me back. I slow down, and down.
S((t, d, sh) => {
  const ts = wordT(sh, /slow/i, d * 0.5);
  const u = seg(t, 0, d); const fall = 140 + (t - t * t / (2 * d) * 0.85) * 40; tunnel(u < 0.55 ? 'core' : 'mantle', fall, 1 - u * 0.4); sparks(u < 0.55, t, fall);
  const k = J(tp(0, Math.sin(t * 1.4) * 0.1, 0), Math.PI + 0.2, 'worried'); skydive(k, t * (1 - u * 0.6)); k.root.rotation.z = Math.PI + Math.sin(t) * 0.1; k.root.position.y += 2.3; // head-first now: gravity pulls back
  const e = seg(t, 0, d); cam(tp(lerp(-0.3, 0.3, e), 1.25, -2.5), tp(0, 1.15, 0), 76);
  const frac = 0.5 + u * 0.36; const depth = 12742 * frac;
  return { speed: 0.5 * (1 - u * 0.7), stat: statFor(depth), cut: { pos: frac, pull: true }, label: { text: t < ts ? 'EARTH PULLS ME BACK' : 'SLOWING DOWN', k: seg(t, t < ts ? 0.1 : ts, (t < ts ? 0.1 : ts) + 0.3), small: true, col: '#7ee8ff' } };
});
// 7 Thirty-eight minutes later, I pop out of the sea next to New Zealand. The other side of the world.
S((t, d, sh) => {
  const tp0 = wordT(sh, /pop/i, d * 0.35), tz = wordT(sh, /Zealand/i, d * 0.6), to = wordT(sh, /other/i, d * 0.75);
  if (t < tp0 - 0.15) { const u = seg(t, 0, tp0 - 0.15); tunnel('crust', 300 + u * 20 - u * u * 10, 0.3); const k = J(tp(0, 2.3, 0), Math.PI + 0.2, 'shock'); skydive(k, t * 0.4); k.root.rotation.z = Math.PI; cam(tp(0.2, 1.25, -2.5), tp(0, 1.15, 0), 76); return { dark: 0.55, cut: { pos: 0.86 + u * 0.14, big: true }, big: { text: '38 MINUTES', col: '#ffcf2e', k: seg(t, 0.05, 0.35) } }; }
  sea(t); const pu = seg(t, tp0 - 0.15, tp0 + 0.5); const y = lerp(-2.4, -1.0, eo(pu)) + Math.sin(t * 2) * 0.03;
  const k = J(sp(0, y, 0), -0.5, t < tz ? 'scream' : 'shock'); k.armL.rotation.set(-2.6, 0, -0.4); k.armR.rotation.set(-2.6, 0, 0.4);
  props.splash.forEach((s) => { const a = seg(t, tp0 - 0.15, tp0 + 1.3); s.visible = a > 0 && a < 1; const tt = a * 1.4; s.position.set(Math.cos(s.userData.a) * s.userData.v * tt * 0.5, Math.max(0, s.userData.up * tt - 6 * tt * tt), Math.sin(s.userData.a) * s.userData.v * tt * 0.5); });
  props.foam.scale.setScalar(1 + seg(t, tp0, tp0 + 2) * 2); props.foam.material.opacity = 0.8 * (1 - seg(t, tp0, tp0 + 3));
  const fi = fisher(t, 'shock');
  const e = seg(t, tp0, d); cam(sp(lerp(-2.6, -3.2, e), lerp(1.0, 1.4, e), lerp(5.6, 6.6, e)), sp(0.8, 0.6, 0), 44);
  return { flash: 0.6 * (1 - seg(t, tp0 - 0.15, tp0 + 0.15)), label: t < to - 0.1 ? { text: 'NEW ZEALAND', k: seg(t, tz - 0.1, tz + 0.2), small: true, col: '#5cff7a' } : { text: 'THE OTHER SIDE OF THE WORLD', k: seg(t, to - 0.1, to + 0.2), small: true } };
});
// 8 For one second, I hang there. A fisherman stares. I wave. Nobody grabs me.
S((t, d, sh) => {
  const tf = wordT(sh, /fisherman/i, 1.0), tw = wordT(sh, /wave/i, d * 0.55), tn = wordT(sh, /Nobody/i, d * 0.7);
  sea(t + 5); const sink = seg(t, tn + 0.3, d + 0.2); const y = -1.0 - sink * sink * 2.4;
  const k = J(sp(0, y, 0), 0.9, t < tw ? 'shock' : t < tn ? 'grin' : 'worried'); idle(k, t);
  if (t > tw - 0.1 && t < tn + 0.3) { k.armR.rotation.set(-2.7, 0, 0.35 + Math.sin(t * 12) * 0.35); }
  if (t > tn + 0.3) { k.armL.rotation.set(-2.5, 0, -0.5); k.armR.rotation.set(-2.5, 0, 0.5); }
  const fi = fisher(t + 5, t < tn ? 'shock' : 'sad'); fi.head.rotation.y = -0.25;
  props.foam.scale.setScalar(1.6 + sink); props.foam.material.opacity = 0.35 + sink * 0.5;
  let ov;
  if (t < tf - 0.1) { const e = seg(t, 0, tf); cam(sp(lerp(2.0, 1.6, e), lerp(1.3, 1.2, e), 3.4), sp(0, 0.9, 0), 40); ov = { label: { text: 'I JUST HANG THERE', k: seg(t, 0.1, 0.4), small: true } }; }
  else if (t < tw - 0.1) { const e = seg(t, tf - 0.1, tw); const bp = props.boat.position.clone().add(S0); cam(bp.clone().add(V(-2.4, lerp(1.6, 1.4, e), 3.2)), bp.clone().add(V(0, 1.3, 0)), 40); ov = { label: { text: 'THE FISHERMAN', k: seg(t, tf - 0.1, tf + 0.2), small: true } }; }
  else { const e = seg(t, tw - 0.1, d); cam(sp(lerp(2.4, 2.1, e), lerp(2.2, 1.9, e), lerp(9.6, 8.8, e)), sp(1.9, 0.8, 0), 46); ov = t < tn ? { label: { text: 'HI!', k: seg(t, tw - 0.1, tw + 0.2), small: true, col: '#ffcf2e' } } : { label: { text: 'NOBODY GRABS ME', k: seg(t, tn - 0.1, tn + 0.2), small: true, col: '#ff6a3a' } }; }
  return ov;
});
// 9 So I fall all the way back. Every seventy-six minutes. It's day three. And he still won't pay. I never landed.
S((t, d, sh) => {
  const te = wordT(sh, /Every/i, 1.2), td = wordT(sh, /day/i, d * 0.4), th = wordT(sh, /still/i, d * 0.55) - 0.3, tl = wordT(sh, /landed/i, d - 0.6);
  if (t < th) {
    const ph = t * 0.9; const pos = 0.5 - 0.5 * Math.cos(ph * Math.PI); tunnel(pos > 0.3 && pos < 0.7 ? 'core' : 'mantle', 400 + t * 60, 0.8); sparks(pos > 0.3 && pos < 0.7, t, 400 + t * 60);
    const k = J(tp(0, 0, 0), 0.2 + t * 0.4, 'shock'); flail(k, t, 0.8); k.root.rotation.z = Math.sin(t * 1.3) * 0.3;
    k.root.rotation.y = 0.2; tcam(0.3, 1.3, 2.5, 60); const trips = Math.floor(1 + seg(t, te, th) * 56);
    return { dark: 0.5, speed: 0.4, cut: { pos, big: true, trips }, big: t < td ? { text: 'EVERY 76 MIN', col: '#7ee8ff', k: seg(t, te - 0.1, te + 0.2) } : { text: 'DAY 3', col: '#ff6a3a', k: seg(t, td - 0.1, td + 0.2) } };
  }
  site(); props.holeLight.intensity = 2.5;
  const b = bilCheque(hp(-3.0, 0, -0.6), 0.5, 'grin', t); b.head.rotation.y = Math.sin(t * 9) * 0.35; // shakes head: no
  const u = seg(t, th, th + 1.0); const y = -2.6 + 1.6 * Math.sin(Math.PI * clamp(u * 1.0)) ; const k = J(hp(0, y, 0.2), 0.3, t < tl ? 'worried' : 'sad'); k.armL.rotation.set(-2.6, 0, -0.4); k.armR.rotation.set(-2.6, 0, 0.4); if (u >= 1) k.root.visible = false;
  const e = seg(t, th, d); cam(hp(lerp(2.8, 2.4, e), lerp(2.4, 2.1, e), lerp(9.8, 9.0, e)), hp(-1.0, 1.2, 0.2), 48);
  return { label: t < tl - 0.1 ? { text: "HE WON'T PAY", k: seg(t, th, th + 0.3), small: true, col: '#ff6a3a' } : null, stamp: t >= tl - 0.1 ? { text: 'NEVER LANDED', k: seg(t, tl - 0.1, tl + 0.15) } : null };
});
// 10 Would you jump for a million?
S((t, d, sh) => {
  site(); props.holeLight.intensity = 2.5;
  const b = bilCheque(hp(-3.0, 0, -0.6), 0.5, 'grin', t);
  const u = (t % 2.6) / 2.6; const y = -2.6 + 1.7 * Math.sin(Math.PI * u); const k = J(hp(0, y, 0.2), 0.0, 'grin'); k.armL.rotation.set(-2.6, 0, -0.4); k.armR.rotation.set(-2.7, 0, 0.35 + Math.sin(t * 12) * 0.3);
  const e = seg(t, 0, d); cam(hp(lerp(2.4, 3.0, e), lerp(2.6, 3.2, e), lerp(9.2, 10.6, e)), hp(-1.0, 1.0, 0.2), 48);
  return { q: { a: 'WOULD YOU JUMP?', b: 'YES OR NO?', k: seg(t, 0.1, 0.45) } };
});
