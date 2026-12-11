// ---------- overlay ----------
function pill(g, text, y, size, col) { g.font = `800 ${size}px Inter`; const w = g.measureText(text).width + 60; g.fillStyle = 'rgba(10,14,24,0.78)'; g.beginPath(); g.roundRect(W / 2 - w / 2, y - size * 0.75, w, size * 1.5, size * 0.4); g.fill(); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, W / 2, y); }
function drawOverlay(t, ov, sh, inShot) {
  const g = ctx;
  if (ov.dark) { g.fillStyle = `rgba(0,0,8,${ov.dark})`; g.fillRect(0, 0, W, H); }
  { const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,10,${0.18 + NIGHT * 0.25})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
  if (ov.zzz) { g.font = '90px Anton'; g.fillStyle = '#ffffff'; g.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; g.globalAlpha = Math.sin(k * Math.PI); g.fillText('Z', W * 0.32 - k * 80 + i * 10, H * 0.5 - k * 260); } g.globalAlpha = 1; }
  if (ov.gauge) { const cx = W / 2, cy = H * 0.86, R = 210, A = (v) => Math.PI + Math.PI * Math.log10(1 + v) / Math.log10(1141); g.save();
    g.fillStyle = 'rgba(15,15,20,0.78)'; g.beginPath(); g.arc(cx, cy, R + 30, Math.PI, 0); g.closePath(); g.fill();
    g.lineWidth = 34; g.strokeStyle = '#3cc46a'; g.beginPath(); g.arc(cx, cy, R, Math.PI, A(4)); g.stroke(); g.strokeStyle = '#ffb02e'; g.beginPath(); g.arc(cx, cy, R, A(4), A(9)); g.stroke(); g.strokeStyle = '#ff3b3b'; g.beginPath(); g.arc(cx, cy, R, A(9), 0); g.stroke();
    g.font = '44px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [v, t] of [[1, '1'], [9, '9 G'], [100, '100'], [1140, '1,140']]) { const a = A(v); g.fillStyle = v === 9 && ov.gauge.hi9 ? '#ffcf2e' : '#fff'; g.fillText(t, cx + Math.cos(a) * (R - 70), cy + Math.sin(a) * (R - 70)); }
    const na = A(ov.gauge.v) + (ov.gauge.v > 9 ? Math.sin(t * 33) * 0.02 : 0); g.strokeStyle = '#fff'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(na) * (R - 10), cy + Math.sin(na) * (R - 10)); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, 18, 0, 7); g.fill(); g.font = '40px Anton'; g.fillText('G-FORCE', cx, cy - 60); g.restore(); }
  if (ov.label) { const s = backOut(clamp(ov.label.k)); g.save(); g.translate(W / 2, H * 0.235); g.rotate(-0.03); g.scale(s, s); g.font = `${ov.label.small ? 84 : 140}px Anton`; { const mw = g.measureText(ov.label.text).width; if (mw > 660) g.scale(660 / mw, 660 / mw); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = '#1a1a1a'; g.strokeText(ov.label.text, 0, 0); g.fillStyle = ov.label.col || '#ffcf2e'; g.fillText(ov.label.text, 0, 0); g.restore(); }
  if (ov.big) { const s = backOut(clamp(ov.big.k)); g.save(); g.translate(W / 2, H * 0.22); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '170px Anton'; { const mw = g.measureText(ov.big.text).width; if (mw > 640) g.scale(640 / mw, 640 / mw); } g.lineWidth = 20; g.strokeStyle = '#111'; g.strokeText(ov.big.text, 0, 0); g.fillStyle = ov.big.col; g.fillText(ov.big.text, 0, 0); g.font = '800 58px Inter'; { const mw = g.measureText(ov.big.sub).width; if (mw > 900) g.font = `800 ${Math.floor(58 * 900 / mw)}px Inter`; } g.lineWidth = 12; g.strokeText(ov.big.sub, 0, 120); g.fillStyle = '#fff'; g.fillText(ov.big.sub, 0, 120); g.restore(); }
  if (ov.foot === 1) { pill(g, 'Assumes 7% a year growth after inflation.', H * 0.885, 32, '#e8edf5'); pill(g, 'Not guaranteed. Not financial advice.', H * 0.925, 32, '#e8edf5'); } else if (ov.foot) pill(g, ov.foot, H * 0.9, 32, '#e8edf5');
  if (ov.tint) { g.fillStyle = ov.tint; g.fillRect(0, 0, W, H); }
  if (ov.speed) { g.save(); g.strokeStyle = '#ffffff'; for (let i = 0; i < 46; i++) { const ph = (t * (2.5 + hash(i) * 2.5) + hash(i + 3)) % 1; const y = hash(i + 11) * H, L = 160 + hash(i + 5) * 420; const x = W * 1.2 - ph * (W * 1.6 + L); g.globalAlpha = ov.speed * (0.25 + 0.45 * hash(i + 7)); g.lineWidth = 2 + hash(i + 2) * 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + L, y); g.stroke(); } g.restore(); g.globalAlpha = 1; }
  if (ov.q) { const s = backOut(clamp(ov.q.k)); g.save(); g.translate(W / 2, H * 0.2); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '120px Anton'; g.lineWidth = 18; { const mw = Math.max(g.measureText(ov.q.a).width, g.measureText(ov.q.b).width); if (mw > 660) g.scale(660 / mw, 660 / mw); } g.strokeStyle = '#111'; g.strokeText(ov.q.a, 0, -70); g.fillStyle = '#ff8a2a'; g.fillText(ov.q.a, 0, -70); g.strokeText(ov.q.b, 0, 80); g.fillStyle = '#ff3b3b'; g.fillText(ov.q.b, 0, 80); g.restore(); }
  if (ov.rewind) { g.fillStyle = 'rgba(20,30,60,0.25)'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let y = (t * 900) % 12; y < H; y += 12) g.fillRect(0, y, W, 3); for (let i = 0; i < 3; i++) { const y = ((t * 700 + i * 640) % (H + 80)) - 40; g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, y, W, 26); } g.save(); g.translate(W / 2, H * 0.24); g.font = '150px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = '#111'; g.strokeText('\u25C0\u25C0 REWIND', 0, 0); g.fillStyle = '#fff'; g.fillText('\u25C0\u25C0 REWIND', 0, 0); g.restore(); }

  if (ov.arrows) { const k = clamp(ov.arrows); g.save(); g.globalAlpha = k; const y = H * 0.58; const ar = (x0, x1, col, txt) => { g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); const dx = Math.sign(x1 - x0); g.beginPath(); g.moveTo(x1 + dx * 40, y); g.lineTo(x1 - dx * 20, y - 44); g.lineTo(x1 - dx * 20, y + 44); g.closePath(); g.fill(); g.font = '64px Anton'; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#111'; g.strokeText(txt, (x0 + x1) / 2, y - 70); g.fillText(txt, (x0 + x1) / 2, y - 70); };
    ar(W / 2 - 70, W / 2 - 70 - 300 * k, '#ff5a5a', 'SHOE'); ar(W / 2 + 70, W / 2 + 70 + 300 * k, '#5cff9a', 'ME'); g.restore(); g.globalAlpha = 1; }
  if (ov.ff) { g.save(); g.font = '110px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.globalAlpha = 0.55 + 0.45 * Math.abs(Math.sin(t * 6)); g.lineWidth = 14; g.strokeStyle = '#111'; g.strokeText('▶▶', W * 0.16, H * 0.56); g.fillStyle = '#fff'; g.fillText('▶▶', W * 0.16, H * 0.56); g.restore(); g.globalAlpha = 1; }
  if (ov.clock != null) { g.save(); g.translate(W * 0.82, H * 0.36); g.fillStyle = 'rgba(10,14,24,0.8)'; g.beginPath(); g.arc(0, 0, 92, 0, 7); g.fill(); g.strokeStyle = '#ffcf2e'; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ov.clock / 20); g.stroke(); g.font = '72px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(ov.clock + 's', 0, 4); g.restore(); }
  if (ov.timer != null) { const k = backOut(clamp(ov.timerK ?? 1)); const s = Math.max(0, Math.ceil(ov.timer)); const txt = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); const hot = s <= 10; g.save(); g.translate(205, 200); g.scale(k * 0.8, k * 0.8); g.fillStyle = 'rgba(10,14,24,0.82)'; g.beginPath(); g.roundRect(-190, -78, 380, 156, 30); g.fill(); g.font = '800 30px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffcf2e'; g.fillText('GRANDAD HOME IN', 0, -42); g.font = '86px Anton'; g.fillStyle = hot && (ov.timerFlash ? Math.sin(t * 12) > 0 : true) ? '#ff3b3b' : '#ffffff'; g.fillText(txt, 0, 22); g.restore(); }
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
  for (const c of Object.values(chars)) { c.root.visible = false; c.body.scale.setScalar(c.s); }
  for (const c of [kidC, granC]) { c.root.visible = false; c.body.scale.setScalar(c.s); c.root.rotation.set(0, 0, 0); }
  cheetah.root.visible = false; concorde.root.visible = false; dog.root.visible = false; dog.root.position.y = 0; if (props.book) props.book.visible = false; if (props.roomLight) props.roomLight.intensity = 0; SNOW = 0;
  props.kitchen.visible = false; props.road.visible = false; props.can.visible = false; props.toast.visible = false; props.shoe.visible = false; props.toy.visible = false;
  props.mist.forEach((m) => (m.visible = false)); props.glints.forEach((m) => (m.visible = false)); props.screws.forEach((m) => (m.visible = false)); props.cabDoors.forEach((d) => d.rotation.set(0, 0, 0)); props.door.rotation.set(0, 0, 0); props.kettle.position.set(-2.4, 1.3, -2.5); props.kettle.rotation.set(0, 0, 0); camera.near = 0.1;
}
window.__dbg = () => ({ sun, scene, renderer });
export function renderAt(t) {
  window.__chars = chars; window.__cam = camera;
  const shots = TIMING.shots; let i = shots.findIndex((s, j) => t < (shots[j + 1] ? shots[j + 1].start : Infinity)); if (i < 0) i = shots.length - 1;
  const sh = shots[i], next = shots[i + 1]; const st = i === 0 ? 0 : sh.start, en = next ? next.start : sh.end + END_CARD;
  resetFrame(); SHOTS[i]((en - st) * 0.5, en - st, { ...sh, start: st }, st + (en - st) * 0.5);
  const tgt = camTarget.clone(); tgt.x = Math.round(tgt.x); tgt.z = Math.round(tgt.z); tgt.y = 0;
  resetFrame(); const ov = SHOTS[i](t - st, en - st, { ...sh, start: st }, t) || {}; if (window.__DBGCAM) eval(window.__DBGCAM);
  scene.children.forEach((m) => { if (m.material === skyMat) m.position.copy(camera.position); });
  for (const c of Object.values(chars)) if (c.root.visible) clampArms(c);
  sun.target.position.copy(tgt);
  sun.position.copy(tgt).add(V(-10, 18, 9));
  fill.target.position.copy(tgt); fill.position.copy(tgt).add(V(14, 10, 12));
  props.stars.material.opacity = NIGHT; props.stars.visible = NIGHT > 0.05;
  if (props.clouds) for (const c of props.clouds) { c.userData.x0 ??= c.position.x; c.position.x = ((c.userData.x0 + 140 + t * 0.6) % 280) - 140; }
  if (bokeh) { const f = camera.position.distanceTo(camTarget); bokeh.uniforms.focus.value = f; bokeh.uniforms.aperture.value = 0.0022 / Math.max(1, f / 4); }
  if (Q.get('fx') === '0') renderer.render(scene, camera); else composer.render();
  ctx.drawImage(glc, 0, 0, W, H);
  drawOverlay(t, ov, sh, true);
  const lastEnd = shots[shots.length - 1].vo_end ?? shots[shots.length - 1].end; if (t > lastEnd + 0.6) drawEndCard(seg(t, lastEnd + 0.6, lastEnd + 1.2));
  if (!window.NOCAP) { ctx.globalAlpha = 0.85; ctx.drawImage(logoImg, W - 60 - 150, 230, 150, 150); ctx.globalAlpha = 1; }
}

window.renderThumb = (v = 1) => {
  resetFrame(); const t = 1.3; SPRAY = 1; look('kitchen'); glints(0.4);
  const k = kid(0.2, 0.6, 0.25, 'scream'); splits(k, 0.85, t); k.armL.rotation.set(-0.2, 0, -2.5); k.armR.rotation.set(-0.2, 0, 2.5); k.body.rotation.z = 0.08;
  const dd = biscuit(-1.25, 1.9, 1.6); dogRun(dd, 0.13, 9); props.can.visible = true; props.can.position.copy(kp(1.7, 0.21, 1.6)); props.can.rotation.set(0, -0.6, 0);
  cam(kp(-0.3, 0.75, 5.6), kp(-0.25, 1.45, 0.9), 54);
  const tg = kp(0, 0, 1); sun.target.position.copy(tg); sun.position.copy(tg).add(V(-10, 18, 9));
  scene.children.forEach((m) => { if (m.material === skyMat) m.position.copy(camera.position); });
  if (bokeh) { bokeh.uniforms.focus.value = 6; bokeh.uniforms.aperture.value = 0.0008; }
  composer.render(); ctx.drawImage(glc, 0, 0, W, H);
};
