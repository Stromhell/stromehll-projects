// "My Cat Shrank Me": a shrink remote under a sitting cat; ten times smaller per click. Real small-scale physics. Every frame a pure function of t.
function signTex(text, bg, fg) { return canvasTex(512, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.fillStyle = fg; g.font = '78px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68); }); }
const U = (m) => m / 0.74; // metres -> scene units (kid 1.7 m = 2.3 u)
const HOME0 = V(600, 0, 0), MIC0 = V(900, 0, 0);
let kidC, cat;
function woodTex() { return canvasTex(1024, 1024, (g) => { for (let i = 0; i < 8; i++) { const c = ['#b07a48', '#a8703f', '#b8845a', '#9e6a3c'][i % 4]; g.fillStyle = c; g.fillRect(0, i * 128, 1024, 128); g.strokeStyle = 'rgba(60,30,10,0.35)'; g.lineWidth = 3; g.strokeRect(0, i * 128, 1024, 128); for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(70,40,20,${0.08 + hash(i * 20 + k) * 0.12})`; g.lineWidth = 1 + hash(k + i) * 2; g.beginPath(); const y = i * 128 + 8 + hash(i * 31 + k) * 112; g.moveTo(0, y); for (let x = 0; x <= 1024; x += 64) g.lineTo(x, y + Math.sin(x * 0.01 + k) * 4); g.stroke(); } const jx = hash(i + 77) * 900; g.fillStyle = 'rgba(40,20,8,0.5)'; g.fillRect(jx, i * 128, 4, 128); } }); }
function grainTex() { return canvasTex(1024, 1024, (g) => { g.fillStyle = '#a8703f'; g.fillRect(0, 0, 1024, 1024); for (let k = 0; k < 90; k++) { g.strokeStyle = `rgba(${60 + hash(k) * 40},${30 + hash(k + 1) * 20},10,${0.15 + hash(k + 2) * 0.25})`; g.lineWidth = 2 + hash(k + 3) * 10; g.beginPath(); const y = hash(k + 4) * 1024; g.moveTo(0, y); for (let x = 0; x <= 1024; x += 32) g.lineTo(x, y + Math.sin(x * 0.006 + k) * 18); g.stroke(); } for (let k = 0; k < 400; k++) { g.fillStyle = `rgba(255,230,190,${hash(k + 9) * 0.25})`; g.fillRect(hash(k + 5) * 1024, hash(k + 6) * 1024, 2 + hash(k) * 6, 2); } }); }
function catFace(kind) { return canvasTex(256, 256, (g) => {
  const eye = (x, open) => { g.fillStyle = '#9ad94a'; g.beginPath(); g.ellipse(x, 100, 30, open ? 34 : 6, 0, 0, 7); g.fill(); if (open) { g.fillStyle = '#111'; g.beginPath(); g.ellipse(x, 100, 8, 28, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 10, 86, 7, 0, 7); g.fill(); } };
  const shut = kind === 'sneeze'; eye(78, !shut); eye(178, !shut);
  if (shut) { g.strokeStyle = '#2a1a10'; g.lineWidth = 9; g.lineCap = 'round'; for (const x of [78, 178]) { g.beginPath(); g.moveTo(x - 28, 92); g.lineTo(x + 26, 106); g.stroke(); } }
  g.fillStyle = '#e88a9a'; g.beginPath(); g.moveTo(112, 146); g.lineTo(144, 146); g.lineTo(128, 164); g.closePath(); g.fill();
  g.strokeStyle = '#3a2416'; g.lineWidth = 5; g.beginPath(); g.moveTo(128, 164); g.lineTo(128, 176); g.moveTo(128, 176); g.quadraticCurveTo(114, 190, 102, 178); g.moveTo(128, 176); g.quadraticCurveTo(142, 190, 154, 178); g.stroke();
  if (kind === 'sneeze') { g.fillStyle = '#5a1a20'; g.beginPath(); g.ellipse(128, 196, 24, 20, 0, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 3; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(128 + s * 40, 168 + i * 8); g.lineTo(128 + s * 120, 156 + i * 16); g.stroke(); }
}); }
function makeCat() {
  const root = new THREE.Group(), fur = P('#e2873a', { roughness: 0.6, clearcoat: 0.2 }), cream = P('#f6dcb4', { roughness: 0.6, clearcoat: 0.2 }), str = P('#b85c22', { roughness: 0.6 });
  const body = new THREE.Group(); root.add(body);
  add(body, box(U(0.2), U(0.22), U(0.36), fur, U(0.05)), 0, U(0.16), -U(0.04)); // sitting haunch
  add(body, box(U(0.17), U(0.2), U(0.14), cream, U(0.04)), 0, U(0.2), U(0.1)); // chest
  for (let i = 0; i < 4; i++) add(body, box(U(0.205), U(0.025), U(0.06), str, U(0.01)), 0, U(0.24), -U(0.16) + i * U(0.07));
  const head = new THREE.Group(); add(body, head, 0, U(0.36), U(0.1));
  add(head, box(U(0.17), U(0.14), U(0.14), fur, U(0.045)), 0, 0, 0);
  add(head, box(U(0.09), U(0.05), U(0.05), cream, U(0.02)), 0, -U(0.035), U(0.065));
  for (const s of [-1, 1]) { const e = add(head, new THREE.Mesh(new THREE.ConeGeometry(U(0.035), U(0.06), 4), fur), s * U(0.055), U(0.09), 0); e.rotation.y = Math.PI / 4; add(head, new THREE.Mesh(new THREE.ConeGeometry(U(0.02), U(0.035), 4), P('#e8a0a8')), s * U(0.055), U(0.085), U(0.012)).rotation.y = Math.PI / 4; }
  const faceMat = new THREE.MeshBasicMaterial({ map: catFace('open'), transparent: true });
  add(head, new THREE.Mesh(new THREE.PlaneGeometry(U(0.16), U(0.16)), faceMat), 0, U(0.0), U(0.0712));
  const paws = []; for (const s of [-1, 1]) { const g = new THREE.Group(); add(body, g, s * U(0.05), U(0.3), U(0.12)); add(g, box(U(0.05), U(0.28), U(0.05), fur, U(0.02)), 0, -U(0.14), 0); add(g, box(U(0.055), U(0.03), U(0.07), cream, U(0.015)), 0, -U(0.285), U(0.01)); paws.push(g); }
  const tail = new THREE.Group(); add(body, tail, 0, U(0.06), -U(0.22)); for (let i = 0; i < 6; i++) add(tail, box(U(0.04), U(0.04), U(0.06), i % 2 ? str : fur, U(0.015)), U(0.02) * i, 0, -U(0.05) * i);
  root.visible = false; scene.add(root); return { root, body, head, paws, tail, faceMat, faces: { open: catFace('open'), sneeze: catFace('sneeze') } };
}
function makeRemote() {
  const r = new THREE.Group();
  add(r, box(U(0.05), U(0.02), U(0.2), P('#1d2026', { roughness: 0.4 }), U(0.008)), 0, U(0.01), 0);
  add(r, new THREE.Mesh(new THREE.PlaneGeometry(U(0.034), U(0.02)), new THREE.MeshBasicMaterial({ map: signTex('x 1/10', '#0e2a1c', '#5cff9a'), toneMapped: false })), 0, U(0.0205), -U(0.06)).rotation.x = -Math.PI / 2;
  r.userData.down = add(r, box(U(0.022), U(0.008), U(0.022), P('#e33b3b', { emissive: '#ff2a2a', emissiveIntensity: 0.4 }), U(0.004)), 0, U(0.022), U(0.0));
  r.userData.up = add(r, box(U(0.022), U(0.008), U(0.022), P('#3bc46a', { emissive: '#2aff6a', emissiveIntensity: 0.2 }), U(0.004)), 0, U(0.022), U(0.05));
  return r;
}
function buildHome() {
  const h = new THREE.Group(); scene.add(h); props.home = h; h.position.copy(HOME0);
  const wood = M('#b07a48', { map: rep(woodTex(), 6, 6), roughness: 0.55 });
  add(h, box(U(12), U(0.04), U(12), wood, 0), 0, -U(0.02), 0);
  const wallM = M('#efe0c4', { map: rep(wallTex('#efe0c4', 'siding'), 6, 2) });
  add(h, box(U(12), U(2.6), U(0.1), wallM, 0), 0, U(1.3), -U(4)); add(h, box(U(0.1), U(2.6), U(12), wallM, 0), -U(5), U(1.3), 0);
  add(h, box(U(0.1), U(2.6), U(12), wallM, 0), U(5), U(1.3), 0); add(h, box(U(12), U(2.6), U(0.1), wallM, 0), 0, U(1.3), U(5)); add(h, box(U(12), U(0.1), U(0.04), P('#ffffff'), 0), 0, U(0.05), -U(3.94)); add(h, box(U(0.04), U(0.1), U(12), P('#ffffff'), 0), -U(4.94), U(0.05), 0);
  add(h, box(U(1.6), U(1.2), U(0.05), M('#bfe3ff', { emissive: '#d8f0ff', emissiveIntensity: 0.9 }), 0), U(1.0), U(1.5), -U(3.94)); add(h, box(U(1.7), U(0.06), U(0.1), P('#ffffff'), 0), U(1.0), U(0.88), -U(3.92));
  // sofa
  const sofa = P('#2f7f86', { roughness: 0.7, clearcoat: 0.1 });
  add(h, box(U(2.0), U(0.42), U(0.9), sofa, U(0.08)), -U(1.6), U(0.21), -U(3.4)); add(h, box(U(2.0), U(0.5), U(0.22), sofa, U(0.08)), -U(1.6), U(0.65), -U(3.8)); for (const s of [-1, 1]) add(h, box(U(0.22), U(0.62), U(0.9), sofa, U(0.08)), -U(1.6) + s * U(0.95), U(0.31), -U(3.4));
  for (const x of [-2.1, -1.1]) add(h, box(U(0.8), U(0.14), U(0.7), P('#3a929a', { roughness: 0.7 }), U(0.06)), U(x), U(0.48), -U(3.35));
  // rug
  add(h, mesh(new THREE.CylinderGeometry(U(1.4), U(1.4), U(0.012), 48), M('#c8544a', { roughness: 0.95 })), -U(0.6), U(0.006), U(0.2));
  add(h, mesh(new THREE.CylinderGeometry(U(1.0), U(1.0), U(0.014), 48), M('#f0c27a', { roughness: 0.95 })), -U(0.6), U(0.007), U(0.2));
  // kitchen table + chair
  const tw = P('#8a5a34', { roughness: 0.5 });
  const tbl = new THREE.Group(); add(h, tbl, U(2.2), 0, -U(1.2)); props.tableTop = U(0.75);
  add(tbl, box(U(1.4), U(0.05), U(0.9), M('#8a5a34', { map: rep(woodTex(), 1, 1), roughness: 0.45 }), U(0.01)), 0, U(0.725), 0);
  for (const [x, z] of [[-0.62, -0.38], [0.62, -0.38], [-0.62, 0.38], [0.62, 0.38]]) add(tbl, box(U(0.06), U(0.7), U(0.06), tw, U(0.01)), U(x), U(0.35), U(z));
  add(tbl, box(U(0.42), U(0.04), U(0.42), tw, U(0.01)), 0, U(0.45), U(0.75)); for (const [x, z] of [[-0.18, 0.57], [0.18, 0.57], [-0.18, 0.93], [0.18, 0.93]]) add(tbl, box(U(0.04), U(0.45), U(0.04), tw, U(0.01)), U(x), U(0.225), U(z)); add(tbl, box(U(0.42), U(0.45), U(0.04), tw, U(0.01)), 0, U(0.69), U(0.95));
  add(tbl, mesh(new THREE.CylinderGeometry(U(0.09), U(0.07), U(0.1), 24), P('#ffffff')), U(0.3), U(0.8), -U(0.1)); add(tbl, mesh(new THREE.CylinderGeometry(U(0.13), U(0.13), U(0.015), 32), P('#e9edf2')), -U(0.35), U(0.757), U(0.1));
  // plant + lamp
  add(h, mesh(new THREE.CylinderGeometry(U(0.16), U(0.12), U(0.3), 20), P('#d2693c')), U(0.0), U(0.15), -U(3.6)); for (let i = 0; i < 7; i++) { const l = add(h, box(U(0.08), U(0.5), U(0.02), P('#3f9a4a'), U(0.01)), U((hash(i) - 0.5) * 0.15), U(0.5), -U(3.6) + U((hash(i + 3) - 0.5) * 0.15)); l.rotation.set((hash(i + 1) - 0.5) * 0.9, i, (hash(i + 2) - 0.5) * 0.9); }
  add(h, mesh(new THREE.CylinderGeometry(U(0.02), U(0.02), U(1.5), 10), P('#333')), -U(4.3), U(0.75), -U(3.3)); add(h, mesh(new THREE.ConeGeometry(U(0.25), U(0.3), 24, 1, true), P('#f3e3c0', { side: THREE.DoubleSide, emissive: '#ffd890', emissiveIntensity: 0.6 })), -U(4.3), U(1.55), -U(3.3));
  props.remote = makeRemote(); add(h, props.remote, -U(0.4), 0, U(0.4)); props.remote.rotation.y = 0.5;
  props.lockbox = new THREE.Group(); scene.add(props.lockbox); add(props.lockbox, box(U(0.3), U(0.16), U(0.22), P('#6a7480', { metalness: 0.6, roughness: 0.35 }), U(0.02)), 0, U(0.08), 0); add(props.lockbox, box(U(0.06), U(0.07), U(0.02), P('#d8b43a', { metalness: 0.8 }), U(0.01)), 0, U(0.1), U(0.12)); props.lockbox.visible = false;
  // dust motes (home scale) drifting to the cat's nose
  const dm = new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.8 });
  props.motes = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 6, 4), dm); m.visible = false; scene.add(m); props.motes.push(m); }
}
// scale the home around the kid: local point lp (home units, unscaled) lands on HOME0
function homeAt(F, lp) { const h = props.home; h.scale.setScalar(F); h.position.set(HOME0.x - lp.x * F, HOME0.y - lp.y * F, HOME0.z - lp.z * F); h.updateMatrixWorld(true); }
const hw = (F, lp, x, y, z) => { const h = props.home; return V(h.position.x + (x) * F, h.position.y + (y) * F, h.position.z + (z) * F); };
function catAt(F, x, z, ry) { cat.root.visible = true; cat.root.scale.setScalar(F); const p = props.home.position; cat.root.position.set(p.x + x * F, p.y, p.z + z * F); cat.root.rotation.set(0, ry, 0); cat.head.rotation.set(0, 0, 0); cat.paws.forEach((q) => q.rotation.set(0, 0, 0)); cat.faceMat.map = cat.faces.open; return cat; }
function remoteUnderPaw(c, F, fwd = 0) { c.root.updateMatrixWorld(true); const w = c.paws[1].localToWorld(V(0, -U(0.285), U(0.01))); const h = props.home; const r = props.remote; r.position.set((w.x - h.position.x) / F, 0, (w.z - h.position.z) / F); r.position.add(V(Math.sin(c.root.rotation.y), 0, Math.cos(c.root.rotation.y)).multiplyScalar(-fwd)); r.rotation.y = c.root.rotation.y; c.paws[1].position.y += U(0.021); }
function catCam(c, l, tg, fov) { c.root.updateMatrixWorld(true); cam(c.root.localToWorld(V(U(l[0]), U(l[1]), U(l[2]))), c.root.localToWorld(V(U(tg[0]), U(tg[1]), U(tg[2]))), fov); }
function buildMicro() {
  const m = new THREE.Group(); scene.add(m); m.position.copy(MIC0); props.micro = m;
  props.mfloor = add(m, mesh(new THREE.PlaneGeometry(400, 400), M('#a8703f', { map: rep(grainTex(), 12, 12), roughness: 0.5 }), false), 0, 0, 0); props.mfloor.rotation.x = -Math.PI / 2;
  const water = new THREE.MeshPhysicalMaterial({ color: '#dff4ff', roughness: 0.02, metalness: 0, transmission: 1, thickness: 0.8, ior: 1.12, clearcoat: 1, transparent: true, opacity: 1, envMapIntensity: 1.4 });
  props.drop = mesh(new THREE.SphereGeometry(1, 64, 40), water, false); props.drop.visible = false; scene.add(props.drop);
  props.rice = mesh(new THREE.CapsuleGeometry(1.05, 6.6, 12, 32), P('#fbf6ea', { roughness: 0.35, clearcoat: 0.6, sheen: 1, sheenColor: new THREE.Color('#ffffff') })); props.rice.visible = false; scene.add(props.rice);
  // crumbs + lint on the micro floor
  props.crumbs = []; for (let i = 0; i < 26; i++) { const c = mesh(new THREE.DodecahedronGeometry(0.4 + hash(i) * 1.2, 0), P(i % 3 ? '#d9b27a' : '#f2e6cc', { roughness: 0.8 })); c.visible = false; scene.add(c); props.crumbs.push(c); }
  // ant (5 mm) for scale
  const ant = new THREE.Group(); const ak = P('#1c1412', { roughness: 0.3, clearcoat: 0.9 }); scene.add(ant); props.ant = ant;
  add(ant, mesh(new THREE.SphereGeometry(1, 24, 16), ak), 0, 1.3, -2.2).scale.set(1.3, 1.1, 1.8); add(ant, mesh(new THREE.SphereGeometry(1, 20, 14), ak), 0, 1.3, 0).scale.set(0.6, 0.55, 1.0); add(ant, mesh(new THREE.SphereGeometry(1, 20, 14), ak), 0, 1.5, 1.6).scale.set(0.9, 0.85, 0.85);
  ant.userData.legs = []; for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, g = new THREE.Group(); add(ant, g, s * 0.4, 1.2, -0.6 + Math.floor(i / 2) * 0.6); const a = add(g, mesh(new THREE.CylinderGeometry(0.1, 0.08, 2.2, 8), ak), s * 0.9, -0.2, 0); a.rotation.z = s * 1.0; ant.userData.legs.push(g); }
  for (const s of [-1, 1]) { const a = add(ant, mesh(new THREE.CylinderGeometry(0.06, 0.05, 2.2, 8), ak), s * 0.4, 2.6, 2.4); a.rotation.set(0.9, 0, s * 0.4); }
  ant.visible = false;
  // cat tongue
  const tg = new THREE.Group(); scene.add(tg); props.tongue = tg; const tm = P('#e87a8a', { roughness: 0.45, clearcoat: 0.5 });
  add(tg, box(16, 3, 30, tm, 1.4), 0, 0, 0); const pap = P('#f29aa8', { roughness: 0.5 }); add(tg, mesh(new THREE.CylinderGeometry(8, 8, 3, 32), tm), 0, 0, -15); for (let i = 0; i < 160; i++) { const c = add(tg, mesh(new THREE.ConeGeometry(0.16, 0.5, 5), pap), (hash(i) - 0.5) * 14, -1.6, (hash(i + 4) - 0.5) * 27); c.rotation.x = Math.PI + 0.6; }
  tg.visible = false;
  // dust mite (300 um), eyeless
  const mi = new THREE.Group(); scene.add(mi); props.mite = mi; const mm = P('#efe4cf', { roughness: 0.4, clearcoat: 0.6, transmission: 0.2, thickness: 1 });
  add(mi, mesh(new THREE.SphereGeometry(1, 32, 24), mm), 0, 1.7, 0).scale.set(1.6, 1.15, 2.1); add(mi, mesh(new THREE.SphereGeometry(1, 20, 14), P('#d9b89a', { roughness: 0.5 })), 0, 1.4, 2.1).scale.set(0.55, 0.45, 0.6);
  for (let i = 0; i < 26; i++) { const b = add(mi, mesh(new THREE.CylinderGeometry(0.03, 0.01, 1.4, 5), P('#cdb89a')), (hash(i) - 0.5) * 2.6, 2.5 + hash(i + 1) * 0.4, (hash(i + 2) - 0.5) * 3.2); b.rotation.set((hash(i + 3) - 0.5) * 1.2, 0, (hash(i + 5) - 0.5) * 1.2); }
  mi.userData.legs = []; for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1, g = new THREE.Group(); add(mi, g, s * 1.2, 1.4, -1.2 + Math.floor(i / 2) * 0.8); const a = add(g, mesh(new THREE.CylinderGeometry(0.14, 0.08, 2.4, 8), P('#d9c4a4', { roughness: 0.5 })), s * 1.0, -0.5, 0); a.rotation.z = s * 1.1; mi.userData.legs.push(g); }
  mi.visible = false;
  // hair fibre (as thick as the kid is tall at 170 um)
  const pw = new THREE.Group(); scene.add(pw); props.bigPaw = pw; const furM = P('#e2873a', { roughness: 0.6, clearcoat: 0.2 });
  add(pw, box(8, 8, 46, furM, 2.5), 0, 4, -22); add(pw, box(8.6, 5, 8, P('#f6dcb4', { roughness: 0.6 }), 2.4), 0, 2.6, 2); for (let i = 0; i < 4; i++) add(pw, box(1.8, 1.4, 1.6, P('#e8a0a8'), 0.6), -2.7 + i * 1.8, 0.4, 5.6); for (let i = 0; i < 3; i++) add(pw, box(1.2, 0.5, 4, P('#b85c22'), 0.2), -2.4 + i * 2.4, 8.05, -8 - i * 3); pw.visible = false;
  props.hair = mesh(new THREE.CylinderGeometry(1.15, 1.15, 120, 32), P('#3a2618', { roughness: 0.35, clearcoat: 0.8 })); props.hair.visible = false; scene.add(props.hair);
  props.fibres = []; for (let i = 0; i < 8; i++) { const f = mesh(new THREE.CylinderGeometry(0.4, 0.4, 80, 12), P(['#8aa0c8', '#d8d0c0', '#c87a6a'][i % 3], { roughness: 0.8 })); f.visible = false; scene.add(f); props.fibres.push(f); }
  // red blood cell (8 um, biconcave) + flying specks
  const rbc = new THREE.Group(); scene.add(rbc); props.rbc = rbc; const rm = P('#d42b2b', { roughness: 0.35, clearcoat: 0.7, transmission: 0.15, thickness: 0.5 });
  add(rbc, mesh(new THREE.TorusGeometry(0.42, 0.17, 20, 48), rm), 0, 0, 0); add(rbc, mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.12, 40), rm), 0, 0, 0).rotation.x = Math.PI / 2; rbc.visible = false;
  props.specks = []; for (let i = 0; i < 70; i++) { const s = mesh(i % 5 ? new THREE.DodecahedronGeometry(0.05 + hash(i) * 0.25, 0) : new THREE.IcosahedronGeometry(0.3, 1), P(i % 5 ? '#e8dcc4' : '#f2c84a', { roughness: 0.8 }), false); s.visible = false; scene.add(s); props.specks.push(s); }
  // virus (100 nm) for the "three more clicks" beat
  const vir = new THREE.Group(); scene.add(vir); props.virus = vir; const vm = P('#6ad0c0', { roughness: 0.4, clearcoat: 0.6 });
  add(vir, mesh(new THREE.IcosahedronGeometry(1, 3), vm), 0, 0, 0); for (let i = 0; i < 60; i++) { const th = Math.acos(1 - 2 * (i + 0.5) / 60), ph = i * 2.39996; const d = V(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)); const sp = add(vir, mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.35, 6), P('#e85a8a')), d.x * 1.12, d.y * 1.12, d.z * 1.12); sp.lookAt(d.clone().multiplyScalar(3)); sp.rotateX(Math.PI / 2); add(vir, mesh(new THREE.SphereGeometry(0.09, 8, 6), P('#ff8ab0')), d.x * 1.3, d.y * 1.3, d.z * 1.3); }
  vir.visible = false;
}
function buildExtra() {
  buildHome(); buildMicro();
  props.shards = []; props.rings = []; props.dust = []; props.cone = { visible: false }; props.board = { visible: false };
  cat = makeCat();
  kidC = makeChar({ noBulb: true, shirt: '#e0572e', pants: '#2b3a5a', hair: '#2a1a10', hairStyle: 'spiky' });
  for (const m of [kidC.faceMat, cat.faceMat]) { m.transparent = false; m.alphaTest = 0.5; m.needsUpdate = true; }
}

// ---------- helpers ----------
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = (sh.words || []).find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };
function shake(amt, t) { if (amt <= 0) return; const o = V((hash(Math.floor(t * 40)) - 0.5) * amt, (hash(Math.floor(t * 40) + 9) - 0.5) * amt, 0); camera.position.add(o); }
const SIZE_COL = '#7ee8ff';
function kid(x, y, z, ry, size, fc = 'shock') { const k = show(kidC, x, y, z, ry); face(k, fc); k.cntMat.map = counterTex(size, SIZE_COL); return k; }
const IN_LOOK = { bloomK: 0.35, expK: 1.0, hemiK: 1.2, envK: 1.3 };
function indoor() { setLook(0, IN_LOOK); props.home.visible = true; skyMat.uniforms.top.value.set('#efe0c4'); skyMat.uniforms.bot.value.set('#efe0c4'); scene.fog.near = 4000; scene.fog.far = 9000; }
function micro(col = '#e9d2b0') { setLook(0, { bloomK: 0.4, expK: 1.0, hemiK: 1.1, envK: 1.4 }); scene.fog.color.set(col); scene.fog.near = 60; scene.fog.far = 260; props.micro.visible = true; skyMat.uniforms.top.value.set(col).multiplyScalar(0.8); skyMat.uniforms.bot.value.set(col); }
function crumbs(seed = 0, spread = 60) { props.crumbs.forEach((c, i) => { c.visible = true; const a = hash(i + seed) * 6.28, r = 6 + hash(i + seed + 40) * spread; c.position.set(MIC0.x + Math.cos(a) * r, 0.3, MIC0.z + Math.sin(a) * r - 10); c.rotation.set(i, i * 2, 0); }); }
function antWalk(x, z, ry, d) { const a = props.ant; a.visible = true; a.position.set(x, 0, z); a.rotation.y = ry; a.userData.legs.forEach((g, i) => (g.rotation.y = Math.sin(d * 3 + (i % 2 ? 0 : Math.PI) + Math.floor(i / 2)) * 0.35)); }
function waterDrop(c, r, sq = 0.78) { const d = props.drop; d.visible = true; d.position.copy(c); d.scale.set(r, r * sq, r); }
function motes(t, base, tgt, k, sc) { props.motes.forEach((m, i) => { const a = (t * 0.25 + hash(i)) % 1; const p = base.clone().add(V((hash(i + 1) - 0.5) * 3, (hash(i + 2) - 0.2) * 2, (hash(i + 3) - 0.5) * 3).multiplyScalar(sc)); p.lerp(tgt, a * k); m.visible = true; m.position.copy(p); m.scale.setScalar(sc * (0.012 + hash(i + 5) * 0.02)); }); }
// pose: kid arms up holding something above head
function armsUp(k, a = 3.0) { k.armL.rotation.x = -a; k.armR.rotation.x = -a; k.armL.rotation.z = 0.25; k.armR.rotation.z = -0.25; }
function flail(k, t, a = 1) { k.armL.rotation.set(-2.2 + Math.sin(t * 13) * 0.6 * a, 0, -0.6); k.armR.rotation.set(-2.2 + Math.sin(t * 13 + 2) * 0.6 * a, 0, 0.6); k.legL.rotation.x = Math.sin(t * 11) * 0.5 * a; k.legR.rotation.x = -Math.sin(t * 11) * 0.5 * a; }
const LP = V(-U(0.75), 0, U(0.75)); // where the kid stands in the living room (home units)

// 1 My cat shrank me to 1.7 mm. Then one drop of water grabbed me like glue.  (cold open in the micro world, giant cat looming)
S((t, d, sh) => {
  micro(); crumbs(3); const tg = wordT(sh, /drop/i, d * 0.45);
  catAt(1, 0, 0, 0); cat.root.scale.setScalar(150); cat.root.position.set(MIC0.x - 1 + Math.sin(t * 0.6) * 1.5, -51, MIC0.z - 90); cat.head.rotation.x = 0.25; cat.head.rotation.z = Math.sin(t * 0.9) * 0.06;
  const k = kid(MIC0.x, 0, MIC0.z, 0.3, '1.7 mm', t < tg ? 'worried' : 'scream');
  if (t < tg) { k.head.rotation.x = -0.35; k.head.rotation.y = 0.2 * Math.sin(t * 1.2); idle(k, t); const e = eio(seg(t, 0, tg)); cam(V(MIC0.x + lerp(2.5, 1.2, e), lerp(1.2, 1.9, e), MIC0.z + lerp(13, 8.5, e)), V(MIC0.x - 0.2, lerp(5.5, 3.6, e), MIC0.z - 4), 50); }
  const fall = seg(t, tg - 0.55, tg); if (t > tg - 0.55) { const r = 2.6; const y = lerp(16, r * 0.7, eo(fall)); waterDrop(V(MIC0.x, y, MIC0.z), r, t < tg ? 1.08 : 0.74 + Math.sin((t - tg) * 18) * 0.05 * (1 - seg(t, tg, tg + 0.8))); }
  if (t >= tg) { flail(k, t, 0.5); k.body.position.y = 0.15; const e = seg(t, tg, d); cam(V(MIC0.x + lerp(8, 4.5, e), lerp(4.2, 2.8, e), MIC0.z + lerp(13, 10, e)), V(MIC0.x, 1.9, MIC0.z), 40); shake(0.25 * (1 - seg(t, tg, tg + 0.5)), t); }
  scene.fog.near = 120; scene.fog.far = 500;
  return { big: { text: '1.7 mm', sub: 'SMALLER THAN AN ANT', k: seg(t, 0.15, 0.45), col: SIZE_COL }, flash: t > tg ? 0.4 * (1 - seg(t, tg, tg + 0.25)) : 0 };
});
// 2 It started with a shrink remote. Ten times smaller every click. My cat sat on the button, and she will not move.
S((t, d, sh) => {
  indoor(); homeAt(1, LP); const tt = wordT(sh, /Ten/i, d * 0.3), tc = wordT(sh, /cat/i, d * 0.55);
  const CP = LP.clone().add(V(U(0.32), 0, -U(0.34))); const c = catAt(1, CP.x, CP.z, -0.76); c.tail.rotation.y = Math.sin(t * 2) * 0.3; remoteUnderPaw(c, 1);
  const rp = props.remote.getWorldPosition(new THREE.Vector3()); const blink = Math.sin(t * 12) > 0 ? 1 : 0;
  const k = kid(HOME0.x, 0, HOME0.z, 2.4, '1.7 m', t < tc ? 'worried' : 'shock'); idle(k, t);
  if (t < tt) { const e = seg(t, 0, tt); const fr = V(Math.sin(2.4), 0, Math.cos(2.4)); const mid = rp.clone().lerp(V(HOME0.x, 0, HOME0.z), 0.5); cam(mid.clone().add(fr.clone().multiplyScalar(lerp(4.2, 3.6, e))).add(V(1.2, lerp(1.9, 1.6, e), 0.6)), mid.clone().add(V(0, 0.9, 0)), 44); }
  else if (t < tc) { const e = seg(t, tt, tc); props.remote.userData.down.material.emissiveIntensity = 0.4 + 1.6 * blink; cam(rp.clone().add(V(lerp(0.75, 0.6, e), 0.32, lerp(0.15, 0.1, e))), rp.clone().add(V(0, 0.06, 0)), 30); }
  else { const e = seg(t, tc, d); const mid = rp.clone().lerp(V(HOME0.x, 0, HOME0.z), 0.5); catCam(c, [lerp(0.42, 0.36, e), 0.38, lerp(0.62, 0.55, e)], [0, 0.2, 0.1], 44); k.root.visible = false; c.head.rotation.y = Math.sin(t * 1.5) * 0.15; k.armL.rotation.x = -1.0; k.armR.rotation.x = -1.0; k.armL.rotation.z = 0.35; k.armR.rotation.z = -0.35; props.remote.userData.down.material.emissiveIntensity = 0.4 + 1.6 * blink; }
  if (t > d - 0.6) { k.root.visible = true; k.body.scale.setScalar(k.s * (1 - seg(t, d - 0.6, d) * 0.9)); cam(V(HOME0.x + 2.2, 1.4, HOME0.z + 2.4), V(HOME0.x, 0.6, HOME0.z), 44); }
  return { label: t > tt && t < tc ? { text: 'x 1/10 PER CLICK', k: seg(t, tt, tt + 0.3), small: true, col: '#ff5a5a' } : null, flash: t > d - 0.35 ? 0.5 * seg(t, d - 0.35, d) : 0 };
});
// 3 Seventeen centimetres. She thinks I'm a toy. And dust makes her twitch. Remember that.
S((t, d, sh) => {
  indoor(); const F = 10; homeAt(F, LP); const td = wordT(sh, /dust/i, d * 0.55);
  const CP = LP.clone().add(V(U(0.22), 0, -U(0.22))); const c = catAt(F, CP.x, CP.z, -0.785); const k = kid(HOME0.x, 0, HOME0.z, 2.356, '17 cm', t < td ? 'shock' : 'worried'); idle(k, t); k.head.rotation.x = -0.45; const ty = wordT(sh, /toy/i, d * 0.35); const tap = Math.max(0, Math.sin(seg(t, ty - 0.5, ty + 0.4) * Math.PI)); c.paws[0].rotation.x = -1.15 * tap; k.root.rotation.x = -0.35 * Math.max(0, Math.sin(seg(t, ty - 0.1, ty + 0.6) * Math.PI)); if (tap > 0.2) face(k, 'scream');
  c.head.rotation.x = 0.45 + Math.sin(t * 0.8) * 0.05; c.head.rotation.z = Math.sin(t * 1.3) * 0.12; c.root.updateMatrixWorld(true); const head = c.head.getWorldPosition(new THREE.Vector3());
  const away = V(-0.707, 0, 0.707);
  if (t < td) { const e = seg(t, 0, td); cam(V(HOME0.x, 0, HOME0.z).add(away.clone().multiplyScalar(lerp(4.5, 3.6, e))).add(V(lerp(3.2, 2.6, e), lerp(0.6, 0.9, e), lerp(2.2, 1.8, e))), V(lerp(HOME0.x, head.x, 0.5), lerp(1.6, head.y, 0.5), lerp(HOME0.z, head.z, 0.5)), 58); }
  else { const nose = c.head.localToWorld(V(0, -U(0.03), U(0.075))); motes(t, nose.clone().add(V(-2.5, -1, 3)), nose, 0.55, 10); const e = seg(t, td, d); catCam(c, [lerp(0.34, 0.28, e), 0.4, lerp(0.48, 0.42, e)], [0, 0.33, 0.17], 34); const tw = Math.max(0, Math.sin((t - td) * 22)) * seg(t, d - 1.2, d - 0.6) * (1 - seg(t, d - 0.4, d)); c.head.rotation.x += tw * 0.08; }
  return { big: t < td ? { text: '17 cm', sub: 'ONE CLICK', k: seg(t, 0.1, 0.4), col: SIZE_COL } : null };
});
// 4 One point seven centimetres. I fell off the kitchen table and landed fine. At my size, air resistance beats weight.
S((t, d, sh) => {
  indoor(); const F = 100; const tf = wordT(sh, /fell/i, d * 0.3), tl = wordT(sh, /landed/i, d * 0.55), ta = wordT(sh, /At/, d * 0.7);
  const edge = V(U(2.2) - U(0.68), props.tableTop, -U(1.2) + U(0.1));
  homeAt(F, edge);
  const H0 = props.tableTop * F; // fall height in units
  let y = 0, k;
  if (t < tf) { k = kid(HOME0.x - 1.2 + t * 0.3, 0, HOME0.z, -Math.PI / 2 - 0.3, '1.7 cm', 'worried'); walk(k, t * 0.6, 0.4); cam(V(HOME0.x - 6, 2.2, HOME0.z + 6), V(HOME0.x - 0.5, 0.8, HOME0.z), 44); props.home.position.y += 0; }
  else if (t < tl) { const e = seg(t, tf, tl); y = -H0 * sm(e); k = kid(HOME0.x + 0.6 + e * 2.5, y, HOME0.z, -Math.PI / 2, '1.7 cm', 'scream'); flail(k, t, 0.6); k.root.rotation.z = Math.sin(t * 3) * 0.3; cam(V(k.root.position.x + 5.5, y + 2.5, HOME0.z + 7), V(k.root.position.x, y + 1.0, HOME0.z), 46); }
  else { const e = seg(t, tl, d); k = kid(HOME0.x + 3.1, -H0, HOME0.z, -0.4, '1.7 cm', t < ta ? 'grin' : 'determined'); const land = seg(t, tl, tl + 0.35); k.body.position.y = -0.25 * Math.sin(land * Math.PI); k.legL.rotation.x = -0.4 * Math.sin(land * Math.PI); k.legR.rotation.x = -0.4 * Math.sin(land * Math.PI); if (t > ta) { k.armR.rotation.x = -2.6; k.armR.rotation.z = 0.3; } { const a = lerp(0.6, -0.4, eio(e)), R2 = lerp(7, 5.5, e); cam(V(HOME0.x + 3.1 + Math.sin(a) * R2, -H0 + lerp(1.6, 2.2, e), HOME0.z + Math.cos(a) * R2), V(HOME0.x + 3.1, -H0 + 1.3, HOME0.z), 42); } }
  const out = { big: { text: '1.7 cm', sub: t < tf ? 'TWO CLICKS' : 'FELL 44x HIS HEIGHT', k: seg(t, 0.1, 0.4), col: SIZE_COL } };
  if (t > ta) out.big = { text: 'AIR > WEIGHT', sub: 'SMALL THINGS FALL SLOWLY', k: seg(t, ta, ta + 0.3), col: '#ffcf2e' };
  return out;
});
// 5 She batted me across the floor like a hockey puck.
S((t, d, sh) => {
  indoor(); const F = 100; const pt = Math.min(d * 0.35, wordT(sh, /batted/i, d * 0.25) + 0.15); const fp = V(U(1.0), 0, -U(0.2)); homeAt(F, fp);
  const pw = props.bigPaw; pw.visible = true; const sw = seg(t, pt - 0.5, pt + 0.25); pw.position.set(HOME0.x - 1.5 + lerp(-26, 10, eio(sw)), 0.2 + 3 * Math.sin(sw * Math.PI) * (sw < 1 ? 1 : 0), HOME0.z - 2); pw.rotation.set(0, Math.PI / 2 - 0.25, 0);
  const s = eo(seg(t, pt, d * 0.9)) * 26; const k = kid(HOME0.x + s, 0.1, HOME0.z + s * 0.15, t < pt ? -Math.PI / 2 : -Math.PI / 2 + (t - pt) * 9, '1.7 cm', t < pt ? 'shock' : 'scream');
  if (t > pt) { k.root.rotation.z = Math.PI / 2 * sm(seg(t, pt, pt + 0.2)); k.root.position.y = 0.45; armsUp(k, 2.4); } else idle(k, t);
  cam(V(HOME0.x + 1 + s * 0.9, 4.5, HOME0.z + 16), V(HOME0.x + s, 1.0, HOME0.z + s * 0.15), 52); shake(t > pt ? 0.3 * (1 - seg(t, pt, pt + 0.5)) : 0, t);
  return { label: t > pt ? { text: 'THWACK!', k: seg(t, pt, pt + 0.2), col: '#ff8a2a' } : null };
});
// 6 One point seven millimetres. Strength drops slower than weight, so I lifted a grain of rice four times my height.
S((t, d, sh) => {
  micro(); crumbs(9); const tlft = wordT(sh, /lifted/i, d * 0.55);
  const k = kid(MIC0.x, 0, MIC0.z, 0.0, '1.7 mm', t < tlft ? 'determined' : 'grin');
  const lift = sm(seg(t, tlft - 0.3, tlft + 0.7));
  const r = props.rice; r.visible = true; r.rotation.set(0, 0, Math.PI / 2); r.position.set(MIC0.x, lerp(1.05, 3.55, lift), MIC0.z + lerp(-1.6, 0.0, lift));
  if (lift > 0.02) armsUp(k, lerp(0.6, 3.05, lift)); else { k.armL.rotation.x = 0.5; k.armR.rotation.x = 0.5; k.head.rotation.y = 0.5 * Math.sin(t * 0.8); }
  const e = sm(seg(t, 0, d)), a = lerp(-1.0, 0.7, e), rr = lerp(6.5, 11, e); cam(V(MIC0.x + rr * Math.sin(a), lerp(1.3, 3.0, e), MIC0.z - 0.5 + rr * Math.cos(a)), V(MIC0.x, lerp(1.6, 2.4, e), MIC0.z - 0.5), 46);
  return { big: t < tlft ? { text: '1.7 mm', sub: 'THREE CLICKS', k: seg(t, 0.1, 0.4), col: SIZE_COL } : { text: 'RICE: 7 mm', sub: '4x HIS HEIGHT', k: seg(t, tlft, tlft + 0.3), col: '#ffcf2e' } };
});
// 7 But water is a trap. One drop wrapped around me. Its grip was hundreds of times my weight. That's surface tension.
S((t, d, sh) => {
  micro(); crumbs(21); const tw = wordT(sh, /wrapped/i, d * 0.25), th = wordT(sh, /hundreds/i, d * 0.55), tst = wordT(sh, /surface/i, d * 0.8);
  const k = kid(MIC0.x, 0.3, MIC0.z, 0.0, '1.7 mm', 'scream');
  const r = 2.7; waterDrop(V(MIC0.x, r * 0.74, MIC0.z), r, 0.76 + Math.sin(t * 5) * 0.02);
  if (t < tw) { flail(k, t, 0.8); const e = seg(t, 0, tw); cam(V(MIC0.x + lerp(13, 10, e), lerp(5, 4, e), MIC0.z + lerp(9, 10, e)), V(MIC0.x, 1.8, MIC0.z), 40); }
  else if (t < th) { const e = eio(seg(t, tw, th)); const a = lerp(0.9, -0.5, e), R = lerp(13, 10, e); k.armL.rotation.set(-1.5, 0, 0.1); k.armR.rotation.set(-1.5 + Math.sin(t * 6) * 0.15, 0, -0.1); k.body.rotation.x = 0.1 * Math.sin(t * 3); cam(V(MIC0.x + Math.sin(a) * R, lerp(3.6, 2.6, e), MIC0.z + Math.cos(a) * R), V(MIC0.x, 1.9, MIC0.z), 38); }
  else { const e = seg(t, th, d); face(k, 'worried'); k.armL.rotation.set(-1.6, 0, 0.1); k.armR.rotation.set(-1.6, 0, -0.1); k.legL.rotation.x = Math.sin(t * 8) * 0.3; k.legR.rotation.x = -Math.sin(t * 8) * 0.3; cam(V(MIC0.x + lerp(2.2, 1.6, e), 2.1, MIC0.z + lerp(7.5, 6.4, e)), V(MIC0.x, 2.3, MIC0.z), 36); }
  const out = {};
  if (t > th && t < tst) out.label = { text: 'GRIP: 100s x HIS WEIGHT', k: seg(t, th, th + 0.3), small: true, col: '#ffcf2e' };
  if (t > tst) out.label = { text: 'SURFACE TENSION', k: seg(t, tst, tst + 0.3), small: true, col: '#7ee8ff' };
  return out;
});
// 8 Then she licked the drop. Her tongue tore it open, and I slid out.
S((t, d, sh) => {
  micro(); crumbs(21); const tt = wordT(sh, /tore/i, d * 0.45), ts = wordT(sh, /slid/i, d * 0.75);
  const r = 2.7, burst = seg(t, tt, tt + 0.35);
  if (burst < 1) waterDrop(V(MIC0.x, r * 0.74 * (1 - burst * 0.8), MIC0.z), r * (1 + burst * 0.8), 0.76 * (1 - burst * 0.85));
  const tg = props.tongue; tg.visible = true; const sw = sm(seg(t, 0.2, tt)); tg.position.set(MIC0.x + lerp(30, 0, sw) + lerp(0, -30, sm(seg(t, tt + 0.1, ts + 0.6))), lerp(12, 3.6, sw), MIC0.z - 2); tg.rotation.set(0.1, -0.4, 0.15);
  const sl = eo(seg(t, ts - 0.2, d)); const k = kid(MIC0.x + sl * 5, lerp(0.3, 0.05, sl), MIC0.z + sl * 2, 0.6 + sl * 0.6, '1.7 mm', t < ts ? 'shock' : 'grin');
  if (t < ts) flail(k, t, 0.4); else { k.root.rotation.z = -0.5 * (1 - sl); k.body.rotation.x = 0.3 * (1 - sl); }
  const e = seg(t, 0, d); cam(V(MIC0.x + lerp(4, 10, e), lerp(5, 3, e), MIC0.z + lerp(12, 10, e)), V(MIC0.x + sl * 3, 2.0, MIC0.z), 46); shake(0.25 * burst * (1 - burst) * 4, t);
  return { flash: 0.3 * burst * (1 - burst) * 4 };
});
// 9 One hundred and seventy micrometres. A dust mite turned around. Eight legs. Zero eyes. It found me anyway. One more click, and I shrank right out of its reach.
S((t, d, sh) => {
  micro('#d8cdb8'); props.mfloor.material.color.set('#9a6a3c'); const tm = wordT(sh, /dust/i, d * 0.25), tl = wordT(sh, /Eight/i, d * 0.45), tn = wordT(sh, /Zero/i, d * 0.55), tf = wordT(sh, /found/i, d * 0.65), tc = wordT(sh, /click/i, d * 0.85);
  props.hair.visible = true; props.hair.position.set(MIC0.x - 3, 1.15, MIC0.z - 7); props.hair.rotation.set(0, 0, Math.PI / 2);
  props.fibres.forEach((f, i) => { f.visible = true; f.position.set(MIC0.x + (hash(i) - 0.5) * 50, 0.4 + i * 0.3, MIC0.z - 15 - hash(i + 2) * 30); f.rotation.set(0, hash(i + 1) * 3, Math.PI / 2); });
  const turn = sm(seg(t, tm, tm + 1.0)), app = sm(seg(t, tf - 0.3, tc));
  const mi = props.mite; mi.visible = true; mi.position.set(MIC0.x + 2.4 - app * 1.4, 0, MIC0.z - 2.2 + app * 1.6); mi.rotation.y = lerp(Math.PI * 0.9, -0.9, turn); mi.userData.legs.forEach((g, i) => (g.rotation.y = Math.sin(t * 6 + i) * 0.25 * (turn * (1 - turn) * 4 + app + (t > tl && t < tn ? 1 : 0))));
  const kx = t < tm ? MIC0.x - 4 + t * 1.2 : MIC0.x - 1.5 - app * 0.6;
  const k = kid(kx, 0, MIC0.z + 1.2, t < tm ? Math.PI / 2 : 2.2, '170 µm', t < tn ? 'shock' : 'scream'); if (t < tm) walk(k, t * 1.2, 0.45); else if (app > 0) walk(k, -app * 2, 0.4); else idle(k, t);
  if (t > tc) { const s2 = sm(seg(t, tc, tc + 0.4)); k.body.scale.setScalar(k.s * lerp(1, 0.1, s2)); }
  const mid = V((mi.position.x + kx) / 2, 1.5, (mi.position.z + MIC0.z + 1.2) / 2);
  if (t < tm) { const e = seg(t, 0, tm); cam(V(kx - 3, 1.8, MIC0.z + 8.5 - e), V(kx + 1, 1.6, MIC0.z - 2), 44); }
  else if (t < tl) { const e = seg(t, tm, tl); cam(V(MIC0.x + lerp(6.5, 5.5, e), 1.2, MIC0.z + 3.5), V(mi.position.x, 1.6, mi.position.z), 44); }
  else if (t < tn) { const e = seg(t, tl, tn); cam(V(mi.position.x + 2.5, 0.6, mi.position.z + 4.5 - e), V(mi.position.x, 1.0, mi.position.z + 1), 48); }
  else if (t < tf) { const e = seg(t, tn, tf); const kp = V(kx, 0, MIC0.z + 1.2), mp = mi.position.clone(); const dr = mp.clone().sub(kp).setY(0).normalize(); const c = kp.clone().addScaledVector(dr, lerp(-2.6, -2.2, e)); cam(V(c.x - dr.z * 1.0, 2.3, c.z + dr.x * 1.0), V(mp.x, 1.1, mp.z), 46); }
  else { const e = sm(seg(t, tf, tc)), a = lerp(0.9, -0.2, e), rr = lerp(13, 9, e); const kp = V(kx, 0.3, MIC0.z + 1.2), z = t > tc ? sm(seg(t, tc + 0.2, d)) : 0; const tg = mid.clone().lerp(kp, z); cam(tg.clone().add(V(rr * Math.sin(a) * (1 - z * 0.75), lerp(lerp(3.0, 2.0, e), 0.5, z), rr * Math.cos(a) * (1 - z * 0.75))), tg, 52); }
  const out = { flash: t > tc ? 0.45 * (1 - seg(t, tc, tc + 0.3)) : 0, big: t < tm ? { text: '170 µm', sub: 'A THICK HAIR IS AS WIDE AS HE IS TALL', k: seg(t, 0.1, 0.4), col: SIZE_COL } : null };
  if (t > tc) out.big = { text: '17 µm', sub: 'CLICK', k: seg(t, tc, tc + 0.3), col: SIZE_COL };
  if (t > tn - 0.2 && t < tf) out.label = { text: 'NO EYES', k: seg(t, tn - 0.2, tn + 0.1), small: true, col: '#ff5a5a' };
  return out;
});
// 10 Seventeen micrometres. She breathed in, and for me it was a hurricane. A red blood cell is half my height.
S((t, d, sh) => {
  micro('#e6dcc8'); scene.fog.near = 10; scene.fog.far = 60; props.mfloor.visible = false; const tb = wordT(sh, /breathed/i, d * 0.25), tr = wordT(sh, /red/i, d * 0.7);
  const storm = seg(t, tb, tb + 0.8) * (1 - seg(t, tr - 0.4, tr + 0.4) * 0.7);
  props.specks.forEach((s, i) => { s.visible = true; const sp = 4 + hash(i) * 10; const ph = (t * sp * (0.15 + storm) + hash(i + 3) * 60) % 60; s.position.set(MIC0.x + 30 - ph, 1 + (hash(i + 1) - 0.5) * 12 + Math.sin(t * 3 + i) * storm, MIC0.z + (hash(i + 2) - 0.5) * 14); s.rotation.set(t * i * 0.1, t, 0); });
  const k = kid(MIC0.x - storm * 1.6 * (0.5 + 0.5 * Math.sin(t * 2)), 0.1 + storm * (0.6 + Math.sin(t * 4) * 0.6), MIC0.z, Math.PI / 2 + t * storm * 2, '17 µm', storm > 0.3 ? 'scream' : 'shock'); k.root.rotation.z = storm * Math.sin(t * 5) * 0.8; flail(k, t, 0.3 + storm);
  const rb = props.rbc; rb.visible = true; rb.position.set(MIC0.x + 1.25, 1.2 + Math.sin(t) * 0.1, MIC0.z - 1.4); rb.rotation.set(0.3 + t * 0.2, 0.9, 0.2);
  if (t > tr - 0.4) { k.root.rotation.z *= 0.2; k.root.position.set(MIC0.x, 0.05, MIC0.z); }
  const e = seg(t, 0, d); cam(V(MIC0.x + lerp(1.2, 1.0, e), lerp(1.8, 1.4, e), MIC0.z + lerp(7.5, 6, e)), V(MIC0.x + 0.4, 1.5, MIC0.z), 44); shake(storm * 0.15, t);
  const out = { speed: storm * 0.7, big: t < tb ? { text: '17 µm', sub: 'FIVE CLICKS', k: seg(t, 0.1, 0.4), col: SIZE_COL } : null };
  if (t > tr - 0.2) out.label = { text: 'RED BLOOD CELL', k: seg(t, tr - 0.2, tr + 0.1), small: true, col: '#ff5a5a' };
  return out;
});
// 11 Three more clicks and I'd be smaller than a virus.
S((t, d, sh) => {
  micro('#0c1a2a'); props.mfloor.visible = false; scene.fog.near = 6; scene.fog.far = 40;
  const v = props.virus; v.visible = true; const gr = eo(seg(t, 0.2, d)); v.scale.setScalar(lerp(0.3, 4.2, gr)); v.position.set(MIC0.x + 2.5, 2.8, MIC0.z - 7); v.rotation.set(t * 0.3, t * 0.5, 0);
  const sc = lerp(1, 0.25, gr); const k = kid(MIC0.x - 0.4, 0.9, MIC0.z + 1.5, 0.5, gr < 0.5 ? '17 µm' : '17 nm', 'scream'); k.body.scale.setScalar(sc); k.root.position.y = 1.6 - sc * 1.1;
  cam(V(MIC0.x - 1.2, 2.2, MIC0.z + 7), V(MIC0.x + 0.5, 2.2, MIC0.z - 3), 46);
  return { dark: 0.25, big: { text: '3 MORE CLICKS', sub: 'VIRUS: 100 nm. HE: 17 nm', k: seg(t, 0.2, 0.5), col: '#ff5a5a' } };
});
// 12 Then the dust hit her nose. She sneezed. Her paw slid onto the grow button. Five clicks back up.
S((t, d, sh) => {
  indoor(); homeAt(1, LP); const tsn = wordT(sh, /sneezed/i, d * 0.3), tpw = wordT(sh, /paw/i, d * 0.5), tup = wordT(sh, /Five/i, d * 0.75);
  const CP = LP.clone().add(V(U(0.32), 0, -U(0.34))); const c = catAt(1, CP.x, CP.z, -0.76); const sl = sm(seg(t, tpw - 0.3, tpw + 0.2)); remoteUnderPaw(c, 1, U(0.05) * 0);
  c.root.updateMatrixWorld(true); const head = c.head.getWorldPosition(new THREE.Vector3()); const rp = props.remote.getWorldPosition(new THREE.Vector3()); const nose = c.head.localToWorld(V(0, -U(0.03), U(0.075)));
  if (t < tsn) { motes(t, nose.clone().add(V(-0.5, 0.1, 0.4)), nose, seg(t, 0, tsn), 1); const e = seg(t, 0, tsn); catCam(c, [lerp(-0.34, -0.28, e), 0.4, lerp(0.48, 0.42, e)], [0, 0.33, 0.17], 32); c.head.rotation.x = -0.15 * seg(t, tsn - 0.4, tsn); }
  else if (t < tup) { const sn = seg(t, tsn, tsn + 0.25); c.faceMat.map = cat.faces.sneeze; c.head.rotation.x = -0.15 + 0.6 * Math.sin(sn * Math.PI); c.paws[1].position.z = U(0.12) + U(0.05) * sl; c.paws[1].position.y += U(0.012) * Math.sin(sl * Math.PI); props.remote.userData.up.material.emissiveIntensity = sl > 0.9 ? 2.5 : 0.2; props.remote.userData.down.material.emissiveIntensity = 0.1;
    if (t < tpw - 0.3) cam(nose.clone().add(V(-0.9, 0.05, 0.6)), head, 34); else cam(rp.clone().add(V(-0.35, 0.3, 0.55)), rp.clone().add(V(0, 0.05, 0.03)), 30); shake(0.06 * (1 - sn) * (sn > 0 ? 1 : 0), t); }
  else { c.paws[1].position.z = U(0.17); const g = seg(t, tup, d - 0.2), step = Math.min(5, Math.floor(g * 5.999)); const sizes = ['17 µm', '170 µm', '1.7 mm', '1.7 cm', '17 cm', '1.7 m']; const st = g >= 1 ? 5 : step; const k = kid(HOME0.x, 0, HOME0.z, 2.4, sizes[st], 'grin'); const sc = Math.pow(10, -5 + Math.min(5, st + sm(seg((g * 5) % 1, 0, 0.3)))); k.body.scale.setScalar(k.s * sc); props.remote.userData.up.material.emissiveIntensity = 2.5;
    const D = Math.max(0.012, 3.4 * sc); camera.near = Math.max(0.0005, D * 0.05); cam(V(HOME0.x + D * 0.62, D * 0.55 + 1.15 * sc, HOME0.z + D * 0.78), V(HOME0.x, 1.1 * sc, HOME0.z), 42);
    return { flash: 0.5 * Math.max(0, 1 - ((g * 5) % 1) * 4) * (g < 1 ? 1 : 0), big: { text: sizes[st], sub: 'FIVE CLICKS BACK UP', k: 1, col: '#5cff9a' } }; }
  return { label: t > tsn && t < tpw ? { text: 'ACHOO!', k: seg(t, tsn, tsn + 0.2), col: '#ffcf2e' } : null };
});
// 13 Would you stop at ant size, or click three more times to meet a virus?
S((t, d, sh) => {
  indoor(); homeAt(1, LP); const CP = LP.clone().add(V(U(0.72), 0, U(0.12))); const c = catAt(1, CP.x, CP.z, 0.2 - 0.5 * sm(seg(t, 0.8, 1.6))); c.head.rotation.x = 0.2 + 0.25 * sm(seg(t, 0.8, 1.6)); const reach = Math.max(0, Math.sin(seg(t, 1.6, 3.2) * Math.PI)); c.paws[1].rotation.x = -1.6 * reach; c.body.position.y = U(0.02) * reach;
  const k = kid(HOME0.x, 0, HOME0.z, 0.6, '1.7 m', reach > 0.3 ? 'shock' : 'grin'); idle(k, t); props.remote.visible = false;
  const up = sm(seg(t, 1.4, 2.0)); const lb = props.lockbox; lb.visible = true; k.armR.rotation.x = lerp(-1.3, -2.9, up); k.armL.rotation.x = lerp(-1.3, -2.9, up); k.armL.rotation.z = 0.25; k.armR.rotation.z = -0.25; k.root.updateMatrixWorld(true); const hL = k.armL.localToWorld(V(0, -ARM, 0)), hR = k.armR.localToWorld(V(0, -ARM, 0)); lb.position.copy(hL.add(hR).multiplyScalar(0.5)).add(V(0, lerp(-0.05, 0.12, up), 0)); lb.rotation.y = k.root.rotation.y;
  const e = seg(t, 0, d), a = 0.6 + lerp(-0.35, 0.3, e); cam(V(HOME0.x + Math.sin(a) * lerp(5.6, 5.0, e) - 0.6, lerp(2.3, 2.5, e), HOME0.z + Math.cos(a) * lerp(5.6, 5.0, e)), V(HOME0.x + 0.15, 1.75, HOME0.z), 44);
  const ve = (sh.vo_end ?? sh.end) - sh.start;
  return t < ve + 0.5 ? { q: { a: 'STOP AT ANT SIZE?', b: 'OR MEET A VIRUS?', k: seg(t, 0.3, 0.6) } } : null;
});
