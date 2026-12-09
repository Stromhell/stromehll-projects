
function signTex(text, bg, fg) { return canvasTex(512, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.fillStyle = fg; g.font = '78px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68); }); }

// ---------- shots ----------
const SHOTS = [];
const S = (f) => SHOTS.push(f);
const wordT = (sh, re, fallback) => { const w = (sh.words || []).find((x) => re.test(x.w)); return w ? w.s - sh.start : fallback; };
const flick = (t, k) => (k >= 1 ? 1 : k <= 0 ? 0 : k * (0.6 + 0.4 * (hash(Math.floor(t * 24)) > 0.35 ? 1 : 0.2)));
const ZARA_N = 1012;
// crowd on the day street: [char, x0, speed, lane z, count]
const CROWD = () => [[chars.w1, 9, 0.9, -5.7, 34], [chars.w2, 5, 1.0, -6.7, 210], [chars.w3, -6, -0.85, -5.6, 87], [chars.w4, -10, -0.95, -6.6, 452], [chars.w6, 14, 1.05, -6.2, 19]];

// 0 My head light says zero. Zara's says one thousand and twelve.
S((t, d, sh) => {
  setLook(0); const tz = wordT(sh, /Zara/i, d * 0.45);
  const r = show(chars.rin, -0.95, 0.16, -6.0, 0.15); idle(r, t); face(r, 'sad'); setCount(r, 0);
  const z = show(chars.zara, 0.95, 0.16, -6.1, -0.15); idle(z, t + 1); face(z, 'grin'); setCount(z, ZARA_N); setLight(z, 1);
  z.armR.rotation.z = 0.25 + Math.sin(t * 3) * 0.05; // hair-flick pose, hand outward
  const k = sm(seg(t, tz - 0.3, tz + 0.5));
  camMove(t / d, V(-0.3, 2.1, 1.6), V(0.0, 1.75, -6.0), V(0.0, 2.1, 0.6), V(0.0, 1.8, -6.0), 36, 36);
  if (k > 0) cam(camera.position.clone().lerp(V(0.95, 2.1, -1.4), k * 0.4), camTarget.clone().lerp(V(0.95, 1.85, -6.1), k * 0.5), camera.fov);
  return {};
});
// 1 Here, your followers glow above your head. Mine has never turned on.
S((t, d, sh) => {
  setLook(0); const tm = wordT(sh, /Mine/i, d * 0.55);
  CROWD().forEach(([c, x0, sp, z, n], i) => { const x = x0 + t * sp; show(c, x, 0.16, z, sp > 0 ? Math.PI / 2 : -Math.PI / 2); walk(c, Math.abs(t * sp) + i); setCount(c, n); setLight(c, clamp(Math.log10(n) / 3)); face(c, i % 2 ? 'smile' : 'grin'); });
  const r = show(chars.rin, 2.2, 0.16, -7.2, -0.35); idle(r, t); face(r, t > tm ? 'sad' : 'smile'); setCount(r, 0);
  if (t > tm) r.head.rotation.x = 0.18;
  const k = sm(seg(t, tm - 0.5, tm + 0.6));
  camMove(t / d, V(-5, 3.0, 2.5), V(1, 1.4, -6.2), V(-3, 2.8, 1.5), V(1.5, 1.4, -6.2), 46, 44);
  if (k > 0) { const p = camera.position.clone().lerp(V(0.9, 2.1, -3.0), k), q = camTarget.clone().lerp(V(2.2, 2.0, -7.2), k); cam(p, q, lerp(44, 34, k)); }
  return {};
});
// 2 The upside? I've lived in the dark so long, I can see in it.
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, sunK: 0.1, hemiK: 1.4, envK: 1.5 }); props.roomLight.intensity = 6; const ts = wordT(sh, /^see/i, d * 0.7);
  const r = show(chars.rin, -150.4, 1.3, -1.9, 0.35); face(r, t > ts - 0.4 ? 'nighteyes' : 'smile'); setCount(r, 0);
  // sits cross-legged on the bed: hips on the mattress, shins forward
  r.legL.rotation.x = -1.45; r.legR.rotation.x = -1.45; r.legL.rotation.z = 0.25; r.legR.rotation.z = -0.25; r.root.position.y = 1.3 - 0.8 + 0.06;
  const bk = V(-150.4 + Math.sin(0.35) * 0.62, r.root.position.y + 1.02, -1.9 + Math.cos(0.35) * 0.62);
  props.book.visible = true; props.book.position.copy(bk); props.book.rotation.set(-0.9, 0.35, 0);
  aim(r, 'L', bk.clone().add(V(-0.2 * Math.cos(0.35), -0.05, 0.2 * Math.sin(0.35)))); aim(r, 'R', bk.clone().add(V(0.2 * Math.cos(0.35), -0.05, -0.2 * Math.sin(0.35))));
  r.head.rotation.x = t > ts - 0.4 ? 0 : 0.35; r.held = 'LR';
  camMove(t / d, V(-148.2, 2.4, 2.4), V(-150.3, 1.5, -1.9), V(-148.8, 2.2, 1.6), V(-150.35, 1.6, -1.9), 40, 36);
  return {};
});
// 3 I tried a bigger bulb. It just looked sadder.
S((t, d, sh) => {
  setLook(0); const tb = wordT(sh, /bigger/i, d * 0.3), ts = wordT(sh, /sadder/i, d * 0.75);
  const r = show(chars.rin, -1.0, 0.16, -6.2, 0.1); idle(r, t, 0.5); setCount(r, 0);
  const g = sm(seg(t, tb - 0.2, tb + 0.4)); r.bulb.scale.setScalar(1 + g * 1.6);
  const droop = sm(seg(t, ts - 0.6, ts + 0.2)); r.bulb.rotation.z = droop * 0.32; r.head.rotation.z = droop * 0.16; r.body.rotation.z = droop * 0.04; face(r, droop > 0.3 ? 'sad' : 'determined');
  r.armL.rotation.z = -0.3 - g * 0.5; r.armR.rotation.z = 0.3 + g * 0.5; // "ta-da" arms, outward
  const w = show(chars.w2, 6 - t * 1.0, 0.16, -5.3, -Math.PI / 2); walk(w, t * 1.0); setCount(w, 210); setLight(w, 0.8); face(w, 'smile');
  camMove(t / d, V(-1.0, 2.2, -0.6), V(-1.0, 2.2, -6.2), V(-0.9, 2.4, -1.4), V(-1.0, 2.4, -6.2), 40, 40);
  return {};
});
// 4 I told a joke at lunch. Even the dog unfollowed me.
S((t, d, sh) => {
  setLook(0); const td = wordT(sh, /dog/i, d * 0.5), tu = wordT(sh, /unfollow/i, d * 0.75);
  const r = show(chars.rin, -9.6, 0.16, -5.9, 0.5); setCount(r, 0); face(r, t < td ? 'grin' : 'sad');
  if (t < td) { const k = Math.sin(t * 7); r.armL.rotation.z = -0.5 - 0.3 * k; r.armR.rotation.z = 0.7 + 0.3 * k; r.armR.rotation.x = -0.4; } else idle(r, t);
  const a = show(chars.w5, -7.7, 0.16, -6.3, -0.6), b = show(chars.w3, -6.6, 0.16, -6.0, -0.75);
  for (const c of [a, b]) { idle(c, t, 0.3); face(c, 'worried'); } setCount(a, 61); setLight(a, 0.6); setCount(b, 87); setLight(b, 0.65);
  // dog: sits by Rin, then walks off
  const dw = sm(seg(t, tu - 0.5, d)); dog.root.visible = true; dog.root.position.set(-8.7 + dw * 4.5, 0.16, -5.0); dog.root.rotation.y = dw > 0.01 ? Math.PI / 2 : -0.6; dogWalk(dog, dw * 4.5);
  dog.head.rotation.y = dw > 0.01 ? 0 : 0.3;
  camMove(t / d, V(-8.6, 2.6, 2.4), V(-8.3, 1.2, -6.0), V(-8.2, 2.3, 1.6), V(-7.9, 1.1, -5.6), 42, 42);
  return { label: t > tu - 0.1 ? { text: 'UNFOLLOWED', k: seg(t, tu - 0.1, tu + 0.3), col: '#ff4d4d' } : null };
});
// 5 Then, on the coldest night of the year, the whole town went black.
S((t, d, sh) => {
  const tb = wordT(sh, /black/i, d * 0.8); const off = t > tb ? 1 : 0;
  setLook(1, { lamps: 1 - off, windows: 1 - off, snow: 1, sunK: off ? 0.6 : 1 });
  CROWD().forEach(([c, x0, sp, z, n], i) => { const x = x0 * 0.6 + t * sp * 0.5; show(c, x, 0.16, z, sp > 0 ? Math.PI / 2 : -Math.PI / 2); walk(c, Math.abs(t * sp * 0.5) + i); setCount(c, n); setLight(c, clamp(Math.log10(n) / 3) * (off ? 0.5 : 1)); face(c, off ? 'shock' : 'smile'); if (off) c.legL.rotation.x = c.legR.rotation.x = 0; });
  camMove(t / d, V(-12, 9, 9), V(0, 2, -6), V(-9, 7.5, 7), V(0, 1.8, -6), 50, 48);
  return { flash: off ? Math.max(0, 0.5 - (t - tb) * 2) * 0 : 0, darkFlash: t > tb && t < tb + 0.12 ? 0.6 : 0 };
});
// 6 Every light died. Scared people don't follow anyone. They freeze.
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 0.7 }); const tf = wordT(sh, /freeze/i, d * 0.8);
  CROWD().forEach(([c, x0, sp, z, n], i) => { show(c, -3.4 + i * 1.7, 0.16, -6.2 + (i % 2) * 0.55, 0.3 - i * 0.12); setCount(c, n); const fade = clamp(1 - t / (tf + 0.3)); setLight(c, flick(t + i, fade * 0.8)); face(c, 'worried'); c.armL.rotation.z = -0.12; c.armR.rotation.z = 0.12; c.body.position.x = Math.sin(t * 30 + i) * 0.008; });
  camMove(t / d, V(-3.5, 2.1, 0.2), V(-1.6, 1.6, -6.2), V(1.6, 2.1, 0.0), V(1.4, 1.6, -6.2), 40, 40);
  return {};
});
// 7 And little Benny was still out on the frozen river.
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 1.1, envK: 2 });
  const b = show(chars.benny, 202.6, 0.03, 0.4, 0.6); face(b, 'sad'); setCount(b, 3); setLight(b, 0.12); b.body.position.y = Math.sin(t * 14) * 0.008; b.armL.rotation.z = -0.25; b.armR.rotation.z = 0.25; b.head.rotation.x = 0.15;
  camMove(t / d, V(190, 5.5, 12), V(203, 0.6, 1.2), V(199.5, 1.6, 6.0), V(202.6, 0.8, 1.0), 42, 38);
  return {};
});
// 8 Nobody could see a thing. Except me.
S((t, d, sh) => {
  const te = wordT(sh, /Except/i, d * 0.55);
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 0.4, hemiK: 0.6 });
  if (t < te - 0.1) {
    CROWD().forEach(([c, x0, sp, z, n], i) => { show(c, -3.4 + i * 1.7, 0.16, -6.2 + (i % 2) * 0.5, 0.2 - i * 0.1); setCount(c, n); setLight(c, 0.04); face(c, 'worried'); c.armL.rotation.x = -0.9 - 0.2 * Math.sin(t * 2 + i); c.armR.rotation.x = -0.7; c.armL.rotation.z = -0.1; c.armR.rotation.z = 0.1; });
    camMove(t / te, V(0, 2.3, 1.2), V(0, 1.6, -6.2), V(0, 2.1, 0.2), V(0, 1.6, -6.2), 44, 44);
    return { dark: 0.35 };
  }
  const r = show(chars.rin, 0.2, 0.16, -6.0, 0); face(r, 'nighteyes'); setCount(r, 0); idle(r, t, 0.3);
  faceCam(r, lerp(4.0, 3.2, sm(seg(t, te, d))), 1.8, 32);
  return { dark: 0.25 };
});
// 9 The ice cracked under my feet. I kept going.
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 1.1, envK: 2 }); const tc = wordT(sh, /crack/i, d * 0.3);
  const x = 197 + t * 1.1, stop = t > tc - 0.1 && t < tc + 0.5;
  const r = show(chars.rin, stop ? 197 + (tc - 0.1) * 1.1 : (t < tc ? x : 197 + t * 1.1 - 0.66), 0.03, 0.2, Math.PI / 2 - 0.15); face(r, t < tc ? 'determined' : stop ? 'shock' : 'determined'); setCount(r, 0);
  if (!stop) walk(r, r.root.position.x - 197); else { r.armL.rotation.z = -0.6; r.armR.rotation.z = 0.6; }
  if (t > tc - 0.1) { props.crack.visible = true; props.crack.position.set(197 + (tc - 0.1) * 1.1, 0.05, 0.2); props.crack.scale.setScalar(0.4 + eo(seg(t, tc - 0.1, tc + 0.4)) * 0.8); }
  { const rx = r.root.position.x; cam(V(rx + 1.2, 1.5, 4.6), V(rx + 0.3, 0.9, 0.2), 40); }
  return { shake: stop ? 0.6 * (1 - seg(t, tc, tc + 0.5)) : 0 };
});
// 10 I took his hand, and shouted, so the others could follow my voice.
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 1.1, envK: 2 }); const ts = wordT(sh, /shout/i, d * 0.35);
  const sp = 0.8, x = 203.5 - t * sp;
  const r = show(chars.rin, x, 0.03, 0.0, -Math.PI / 2), b = show(chars.benny, x, 0.03, 1.6, -Math.PI / 2);
  walk(r, t * sp); walk(b, t * sp * 1.25);
  const err = holdHands(r, 'R', b, 'L'); window.__holdErr = err;
  face(r, t > ts - 0.1 && t < ts + 1.4 ? 'shout' : 'determined'); face(b, 'worried'); setCount(r, 0); setCount(b, 3); setLight(b, 0.12);
  cam(V(x - 4.6, 1.7, 3.6), V(x - 0.4, 1.1, 0.65), 40);
  return { rings: t > ts ? [0, 0.45, 0.9].map((o) => ({ x: 0.5, y: 0.42, k: clamp((t - ts - o) / 1.2) })).filter((q) => q.k > 0 && q.k < 1) : [] };
});
// 11 One by one, they grabbed each other's hands, and followed.
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 0.8 });
  const sp = 0.9, line = [chars.w1, chars.w2, chars.w3, chars.w6];
  const x = 4 - t * sp;
  line.forEach((c, i) => { show(c, x + i * 0.0, 0.16, -6.9 + i * 1.86, -Math.PI / 2); walk(c, t * sp + i * 0.3); face(c, 'determined'); setLight(c, 0.05 + 0.1 * sm(seg(t, 0.5 + i * 0.4, 1.5 + i * 0.4))); });
  CROWD().forEach(([c, , , , n]) => setCount(c, n));
  for (let i = 0; i < line.length - 1; i++) { if (t > 0.3 + i * 0.5) holdHands(line[i], 'R', line[i + 1], 'L'); }
  cam(V(x - 7.5, 2.6, -2.2), V(x + 0.2, 1.2, -4.1), 44);
  return {};
});
// 12 Then, above my head. Click.
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 0.6 }); const tc = wordT(sh, /Click/i, d * 0.7);
  const r = show(chars.rin, 0.3, 0.16, -6.0, 0); idle(r, t, 0.3); setCount(r, t > tc ? 1 : 0); face(r, t > tc ? 'shock' : 'determined');
  r.head.rotation.x = -0.12; setLight(r, t > tc ? sm(seg(t, tc, tc + 0.25)) * 0.9 : (t > tc - 0.5 ? flick(t, 0.25) : 0));
  faceCam(r, lerp(4.6, 3.8, sm(t / d)), 2.1, 34, 0, -0.2);
  return { flash: t > tc ? Math.max(0, 0.35 - (t - tc) * 1.2) : 0 };
});
// 13 One. Twelve. The whole street.
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 0.5 }); const t12 = wordT(sh, /Twelve/i, d * 0.3), tw = wordT(sh, /whole/i, d * 0.55);
  const n = t < t12 ? 1 : t < tw ? 12 : Math.round(lerp(12, 312, sm(seg(t, tw, tw + 1.2))));
  const r = show(chars.rin, 0, 0.16, -6.2, 0); idle(r, t, 0.3); setCount(r, n); face(r, 'grin'); setLight(r, clamp(0.9 + n / 312 * 0.6, 0, 1.5));
  CROWD().forEach(([c, , , , cn], i) => { const ang = -1.4 + i * 0.7; const cx = Math.sin(ang) * 3.0, cz = -6.2 - Math.cos(ang) * 2.0; show(c, cx, 0.16, cz, Math.atan2(-cx, -6.2 - cz)); setCount(c, cn); setLight(c, 0.15); face(c, t > tw ? 'grin' : 'smile'); c.head.rotation.x = -0.35; idle(c, t + i, 0.3); });
  camMove(t / d, V(0, 2.2, -2.6), V(0, 2.2, -6.2), V(0, 5.2, 1.6), V(0, 1.6, -6.8), 40, 46);
  return {};
});
// 14 Turns out followers aren't the people who like you.
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 0.5 });
  const sp = 0.9, x = -2 + t * sp;
  const r = show(chars.rin, x, 0.16, -5.6, Math.PI / 2); walk(r, t * sp); setCount(r, 312); setLight(r, 1.4); face(r, 'smile');
  const fol = [chars.benny, chars.w1, chars.w2]; fol.forEach((c, i) => { show(c, i ? x - 1.9 - i * 2.0 : x, 0.16, i ? -5.9 - (i % 2) * 0.5 : -4.0, Math.PI / 2); walk(c, t * sp + i * 0.4); face(c, 'smile'); setLight(c, 0.15); });
  setCount(chars.benny, 3); setCount(chars.w1, 34); setCount(chars.w2, 210);
  holdHands(r, 'L', chars.benny, 'R');
  const z = show(chars.zara, 1.6 + t * 0.15, 0.16, -7.3, -0.4); setCount(z, ZARA_N); setLight(z, 0.45); idle(z, t); face(z, t > d * 0.45 ? 'smile' : 'worried');
  camMove(t / d, V(x + 3.5, 1.9, -1.6), V(x, 1.7, -6.2), V(x + 3.0, 2.0, -1.2), V(x + 0.6, 1.8, -6.2), 42, 42);
  return {};
});
// 15 They're the people who would follow you into the dark.  (loops to the opening two-shot)
S((t, d, sh) => {
  setLook(1, { lamps: 0, windows: 0, snow: 1, sunK: 0.5 });
  const r = show(chars.rin, -0.95, 0.16, -6.0, 0.15); idle(r, t); face(r, 'grin'); setCount(r, 312); setLight(r, 1.4);
  const z = show(chars.zara, 0.95, 0.16, -6.1, -0.15); idle(z, t + 1); face(z, 'smile'); setCount(z, ZARA_N); setLight(z, 0.45);
  const fol = [chars.benny, chars.w1, chars.w2, chars.w6]; fol.forEach((c, i) => { show(c, -3.4 + i * 2.1, 0.16, -8.0 + (i % 2) * 0.3, 0.1); idle(c, t + i, 0.4); face(c, 'smile'); setLight(c, 0.15); });
  camMove(t / d, V(0.0, 2.1, 0.4), V(0.0, 1.8, -6.0), V(0.0, 2.2, 1.4), V(0.0, 1.9, -6.0), 36, 38);
  return {};
});

// ---------- overlay ----------
function drawOverlay(t, ov, sh, inShot) {
  const g = ctx;
  if (ov.dark) { g.fillStyle = `rgba(0,0,8,${ov.dark})`; g.fillRect(0, 0, W, H); }
  { const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,10,${0.18 + NIGHT * 0.25})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
  if (SNOW > 0) { g.fillStyle = 'rgba(240,246,255,0.85)'; for (let i = 0; i < 160; i++) { const sz = 3 + hash(i + 3) * 7, sp = 90 + hash(i + 9) * 160; const x = (hash(i) * W + Math.sin(t * 1.3 + i) * 30 + t * 25) % W, y = (hash(i + 50) * H + t * sp) % H; g.globalAlpha = 0.45 + 0.5 * hash(i + 2); g.beginPath(); g.arc(x, y, sz / 2, 0, 7); g.fill(); } g.globalAlpha = 1; }
  for (const r of ov.rings || []) { const rad = 80 + eo(r.k) * 520; g.strokeStyle = r.col || '#ffe7a8'; g.globalAlpha = 1 - r.k; g.lineWidth = 12 * (1 - r.k) + 2; g.shadowColor = '#ffd27a'; g.shadowBlur = 30; g.beginPath(); g.arc(W * r.x, H * r.y, rad, 0, 7); g.stroke(); g.globalAlpha = 1; g.shadowBlur = 0; }
  if (ov.label) { const s = backOut(clamp(ov.label.k)); g.save(); g.translate(W / 2, H * 0.2); g.rotate(-0.06); g.scale(s, s); g.font = '140px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = '#1a1a1a'; g.strokeText(ov.label.text, 0, 0); g.fillStyle = ov.label.col || '#ffcf2e'; g.fillText(ov.label.text, 0, 0); g.restore(); }
  if (ov.flash) { g.fillStyle = `rgba(255,240,200,${ov.flash})`; g.fillRect(0, 0, W, H); }
  if (ov.darkFlash) { g.fillStyle = `rgba(0,0,0,${ov.darkFlash})`; g.fillRect(0, 0, W, H); }
  if (inShot && sh && !window.NOCAP) { const w = (sh.words || []).find((x) => t >= x.s - 0.03 && t < x.e + 0.12) || null; if (w) { const k = seg(t, w.s - 0.03, w.s + 0.09); const sc = 0.82 + 0.18 * backOut(k); g.save(); g.translate(W / 2, H * 0.665); g.scale(sc, sc); g.font = '800 84px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = 'rgba(0,0,0,0.9)'; const txt = w.w.replace(/[.,!?…"]+$/g, '').replace(/^"/, ''); g.strokeText(txt, 0, 0); g.fillStyle = '#ffffff'; g.fillText(txt, 0, 0); g.restore(); } }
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
  for (const c of Object.values(chars)) { c.root.visible = false; c.body.scale.setScalar(c.s); }
  dog.root.visible = false; props.book.visible = false; props.roomLight.intensity = 0; props.crack.visible = false; SNOW = 0;
}
export function renderAt(t) {
  window.__chars = chars; window.__cam = camera;
  const shots = TIMING.shots; let i = shots.findIndex((s, j) => t < (shots[j + 1] ? shots[j + 1].start : Infinity)); if (i < 0) i = shots.length - 1;
  if (Q.has('shot')) i = +Q.get('shot');
  const sh = shots[i], next = shots[i + 1]; const st = i === 0 ? 0 : sh.start, en = next ? next.start : sh.end + END_CARD;
  // sun fixed per shot: aimed at where the camera looks at the shot's middle, so shadows never crawl
  resetFrame(); SHOTS[i]((en - st) * 0.5, en - st, { ...sh, start: st }, st + (en - st) * 0.5);
  const tgt = camTarget.clone(); tgt.x = Math.round(tgt.x); tgt.z = Math.round(tgt.z); tgt.y = 0;
  resetFrame(); const ov = SHOTS[i](t - st, en - st, { ...sh, start: st }, t) || {};
  for (const c of Object.values(chars)) if (c.root.visible) clampArms(c);
  sun.target.position.copy(tgt); sun.position.copy(tgt).add(NIGHT > 0.5 ? V(14, 26, 18) : V(-16, 22, 16));
  fill.target.position.copy(tgt); fill.position.copy(tgt).add(V(14, 10, 12));
  props.stars.material.opacity = NIGHT; props.stars.visible = NIGHT > 0.05;
  for (const c of props.clouds) { c.userData.x0 ??= c.position.x; c.position.x = ((c.userData.x0 + 140 + t * 0.6) % 280) - 140; }
  if (ov.shake) { camera.position.x += (hash(Math.floor(t * 40)) - 0.5) * 0.08 * ov.shake; camera.position.y += (hash(Math.floor(t * 40) + 3) - 0.5) * 0.08 * ov.shake; }
  if (bokeh) { const f = camera.position.distanceTo(camTarget); bokeh.uniforms.focus.value = f; bokeh.uniforms.aperture.value = 0.0022 / Math.max(1, f / 4); }
  if (Q.get('fx') === '0') renderer.render(scene, camera); else composer.render();
  ctx.drawImage(glc, 0, 0, W, H);
  drawOverlay(t, ov, sh, true);
  const lastEnd = shots[shots.length - 1].vo_end ?? shots[shots.length - 1].end; if (t > lastEnd + 0.6) drawEndCard(seg(t, lastEnd + 0.6, lastEnd + 1.2));
  if (!window.NOCAP) { ctx.globalAlpha = 0.85; ctx.drawImage(logoImg, W - 60 - 150, 230, 150, 150); ctx.globalAlpha = 1; }
}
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
  for (const [n, c] of vis) { const torso = c.body.children.find((m) => m.isMesh && Math.abs(m.position.y - 1.25) < 0.01); for (const A of [c.armL, c.armR]) { const hand = A.children[2]; const k = inside(pts(hand), torso, 0.03); if (k > 2) out.push(`${n} hand-in-torso ${k}`); } }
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
