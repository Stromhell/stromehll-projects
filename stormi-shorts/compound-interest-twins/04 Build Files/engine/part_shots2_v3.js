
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
