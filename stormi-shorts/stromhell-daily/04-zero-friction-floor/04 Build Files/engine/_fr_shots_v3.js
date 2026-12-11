// "I Had 2 Minutes to Cross a 0% Friction Floor": Grandad's secret no-grip spray, kid stuck mid-kitchen, Newton's 3rd law escape. Every frame a pure function of t.
function signTex(text, bg, fg, w = 512, h = 128, fs = 78) { return canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `${fs}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h * 0.53); }); }
const K = V(600, 0, 0), ROAD = V(-600, 0, 0);
const kp = (x, y, z) => V(K.x + x, y, K.z + z);
const U = (m) => m / 0.74;
let kidC, granC, SPRAY = 0;
const ADD = (g, m, x, y, z) => add(g, m, x, y, z);
const FRIDGE = { x0: 3.1, x1: 4.3, z0: -0.2, z1: 1.2 };
const DOGWALL = V(3.45, 0, 2.3);

function floorTex() { return canvasTex(512, 512, (g) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#e8e2d6' : '#b8442e'; g.fillRect(i * 64, j * 64, 64, 64); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(i * 64, j * 64, 64, 2); g.fillRect(i * 64, j * 64, 2, 64); } }); }
function canTex() { return canvasTex(256, 256, (g) => { g.fillStyle = '#f5c518'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#111'; g.fillRect(0, 60, 256, 136); g.fillStyle = '#ff3b3b'; g.font = '44px Anton'; g.textAlign = 'center'; g.fillText('SECRET', 128, 108); g.fillStyle = '#fff'; g.font = '52px Anton'; g.fillText('NO GRIP', 128, 170); }); }
function winTex() { return canvasTex(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#6fb2ee'); gr.addColorStop(1, '#d6ecfa'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.fillStyle = '#5ca848'; g.fillRect(0, 190, 256, 66); g.fillStyle = '#3f8a34'; for (let i = 0; i < 6; i++) g.fillRect(i * 46, 150 - (i % 3) * 14, 30, 60); g.fillStyle = '#fff'; g.fillRect(40, 40, 70, 18); g.fillRect(150, 70, 60, 14); }); }

function buildKitchen() {
  const k = new THREE.Group(); k.position.copy(K); scene.add(k); props.kitchen = k;
  props.floorMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: rep(floorTex(), 3, 3), roughness: 0.55, clearcoat: 0.2, clearcoatRoughness: 0.4 });
  const fl = ADD(k, box(9, 0.1, 10, props.floorMat, 0), 0, -0.05, 2); fl.castShadow = false; fl.receiveShadow = true;
  const wallM = M('#f3e7c8', { map: rep(wallTex('#f3e7c8', 'siding'), 4, 2), roughness: 0.85 });
  const nos = (m) => { m.castShadow = false; m.receiveShadow = true; return m; };
  nos(ADD(k, box(9, 4.4, 0.2, wallM, 0), 0, 2.2, -3.1)); nos(ADD(k, box(0.2, 4.4, 4.1, wallM, 0), -4.4, 2.2, -0.95)); nos(ADD(k, box(0.2, 4.4, 4.45, wallM, 0), -4.4, 2.2, 4.78)); nos(ADD(k, box(0.2, 1.4, 1.5, wallM, 0), -4.4, 3.7, 1.8)); nos(ADD(k, box(2.2, 0.1, 2.0, P('#a8703f'), 0), -5.5, -0.05, 1.8)); nos(ADD(k, box(0.2, 4.4, 2.4, M('#d8c49a'), 0), -6.4, 2.2, 1.8)); nos(ADD(k, box(2.2, 4.4, 0.2, M('#d8c49a'), 0), -5.5, 2.2, 0.8)); nos(ADD(k, box(2.2, 4.4, 0.2, M('#d8c49a'), 0), -5.5, 2.2, 2.8)); nos(ADD(k, box(0.2, 4.4, 10, wallM, 0), 4.4, 2.2, 2));
  // splashback tiles
  nos(ADD(k, box(7, 1.0, 0.05, M('#ffffff', { map: rep(canvasTex(128, 128, (g) => { g.fillStyle = '#d8eef0'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#b8d4d8'; g.fillRect(0, 62, 128, 4); g.fillRect(62, 0, 4, 128); }), 14, 2), roughness: 0.3 }), 0), -0.7, 1.75, -2.97));
  // lower cabinets with doors, counter
  const cab = P('#4f7f6a', { roughness: 0.5 }), top = P('#2e2a28', { roughness: 0.25, clearcoat: 0.6 });
  ADD(k, box(7.0, 1.2, 0.9, cab, 0.03), -0.7, 0.6, -2.55); ADD(k, box(7.1, 0.1, 1.0, top, 0.02), -0.7, 1.25, -2.5);
  props.cabDoors = [];
  for (let i = 0; i < 8; i++) { const x = -4.0 + i * 0.85 + 0.42; const hd = new THREE.Group(); ADD(k, hd, x, 0.12, -2.07); const d = ADD(hd, box(0.78, 0.98, 0.05, P('#5f9a80', { roughness: 0.45 }), 0.02), 0, 0.49, 0); ADD(hd, box(0.06, 0.22, 0.05, M('#d8d8d8', { metalness: 0.8, roughness: 0.3 }), 0.02), 0.28, 0.75, 0.05); props.cabDoors.push(hd); }
  props.screws = []; for (let i = 0; i < 2; i++) { const s = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 8), M('#c8c8c8', { metalness: 0.9, roughness: 0.3 })); s.rotation.x = Math.PI / 2; s.visible = false; scene.add(s); props.screws.push(s); }
  // upper cabinets + window
  for (const x of [-3.6, -2.6, 2.0]) ADD(k, box(0.95, 1.0, 0.6, cab, 0.03), x, 3.2, -2.8);
  ADD(k, box(2.4, 1.5, 0.08, P('#ffffff'), 0.02), 0.0, 2.95, -2.98); nos(ADD(k, new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.3), new THREE.MeshBasicMaterial({ map: winTex(), toneMapped: false })), 0.0, 2.95, -2.93));
  ADD(k, box(0.06, 1.3, 0.06, P('#ffffff'), 0.01), 0.0, 2.95, -2.92);
  // kettle + toaster on counter
  const kt = new THREE.Group(); ADD(k, kt, -2.4, 1.3, -2.5); props.kettle = kt; const red = P('#d23c2c', { clearcoat: 0.8, roughness: 0.25 });
  ADD(kt, mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.5, 20), red), 0, 0.25, 0); ADD(kt, mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 12), P('#222')), 0, 0.54, 0);
  ADD(kt, box(0.07, 0.36, 0.1, P('#222'), 0.03), 0, 0.28, 0.32); ADD(kt, box(0.07, 0.07, 0.2, P('#222'), 0.02), 0, 0.44, 0.24); ADD(kt, box(0.07, 0.07, 0.2, P('#222'), 0.02), 0, 0.12, 0.24);
  ADD(kt, mesh(new THREE.ConeGeometry(0.06, 0.3, 10), red), 0, 0.3, -0.32).rotation.x = -1.0;
  ADD(k, box(0.55, 0.34, 0.32, M('#c8ccd4', { metalness: 0.7, roughness: 0.3 }), 0.06), -1.2, 1.47, -2.55);
  // sink tap under window
  ADD(k, box(1.0, 0.04, 0.6, M('#b8bcc4', { metalness: 0.8, roughness: 0.3 }), 0.02), 0.0, 1.31, -2.5); ADD(k, box(0.08, 0.4, 0.08, M('#d8d8d8', { metalness: 0.9, roughness: 0.2 }), 0.02), 0.0, 1.5, -2.85);
  // fridge on the right wall
  const fr = new THREE.Group(); ADD(k, fr, 3.7, 0, 0.5); props.fridge = fr; const wh = P('#eef1f4', { roughness: 0.3, clearcoat: 0.5 });
  ADD(fr, box(1.2, 2.5, 1.4, wh, 0.06), 0, 1.25, 0); ADD(fr, box(0.04, 0.03, 1.36, P('#c8ccd4'), 0.01), -0.61, 1.65, 0);
  ADD(fr, box(0.07, 0.7, 0.08, M('#b8bcc4', { metalness: 0.8, roughness: 0.3 }), 0.03), -0.65, 1.15, 0.45); ADD(fr, box(0.07, 0.4, 0.08, M('#b8bcc4', { metalness: 0.8, roughness: 0.3 }), 0.03), -0.65, 2.05, 0.45);
  for (const [y, z, c] of [[1.9, -0.2, '#ff5a5a'], [2.2, 0.15, '#3c8cff'], [1.4, -0.3, '#ffcf2e']]) ADD(fr, box(0.03, 0.14, 0.14, P(c), 0.02), -0.61, y, z);
  // door on the left wall (Grandad comes in)
  ADD(k, box(0.3, 3.0, 0.14, P('#ffffff'), 0.02), -4.28, 1.5, 1.05); ADD(k, box(0.3, 3.0, 0.14, P('#ffffff'), 0.02), -4.28, 1.5, 2.55); ADD(k, box(0.3, 0.14, 1.64, P('#ffffff'), 0.02), -4.28, 3.0, 1.8);
  
  const dh = new THREE.Group(); ADD(k, dh, -4.25, 0, 1.15); props.door = dh; ADD(dh, box(0.08, 2.85, 1.28, P('#8a5a36', { roughness: 0.5 }), 0.03), 0, 1.45, 0.64); ADD(dh, mesh(new THREE.SphereGeometry(0.06, 12, 8), M('#d8b45a', { metalness: 0.85, roughness: 0.3 })), 0.08, 1.4, 1.12);
  // rug-free shiny floor sparkles, lamp lights
  for (const x of [-2, 1.5]) { ADD(k, mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.12, 20), M('#fff6dc', { emissive: '#ffe2a8', emissiveIntensity: 1.2 })), x, 4.3, 1); const l = new THREE.PointLight('#ffe0b0', 5, 12, 1.6); ADD(k, l, x, 3.9, 1.2); }
  // props: spray can, toast, shoe, toy car
  props.can = new THREE.Group(); scene.add(props.can); ADD(props.can, mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.42, 18), new THREE.MeshStandardMaterial({ map: canTex(), roughness: 0.35, metalness: 0.3 })), 0, 0, 0); ADD(props.can, mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.08, 14), M('#d8d8d8', { metalness: 0.8 })), 0, 0.25, 0); ADD(props.can, box(0.07, 0.06, 0.07, P('#ff3b3b'), 0.01), 0, 0.31, 0.02);
  props.toast = new THREE.Group(); scene.add(props.toast); ADD(props.toast, box(0.36, 0.05, 0.34, P('#c88a3a', { roughness: 0.8 }), 0.02), 0, 0, 0); ADD(props.toast, box(0.3, 0.052, 0.28, P('#e8b860', { roughness: 0.8 }), 0.02), 0, 0.002, 0);
  props.shoe = new THREE.Group(); scene.add(props.shoe); ADD(props.shoe, box(0.41, 0.16, 0.47, P('#2a2a30'), 0.05), 0, 0, 0); ADD(props.shoe, box(0.42, 0.04, 0.48, P('#f4f4f4'), 0.02), 0, -0.07, 0);
  props.toy = new THREE.Group(); scene.add(props.toy); ADD(props.toy, box(0.5, 0.14, 0.26, P('#2f7fd8', { clearcoat: 0.8 }), 0.04), 0, 0.12, 0); ADD(props.toy, box(0.26, 0.1, 0.22, P('#bfe0ff', { clearcoat: 1, roughness: 0.1 }), 0.03), -0.02, 0.24, 0); for (const [x, z] of [[-0.16, -0.13], [0.16, -0.13], [-0.16, 0.13], [0.16, 0.13]]) ADD(props.toy, mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12), P('#111')), x, 0.06, z).rotation.x = Math.PI / 2;
  props.mist = []; const mm = new THREE.MeshStandardMaterial({ color: '#e8f6ff', roughness: 1, transparent: true, opacity: 0.6, depthWrite: false }); for (let i = 0; i < 22; i++) { const m = mesh(new THREE.SphereGeometry(0.1, 8, 6), mm, false); m.visible = false; scene.add(m); props.mist.push(m); }
  props.glints = []; const starT = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(255,255,255,0.7)'); gr.addColorStop(0.4, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.moveTo(64, 0); g.lineTo(70, 58); g.lineTo(128, 64); g.lineTo(70, 70); g.lineTo(64, 128); g.lineTo(58, 70); g.lineTo(0, 64); g.lineTo(58, 58); g.closePath(); g.fill(); }); const gm = new THREE.MeshBasicMaterial({ map: starT, color: new THREE.Color('#ffffff').multiplyScalar(2), toneMapped: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), gm.clone()); m.visible = false; scene.add(m); props.glints.push(m); }
}
function makeCar() {
  const g = new THREE.Group(); const body = P('#d8433a', { clearcoat: 0.8, roughness: 0.25 }); ADD(g, box(4.2, 0.9, 1.9, body, 0.12), 0, 0.85, 0); ADD(g, box(2.3, 0.75, 1.75, P('#bfe0ff', { clearcoat: 1, roughness: 0.1 }), 0.1), -0.2, 1.6, 0);
  ADD(g, box(2.4, 0.08, 1.8, body, 0.03), -0.2, 2.0, 0); for (const [x, z] of [[-1.35, -0.95], [1.35, -0.95], [-1.35, 0.95], [1.35, 0.95]]) ADD(g, mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 18), P('#1a1a1a')), x, 0.42, z).rotation.x = Math.PI / 2;
  for (const z of [-0.6, 0.6]) ADD(g, box(0.05, 0.2, 0.35, new THREE.MeshBasicMaterial({ color: '#fff6d0', toneMapped: false }), 0.02), 2.11, 0.95, z);
  return g;
}
function buildRoad() {
  const g = new THREE.Group(); g.position.copy(ROAD); scene.add(g); props.road = g;
  const ice = ADD(g, mesh(new THREE.PlaneGeometry(400, 12), new THREE.MeshPhysicalMaterial({ color: '#cfe6f4', roughness: 0.08, clearcoat: 1, metalness: 0.1 }), false), 60, 0.01, 0); ice.rotation.x = -Math.PI / 2; ice.receiveShadow = true;
  const sn = ADD(g, mesh(new THREE.PlaneGeometry(400, 200), M('#f4f8ff', { roughness: 0.95 }), false), 60, 0, 0); sn.rotation.x = -Math.PI / 2; sn.receiveShadow = true;
  for (let i = 0; i < 40; i++) { const x = -40 + i * 7; for (const z of [-7.5, 7.5]) { const b = ADD(g, box(5 + hash(i) * 3, 0.8 + hash(i + z) * 0.8, 2, M('#ffffff', { roughness: 0.9 }), 0.3), x, 0.4, z + Math.sign(z) * hash(i + 3)); b.castShadow = false; } }
  for (let i = 0; i < 26; i++) pineAt(g, -40 + i * 11 + hash(i) * 5, -14 - hash(i + 2) * 10);
  props.marks = []; for (const m of [0, 50, 100]) { const p = new THREE.Group(); ADD(g, p, U(m), 0, -5.6); ADD(p, box(0.15, 2.2, 0.15, P('#333'), 0.02), 0, 1.1, 0); ADD(p, new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.9), new THREE.MeshBasicMaterial({ map: signTex(m + ' M', '#1d2230', m === 100 ? '#ff5a5a' : '#ffd76a', 256, 104, 80) })), 0, 2.6, 0.1); props.marks.push(p); }
  props.car = makeCar(); ADD(g, props.car, 0, 0, 0);
}
function pineAt(g, x, z) { const tr = P('#6a4a2a'); ADD(g, box(0.4, 1.4, 0.4, tr, 0.05), x, 0.7, z); for (let i = 0; i < 3; i++) ADD(g, mesh(new THREE.ConeGeometry(1.8 - i * 0.45, 1.8, 7), M(i % 2 ? '#2f6a3a' : '#3a7a44', { flatShading: true })), x, 1.8 + i * 1.1, z); ADD(g, mesh(new THREE.ConeGeometry(0.9, 0.7, 7), M('#ffffff')), x, 4.5, z); }
function buildExtra() {
  buildKitchen(); buildRoad();
  kidC = makeChar({ noBulb: true, noCounter: true, shirt: '#d8433a', pants: '#2c4d8f', hair: '#2a1a10', hairStyle: 'spiky' });
  granC = makeChar({ noBulb: true, noCounter: true, shirt: '#7a8a5a', pants: '#5a5a62', hair: '#e2e2e2', scale: 1.1 });
  for (const L of [granC.legL, granC.legR]) L.children[1].material = P('#f2f2f2', { roughness: 0.9 });
  props.kidShoeR = kidC.legR.children[1]; props.shoeMat = props.kidShoeR.material; props.sockMat = P('#f2f2f2', { roughness: 0.9 });
  for (const m of [kidC.faceMat, granC.faceMat]) { m.transparent = false; m.alphaTest = 0.5; m.needsUpdate = true; }
}

// ---------- shot helpers ----------
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = (sh.words || []).find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };
function shake(amt, t) { if (amt <= 0) return; const o = V((hash(Math.floor(t * 40)) - 0.5) * amt, (hash(Math.floor(t * 40) + 9) - 0.5) * amt, 0); camera.position.add(o); }
function kid(x, z, ry, fc = 'smile', sock = false) { const k = show(kidC, K.x + x, 0, K.z + z, ry); face(k, fc); props.kidShoeR.material = sock ? props.sockMat : props.shoeMat; return k; }
function gran(x, z, ry, fc = 'smile') { const g = show(granC, K.x + x, 0, K.z + z, ry); face(g, fc); g.beard.visible = true; return g; }
function biscuit(x, z, ry) { const d = dog; d.root.visible = true; d.root.position.set(K.x + x, 0, K.z + z); d.root.rotation.set(0, ry, 0); d.head.rotation.set(0, 0, 0); d.legs.forEach((l) => l.rotation.set(0, 0, 0)); d.tail.rotation.set(0, 0, 0); return d; }
function look(w) {
  setLook(0, { bloomK: 0.5, expK: 1.0, hemiK: 1.0, envK: 1.2 });
  const sky = (a, b) => { skyMat.uniforms.top.value.set(a); skyMat.uniforms.bot.value.set(b); };
  if (w === 'kitchen') { props.kitchen.visible = true; sky('#f3e7c8', '#f3e7c8'); scene.fog.near = 4000; scene.fog.far = 9000; sun.intensity = 1.1; hemi.intensity = 0.95; scene.environmentIntensity = 0.6 + SPRAY * 0.5; fill.intensity = 0.35;
    const m = props.floorMat; m.roughness = lerp(0.55, 0.04, SPRAY); m.clearcoat = lerp(0.2, 1, SPRAY); m.clearcoatRoughness = lerp(0.4, 0.02, SPRAY); }
  if (w === 'road') { props.road.visible = true; sky('#7fb4e6', '#e6f2fa'); scene.fog.color.set('#e6f0f8'); scene.fog.near = 40; scene.fog.far = 220; sun.intensity = 2.6; hemi.intensity = 0.8; }
}
function glints(t, k = 1) { props.glints.forEach((m, i) => { const ph = (t * 0.7 + hash(i)) % 1; m.visible = k > 0.05; m.position.set(K.x - 3.5 + hash(i + 2) * 7, 0.03, K.z - 1.5 + hash(i + 5) * 6.5); m.quaternion.copy(camera.quaternion); const s = Math.sin(ph * Math.PI) * k; m.scale.setScalar(0.15 + s * 0.6); m.material.opacity = s; }); }
// splits pose with feet on the floor (legs out sideways by a)
function splits(k, a, t) { k.legL.rotation.z = -a; k.legR.rotation.z = a; k.body.position.y = -0.8 * (1 - Math.cos(a)) * k.s; }
function flail(k, t, amp = 1) { k.armL.rotation.set(-0.3 + Math.sin(t * 9) * 0.5 * amp, 0, -2.2 + Math.sin(t * 7) * 0.4 * amp); k.armR.rotation.set(-0.3 + Math.sin(t * 8 + 1) * 0.5 * amp, 0, 2.2 + Math.sin(t * 6 + 2) * 0.4 * amp); }
function wobble(k, t, amp = 0.06) { k.body.rotation.z = Math.sin(t * 5) * amp; k.body.rotation.x = Math.sin(t * 3.3) * amp * 0.6; }
function dogRun(d, t, rate = 9) { d.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * rate * 2 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * 0.9)); d.tail.rotation.y = Math.sin(t * 20) * 0.5; d.head.rotation.x = Math.sin(t * 9) * 0.06; }
function inHand(k, side, obj, off = V(0, -0.1, 0.1)) { k.root.updateMatrixWorld(true); const A = side === 'L' ? k.armL : k.armR; obj.position.copy(A.localToWorld(V(0, -ARM, 0).add(off))); }
// countdown (Grandad home): 2:00 at shot 1 -> 1:00 at "One minute left" -> 0:00 at the door
function timerAt(tg) { const S0 = TIMING.shots; const a = 1.6, b = S0[6].start + 0.4, c = S0[8].start + 0.6; if (tg < a) return 120; if (tg < b) return lerp(120, 60, (tg - a) / (b - a)); if (tg < c) return lerp(60, 0, (tg - b) / (c - b)); return 0; }

// 1 I can't walk. I sprayed zero friction on our kitchen floor, and Grandad's home in two minutes.
S((t, d, sh, tg) => {
  SPRAY = 1; look('kitchen'); glints(t); const tz = wordT(sh, /zero/i, d * 0.3), tgr = wordT(sh, /Grandad/i, d * 0.6);
  const k = kid(0, 0.6, 0.15, t < tz ? 'scream' : 'shock'); const a = 0.55 + 0.25 * sm(seg(t, 0, 0.8)) + Math.sin(t * 2.4) * 0.05; splits(k, a, t); flail(k, t, 1); wobble(k, t, 0.08);
  const dd = biscuit(-3.2, 2.6, 0.9); dd.tail.rotation.y = Math.sin(t * 10) * 0.4; dd.head.rotation.y = -0.4;
  const e = seg(t, 0, d); if (t < tz) cam(kp(lerp(1.2, 0.8, e), lerp(1.4, 1.7, e), lerp(4.6, 5.4, e)), kp(0, 1.2, 0.6), 50);
  else cam(kp(lerp(-1.5, -2.6, e), lerp(2.6, 3.6, e), lerp(6.8, 7.8, e)), kp(0, 0.6, 0.8), 46);
  return { big: t > tz - 0.15 ? { text: '0% FRICTION', sub: 'OUR KITCHEN FLOOR', k: seg(t, tz - 0.15, tz + 0.15), col: '#7fe0ff' } : null, timer: t > tgr ? timerAt(tg) : null, timerK: seg(t, tgr, tgr + 0.3), capY: 0.7 };
});
// 2 Let's rewind. His shed had a spray can marked: secret, no grip. I sprayed the whole floor.
S((t, d, sh, tg) => {
  const ts = wordT(sh, /secret/i, d * 0.35), tsp = wordT(sh, /sprayed/i, d * 0.65); SPRAY = seg(t, tsp, d - 0.2); look('kitchen'); glints(t, SPRAY);
  const k = kid(-0.4, 1.4, 0.4, t < tsp ? 'grin' : 'laugh'); idle(k, t); props.can.visible = true;
  if (t < tsp) { const e = seg(t, 0, tsp); k.armR.rotation.set(-1.5, 0, 0.25); inHand(k, 'R', props.can, V(0, -0.05, 0.12)); props.can.rotation.set(0, -0.5, 0);
    props.can.updateMatrixWorld(true); const cp = props.can.position.clone(); cam(cp.clone().add(V(lerp(0.9, 0.6, e), 0.15, lerp(2.2, 1.6, e))), cp.clone().add(V(0, 0.02, 0)), 40);
    return { rewind: t < 1.3, label: t > ts - 0.1 ? { text: 'SECRET: NO GRIP', k: seg(t, ts - 0.1, ts + 0.2), small: true, col: '#ffcf2e' } : null, timer: timerAt(tg), timerK: 1, capY: 0.72 }; }
  const e = seg(t, tsp, d); const sw = Math.sin(t * 3.2); k.root.rotation.y = 0.4 + sw * 0.5; k.armR.rotation.set(-0.9, 0, 0.3); k.body.rotation.x = 0.25; inHand(k, 'R', props.can, V(0, -0.05, 0.12)); props.can.rotation.set(1.0, k.root.rotation.y, 0);
  props.mist.forEach((m, i) => { const ph = (t * 1.6 + hash(i)) % 1; m.visible = true; const a = k.root.rotation.y + (hash(i + 1) - 0.5) * 0.7; const r = 0.3 + ph * 1.8; m.position.set(props.can.position.x + Math.sin(a) * r, Math.max(0.05, props.can.position.y - ph * 1.0), props.can.position.z + Math.cos(a) * r); m.scale.setScalar(0.6 + ph * 2.4); m.material.opacity = 0.55 * (1 - ph); });
  cam(kp(lerp(2.6, 3.2, e), lerp(3.2, 3.8, e), lerp(7.2, 7.8, e)), kp(-0.2, 0.5, 1.2), 46);
  return { label: { text: 'WHOLE FLOOR', k: seg(t, tsp + 0.2, tsp + 0.5), small: true, col: '#7fe0ff' }, timer: timerAt(tg), timerK: 1, capY: 0.72 };
});
// 3 I tried to step. My foot just slid back. You only walk because the floor grips your shoe.
S((t, d, sh, tg) => {
  SPRAY = 1; look('kitchen'); glints(t); const tsl = wordT(sh, /slid/i, d * 0.3), tw = wordT(sh, /walk/i, d * 0.55);
  const step = sm(seg(t, 0.2, tsl - 0.1)), slip = eo(seg(t, tsl - 0.1, tsl + 0.5));
  const k = kid(0, 0.6, 0.15, slip > 0.2 ? 'shock' : 'determined');
  if (t < tw - 0.2) { k.legR.rotation.x = -0.45 * step * (1 - slip) + 0.75 * slip; k.legL.rotation.x = 0.25 * slip; k.body.position.y = -0.8 * (1 - Math.cos(0.75 * slip)) * 0.55; k.body.rotation.x = 0.15 * slip; flail(k, t, slip); if (slip < 0.05) { k.armL.rotation.set(0.3 * step, 0, -0.1); k.armR.rotation.set(-0.3 * step, 0, 0.1); }
    const e = seg(t, 0, tw); cam(kp(lerp(2.9, 3.0, e), lerp(1.5, 1.7, e), lerp(5.0, 5.6, e)), kp(0, 1.05, 0.5), 44);
    return { label: slip > 0.1 ? { text: 'SLIDES BACK', k: seg(t, tsl, tsl + 0.3), small: true, col: '#ff5a5a' } : null, timer: timerAt(tg), timerK: 1, capY: 0.72 }; }
  // explainer: shoe close-up, arrows show floor pushing forward vs nothing here
  k.legR.rotation.x = 0.75; k.legL.rotation.x = 0.25; k.body.position.y = -0.8 * (1 - Math.cos(0.75)) * 0.55; k.body.rotation.x = 0.15; flail(k, t, 0.4); face(k, 'worried');
  const e = seg(t, tw - 0.2, d); cam(kp(lerp(-2.4, -2.9, e), lerp(1.6, 1.9, e), lerp(5.6, 6.2, e)), kp(0, 0.95, 0.5), 44);
  return { big: { text: 'NO GRIP', sub: 'NO GRIP = NO WALKING', k: seg(t, tw - 0.2, tw + 0.1), col: '#ff8a2a' }, timer: timerAt(tg), timerK: 1, capY: 0.72 };
});
// 4 Then Biscuit ran in. He hit the shiny part, and slid straight past me, legs still running.
const DOG0 = V(-3.4, 0, 5.2), DOG1 = V(-2.0, 0, 4.0);
function dogPath(t, th, d) { // runs (real grip) to DOG1, then slides at constant speed to the right wall
  if (t < th) { const e = seg(t, 0, th); return { p: DOG0.clone().lerp(DOG1, e), run: true }; }
  const v = DOG1.distanceTo(DOG0) / th; const dir = DOGWALL.clone().sub(DOG1).normalize(); const L = DOGWALL.distanceTo(DOG1); const s = Math.min(L, (t - th) * v * 1.15); return { p: DOG1.clone().add(dir.multiplyScalar(s)), run: true, hit: s >= L ? t - th - L / (v * 1.15) : -1 };
}
S((t, d, sh, tg) => {
  SPRAY = 1; look('kitchen'); glints(t); const th = wordT(sh, /hit/i, d * 0.3), tp = wordT(sh, /past/i, d * 0.6), tl = wordT(sh, /legs/i, d * 0.8);
  const P0 = dogPath(t, th, d); const ry = t < th ? Math.atan2(DOG1.x - DOG0.x, DOG1.z - DOG0.z) : Math.atan2(DOGWALL.x - DOG1.x, DOGWALL.z - DOG1.z);
  const dd = biscuit(P0.p.x, P0.p.z, ry); dogRun(dd, t, P0.hit >= 0 ? 4 : 9); if (P0.hit >= 0) { const b = Math.sin(seg(P0.hit, 0, 0.4) * Math.PI) * 0.12; dd.root.position.x -= b; dd.head.rotation.x = -0.2; }
  const k = kid(0, 0.6, lerp(0.15, 0.9, sm(seg(t, th, tp + 0.5))), t > th ? 'shock' : 'worried'); splits(k, 0.5, t); flail(k, t, 0.5); wobble(k, t, 0.05);
  const dp = dd.root.position; const e = seg(t, 0, d);
  cam(V(lerp(dp.x, K.x + 0.6, 0.45) - 0.2, 2.4, lerp(dp.z, K.z + 1.5, 0.4) + 7.2), V(lerp(dp.x, K.x, 0.35), 0.7, lerp(dp.z, K.z + 1.2, 0.5)), 48);
  return { label: t > tl - 0.2 ? { text: 'LEGS STILL RUNNING', k: seg(t, tl - 0.2, tl + 0.1), small: true, col: '#ffcf2e' } : null, speed: t > th && P0.hit < 0 ? 0.5 : 0, timer: timerAt(tg), timerK: 1, capY: 0.72 };
});
// 5 Even ice has grip. A car at fifty kilometres an hour stops in about a hundred metres on ice. Here, it would never stop. Our cupboard door just dropped off, because screws need friction too.
S((t, d, sh, tg) => {
  const tc = wordT(sh, /car/i, d * 0.08), th = wordT(sh, /Here/i, d * 0.48), tcu = wordT(sh, /cupboard/i, d * 0.68), tsc = wordT(sh, /screws/i, d * 0.85);
  if (t < th - 0.1) { look('road'); const e = seg(t, 0, th - 0.1); const v0 = U(50 / 3.6); const dist = U(100); const T = 2 * dist / v0; // decel to stop exactly at 100 m; play 6x
    const tt = Math.min(T, e * T); const x = v0 * tt - 0.5 * (v0 / T) * tt * tt; props.car.position.set(x, 0, 0); props.car.rotation.y = Math.sin(e * 9) * 0.06 * (1 - e);
    cam(V(ROAD.x + x - 5, 6.5, ROAD.z + 15), V(ROAD.x + x + 2, 0.6, ROAD.z), 44);
    return { big: e > 0.85 ? { text: 'ICE: 100 M', sub: 'CAR AT 50 KM/H', k: seg(e, 0.85, 0.92), col: '#9fe0ff' } : { text: '50 KM/H', sub: 'ON ICE', k: seg(t, 0.1, 0.4), col: '#9fe0ff' }, foot: '6x speed', timer: timerAt(tg), timerK: 1, capY: 0.72 }; }
  SPRAY = 1; look('kitchen'); glints(t);
  if (t < tcu - 0.2) { // toy car slides across the kitchen and never slows
    const e = seg(t, th - 0.1, tcu - 0.2); const x = -4.0 + (t - th + 0.1) * 2.6; props.toy.visible = true; props.toy.position.set(K.x + Math.min(x, 3.0), 0, K.z + 3.4); props.toy.rotation.y = 0;
    const dd = biscuit(DOGWALL.x, DOGWALL.z, -1.2); dd.head.rotation.y = 0.3; dd.tail.rotation.y = Math.sin(t * 8) * 0.4;
    const k = kid(0, 0.6, 0.7, 'shock'); splits(k, 0.5, t); flail(k, t, 0.4);
    cam(kp(Math.min(x, 3.0) - 0.5, 0.6, 6.6), kp(Math.min(x, 3.0) + 0.6, 0.3, 3.4), 40);
    return { big: { text: 'HERE: ∞', sub: 'IT NEVER STOPS', k: seg(t, th, th + 0.3), col: '#7fe0ff' }, speed: 0.4, timer: timerAt(tg), timerK: 1, capY: 0.72 };
  }
  // cupboard door: screws slide out, door drops flat
  const D = props.cabDoors[4]; const out = seg(t, tcu - 0.2, tcu + 0.4), drop = seg(t, tcu + 0.35, tcu + 0.85); const dk = drop * drop;
  props.screws.forEach((s, i) => { s.visible = out < 1 || drop < 1; const dx = D.position.x - 0.32, y0 = i ? 0.3 : 0.9; s.position.set(K.x + dx, Math.max(0.03, y0 - Math.max(0, out - 0.6) * 3 * y0), K.z - 2.04 + out * 0.5 + (i ? 0.1 : 0)); s.rotation.z = t * 20; });
  D.rotation.x = dk * (Math.PI / 2) * 0.98; if (drop >= 1) D.rotation.x = Math.PI / 2 * 0.98 + Math.sin(seg(t, tcu + 0.85, tcu + 1.1) * Math.PI) * 0.05;
  const dd = biscuit(DOGWALL.x, DOGWALL.z, -1.6); dd.head.rotation.y = drop > 0.9 ? 0.5 : 0; dd.tail.rotation.y = Math.sin(t * 8) * 0.4;
  const k = kid(0, 0.6, -0.5, drop > 0.9 ? 'shock' : 'worried'); splits(k, 0.5, t); flail(k, t, 0.3);
  const e = seg(t, tcu - 0.2, d); cam(kp(lerp(-2.3, -2.6, e), lerp(1.2, 1.5, e), lerp(0.9, 1.3, e)), kp(-0.5, 0.4, -1.6), 46); shake(drop > 0.95 && drop < 1 ? 0.06 : 0, t);
  return { label: t > tsc - 0.2 ? { text: 'SCREWS NEED FRICTION', k: seg(t, tsc - 0.2, tsc + 0.1), small: true, col: '#ffcf2e' } : { text: 'CLUNK', k: seg(t, tcu + 0.8, tcu + 1.0), col: '#ff5a5a' }, timer: timerAt(tg), timerK: 1, capY: 0.72 };
});
// 6 I flicked my toast away. It slid to the wall without slowing down. Biscuit got there first.
S((t, d, sh, tg) => {
  SPRAY = 1; look('kitchen'); glints(t); const tf = wordT(sh, /flicked/i, d * 0.08) + 0.35, tb = wordT(sh, /Biscuit/i, d * 0.75);
  const k = kid(0, 0.6, 0.9, t > tf ? 'grin' : 'determined'); splits(k, 0.5, t); k.armL.rotation.set(-0.3, 0, -1.4);
  const T0 = kp(0.62, 0.04, 1.0), T1 = kp(3.02, 0.04, 2.3); props.toast.visible = true;
  const tarr = tb - 0.1; const flick = seg(t, tf - 0.3, tf);
  k.armR.rotation.set(-0.6 - flick * 0.4, 0, 0.6 - flick * 0.9);
  if (t < tf) { inHand(k, 'R', props.toast, V(0, -0.12, 0.05)); props.toast.position.y = Math.max(0.05, props.toast.position.y); }
  else if (t < tarr) { const e = seg(t, tf, tarr); props.toast.position.copy(T0.clone().lerp(T1, e)); props.toast.position.y = 0.04 + Math.max(0, 0.6 * (1 - e * 8)) ; props.toast.rotation.y = e * 0.3; }
  else props.toast.visible = false;
  const chomp = seg(t, tarr - 0.25, tarr + 0.1); const dd = biscuit(DOGWALL.x - chomp * 0.15, DOGWALL.z, -Math.PI / 2); dd.head.rotation.x = 0.35 * Math.sin(chomp * Math.PI) + (t > tarr ? Math.sin(t * 14) * 0.08 : 0); dd.tail.rotation.y = Math.sin(t * (t > tarr ? 20 : 8)) * 0.5;
  const e = seg(t, 0, d); const tp = props.toast.visible ? props.toast.position : kp(3.1, 0, 2.3);
  if (t < tb) cam(V(K.x + lerp(1.0, 2.2, e), 2.0, K.z + 7.6), V(lerp(K.x + 0.4, tp.x, 0.6), 0.5, K.z + 1.7), 44);
  else { const e2 = seg(t, tb, d); cam(kp(lerp(0.8, 1.1, e2), 1.7, lerp(6.4, 6.0, e2)), kp(3.2, 0.7, 2.2), 42); }
  return { label: t > tb ? { text: 'GOT IT', k: seg(t, tb, tb + 0.25), col: '#ffcf2e' } : t > tf + 0.4 ? { text: 'ZERO SLOWDOWN', k: seg(t, tf + 0.4, tf + 0.7), small: true, col: '#7fe0ff' } : null, timer: timerAt(tg), timerK: 1, capY: 0.72 };
});
// 7 One minute left. Then I remembered Newton's third law. Throw something one way, and you go the other. It's how astronauts move.
S((t, d, sh, tg) => {
  SPRAY = 1; look('kitchen'); glints(t); const tn = wordT(sh, /Newton/i, d * 0.25), tth = wordT(sh, /Throw/i, d * 0.5), ta = wordT(sh, /astronauts/i, d * 0.85);
  const k = kid(0, 0.6, 0.1, t < tn ? 'worried' : 'determined'); splits(k, 0.5, t);
  if (t < tn) { flail(k, t, 0.4); } else if (t < tth) { k.armR.rotation.set(-2.6, 0, 0.3); k.armL.rotation.set(-0.2, 0, -0.3); k.head.rotation.x = -0.15; }
  else { const p = Math.sin(seg(t, tth, ta) * Math.PI * 2); k.armL.rotation.set(-0.2, 0, -1.5 - 0.2 * p); k.armR.rotation.set(-0.2, 0, 1.5 + 0.2 * p); }
  const dd = biscuit(DOGWALL.x, DOGWALL.z, -1.4); dd.head.rotation.x = Math.sin(t * 12) * 0.06; dd.tail.rotation.y = Math.sin(t * 9) * 0.5;
  const e = seg(t, 0, d); const a = lerp(-0.5, 0.5, e); cam(kp(Math.sin(a) * 6.4, 2.1, 0.6 + Math.cos(a) * 6.4), kp(0, 1.1, 0.6), 44);
  const big = t < tn - 0.1 ? { text: '1:00 LEFT', sub: 'GRANDAD IS ON HIS WAY', k: seg(t, 0.05, 0.3), col: '#ff5a5a' } : { text: "NEWTON'S 3RD LAW", sub: 'PUSH ONE WAY, GO THE OTHER', k: seg(t, tn - 0.1, tn + 0.2), col: '#ffcf2e' };
  return { big: t < ta - 0.2 ? big : { text: 'ASTRONAUTS', sub: 'MOVE THIS WAY IN SPACE', k: seg(t, ta - 0.2, ta + 0.1), col: '#9fe0ff' }, arrows: t > tth ? seg(t, tth, tth + 0.4) : 0, timer: timerAt(tg), timerK: 1, capY: 0.72 };
});
// 8 So I threw my shoe. It flew left. I drifted right, at ten centimetres a second. Twenty seconds later, I grabbed the fridge. Made it.
const KIDEND = 2.42;
S((t, d, sh, tg) => {
  SPRAY = 1; look('kitchen'); glints(t); const tt = wordT(sh, /threw/i, d * 0.05) + 0.3, tdr = wordT(sh, /drifted/i, d * 0.3), tw = wordT(sh, /Twenty/i, d * 0.55), tgb = wordT(sh, /grabbed/i, d * 0.78), tm = wordT(sh, /Made/i, d * 0.9);
  const rel = tt + 0.15; const thr = seg(t, tt - 0.35, rel);
  // drift: real 10 cm/s, then time-lapse from "Twenty" to "grabbed"
  const realV = U(0.1); const x1 = realV * Math.max(0, tw - rel); let x = 0;
  if (t > rel) x = t < tw ? realV * (t - rel) : lerp(x1, KIDEND, eio(seg(t, tw, tgb)));
  const k = kid(x, 0.6, t < rel ? -0.6 : 0.6, t > tgb ? 'laugh' : t > rel ? 'grin' : 'determined', true); splits(k, 0.5 * (1 - seg(t, tgb, tgb + 0.5)), t);
  if (t < rel + 0.3) { k.armR.rotation.set(-0.4 - 1.6 * Math.sin(thr * Math.PI * 0.9), 0, 0.3); k.body.rotation.y = -0.4 * thr; k.armL.rotation.set(-0.3, 0, -0.6); }
  else if (t < tgb) { k.armL.rotation.set(-0.2, 0, -1.2); k.armR.rotation.set(-0.2, 0, 1.2); wobble(k, t, 0.03); }
  else { k.root.updateMatrixWorld(true); aim(k, 'R', kp(FRIDGE.x0 - 0.05, 1.3, 0.85)); k.armL.rotation.set(-1.5, 0, -0.9); }
  // shoe: in hand, then flies left, lands, slides to the left wall
  props.shoe.visible = true;
  if (t < rel) { inHand(k, 'R', props.shoe, V(0, -0.15, 0.05)); props.shoe.rotation.set(0, 0, 0); }
  else { const fl = t - rel; const sx = K.x - 0.8 - fl * 4.0; const sxw = Math.max(sx, K.x - 3.85); const y = Math.max(0.08, 1.0 + 1.6 * fl - 9.8 * 0.6 * fl * fl); props.shoe.position.set(Math.max(sxw, K.x - 3.85), y, K.z + 0.6 - Math.min(fl, 0.5) * 0.6); props.shoe.rotation.set(0, fl * 3 * (sx > K.x - 3.85 ? 1 : 0), y > 0.09 ? fl * 6 : 0); }
  const dd = biscuit(DOGWALL.x, DOGWALL.z, -1.5); dd.tail.rotation.y = Math.sin(t * 10) * 0.5; dd.head.rotation.y = -0.2;
  const kx = k.root.position.x; const e = seg(t, 0, d);
  if (t < tdr) cam(kp(-0.7, 2.0, 8.4), kp(-0.8, 1.0, 0.6), 50);
  else if (t < tgb) cam(V(kx + 0.4, 1.8, K.z + 7.6), V(kx + 0.7, 1.0, K.z + 0.6), 44);
  else { const e2 = seg(t, tgb, d); cam(kp(lerp(0.9, 0.7, e2), 2.0, lerp(6.6, 6.1, e2)), kp(2.6, 1.55, 0.6), 44); }
  const big = t > tm - 0.1 ? { text: 'MADE IT', sub: '', k: seg(t, tm - 0.1, tm + 0.2), col: '#5cff9a' } : t > tw - 0.1 ? { text: '20 SECONDS', sub: '2 METRES AT 10 CM/S', k: seg(t, tw - 0.1, tw + 0.2), col: '#ffcf2e' } : t > tdr ? { text: '10 CM/S', sub: 'SHOE LEFT, ME RIGHT', k: seg(t, tdr, tdr + 0.3), col: '#7fe0ff' } : null;
  return { big, ff: t > tw && t < tgb ? 1 : 0, clock: t > tw - 0.1 && t < tgb + 0.6 ? Math.round(20 * seg(t, tw, tgb)) : null, timer: timerAt(tg), timerK: 1, capY: 0.72 };
});
// 9 The door opened. Grandad pushed off the frame in his socks, and glided to the kettle. Turns out, that's how he makes his tea.
const G0P = V(-3.75, 0, 1.8), G1P = V(-2.4, 0, -1.15);
S((t, d, sh, tg) => {
  SPRAY = 1; look('kitchen'); glints(t); const tp = wordT(sh, /pushed/i, d * 0.25), tgl = wordT(sh, /glided/i, d * 0.5), tk = wordT(sh, /kettle/i, d * 0.6), tto = wordT(sh, /Turns/i, d * 0.72);
  const op = sm(seg(t, 0.1, 0.8)); props.door.rotation.y = -op * 1.7;
  const push = seg(t, tp - 0.2, tp + 0.3), go = eio(seg(t, tp + 0.2, tk + 0.3));
  const gp = G0P.clone().lerp(G1P, go); const ry = go < 1 ? lerp(Math.PI / 2, Math.PI, sm(seg(go, 0.5, 1))) : Math.PI;
  const g = gran(t < tp - 0.4 ? -4.9 + op * 1.15 : gp.x, gp.z, ry, t > tto ? 'grin' : 'smile');
  if (t < tp + 0.2) { g.armL.rotation.set(-0.5 + push * 0.5, 0, -0.55 + push * 0.4); g.armR.rotation.set(-0.3, 0, 0.1); g.body.rotation.x = -0.1 * push; }
  else if (go < 1) { g.armL.rotation.set(0.2, 0, -0.5); g.armR.rotation.set(0.2, 0, 0.5); g.body.rotation.x = 0.06; g.legL.rotation.x = -0.15; g.legR.rotation.x = 0.15; }
  else if (t < tto) { g.root.updateMatrixWorld(true); aim(g, 'R', kp(-2.4, 1.72, -2.18)); g.armL.rotation.set(-0.1, 0, -0.1); }
  else { const u = sm(seg(t, tto, tto + 0.8)); g.root.rotation.y = lerp(Math.PI, 0.5, u); g.armR.rotation.set(-1.1 * u - 0.2, 0, 0.15); g.armL.rotation.set(-0.1, 0, -0.1); holdKettle(g); }
  const k = kid(KIDEND, 0.6, -0.9, t > tto ? 'laugh' : 'shock', true); k.root.updateMatrixWorld(true); aim(k, 'R', kp(FRIDGE.x0 - 0.05, 1.3, 0.85));
  const dd = biscuit(DOGWALL.x, DOGWALL.z, -1.3); dd.head.rotation.y = -0.3; dd.tail.rotation.y = Math.sin(t * 12) * 0.5;
  const gx = g.root.position; if (t < tp) cam(kp(-0.6, 2.2, 6.8), kp(-3.4, 1.4, 1.6), 44);
  else if (t < tto) { const f = sm(seg(t, tp, tp + 0.6)); cam(V(lerp(K.x - 0.6, K.x + 1.3, f), lerp(2.2, 2.5, f), lerp(K.z + 6.8, K.z + 1.9, f)), V(lerp(K.x - 3.4, gx.x, f), lerp(1.4, 1.95, f), lerp(K.z + 1.6, gx.z, f)), lerp(44, 52, f)); }
  else { const e = seg(t, tto, d); cam(kp(lerp(-1.4, -1.7, e), 2.1, lerp(4.0, 3.6, e)), kp(-2.4, 2.0, -1.25), 42); }
  return { label: t > tto ? { text: 'TEA TIME', k: seg(t, tto, tto + 0.3), col: '#ffcf2e' } : t > tgl ? { text: 'SOCKS', k: seg(t, tgl, tgl + 0.3), small: true, col: '#ffffff' } : null, timer: timerAt(tg), timerK: 1, timerFlash: 1, capY: 0.72 };
});
// 10 Your shoe or your phone: which are you throwing?
S((t, d, sh, tg) => {
  SPRAY = 1; look('kitchen'); glints(t); props.door.rotation.y = -1.7;
  const g = gran(-2.4, -1.15, 0.5 + Math.sin(t * 1.5) * 0.08, 'grin'); g.armR.rotation.set(-1.3, 0, 0.15); g.armL.rotation.set(-0.1, 0, -0.1); holdKettle(g);
  const k = kid(KIDEND, 0.6, -0.6, 'laugh', true); k.root.updateMatrixWorld(true); aim(k, 'R', kp(FRIDGE.x0 - 0.05, 1.3, 0.85)); k.armL.rotation.set(-2.6, 0, -0.4);
  const dd = biscuit(DOGWALL.x, DOGWALL.z, -1.3); dd.tail.rotation.y = Math.sin(t * 14) * 0.6;
  props.shoe.visible = true; props.shoe.position.set(K.x - 3.85, 0.08, K.z + 0.3); props.shoe.rotation.set(0, 0.4, 0);
  const e = seg(t, 0, d); cam(kp(lerp(0.1, 0.0, e), lerp(4.2, 4.6, e), lerp(12.4, 13.0, e)), kp(0.1, 1.2, 0.6), 50);
  const ve = (sh.vo_end ?? sh.end) - sh.start;
  return t < ve + 0.5 ? { q: { a: 'SHOE OR PHONE?', b: 'WHICH ARE YOU THROWING?', k: seg(t, 0.2, 0.5) } } : null;
});

function holdKettle(g) { g.root.updateMatrixWorld(true); const w = g.armR.localToWorld(V(0, -ARM - 0.12, 0.05)); props.kettle.position.set(w.x - K.x, w.y - 0.45, w.z - K.z); props.kettle.rotation.y = g.root.rotation.y + Math.PI; }
// overlap scan for QA: character/prop boxes must not intersect each other or the kitchen fixtures
window.__overlaps = () => {
  const out = []; const bx = (o, sh = 0.04) => { o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); b.expandByScalar(-sh); return b; };
  const L = []; if (kidC.root.visible) L.push(['kid', bx(kidC.root)]); if (granC.root.visible) L.push(['gran', bx(granC.root)]); if (dog.root.visible) L.push(['dog', bx(dog.root)]);
  if (props.toast.visible) L.push(['toast', bx(props.toast, 0.01)]); if (props.shoe.visible) L.push(['shoe', bx(props.shoe, 0.01)]); if (props.toy.visible) L.push(['toy', bx(props.toy, 0.01)]);
  const fx = [['fridge', new THREE.Box3(kp(FRIDGE.x0 + 0.06, 0, FRIDGE.z0), kp(FRIDGE.x1, 2.5, FRIDGE.z1))], ['cabinets', new THREE.Box3(kp(-4.2, 0, -3.0), kp(2.8, 1.25, -2.12))], ['wallL', new THREE.Box3(kp(-5, 0, -3), kp(-4.32, 4, 1.0))], ['wallL2', new THREE.Box3(kp(-5, 0, 2.6), kp(-4.32, 4, 7))], ['wallR', new THREE.Box3(kp(4.32, 0, -3), kp(5, 4, 7))], ['door', bx(props.cabDoors[4], 0.02)], ['hallDoor', bx(props.door, 0.01)]];
  for (let i = 0; i < L.length; i++) { for (let j = i + 1; j < L.length; j++) if (L[i][1].intersectsBox(L[j][1])) out.push(L[i][0] + '-' + L[j][0]); for (const f of fx) if (L[i][1].intersectsBox(f[1]) && !(L[i][0] === 'toast')) out.push(L[i][0] + '-' + f[0]); }
  return out;
};
