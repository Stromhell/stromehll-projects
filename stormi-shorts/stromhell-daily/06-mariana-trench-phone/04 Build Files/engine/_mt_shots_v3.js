
// "My £1,200 Phone Sank 11 km Into the Mariana Trench": a sub dive after a lost phone. Every frame a pure function of t.
function signTex(text, bg, fg) { return canvasTex(512, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.fillStyle = fg; g.font = '78px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68); }); }
const S0 = V(0, 0, 1500), U0 = V(-1500, 0, 0);
let me;
const SOLIDS = []; // prop meshes the character must never enter (checked by __overlapsAll)
const sp = (x, y, z) => V(S0.x + x, y, S0.z + z);
const up = (x, y, z) => V(U0.x + x, y, U0.z + z);

// ---------- textures ----------
function seaTex() {
  return canvasTex(512, 512, (g) => { g.fillStyle = '#1e6aa8'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.04 + hash(i) * 0.12})`; g.fillRect(hash(i + 1) * 512, hash(i + 2) * 512, 18 + hash(i + 3) * 40, 3); } for (let i = 0; i < 120; i++) { g.fillStyle = 'rgba(10,40,80,0.18)'; g.fillRect(hash(i + 7) * 512, hash(i + 8) * 512, 30, 6); } });
}
function siltTex() { return canvasTex(512, 512, (g) => { g.fillStyle = '#6c6a62'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${hash(i) > 0.5 ? '200,196,180' : '40,38,34'},${0.08 + hash(i + 1) * 0.18})`; g.fillRect(hash(i + 2) * 512, hash(i + 3) * 512, 3 + hash(i + 4) * 8, 2 + hash(i + 5) * 4); } }); }
function rustTex() { return canvasTex(256, 256, (g) => { g.fillStyle = '#3a2a22'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${150 + hash(i) * 60},${70 + hash(i + 1) * 40},30,${0.15 + hash(i + 2) * 0.35})`; g.fillRect(hash(i + 3) * 256, hash(i + 4) * 256, 2 + hash(i + 5) * 10, 4 + hash(i + 6) * 24); } for (let y = 30; y < 256; y += 40) { g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, y, 256, 3); } }); }
function phoneScreenTex(kind) {
  return canvasTex(256, 512, (g) => {
    if (kind === 'off') { g.fillStyle = '#05070a'; g.fillRect(0, 0, 256, 512); return; }
    const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#3a6ad8'); gr.addColorStop(1, '#8a3ad8'); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
    g.fillStyle = '#fff'; g.font = '800 64px Inter'; g.textAlign = 'center'; g.fillText('16:42', 128, 120);
    if (kind === 'msg') { g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.roundRect(14, 200, 228, 90, 18); g.fill(); g.fillStyle = '#111'; g.font = '800 26px Inter'; g.textAlign = 'left'; g.fillText('Mum', 30, 236); g.font = '22px Inter'; g.fillText('Did you take the bins', 30, 264); }
    g.fillStyle = kind === 'msg' ? '#ff3b3b' : '#5cff7a'; g.fillRect(196, 18, kind === 'msg' ? 6 : 36, 16); g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(194, 16, 42, 20);
  });
}

// ---------- sets ----------
function buildSurface() {
  const s = new THREE.Group(); s.position.copy(S0); scene.add(s); props.surf = s;
  const tx = seaTex(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(40, 40); props.seaTex = tx;
  const w = mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: tx, roughness: 0.18, clearcoat: 0.8, metalness: 0.05 }), false); w.rotation.x = -Math.PI / 2; s.add(w);
  // research boat: hull top (deck) at y 0.55; the character stands on the deck at the stern (x -1.6)
  const b = new THREE.Group(); add(s, b, 0, 0, 0); props.boat = b;
  const hull = add(b, box(7.0, 1.1, 2.8, P('#f2f0ea'), 0.14), 0, 0, 0); SOLIDS.push(hull);
  add(b, box(7.1, 0.2, 2.9, P('#c0392b'), 0.04), 0, -0.3, 0);
  const cab = add(b, box(2.0, 1.5, 2.0, P('#e8e4da'), 0.1), 1.6, 1.3, -0.1); SOLIDS.push(cab);
  add(b, box(1.6, 0.5, 0.05, M('#2a3a4a', { roughness: 0.2, metalness: 0.4 }), 0.02), 1.6, 1.6, 0.92);
  for (const x of [-3.2, -2.2, -1.2, -0.2]) add(b, box(0.06, 0.5, 0.06, P('#d8d8d8', { metalness: 0.6 }), 0.01), x, 0.8, 1.3);
  add(b, box(3.2, 0.06, 0.06, P('#d8d8d8', { metalness: 0.6 }), 0.01), -1.7, 1.04, 1.3);
  // crane over the starboard side (+x end) to lower the sub
  const cr = new THREE.Group(); add(b, cr, 3.0, 0.55, 0); props.crane = cr;
  add(cr, box(0.3, 3.2, 0.3, P('#f2c230'), 0.04), 0, 1.6, 0); const jib = add(cr, box(3.6, 0.26, 0.26, P('#f2c230'), 0.04), 1.6, 3.15, 0);
  props.cable = add(scene, mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 6), P('#222')), 0, 0, 0);
  for (let i = 0; i < 5; i++) { const isl = add(s, mesh(new THREE.ConeGeometry(18 + hash(i) * 20, 8 + hash(i + 1) * 10, 7), M('#3f7a3a', { flatShading: true, roughness: 0.9 })), -60 + i * 38, 1, -170 - hash(i + 2) * 60); isl.castShadow = false; }
  props.splash = []; const spM = new THREE.MeshStandardMaterial({ color: '#e8f6ff', roughness: 0.3 }); for (let i = 0; i < 30; i++) { const m = add(scene, box(0.08, 0.08, 0.08, spM, 0.02), 0, 0, 0); m.userData = { a: hash(i + 50) * 7, v: 1 + hash(i + 51) * 2, up: 2 + hash(i + 52) * 3 }; props.splash.push(m); }
}
function buildDeep() {
  const g = new THREE.Group(); g.position.copy(U0); scene.add(g); props.deep = g;
  // sunlit surface seen from below (only near the top)
  props.ceiling = add(g, mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: '#9fe0ff', transparent: true, opacity: 0.8, side: THREE.DoubleSide, fog: false }), false), 0, 14, 0); props.ceiling.rotation.x = Math.PI / 2;
  props.rays = []; for (let i = 0; i < 9; i++) { const r = add(g, mesh(new THREE.PlaneGeometry(1.2 + hash(i) * 1.5, 30), new THREE.MeshBasicMaterial({ color: '#cfefff', transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }), false), -12 + i * 3, 0, -8 - hash(i + 3) * 10); r.rotation.z = 0.25; props.rays.push(r); }
  // sea bed (bottom of the trench) at y = 0, rocks, walls
  props.bed = new THREE.Group(); g.add(props.bed);
  const st = siltTex(); st.wrapS = st.wrapT = THREE.RepeatWrapping; st.repeat.set(30, 30);
  const bed = mesh(new THREE.PlaneGeometry(240, 240), new THREE.MeshStandardMaterial({ color: '#ffffff', map: st, roughness: 1 }), true); bed.rotation.x = -Math.PI / 2; props.bed.add(bed);
  for (let i = 0; i < 40; i++) { const a = hash(i + 70) * 7, r = 4 + hash(i + 71) * 24; const rk = add(props.bed, box(0.4 + hash(i) * 1.4, 0.3 + hash(i + 1) * 0.9, 0.4 + hash(i + 2) * 1.2, M('#55534c', { roughness: 1 }), 0.12), Math.cos(a) * r, 0.15, Math.sin(a) * r - 6); rk.rotation.y = hash(i + 3) * 3; }
  for (const sx of [-1, 1]) for (let k = 0; k < 6; k++) { const wl = add(props.bed, box(8, 30 + hash(k + sx) * 14, 10, M('#3a3834', { roughness: 1, flatShading: true }), 0.6), sx * (13 + hash(k + 9) * 3), 15, -40 + k * 12); wl.rotation.y = hash(k * 3 + sx) * 0.6; }
  props.puff = []; const pm = new THREE.MeshStandardMaterial({ color: '#9a978c', roughness: 1, transparent: true, opacity: 0.55, depthWrite: false }); for (let i = 0; i < 28; i++) { const m = add(g, mesh(new THREE.SphereGeometry(0.35 + hash(i) * 0.35, 10, 8), pm, false), 0, 0, 0); m.userData = { a: hash(i + 90) * 7, v: 0.8 + hash(i + 91) * 1.6 }; props.puff.push(m); }
  // the lost phone on the bed
  props.bedPhone = new THREE.Group(); scene.add(props.bedPhone);
  add(props.bedPhone, box(0.36, 0.06, 0.7, P('#15171c'), 0.03), 0, 0, 0); props.bedScr = add(props.bedPhone, new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.62), new THREE.MeshBasicMaterial({ map: phoneScreenTex('msg'), toneMapped: false })), 0, 0.035, 0); props.bedScr.rotation.x = -Math.PI / 2;
  props.phGlow = new THREE.PointLight('#8ab0ff', 0, 5, 1.6); add(props.bedPhone, props.phGlow, 0, 0.4, 0);
  // marine snow around the camera
  props.snow = []; const smat = new THREE.MeshBasicMaterial({ color: '#e8f0f0', transparent: true, opacity: 0.75 }); for (let i = 0; i < 170; i++) { const m = add(scene, box(0.04, 0.04, 0.04, smat, 0), 0, 0, 0); m.castShadow = false; m.userData = { x: hash(i + 300), y: hash(i + 301), z: hash(i + 302) }; props.snow.push(m); }
  props.bub = []; const bm = new THREE.MeshStandardMaterial({ color: '#e8fbff', roughness: 0.1, transparent: true, opacity: 0.6 }); for (let i = 0; i < 24; i++) { const m = add(scene, mesh(new THREE.SphereGeometry(0.05 + hash(i + 400) * 0.06, 8, 6), bm, false), 0, 0, 0); m.userData = { o: hash(i + 401), x: (hash(i + 402) - 0.5) * 0.5, z: (hash(i + 403) - 0.5) * 0.5 }; props.bub.push(m); }
}
function buildSub() {
  const s = new THREE.Group(); scene.add(s); props.sub = s; const R = 1.6, yel = P('#f2c230'), dk = P('#2a2f3a');
  const shell = (ts, tl, ps, pl) => add(s, mesh(new THREE.SphereGeometry(R, 44, 30, ps, pl, ts, tl), new THREE.MeshPhysicalMaterial({ color: '#f2c230', roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide })), 0, 0, 0);
  // window opening faces +z: phi around pi/2 is left open in the middle band
  shell(0, 0.85, 0, Math.PI * 2); shell(2.15, Math.PI - 2.15, 0, Math.PI * 2); shell(0.85, 1.3, Math.PI / 2 + 0.75, Math.PI * 2 - 1.5);
  props.glass = add(s, mesh(new THREE.SphereGeometry(R, 30, 20, Math.PI / 2 - 0.75, 1.5, 0.85, 1.3), new THREE.MeshStandardMaterial({ color: '#cfefff', transparent: true, opacity: 0.14, roughness: 0.05, depthWrite: false, side: THREE.DoubleSide })), 0, 0, 0);
  const rim = add(s, mesh(new THREE.TorusGeometry(1.12, 0.06, 8, 40), dk), 0, 0.02, 1.15); rim.scale.set(1, 1.15, 1);
  const flr = add(s, mesh(new THREE.CircleGeometry(1.08, 32), M('#3a3f4a')), 0, -1.15, 0); flr.rotation.x = -Math.PI / 2;
  add(s, mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.5, 16), dk), 0, R + 0.15, 0); // hatch
  for (const sx of [-1, 1]) { add(s, box(0.24, 0.24, 3.2, dk, 0.08), sx * 0.95, -1.75, 0); add(s, box(0.12, 0.5, 0.12, dk, 0.03), sx * 0.95, -1.45, 0.9); add(s, box(0.12, 0.5, 0.12, dk, 0.03), sx * 0.95, -1.45, -0.9); }
  const prop = new THREE.Group(); add(s, prop, 0, 0, -R - 0.35); props.prop = prop; add(prop, mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 12), dk), 0, 0, 0.2).rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) { const bl = add(prop, box(0.12, 0.6, 0.04, dk, 0.02), 0, 0, 0); bl.rotation.z = i * 2.09; bl.geometry.translate(0, 0.3, 0); }
  props.subLamp = M('#fff6d0', { emissive: '#fff2c0', emissiveIntensity: 0 }); for (const sx of [-1, 1]) add(s, box(0.34, 0.24, 0.24, props.subLamp, 0.06), sx * 1.15, -0.9, 1.05);
  props.spot = new THREE.SpotLight('#eaf6ff', 0, 30, 0.55, 0.5, 1.2); add(s, props.spot, 0, -0.6, 1.4); props.spotT = new THREE.Object3D(); add(s, props.spotT, 0, -3.5, 9); props.spot.target = props.spotT;
  props.inLight = new THREE.PointLight('#ffe2b0', 0, 4, 1.5); add(s, props.inLight, 0, 1.3, -0.6);
  // claw arm under the window
  const arm = new THREE.Group(); add(s, arm, 0, -1.25, 1.2); props.arm = arm; add(arm, box(0.14, 0.14, 0.9, dk, 0.04), 0, 0, 0.45); props.claw = new THREE.Group(); add(arm, props.claw, 0, 0, 0.95); add(props.claw, box(0.06, 0.08, 0.3, P('#b8bec8', { metalness: 0.8 }), 0.02), -0.12, 0, 0.12); add(props.claw, box(0.06, 0.08, 0.3, P('#b8bec8', { metalness: 0.8 }), 0.02), 0.12, 0, 0.12);
  // foam cup tied in a wire basket on the right side, outside the shell
  const bk = new THREE.Group(); add(s, bk, 1.92, -0.45, 0.35); props.basket = bk;
  const wire = P('#b8bec8', { metalness: 0.8, roughness: 0.3 }); for (const [x, z] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) add(bk, box(0.03, 0.6, 0.03, wire, 0), x, 0.1, z); add(bk, box(0.5, 0.03, 0.5, wire, 0), 0, -0.2, 0); add(bk, box(0.5, 0.03, 0.03, wire, 0), 0, 0.4, 0.22); add(bk, box(0.5, 0.03, 0.03, wire, 0), 0, 0.4, -0.22);
  add(bk, box(0.36, 0.05, 0.05, wire, 0), -0.2, 0.15, 0).rotation.z = 0.3; // strut to the hull
  props.cup = new THREE.Group(); add(bk, props.cup, 0, -0.185, 0);
  add(props.cup, mesh(new THREE.CylinderGeometry(0.16, 0.11, 0.36, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#fbfbf6', roughness: 0.9, side: THREE.DoubleSide })), 0, 0.18, 0);
  add(props.cup, mesh(new THREE.CircleGeometry(0.11, 20), M('#fbfbf6')), 0, 0.005, 0).rotation.x = -Math.PI / 2;
  const lip = add(props.cup, mesh(new THREE.TorusGeometry(0.16, 0.015, 6, 20), M('#ffffff')), 0, 0.36, 0); lip.rotation.x = Math.PI / 2;
  add(props.cup, new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.1), new THREE.MeshBasicMaterial({ map: canvasTex(128, 80, (g) => { g.fillStyle = '#1a3ad8'; g.font = '56px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ME', 64, 44); }), transparent: true, alphaTest: 0.3 })), 0, 0.17, 0.142);
  props.cupGhost = add(bk, mesh(new THREE.CylinderGeometry(0.16, 0.11, 0.36, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: 0.5 })), 0, -0.005, 0); props.cupGhost.visible = false;
}
function buildWhale() {
  const w = new THREE.Group(); scene.add(w); props.whale = w; const sk = P('#6e7480', { roughness: 0.7 }), bel = P('#8a8e96', { roughness: 0.7 });
  add(w, box(2.6, 2.4, 5.2, sk, 0.5), 0, 0, 2.6); // the big square head
  add(w, box(1.2, 0.5, 3.6, bel, 0.2), 0, -1.3, 2.4); // lower jaw
  for (const sx of [-1, 1]) add(w, box(0.08, 0.22, 0.22, M('#111'), 0.04), sx * 1.31, -0.4, 1.4);
  props.wt = []; let z = 0; for (let i = 0; i < 4; i++) { const g2 = new THREE.Group(); (i ? props.wt[i - 1] : w).add(g2); g2.position.z = i ? -1.7 : 0; add(g2, box(2.3 - i * 0.45, 2.0 - i * 0.4, 1.9, sk, 0.35), 0, 0, -0.9); props.wt.push(g2); }
  props.wLight = new THREE.PointLight('#cfe8ff', 0, 22, 1.2); add(w, props.wLight, 3.5, 2.5, 3);
  const fl = add(props.wt[3], box(3.0, 0.16, 1.0, sk, 0.08), 0, 0, -2.1); for (const sx of [-1, 1]) add(w, box(1.2, 0.12, 0.6, sk, 0.06), sx * 1.4, -0.9, 1.0).rotation.z = sx * -0.4;
}
function buildTitanic() {
  const g = new THREE.Group(); scene.add(g); props.titanic = g; const rt = rustTex(); rt.wrapS = rt.wrapT = THREE.RepeatWrapping; rt.repeat.set(6, 1);
  const hm = new THREE.MeshStandardMaterial({ color: '#ffffff', map: rt, roughness: 0.95 });
  const sh = new THREE.Shape(); sh.moveTo(-2, 22); sh.lineTo(2, 22); sh.lineTo(2, 2); sh.quadraticCurveTo(1.6, -0.6, 0, -2.6); sh.quadraticCurveTo(-1.6, -0.6, -2, 2); sh.closePath();
  const hg = new THREE.ExtrudeGeometry(sh, { depth: 4.2, bevelEnabled: false }); hg.rotateX(-Math.PI / 2); hg.translate(0, 0, 0);
  const hullM = new THREE.MeshStandardMaterial({ color: '#d8c8c0', map: rt, roughness: 0.95 }); const hl = add(g, mesh(hg, hullM), 0, 0, 0); hl.scale.set(1, 1, 1);
  add(g, box(4.1, 0.35, 22.5, M('#8a7a68', { roughness: 1 }), 0.03), 0, 3.6, -11.5); // faded white band
  add(g, box(4.2, 0.2, 22, M('#5a3a2a', { roughness: 1 }), 0.05), 0, 4.25, -11);
  for (let i = 0; i < 9; i++) add(g, box(0.06, 0.5, 0.06, M('#6a4a3a'), 0), 1.95, 4.6, -1 - i * 2); add(g, box(0.05, 0.05, 18, M('#6a4a3a'), 0), 1.95, 4.85, -9);
  add(g, box(0.25, 6, 0.25, M('#4a3a30'), 0.04), 0, 7.3, -4).rotation.x = 0.35; // leaning mast
  for (let i = 0; i < 14; i++) add(g, mesh(new THREE.CircleGeometry(0.16, 12), M('#1a1410')), 2.02, 3.0, -2 - i * 1.4).rotation.y = Math.PI / 2;
  for (let i = 0; i < 18; i++) { const r = add(g, box(0.1, 0.4 + hash(i) * 0.8, 0.1, M('#a8582a'), 0.03), (hash(i + 1) - 0.5) * 3.6, 4.4 + hash(i + 2) * 0.2, -hash(i + 3) * 20); } // rusticles
  props.tLight = new THREE.PointLight('#d8ecff', 0, 26, 1.1); add(g, props.tLight, 5, 6, 3);
  props.funnel = add(g, mesh(new THREE.CylinderGeometry(0.9, 0.9, 3.6, 18), M('#a8783a', { roughness: 0.9 })), 0, 5.8, -12); props.funnel.rotation.z = 0.2; add(g, mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.8, 18), M('#1a1410')), 0.36, 7.4, -12).rotation.z = 0.2;
}
function buildFish() {
  const f = new THREE.Group(); scene.add(f); props.fish = f; const fm = new THREE.MeshStandardMaterial({ color: '#f2c8d0', roughness: 0.4, transparent: true, opacity: 0.82 });
  add(f, box(0.42, 0.36, 0.44, fm, 0.16), 0, 0, 0.1);
  props.ft = new THREE.Group(); add(f, props.ft, 0, 0, -0.1); add(props.ft, box(0.28, 0.26, 0.55, fm, 0.1), 0, 0, -0.25); add(props.ft, box(0.05, 0.36, 0.45, fm, 0.02), 0, 0, -0.7);
  for (const sx of [-1, 1]) { add(f, box(0.06, 0.07, 0.07, M('#111'), 0.02), sx * 0.2, 0.06, 0.26); add(f, box(0.14, 0.03, 0.16, fm, 0.01), sx * 0.24, -0.1, 0.0).rotation.z = sx * 0.4; }
  add(f, box(0.14, 0.03, 0.03, M('#7a3a4a'), 0.01), 0, -0.07, 0.33);
}
function buildExtra() {
  buildSurface(); buildDeep(); buildSub(); buildWhale(); buildTitanic(); buildFish();
  me = makeChar({ noBulb: true, noCounter: true, shirt: '#2f5d9a', pants: '#2b2f3a', hair: '#3b2416', hairStyle: 'spiky' });
  me.faceMat.transparent = false; me.faceMat.alphaTest = 0.5; me.faceMat.needsUpdate = true;
  props.phone = new THREE.Group(); scene.add(props.phone); add(props.phone, box(0.2, 0.36, 0.04, P('#15171c'), 0.02), 0, 0, 0); props.phScr = add(props.phone, new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.31), new THREE.MeshBasicMaterial({ map: phoneScreenTex('home'), toneMapped: false })), 0, 0, 0.022);
}

// ---------- helpers ----------
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = (sh.words || []).find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };
function shake(amt, t) { if (amt <= 0) return; camera.position.add(V((hash(Math.floor(t * 40)) - 0.5) * amt, (hash(Math.floor(t * 40) + 9) - 0.5) * amt, 0)); }
function surface(t) { props.surf.visible = true; setLook(0, { lamps: 0, windows: 0 }); scene.fog.color.set('#bcd8ec'); scene.fog.near = 60; scene.fog.far = 420; props.seaTex.offset.set(t * 0.01, t * 0.006); props.boat.position.y = Math.sin(t * 1.6) * 0.05; props.boat.rotation.z = Math.sin(t * 1.2) * 0.02; props.boat.updateMatrixWorld(true); }
// underwater look for a depth in metres
function deep(depth, t, bed = false, far = 0) {
  props.deep.visible = true; setLook(1, { lamps: 0, windows: 0 });
  const k1 = clamp(depth / 200), k2 = clamp((depth - 200) / 800);
  const col = new THREE.Color('#2e9ad8').lerp(new THREE.Color('#0b3f78'), k1).lerp(new THREE.Color('#02060e'), k2);
  scene.fog.color.copy(col); scene.fog.near = 1; scene.fog.far = lerp(60, 26, k1) + (bed ? 6 : 0) + far;
  skyMat.uniforms.top.value.copy(col); skyMat.uniforms.bot.value.copy(col);
  hemi.color.set('#a8dcff'); hemi.groundColor.set('#0a2030'); hemi.intensity = lerp(1.0, 0.28, k1) * (1 - k2 * 0.6); sun.intensity = lerp(2.2, 0.2, k1) * (1 - k2); sun.color.set('#bfe8ff'); fill.intensity = 0.08 + (1 - k2) * 0.1; scene.environmentIntensity = lerp(0.3, 0.1, k1);
  const lit = clamp((depth - 150) / 250); props.spot.intensity = lit * 60; props.subLamp.emissiveIntensity = lit * 3; props.inLight.intensity = 0.5 + lit * 0.7;
  bloom.strength = 0.25 + lit * 0.15; bloom.threshold = 0.85; renderer.toneMappingExposure = 1.0 + k2 * 0.25;
  props.ceiling.visible = depth < 60; props.ceiling.position.y = 14 + depth * 0.4; props.rays.forEach((r) => { r.visible = depth < 260; r.material.opacity = 0.14 * (1 - clamp(depth / 260)); r.position.y = props.ceiling.position.y - 15; });
  props.bed.visible = bed;
  const c = camera.position; props.snow.forEach((m) => { const u = m.userData; m.visible = depth > 60; m.position.set(c.x + (((u.x * 14 + t * 0.05) % 14) - 7), c.y + ((((u.y * 14 - t * 0.12) % 14) + 14) % 14) - 7, c.z + ((u.z * 14) % 14) - 9); });
}
// place the sub; the character always stands inside it (child of the sub, feet on the floor at y -1.15)
function subAt(p, ry, fc = 'smile', t = 0, roll = 0) {
  const s = props.sub; s.visible = true; s.position.copy(p); s.rotation.set(0, ry, roll); props.prop.rotation.z = t * 9;
  if (me.root.parent !== s) s.add(me.root); const k = show(me, 0, -1.15, 0, 0); face(k, fc); idle(k, t, 0.6); s.updateMatrixWorld(true); return k;
}
function meOnDeck(x, z, ry, fc) { if (me.root.parent !== scene) scene.add(me.root); const bp = props.boat.position.clone().add(S0); const k = show(me, bp.x + x, bp.y + 0.55, bp.z + z, ry); face(k, fc); return k; }
function bubbles(origin, t, rise = 1.4) { props.bub.forEach((b, i) => { b.visible = true; const u = (t * 0.6 + b.userData.o) % 1; b.position.set(origin.x + b.userData.x + Math.sin(t * 3 + i) * 0.05, origin.y + u * rise * 2.2, origin.z + b.userData.z); b.scale.setScalar(0.6 + u); }); }
function cupScale(k) { const s = lerp(1, 0.32, k); props.cup.scale.set(s, s * 0.9, s); }

// 1 My twelve hundred pound phone just sank into the deepest hole on Earth.  (cold open on the boat: phone slips, sinks)
S((t, d, sh) => {
  const tsl = wordT(sh, /sank/i, d * 0.45), tdp = wordT(sh, /deepest/i, d * 0.65);
  if (t < tdp - 0.15) {
    surface(t); const k = meOnDeck(-1.8, 0.75, 0.15, t < tsl - 0.3 ? 'smile' : 'scream'); idle(k, t);
    k.root.updateMatrixWorld(true); const hand = k.root.localToWorld(V(0.42, 1.25, 0.55));
    const fall = seg(t, tsl - 0.6, tsl + 0.5); const ph = props.phone; ph.visible = true;
    if (fall <= 0) { aim(k, 'R', hand); ph.position.copy(hand).add(V(0, 0.05, 0.12)); ph.rotation.set(-0.4, 0.15, 0); }
    else { const p0 = hand.clone().add(V(0, 0.05, 0.12)); const tt = fall * 1.1; ph.position.copy(p0).add(V(0.3 * tt, 1.2 * tt - 4.5 * tt * tt, 1.1 * tt)); ph.rotation.set(-0.4 + tt * 9, tt * 5, tt * 4); aim(k, 'R', p0.clone().add(V(0.2, -0.15, 0.45))); aim(k, 'L', p0.clone().add(V(-0.15, -0.2, 0.45))); }
    const hit = tsl + 0.32; props.splash.forEach((s) => { const a = seg(t, hit, hit + 0.9); s.visible = a > 0 && a < 1; const tt = a * 1.1; const o = hand.clone().add(V(0.35, 0, 1.2)); s.position.set(o.x + Math.cos(s.userData.a) * s.userData.v * tt * 0.4, S0.y + Math.max(0, s.userData.up * tt - 6 * tt * tt), o.z + Math.sin(s.userData.a) * s.userData.v * tt * 0.4); });
    if (ph.position.y < S0.y - 0.05) ph.visible = false;
    const e = seg(t, 0, tdp); cam(hand.clone().add(V(lerp(1.2, 1.9, e), lerp(0.25, 0.7, e), lerp(3.2, 4.2, e))), hand.clone().add(V(0.2, lerp(0.1, -0.4, e), 0.5)), 46);
    return { label: t < tsl - 0.3 ? { text: '£1,200 PHONE', k: seg(t, 0.1, 0.4), small: true, col: '#5cff7a' } : { text: 'NOOOO!', k: seg(t, tsl - 0.3, tsl), small: true, col: '#ff6a3a' } };
  }
  // underwater: the phone tumbles down into the dark
  const u = t - (tdp - 0.15); deep(30 + u * 60, t); const pp = up(0, 6 - u * 1.2, 0); const ph = props.phone; ph.visible = true; ph.position.copy(pp); ph.rotation.set(u * 2.2, u * 1.4, 0.6 + u); bubbles(pp, t, 1.2);
  cam(pp.clone().add(V(Math.sin(u * 0.5) * 1.6, 0.6, 2.2)), pp, 46);
  return { big: { text: 'DEEPEST HOLE ON EARTH', col: '#7ee8ff', k: seg(u, 0, 0.3) } };
});
// 2 The Mariana Trench. Eleven kilometres down. So I'm going after it.  (crane lowers the sub with me inside)
S((t, d, sh) => {
  const te = wordT(sh, /Eleven/i, 1.4), tg = wordT(sh, /going/i, d * 0.6);
  surface(t); const bp = props.boat.position.clone().add(S0);
  const low = seg(t, tg - 0.4, d + 0.4); const top = bp.clone().add(V(6.2, 3.7, 0)); const subP = V(top.x, lerp(top.y - 2.3, -0.4, sm(low)) + Math.sin(t * 2) * 0.04, top.z);
  const k = subAt(subP, -0.35, t < tg ? 'determined' : 'grin', t, Math.sin(t * 1.7) * 0.05); if (t > tg) { k.armR.rotation.set(-2.7, 0, 0.3 + Math.sin(t * 11) * 0.3); }
  const cbl = props.cable; cbl.visible = true; const ctop = top.clone(), cbot = subP.clone().add(V(0, 1.75, 0)); cbl.position.copy(ctop).add(cbot).multiplyScalar(0.5); cbl.scale.set(1, Math.max(0.1, ctop.distanceTo(cbot)), 1); cbl.rotation.set(0, 0, 0);
  const e = seg(t, 0, d); cam(subP.clone().add(V(lerp(-1.4, -0.6, e), lerp(0.9, 1.6, e), lerp(7.6, 6.6, e))), subP.clone().add(V(0, lerp(0.3, -0.2, e), 0)), 44);
  return { label: t < te - 0.1 ? { text: 'THE MARIANA TRENCH', k: seg(t, 0.1, 0.4), small: true } : t < tg - 0.1 ? { text: '11 KM DOWN', k: seg(t, te - 0.1, te + 0.2), small: true, col: '#7ee8ff' } : { text: "I'M GOING IN", k: seg(t, tg - 0.1, tg + 0.2), small: true, col: '#ffcf2e' }, depth: { m: 0 } };
});
// 3 Two hundred metres. The sunlight fades. By one thousand, it's pitch black.
S((t, d, sh) => {
  const ts = wordT(sh, /sunlight/i, 1.2), tb = wordT(sh, /thousand/i, d * 0.6);
  const depth = t < tb ? lerp(200, 520, seg(t, 0, tb)) : lerp(1000, 1150, seg(t, tb, d)); deep(depth, t);
  const p = up(0, 8 - t * 0.3, 0); const k = subAt(p, 0.25 + Math.sin(t * 0.4) * 0.1, t < tb ? 'smile' : 'worried', t);
  if (t > tb) { k.armL.rotation.set(-0.9, 0, -0.3); k.armR.rotation.set(-0.9, 0, 0.3); }
  bubbles(p.clone().add(V(0, 1.8, 0)), t, 1.5);
  const a = lerp(0.6, 0.15, seg(t, 0, d)); cam(p.clone().add(V(Math.sin(a) * 7.2, lerp(1.6, 0.8, seg(t, 0, d)), Math.cos(a) * 7.2)), p.clone().add(V(0, 0.1, 0)), 44);
  return { label: t < ts - 0.1 ? { text: '200 M', k: seg(t, 0.1, 0.4), small: true } : t < tb - 0.1 ? { text: 'SUNLIGHT FADES', k: seg(t, ts - 0.1, ts + 0.2), small: true, col: '#7ee8ff' } : { text: '1,000 M: PITCH BLACK', k: seg(t, tb - 0.1, tb + 0.2), small: true, col: '#ffffff' }, depth: { m: depth } };
});
// 4 Two thousand metres. A sperm whale swims past. That's about as deep as it can go.
S((t, d, sh) => {
  const tw = wordT(sh, /whale/i, 1.2), td = wordT(sh, /deep/i, d * 0.7);
  const depth = 2000 + t * 6; deep(depth, t, false, 12); props.wLight.intensity = 45;
  const p = up(0, 6, 0); const k = subAt(p, 0.15, t < tw - 0.3 ? 'smile' : t < td ? 'shock' : 'grin', t); k.head.rotation.y = t > tw ? lerp(0, -0.5, seg(t, tw, tw + 0.6)) : 0;
  const wh = props.whale; wh.visible = true; const wx = lerp(9, -13, seg(t, -0.3, d + 1.2)); wh.position.copy(up(wx, 8.7 + Math.sin(t * 0.8) * 0.2, -7)); wh.rotation.set(0, -Math.PI / 2, Math.sin(t * 1.2) * 0.03);
  props.wt.forEach((g2, i) => (g2.rotation.x = Math.sin(t * 2.2 - i * 0.7) * 0.12 * (i + 1) * 0.6));
  const e = seg(t, 0, d); cam(p.clone().add(V(lerp(1.4, -1.2, e), 0.6, 13.5)), p.clone().add(V(lerp(0.8, -0.8, e), 2.6, -3.5)), 54);
  return { label: t < tw - 0.1 ? { text: '2,000 M', k: seg(t, 0.1, 0.4), small: true } : t < td - 0.1 ? { text: 'SPERM WHALE', k: seg(t, tw - 0.1, tw + 0.2), small: true, col: '#7ee8ff' } : { text: 'ITS DEEPEST DIVE', k: seg(t, td - 0.1, td + 0.2), small: true, col: '#ffcf2e' }, depth: { m: depth } };
});
// 5 Three thousand eight hundred metres. The Titanic sits this deep. I tie a foam cup to the outside. Watch it.
S((t, d, sh) => {
  const tt = wordT(sh, /Titanic/i, 1.4), tc = wordT(sh, /foam/i, d * 0.55), tw = wordT(sh, /Watch/i, d - 0.7);
  const depth = 3800; deep(depth, t, false, 14); props.tLight.intensity = 130;
  const ti = props.titanic; ti.visible = true; ti.position.copy(up(-2.5, -1, -11)); ti.rotation.set(0, -1.1, 0);
  const p = up(0.9, 5.9, -2.0); const k = subAt(p, -0.25, t < tt + 0.4 ? 'shock' : t < tc ? 'smile' : 'determined', t);
  props.basket.visible = true; cupScale(0);
  if (t < tc - 0.2) { const e = seg(t, 0, tc); cam(up(lerp(0.2, -0.4, e), lerp(2.6, 2.9, e), lerp(13.5, 12.5, e)), up(-0.6, 4.9, -6), 56); }
  else { k.armR.rotation.set(-1.4, 0, 0.6); const bw = props.basket.getWorldPosition(V(0, 0, 0)); const e = seg(t, tc - 0.2, d); cam(bw.clone().add(V(lerp(1.8, 1.4, e), lerp(0.5, 0.35, e), lerp(2.4, 1.8, e))), bw.clone().add(V(-0.5, 0.05, 0)), 44); }
  return { label: t < tt - 0.1 ? { text: '3,800 M', k: seg(t, 0.1, 0.4), small: true } : t < tc - 0.2 ? { text: 'THE TITANIC', k: seg(t, tt - 0.1, tt + 0.2), small: true, col: '#ffcf2e' } : t < tw - 0.1 ? { text: 'FOAM CUP', k: seg(t, tc - 0.2, tc + 0.1), small: true, col: '#ffffff' } : { text: 'WATCH IT', k: seg(t, tw - 0.1, tw + 0.2), small: true, col: '#ffcf2e' }, depth: { m: depth } };
});
// 6 Eight thousand three hundred metres. The deepest fish ever filmed. A little snailfish. It looks at me like I'm the weird one.
S((t, d, sh) => {
  const tf = wordT(sh, /deepest/i, 1.4), ts = wordT(sh, /snailfish/i, d * 0.5), tl = wordT(sh, /looks/i, d * 0.65), tw = wordT(sh, /weird/i, d - 0.6);
  const depth = 8300 + t * 4; deep(depth, t);
  const p = up(0, 6, 0); const k = subAt(p, 0, t < tl ? 'shock' : t < tw ? 'worried' : 'grin', t * 0.5);
  const f = props.fish; f.visible = true; const app = seg(t, tf - 0.6, ts + 0.3); f.position.copy(p).add(V(lerp(2.6, 0.15, sm(app)) + Math.sin(t * 1.3) * 0.05, 0.75 + Math.sin(t * 1.7) * 0.06, 2.15)); f.rotation.set(0, lerp(-Math.PI / 2, Math.PI, sm(app)) + (t > tl ? Math.sin(t * 2) * 0.15 : 0), 0); props.ft.rotation.y = Math.sin(t * 7) * 0.4;
  if (t > tw) { k.armL.rotation.set(-0.6, 0, -0.9); k.armR.rotation.set(-0.6, 0, 0.9); }
  const e = seg(t, 0, d); const fp = f.position; cam(fp.clone().add(V(lerp(1.2, 0.7, e), lerp(0.35, 0.2, e), lerp(3.4, 2.8, e))), fp.clone().add(V(-0.25, -0.15, -1.6)), 50);
  return { label: t < tf - 0.1 ? { text: '8,300 M', k: seg(t, 0.1, 0.4), small: true } : t < ts - 0.1 ? { text: 'DEEPEST FISH EVER FILMED', k: seg(t, tf - 0.1, tf + 0.2), small: true, col: '#ffcf2e' } : t < tw - 0.1 ? { text: 'SNAILFISH', k: seg(t, ts - 0.1, ts + 0.2), small: true, col: '#ff9ac8' } : { text: "I'M THE WEIRD ONE?", k: seg(t, tw - 0.1, tw + 0.2), small: true, col: '#ffffff' }, depth: { m: depth } };
});
// 7 Ten thousand nine hundred metres. The bottom. Drop Mount Everest in here, and there's still two kilometres of water on top.
S((t, d, sh) => {
  const tb = wordT(sh, /bottom/i, 1.4), te = wordT(sh, /Everest/i, d * 0.45);
  const depth = Math.round(lerp(10850, 10935, seg(t, 0, tb + 0.4))); deep(depth, t, true);
  const land = seg(t, 0, tb + 0.4); const p = up(0, lerp(4.2, 1.95, sm(land)), 0); const k = subAt(p, 0.3, t < tb ? 'shock' : 'grin', t * (1 - land * 0.8));
  props.puff.forEach((m) => { const a = seg(t, tb + 0.2, tb + 2.6); m.visible = a > 0 && a < 1; const r = 1.4 + a * m.userData.v * 2.2; m.position.set(Math.cos(m.userData.a) * r, 0.3 + a * 0.9, Math.sin(m.userData.a) * r); m.material.opacity = 0.55 * (1 - a); });
  const e = seg(t, 0, d); const a = lerp(0.9, 0.35, e); cam(p.clone().add(V(Math.sin(a) * 9, lerp(2.2, 1.2, e), Math.cos(a) * 9)), p.clone().add(V(0, -0.4, 0)), 48);
  if (t >= te - 0.2) return { dark: 0.45, everest: { k: seg(t, te - 0.2, te + 0.6) }, depth: { m: 10935 } };
  return { label: t < tb - 0.1 ? { text: '10,900 M', k: seg(t, 0.1, 0.4), small: true } : { text: 'THE BOTTOM', k: seg(t, tb - 0.1, tb + 0.2), small: true, col: '#ffcf2e' }, depth: { m: depth } };
});
// 8 The water pushes seven tonnes onto every square inch. My foam cup is now the size of a thimble.
S((t, d, sh) => {
  const tc = wordT(sh, /cup/i, d * 0.55), tth = wordT(sh, /thimble/i, d - 0.6);
  deep(10935, t, true); const p = up(0, 1.95, 0); const k = subAt(p, 0.3, t < tc ? 'worried' : 'shock', t * 0.3);
  props.basket.visible = true; const sq = seg(t, 0.2, tc + 0.4); cupScale(sm(sq)); props.cupGhost.visible = t > tc - 0.2;
  const bw = props.basket.getWorldPosition(V(0, 0, 0)); const e = seg(t, 0, d);
  cam(bw.clone().add(V(lerp(1.5, 1.1, e) + Math.sin(t * 0.7) * 0.05, lerp(0.45, 0.3, e), lerp(1.9, 1.5, e))), bw.clone().add(V(-0.45, -0.05, 0)), 42); shake(t < tc ? 0.01 : 0, t);
  return { label: t < tc - 0.1 ? { text: '7 TONNES PER SQUARE INCH', k: seg(t, 0.1, 0.4), small: true, col: '#ff6a3a' } : t < tth - 0.1 ? { text: 'MY FOAM CUP...', k: seg(t, tc - 0.1, tc + 0.2), small: true } : { text: 'THIMBLE SIZED', k: seg(t, tth - 0.1, tth + 0.2), small: true, col: '#ffcf2e' }, depth: { m: 10935 }, squash: t > tc - 0.2 ? { k: seg(t, tc - 0.2, tc + 0.3) } : null };
});
// 9 And there it is. My phone. Four hours down. One percent battery. One new message. It's from Mum. Did you take the bins out?
S((t, d, sh) => {
  const tp = wordT(sh, /phone/i, 1.0), tf = wordT(sh, /Four/i, d * 0.25), to = wordT(sh, /percent/i, d * 0.4) - 0.3, tn = wordT(sh, /text/i, d * 0.55), tm = wordT(sh, /mum/i, d * 0.7), tdd = wordT(sh, /Did/i, d * 0.78);
  deep(10935, t, true); const p = up(0, 1.95, 0); const k = subAt(p, 0, t < tf ? 'shock' : t < tdd ? 'smile' : 'worried', t * 0.3);
  const bph = props.bedPhone; bph.visible = true; props.phGlow.intensity = 2.5;
  const grab = seg(t, tp + 0.2, tf + 0.6); props.arm.rotation.x = lerp(0, 0.75, sm(grab));
  props.sub.updateMatrixWorld(true); const cw = props.claw.localToWorld(V(0, -0.06, 0.18));
  const rest = up(0.0, 0.03, 2.55); bph.position.copy(rest.clone().lerp(cw, sm(seg(t, tp + 0.9, tf + 0.6)))); bph.rotation.set(0, 0.2, 0);
  const lift = seg(t, tp + 0.9, tf + 0.6); if (lift > 0) bph.position.y = Math.max(bph.position.y, lerp(0.03, cw.y, lift));
  if (t < tf) { const e = seg(t, 0, tf); cam(p.clone().add(V(lerp(2.2, 1.4, e), lerp(0.4, 0.2, e), lerp(7.2, 6.0, e))), p.clone().add(V(0, -1.4, 1.6)), 46); return { label: t < tp - 0.1 ? { text: 'THERE IT IS', k: seg(t, 0.05, 0.35), small: true } : { text: 'MY PHONE!', k: seg(t, tp - 0.1, tp + 0.2), small: true, col: '#5cff7a' }, depth: { m: 10935 } }; }
  if (t < to) { const e = seg(t, tf, to); cam(p.clone().add(V(lerp(-1.0, -0.6, e), 0.4, 4.8)), p.clone().add(V(0, 0.0, 0)), 44); return { label: { text: '4 HOURS DOWN', k: seg(t, tf - 0.1, tf + 0.2), small: true, col: '#7ee8ff' }, depth: { m: 10935 } }; }
  const e = seg(t, to, d); cam(p.clone().add(V(0.5, 0.1, 5.0)), p.clone().add(V(0, 0.2, 0)), 44);
  return { dark: 0.35 * seg(t, to, to + 0.3), phone: { k: seg(t, to, to + 0.35), batt: true, msg: t > tn - 0.15, mk: seg(t, tn - 0.15, tn + 0.2), from: t > tm - 0.15, bins: t > tdd - 0.15 }, capY: 0.86 };
});
// 10 What would you go eleven kilometres for?
S((t, d, sh) => {
  deep(lerp(10935, 10700, seg(t, 0, d)), t, true); const p = up(0, 1.95 + t * 0.9, 0); const k = subAt(p, 0.25, 'grin', t);
  k.armR.rotation.set(-2.7, 0, 0.35 + Math.sin(t * 11) * 0.3); props.basket.visible = true; cupScale(1);
  bubbles(p.clone().add(V(0, 1.8, 0)), t, 1.6);
  const e = seg(t, 0, d); cam(up(lerp(2.4, 3.0, e), lerp(2.6, 4.6, e), lerp(9.0, 10.4, e)), p.clone().add(V(0, -0.4, 0)), 46);
  return { q: { a: 'WHAT WOULD YOU', b: 'GO 11 KM FOR?', k: seg(t, 0.1, 0.45) }, depth: { m: Math.round(lerp(10935, 10700, seg(t, 0, d))) } };
});
