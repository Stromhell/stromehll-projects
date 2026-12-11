// "Speed dial": a belt dial sets Kai's speed and won't stop climbing. Real speeds explained. Every frame a pure function of t.
function buildExtra() {
  const glass = new THREE.MeshPhysicalMaterial({ color: '#cfe8f5', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.75, clearcoat: 1 });
  props.shards = []; for (let i = 0; i < 110; i++) { const s = mesh(new THREE.BoxGeometry(0.22 + hash(i) * 0.25, 0.18 + hash(i + 50) * 0.25, 0.02), glass); s.visible = false; scene.add(s); props.shards.push(s); }
  const coneMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
  props.cone = new THREE.Mesh(new THREE.ConeGeometry(2.2, 6, 40, 1, true), coneMat); props.cone.visible = false; scene.add(props.cone);
  const ringMat = new THREE.MeshBasicMaterial({ color: '#9fe6ff', transparent: true, opacity: 0.85, toneMapped: false });
  props.rings = []; for (let i = 0; i < 40; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.045, 6, 64), ringMat); r.rotation.x = Math.PI / 2; r.visible = false; scene.add(r); props.rings.push(r); }
  // world-record board at the roadside
  props.board = new THREE.Group(); scene.add(props.board);
  add(props.board, box(0.14, 2.2, 0.14, P('#d8dde4', { metalness: 0.5 }), 0.03), -0.9, 1.1, 0); add(props.board, box(0.14, 2.2, 0.14, P('#d8dde4', { metalness: 0.5 }), 0.03), 0.9, 1.1, 0);
  add(props.board, new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.75), new THREE.MeshBasicMaterial({ map: signTex('BOLT 12.4 m/s', '#f2c230', '#1a1a1a'), toneMapped: false })), 0, 2.0, 0.08);
  add(props.board, box(2.2, 0.85, 0.1, P('#1a1a1a'), 0.02), 0, 2.0, 0.0);
  add(props.board, box(4.0, 0.03, 0.12, P('#ffffff'), 0), 0, 0.02, 2.0);
  props.board.visible = false;
  // dust puffs for the skid
  const dustMat = new THREE.MeshStandardMaterial({ color: '#d9cdb8', roughness: 1, transparent: true, opacity: 0.6, depthWrite: false });
  props.dust = []; for (let i = 0; i < 24; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), dustMat.clone()); d.visible = false; scene.add(d); props.dust.push(d); }
}

// ---------- helpers ----------
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = (sh.words || []).find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };
const ZR = -1.6; // running lane on the road
const fmt = (v) => (v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString('en-GB'));
function dial(c, v) { const col = v >= 2000 ? '#ff3b3b' : v >= 343 ? '#ff8a2a' : '#ffcf3a'; c.cntMat.map = counterTex(fmt(v), col); }
function run(c, dist, sp) { const amp = clamp(0.45 + sp * 0.035, 0.45, 1.05); walk(c, dist * (0.55 + 0.45 / (1 + sp * 0.05)), amp); c.body.rotation.x = clamp(sp * 0.018, 0, 0.32); for (const a of [c.armL, c.armR]) a.rotation.x *= 1.15; }
function kai(x, z = ZR, ry = Math.PI / 2) { const k = show(chars.kai, x, 0, z, ry); face(k, 'determined'); return k; }
// Mia rides piggyback: behind Kai (his local -z), arms over his shoulders
function piggy(k, m) {
  const a = k.root.rotation.y, back = -0.52; const p = k.root.position;
  show(m, p.x + Math.sin(a) * back, p.y + 0.72 + k.body.position.y, p.z + Math.cos(a) * back, a); m.body.rotation.x = k.body.rotation.x * 0.8;
  m.armL.rotation.x = -2.35; m.armR.rotation.x = -2.35; m.armL.rotation.z = 0.12; m.armR.rotation.z = -0.12;
  m.legL.rotation.x = -1.2; m.legR.rotation.x = -1.2; m.legL.rotation.z = -0.8; m.legR.rotation.z = 0.8; m.head.rotation.y = 0.35;
  k.armL.rotation.x = 0.55; k.armR.rotation.x = 0.55; k.armL.rotation.z = 0.32; k.armR.rotation.z = -0.32; return m;
}
function shake(amt, t) { if (amt <= 0) return; const o = V((hash(Math.floor(t * 40)) - 0.5) * amt, (hash(Math.floor(t * 40) + 9) - 0.5) * amt, 0); camera.position.add(o); }
// glass bursts out of shop windows on both sides of the street around xc, starting at t0
function shatter(t, t0, xc, spread = 28) {
  const dt = t - t0; if (dt < 0) return;
  props.shards.forEach((s, i) => {
    const side = i % 2 ? 1 : -1, x = xc + (hash(i) - 0.5) * spread, y0 = 1.2 + hash(i + 3) * 6.5, z0 = side * 8.45;
    const vz = -side * (2.5 + hash(i + 5) * 6), vy = 1 + hash(i + 7) * 3, vx = (hash(i + 9) - 0.5) * 3;
    let y = y0 + vy * dt - 4.9 * dt * dt; const tl = (vy + Math.sqrt(vy * vy + 19.6 * (y0 - 0.06))) / 9.8; const tt = Math.min(dt, tl); y = Math.max(0.06, y0 + vy * tt - 4.9 * tt * tt);
    s.visible = true; s.position.set(x + vx * tt, y, z0 + vz * tt); s.rotation.set(tt * (3 + hash(i + 2) * 6), tt * 4, tt * (2 + hash(i) * 5)); if (dt >= tl) s.rotation.set(-Math.PI / 2, hash(i) * 6, 0);
  });
}
function cone(p, k) { if (k <= 0.01) return; props.cone.visible = true; props.cone.material.opacity = 0.25 * k; props.cone.position.set(p.x - 2.6, 1.15, p.z); props.cone.rotation.set(0, 0, -Math.PI / 2); props.cone.scale.setScalar(0.6 + 0.4 * k); }
function dustAt(p, t, k) { props.dust.forEach((d, i) => { const a = (t * 1.3 + hash(i)) % 1; d.visible = k > 0; d.position.set(p.x - a * 3 - hash(i + 1) * 1.5, 0.2 + a * 0.8, p.z + (hash(i + 4) - 0.5) * 1.4); d.scale.setScalar(0.4 + a * 1.4); d.material.opacity = 0.55 * (1 - a) * k; }); }
function track(k, dx, dy, dz, ly = 1.3, fov = 40, ldx = 0) { const p = k.root.position; cam(V(p.x + dx, dy, p.z + dz), V(p.x + ldx, ly, p.z), fov); }
const NB_LOOK = { bloomK: 0.3, expK: 0.95 };

// 1 Every window on my street just exploded. That boom was me.  (cold open: flash-forward to the 343 moment)
S((t, d, sh) => {
  setLook(0, NB_LOOK); const tb = wordT(sh, /That/i, d * 0.55);
  if (t < tb) {
    const x = -6 + 7 * t; const k = kai(x); run(k, x, 40); piggy(k, chars.mia); face(k, 'scream'); face(chars.mia, 'scream'); dial(k, 343); cone(k.root.position, 1);
    shatter(t, 0.05, 4, 46); cam(V(x + 6.5, 1.55, ZR + 4.4), V(x - 0.3, 1.65, ZR), 44); shake(0.35 * (1 - seg(t, 0.3, 1.6)), t);
    return { flash: 0.9 * (1 - seg(t, 0.05, 0.3)), speed: 1, big: t > 0.5 ? { text: '343 m/s', sub: 'THE SPEED OF SOUND', k: seg(t, 0.5, 0.8), col: '#ff8a2a' } : null };
  }
  const k = kai(34, ZR, -Math.PI / 2 + 0.55); idle(k, t); face(k, 'laugh'); piggy(k, chars.mia); face(chars.mia, 'shock'); dial(k, 343); shatter(t, 0.05, 4, 46);
  props.shards.forEach((s, i) => { if (i % 3 === 0) { s.position.set(34 + (hash(i) - 0.5) * 9, 0.06, ZR + (hash(i + 2) - 0.5) * 6); s.rotation.set(-Math.PI / 2, hash(i) * 6, 0); } });
  faceCam(k, lerp(6.2, 5.4, sm(seg(t, tb, d))), 1.75, 40, 0.25);
  return { big: { text: '343 m/s', sub: 'THE SPEED OF SOUND', k: 1, col: '#ff8a2a' } };
});
// 2 My belt dial sets my speed in metres a second. Today it's stuck, and it won't stop climbing.
S((t, d, sh) => {
  setLook(0, NB_LOOK); const ts = wordT(sh, /stuck/i, d * 0.55);
  const k = show(chars.kai, 0, 0.16, -6.0, 0); idle(k, t); face(k, t < ts ? 'smile' : 'worried'); k.head.rotation.x = t > ts ? 0.25 : 0;
  dial(k, lerp(0, 1.5, seg(t, 0.8, d - 0.3)));
  k.armL.rotation.z = -0.32; k.armR.rotation.z = 0.32;
  const kk = sm(seg(t, 0.2, ts + 0.3)), kd = Math.max(1 - sm(seg(t, 0.5, 1.5)), sm(seg(t, ts + 0.2, ts + 1.4))); cam(V(0, lerp(lerp(2.4, 1.6, kk), 1.15, kd), lerp(lerp(-0.6, -2.4, kk), -4.3, kd)), V(0, lerp(lerp(2.35, 1.55, kk), 1.0, kd), -6.0), lerp(42, 40, kk));
  return { label: t < ts && t > 1.4 ? { text: 'METRES PER SECOND', k: seg(t, 1.4, 1.8), small: true } : null, capY: 0.86 };
});
// 3 One and a half. Walking pace.
S((t, d) => {
  setLook(0, NB_LOOK); const x = -4 + t * 1.5; const k = show(chars.kai, x, 0.16, -5.8, Math.PI / 2); walk(k, t * 1.5); face(k, 'worried'); dial(k, 1.5);
  const w = show(chars.w3, 6 - t * 1.2, 0.16, -6.7, -Math.PI / 2); walk(w, t * 1.2); face(w, 'smile');
  cam(V(x + 0.6, 2.3, -0.6), V(x + 0.3, 1.8, -6.0), 42);
  return { big: { text: '1.5 m/s', sub: 'walking pace', k: seg(t, 0.1, 0.4), col: '#ffcf2e' } };
});
// 4 Thirteen. I just beat Usain Bolt's top speed.
S((t, d, sh) => {
  setLook(0, NB_LOOK); const sp = 9; const x = -30 + t * sp; const k = kai(x); run(k, x, 13); face(k, 'shock'); dial(k, 13);
  props.board.visible = true; props.board.position.set(-30 + sp * d * 0.6, 0, -4.1);
  { const bx = x - 1.7 - t * 0.25; const b = show(chars.bolt, bx, 0, ZR - 2.3, Math.PI / 2); run(b, bx, 12.4); face(b, 'determined'); }
  track(k, 3.0, 1.8, 6.0, 1.75, 44, 0.4);
  return { big: { text: '13 m/s', sub: "Bolt's top speed: 12.4 m/s", k: seg(t, 0.1, 0.4), col: '#ffcf2e' }, speed: 0.3 };
});
// 5 Thirty. Faster than a cheetah. My little sister Mia jumped on my back to stop me.
S((t, d, sh) => {
  setLook(0, NB_LOOK); const tj = wordT(sh, /jumped/i, d * 0.55); const sp = 14; const x = -40 + t * sp; const k = kai(x); run(k, x, 30); dial(k, 30); face(k, t < tj ? 'laugh' : 'shock');
  if (t < tj) {
    const cx = x - 1.3 - t * 0.3; cheetah.root.visible = true; cheetah.root.position.set(cx, 0, ZR - 2.3); cheetah.root.rotation.set(0, Math.PI / 2, 0); cheetahRun(cheetah, cx);
    track(k, 2.4, 1.6, 6.8, 1.5, 46, -0.6);
    return { big: { text: '30 m/s', sub: 'cheetah: about 29 m/s', k: seg(t, 0.1, 0.4), col: '#ffcf2e' }, speed: 0.5 };
  }
  // Mia leaps from the kerb onto his back
  const m = chars.mia; const kj = sm(seg(t, tj - 0.1, tj + 0.45)); piggy(k, m); face(m, 'determined');
  const p = m.root.position.clone(); m.root.position.set(p.x + 1.2 * (1 - kj), p.y + Math.sin(kj * Math.PI) * 0.8 - 0.62 * (1 - kj), p.z - 3.2 * (1 - kj));
  track(k, 1.3, 2.1, 4.0, 1.5, 40, 0.2);
  return { speed: 0.5 };
});
// 6 Three hundred and forty-three. The speed of sound. The air couldn't get out of my way, so it slammed together into one giant shock wave. That's the boom.
S((t, d, sh) => {
  setLook(0, NB_LOOK); const tsl = wordT(sh, /slammed/i, d * 0.55), tb = wordT(sh, /boom/i, d - 0.8), tsd = wordT(sh, /speed/i, 1.2);
  // explainer: rings = sound spreading at c; Kai catches up with his own sound
  const C = 7, x0 = -46; const vk = (u) => C * Math.min(1, 0.35 + 0.65 * sm(seg(u, 0.3, tsl))); let x = x0; const N = 80; for (let i = 0; i < N; i++) x += vk(t * i / N) * t / N;
  const k = kai(x); run(k, x, 60); piggy(k, chars.mia); face(k, 'scream'); face(chars.mia, 'scream'); dial(k, lerp(30, 343, sm(seg(t, 0, 0.9))));
  let xe = x0, ri = 0; for (let e = 0; e < t && ri < props.rings.length; e += 0.25) { // emission positions
    let xx = x0; const M2 = 30; for (let j = 0; j < M2; j++) xx += vk(e * j / M2) * e / M2;
    const r = C * (t - e); if (r < 0.05 || r > 18) continue; const R = props.rings[ri++]; R.visible = true; R.position.set(xx + 0.6, 0.12, ZR); R.scale.setScalar(r); R.material.opacity = 0.85 * (1 - r / 18);
  }
  cone(k.root.position, sm(seg(t, tsl, tsl + 0.6)));
  if (t > tb) shatter(t, tb, x + 2, 40);
  const kk = sm(seg(t, 0.2, 1.4)); cam(V(x - 2 + 4 * kk, lerp(3.0, 11, kk), ZR + lerp(6, 9, kk)), V(x + 3 * kk, 0.8, ZR), 44); shake(t > tb ? 0.4 * (1 - seg(t, tb, tb + 1.2)) : 0, t);
  return { big: t > tsd ? { text: '343 m/s', sub: 'the speed of sound', k: seg(t, tsd, tsd + 0.3), col: '#ff8a2a' } : null, flash: t > tb ? 0.85 * (1 - seg(t, tb, tb + 0.3)) : 0, label: t > tsl && t < tb ? { text: 'SHOCK WAVE', k: seg(t, tsl, tsl + 0.3), small: true } : null, capY: 0.8 };
});
// 7 Six hundred and five. We just passed Concorde.
S((t, d, sh) => {
  setLook(0, NB_LOOK); const tc = wordT(sh, /Concorde/i, d * 0.5); const x = -20 + t * 22; const k = kai(x); run(k, x, 100); shatter(t, tc - 0.2, -20 + 22 * (tc - 0.2), 40); piggy(k, chars.mia); face(k, 'shock'); face(chars.mia, 'laugh'); dial(k, 605);
  concorde.root.visible = true; concorde.root.position.set(-20 + 22 * t + 26 - t * 9, 10.5, ZR - 4); concorde.root.rotation.set(0, 0, 0.03);
  const p = k.root.position; cam(V(p.x - 4.5, 1.3, p.z + 1.8), V(p.x + 10, 4.6, p.z - 1.5), 60);
  return { big: t > tc - 0.3 ? { text: '605 m/s', sub: "Concorde's top speed: about 605 m/s", k: seg(t, tc - 0.3, tc), col: '#ff8a2a' } : null, speed: 0.7, capY: 0.8 };
});
// 8 Two thousand. The air in front of me squashed so hard it heated up. My jacket started to glow.
S((t, d, sh) => {
  setLook(0, { ...NB_LOOK, bloomK: 0.6 }); const tg = wordT(sh, /red/i, d * 0.75), th = wordT(sh, /heated/i, d * 0.5); const x = -70 + t * 20; const k = kai(x); run(k, x, 150); shatter(t, 0.3, -70 + 20 * 0.3 + 4, 40); piggy(k, chars.mia); face(k, 'worried'); face(chars.mia, 'shock'); dial(k, 2000); cone(k.root.position, 1);
  const glow = sm(seg(t, th, tg + 0.4)); k.shirtMat.emissive.set('#ff5a00'); k.shirtMat.emissiveIntensity = glow * 3.2;
  track(k, 2.6, 1.9, 3.4, 1.85, 44, 0.6); shake(0.04, t);
  return { big: { text: '2,000 m/s', sub: 'squashed air gets hot', k: seg(t, 0.1, 0.4), col: '#ff3b3b' }, speed: 0.85, tint: `rgba(255,90,20,${0.18 * glow})`, foot: t > th ? "Real life: you'd burn up long before this" : null };
});
// 9 Mia screamed the one number that mattered.
S((t, d) => {
  setLook(0.15, { ...NB_LOOK, lamps: 0 }); const x = -10 + t * 22; const k = kai(x); run(k, x, 200); const m = piggy(k, chars.mia); face(m, 'scream'); face(k, 'worried'); dial(k, lerp(2000, 8000, t / d)); cone(k.root.position, 1);
  k.shirtMat.emissive.set('#ff5a00'); k.shirtMat.emissiveIntensity = 3.2;
  const p = m.root.position; m.head.rotation.y = 1.05; m.armR.rotation.x = -0.45; m.armR.rotation.z = -0.3; m.root.updateMatrixWorld(true); const hp = new THREE.Vector3(); m.head.getWorldPosition(hp); const cp = new THREE.Vector3(2.7, 1.45, 1.0); m.root.localToWorld(cp); cam(cp, V(hp.x, hp.y - 0.2, hp.z), 40); shake(0.05, t);
  return { speed: 0.9 };
});
// 10 "Eleven thousand two hundred! Hit that and we leave Earth forever!"
S((t, d) => {
  const n = 0.15 + 0.7 * sm(t / d); setLook(n, { ...NB_LOOK, lamps: 0, windows: 0 }); const x = -40 + t * 22; const k = kai(x); run(k, x, 300); piggy(k, chars.mia); face(chars.mia, 'shock'); face(k, 'shock'); dial(k, lerp(8000, 11000, t / d)); cone(k.root.position, 1);
  k.shirtMat.emissive.set('#ff5a00'); k.shirtMat.emissiveIntensity = 3.2; k.root.position.y = 0.4 * sm(t / d);
  const p = k.root.position; cam(V(p.x - 3, 0.7, p.z + 9), V(p.x + 2, 4.5, p.z - 2), 52); shake(0.06, t);
  return { big: { text: '11,200 m/s', sub: 'escape velocity: you leave Earth', k: seg(t, 0.2, 0.5), col: '#ff3b3b' }, speed: 1 };
});
// 11 The dial clicked to eleven thousand one hundred and ninety.
S((t, d) => {
  setLook(0.85, { ...NB_LOOK, lamps: 0, windows: 0 }); const x = -10 + t * 22; const k = kai(x); run(k, x, 300); piggy(k, chars.mia); face(k, 'shock'); k.root.position.y = 0.4;
  const v = Math.min(11190, 11000 + Math.floor(t * 8) * 30); dial(k, v); k.shirtMat.emissive.set('#ff5a00'); k.shirtMat.emissiveIntensity = 3.2;
  const p = k.root.position; const a = k.root.rotation.y; cam(V(p.x + Math.sin(a) * 1.9 + 0.3, p.y + 0.95, p.z + Math.cos(a) * 1.9), V(p.x, p.y + 0.88 * 1, p.z), 34); shake(0.03, t);
  return { speed: 1, tint: `rgba(255,30,30,${0.08 * (0.5 + 0.5 * Math.sin(t * 18))})` };
});
// 12 She grabbed it, but she didn't slam it to zero. Stopping in one second would hit us with over a thousand G. Fighter pilots black out at nine.
S((t, d, sh) => {
  setLook(0.5, { ...NB_LOOK, lamps: 0, windows: 0, expK: 1.15 }); const tg = wordT(sh, /Stopping/i, d * 0.3), tp = wordT(sh, /Fighter/i, d * 0.75);
  const x = -60 + t * 13; const k = kai(x); run(k, x, 300); const m = piggy(k, chars.mia); face(m, 'determined'); face(k, 'worried'); k.root.position.y = 0.4; dial(k, 11190);
  k.shirtMat.emissive.set('#ff5a00'); k.shirtMat.emissiveIntensity = 1.7;
  // Mia reaches round to the buckle
  const reach = sm(seg(t, 0.2, 1.0)); if (reach > 0) { const bp = new THREE.Vector3(0.12, 0.88, 0.3); k.body.localToWorld(bp); m.root.updateMatrixWorld(true); aim(m, 'R', bp); m.armR.rotation.x = lerp(-2.35, m.armR.rotation.x, reach); m.armR.rotation.z = lerp(-0.12, m.armR.rotation.z, reach); }
  track(k, 4.0, 2.2, 5.2, 2.3, 46, 0.2);
  return { gauge: { v: t < tg ? 1 : lerp(1, 1140, sm(seg(t, tg, tg + 0.6))), hi9: t > tp }, big: t > tg ? (t < tp ? { text: '1,140 G', sub: 'stopping from 11,190 m/s in 1 second', k: seg(t, tg, tg + 0.3), col: '#ff3b3b' } : { text: '9 G', sub: 'fighter pilots black out', k: seg(t, tp, tp + 0.3), col: '#ffffff' }) : null, speed: 1 };
});
// 13 So she spun it down slowly, over two minutes. Any faster and we would black out. Would you stop at the speed of sound, or go for eleven thousand two hundred?
S((t, d, sh) => {
  const ks = sm(seg(t, 0, 1.6)); setLook(lerp(0.5, 0, ks), { ...NB_LOOK, lamps: 0, windows: 0 }); const tq = wordT(sh, /^you/i, 4.7) - 0.2; const T = Math.max(2.4, tq - 0.3);
  const v = Math.round(11190 * Math.pow(1 - sm(seg(t, 0.2, T - 0.4)), 2.2) * 10) / 10;
  const vx = lerp(22, 0, sm(seg(t, 0, T))); let x = 52; const N = 40; for (let i = 0; i < N; i++) x += lerp(22, 0, sm(seg(t * i / N, 0, T))) * t / N;
  const k = kai(x); if (vx > 0.5) run(k, x, vx * 10); else { idle(k, t); k.body.rotation.x = 0; } k.root.rotation.y = lerp(Math.PI / 2, 0.9, sm(seg(t, T - 1, T))); k.root.position.y = 0.4 * (1 - ks); piggy(k, chars.mia); dial(k, v);
  face(k, t > T - 0.3 ? 'laugh' : 'shock'); face(chars.mia, t > T - 0.3 ? 'grin' : 'determined'); k.shirtMat.emissive.set('#ff5a00'); k.shirtMat.emissiveIntensity = 3.2 * (1 - ks);
  dustAt(k.root.position, t, 1 - seg(t, T - 1, T));
  const p = k.root.position; cam(V(p.x + lerp(3, 4.8, sm(seg(t, T - 1.5, T + 0.5))), 1.9, p.z + lerp(4, 4.8, sm(seg(t, T - 1.5, T + 0.5)))), V(p.x + 0.3, lerp(1.8, 1.35, sm(seg(t, T - 1, T))), p.z), 40); k.root.rotation.y = lerp(Math.PI / 2, 0.9, sm(seg(t, T - 1, T)));
  return { speed: 1 - seg(t, 0.2, T), foot: t > 0.8 && t < tq ? 'Under 9 G: about 2 minutes to stop' : null, q: t > tq ? { a: 'STOP AT 343?', b: 'OR GO FOR 11,200?', k: seg(t, tq, tq + 0.4) } : null, label: t < T ? { text: fmt(v) + ' m/s', k: 1, small: true, col: v >= 343 ? '#ff8a2a' : '#ffcf2e' } : null };
});
