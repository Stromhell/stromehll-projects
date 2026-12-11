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
  if (ov.big) { const s = backOut(clamp(ov.big.k)); g.save(); g.translate(W / 2, H * 0.22); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '170px Anton'; { const mw = g.measureText(ov.big.text).width; if (mw > 640) g.scale(640 / mw, 640 / mw); } g.lineWidth = 20; g.strokeStyle = '#111'; g.strokeText(ov.big.text, 0, 0); g.fillStyle = ov.big.col; g.fillText(ov.big.text, 0, 0); g.font = '800 58px Inter'; { const mw = g.measureText((ov.big.sub||'')).width; if (mw > 900) g.font = `800 ${Math.floor(58 * 900 / mw)}px Inter`; } g.lineWidth = 12; g.strokeText((ov.big.sub||''), 0, 120); g.fillStyle = '#fff'; g.fillText((ov.big.sub||''), 0, 120); g.restore(); }
  if (ov.foot === 1) { pill(g, 'Assumes 7% a year growth after inflation.', H * 0.885, 32, '#e8edf5'); pill(g, 'Not guaranteed. Not financial advice.', H * 0.925, 32, '#e8edf5'); } else if (ov.foot) pill(g, ov.foot, H * 0.9, 32, '#e8edf5');
  if (ov.tint) { g.fillStyle = ov.tint; g.fillRect(0, 0, W, H); }
  if (ov.speed) { g.save(); g.strokeStyle = '#ffffff'; for (let i = 0; i < 46; i++) { const ph = (t * (2.5 + hash(i) * 2.5) + hash(i + 3)) % 1; const y = hash(i + 11) * H, L = 160 + hash(i + 5) * 420; const x = W * 1.2 - ph * (W * 1.6 + L); g.globalAlpha = ov.speed * (0.25 + 0.45 * hash(i + 7)); g.lineWidth = 2 + hash(i + 2) * 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + L, y); g.stroke(); } g.restore(); g.globalAlpha = 1; }
  if (ov.q) { const s = backOut(clamp(ov.q.k)); g.save(); g.translate(W / 2, H * 0.2); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '120px Anton'; g.lineWidth = 18; { const mw = Math.max(g.measureText(ov.q.a).width, g.measureText(ov.q.b).width); if (mw > 660) g.scale(660 / mw, 660 / mw); } g.strokeStyle = '#111'; g.strokeText(ov.q.a, 0, -70); g.fillStyle = '#ff8a2a'; g.fillText(ov.q.a, 0, -70); g.strokeText(ov.q.b, 0, 80); g.fillStyle = '#ff3b3b'; g.fillText(ov.q.b, 0, 80); g.restore(); }
  if (ov.rewind) { g.fillStyle = 'rgba(20,30,60,0.25)'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let y = (t * 900) % 12; y < H; y += 12) g.fillRect(0, y, W, 3); for (let i = 0; i < 3; i++) { const y = ((t * 700 + i * 640) % (H + 80)) - 40; g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, y, W, 26); } g.save(); g.translate(W / 2, H * 0.24); g.font = '150px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = '#111'; g.strokeText('\u25C0\u25C0 REWIND', 0, 0); g.fillStyle = '#fff'; g.fillText('\u25C0\u25C0 REWIND', 0, 0); g.restore(); }
  if (ov.flash) { g.fillStyle = `rgba(255,240,200,${ov.flash})`; g.fillRect(0, 0, W, H); }
  if (ov.cut) drawCut(g, t, ov.cut);
  if (ov.stat) { g.save(); const x = W - 200, y = H * 0.375; g.fillStyle = 'rgba(10,14,24,0.72)'; g.beginPath(); g.roundRect(x - 150, y - 95, 300, 190, 26); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '30px Anton'; g.fillStyle = '#aab4c4'; g.fillText('DEPTH', x, y - 66); g.fillText('SPEED', x, y + 16); g.font = '50px Anton'; g.fillStyle = '#ffcf2e'; g.fillText(ov.stat.depth.toLocaleString('en-GB') + ' KM', x, y - 24); g.fillStyle = '#7ee8ff'; g.fillText(ov.stat.v.toFixed(1) + ' KM/S', x, y + 58); g.restore(); }
  if (ov.vs) { const s = backOut(clamp(ov.vs.k)); g.save(); g.translate(W / 2, H * 0.235); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '96px Anton'; g.lineWidth = 16; g.strokeStyle = '#111';
    g.strokeText('ME: 7.6 KM/S', 0, -60); g.fillStyle = '#5cff7a'; g.fillText('ME: 7.6 KM/S', 0, -60); g.font = '70px Anton'; g.strokeText('BULLET: 1 KM/S', 0, 40); g.fillStyle = '#ffffff'; g.fillText('BULLET: 1 KM/S', 0, 40); g.restore(); }
  if (ov.garrows) { const k = clamp(ov.garrows.k); g.save(); g.translate(W / 2, H * 0.47); g.strokeStyle = '#7ee8ff'; g.fillStyle = '#7ee8ff'; g.lineWidth = 14; g.lineCap = 'round'; g.globalAlpha = k;
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2, r0 = 330, r1 = 330 + 110 * k; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke(); g.beginPath(); g.moveTo(Math.cos(a) * (r1 + 30), Math.sin(a) * (r1 + 30)); g.lineTo(Math.cos(a + 0.09) * r1, Math.sin(a + 0.09) * r1); g.lineTo(Math.cos(a - 0.09) * r1, Math.sin(a - 0.09) * r1); g.fill(); } g.restore(); }
  if (ov.stamp) { const k = clamp(ov.stamp.k); const s = lerp(2.4, 1, eo(k)); g.save(); g.translate(W / 2, H * 0.3); g.rotate(-0.16); g.scale(s, s); g.globalAlpha = clamp(k * 2); g.font = '130px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(ov.stamp.text).width;
    g.lineWidth = 14; g.strokeStyle = '#e8202a'; g.strokeRect(-w / 2 - 30, -90, w + 60, 180); g.fillStyle = '#e8202a'; g.fillText(ov.stamp.text, 0, 6); g.restore(); }
  if (inShot && sh && !window.NOCAP) { const w = (sh.words || []).find((x) => t >= x.s - 0.03 && t < x.e + 0.12) || null; if (w) { const k = seg(t, w.s - 0.03, w.s + 0.09); const sc = 0.82 + 0.18 * backOut(k); g.save(); g.translate(W / 2, H * (ov.capY || 0.665)); g.scale(sc, sc); g.font = '800 84px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = 'rgba(0,0,0,0.9)'; const txt = w.w.replace(/[.,!?…"]+$/g, '').replace(/^"/, ''); g.strokeText(txt, 0, 0); g.fillStyle = '#ffffff'; g.fillText(txt, 0, 0); g.restore(); } }
}

// Earth cross-section: UK on top, New Zealand at the bottom, a dot for the jumper. small (corner) or big (centre).
function drawCut(g, t, c) {
  const big = !!c.big, R = big ? 250 : 120, cx = big ? W / 2 : 175, cy = big ? H * 0.43 : H * 0.375; g.save();
  if (!big) { g.fillStyle = 'rgba(10,14,24,0.6)'; g.beginPath(); g.arc(cx, cy, R + 22, 0, 7); g.fill(); }
  for (const [r, col] of [[1, '#6b5a4a'], [0.985, '#b8461c'], [0.55, '#ff8a1a'], [0.19, '#fff0b0']]) { g.fillStyle = col; g.beginPath(); g.arc(cx, cy, R * r, 0, 7); g.fill(); }
  g.strokeStyle = '#111'; g.lineWidth = big ? 12 : 6; g.beginPath(); g.moveTo(cx, cy - R); g.lineTo(cx, cy + R); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = big ? 4 : 2; g.setLineDash([10, 10]); g.beginPath(); g.moveTo(cx, cy - R); g.lineTo(cx, cy + R); g.stroke(); g.setLineDash([]);
  const y = cy - R + 2 * R * clamp(c.pos); g.fillStyle = '#ffffff'; g.strokeStyle = '#111'; g.lineWidth = 5; g.beginPath(); g.arc(cx, y, big ? 26 : 13, 0, 7); g.fill(); g.stroke();
  g.font = `${big ? 54 : 30}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = big ? 10 : 6; g.strokeStyle = '#111';
  for (const [txt, yy, col] of [['UK', cy - R - (big ? 40 : 24), '#ffffff'], ['NEW ZEALAND', cy + R + (big ? 40 : 24), '#5cff7a']]) { g.strokeText(txt, cx, yy); g.fillStyle = col; g.fillText(txt, cx, yy); }
  if (c.pull) { g.strokeStyle = '#7ee8ff'; g.lineWidth = big ? 10 : 6; const ay = y - (big ? 40 : 22); g.beginPath(); g.moveTo(cx + (big ? 50 : 26), y); g.lineTo(cx + (big ? 50 : 26), ay - 20); g.stroke(); }
  if (c.trips) { g.font = '64px Anton'; g.lineWidth = 12; const s = `ROUND TRIP #${c.trips}`; g.strokeText(s, cx, cy + R + 108); g.fillStyle = '#ffcf2e'; g.fillText(s, cx, cy + R + 108); }
  g.restore();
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
  for (const c of [jmp, bil, fish]) { c.root.visible = false; c.body.scale.setScalar(c.s); c.root.rotation.set(0, 0, 0); c.held = null; }
  cheetah.root.visible = false; concorde.root.visible = false; dog.root.visible = false; props.book.visible = false; props.roomLight.intensity = 0; SNOW = 0;
  props.site.visible = false; props.tunnel.visible = false; props.sea.visible = false; props.cheque.visible = false; props.rod.visible = false; props.crisps.visible = false; props.chips.forEach((c) => (c.visible = false));
  props.phone.visible = false; props.phone.scale.set(1, 1, 1); props.bullet.visible = false; props.tube.visible = true; props.ball.visible = false; props.holeLight.intensity = 0; props.splash.forEach((s) => (s.visible = false)); props.foam.scale.setScalar(1); props.foam.material.opacity = 0;
  camera.near = 0.1;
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
  if (false) { const el = Math.sin(SUNA); const dir = V(Math.cos(SUNA), el, -0.32).normalize(); props.sunBall.visible = el > -0.12; props.sunBall.position.copy(camera.position).add(dir.clone().multiplyScalar(520)); const ld = V(dir.x, Math.max(0.12, dir.y), dir.z + 0.25).normalize(); sun.position.copy(tgt).add(ld.multiplyScalar(30)); }
    else sun.position.copy(tgt).add(V(-10, 18, 9));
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

window.renderThumb = (v = 1) => {
  resetFrame(); const t = 1.3;
  sea(3); const k = J(sp(0, -0.6, 0), -0.35, 'scream'); k.armL.rotation.set(-2.6, 0, -0.5); k.armR.rotation.set(-2.6, 0, 0.5);
  props.splash.forEach((s) => { s.visible = true; const tt = 0.45; s.position.set(Math.cos(s.userData.a) * s.userData.v * tt * 0.5, Math.max(0, s.userData.up * tt - 6 * tt * tt), Math.sin(s.userData.a) * s.userData.v * tt * 0.5); });
  props.foam.material.opacity = 0.8; props.foam.scale.setScalar(1.5); fisher(3, 'shock');
  cam(sp(-2.4, 0.9, 6.4), sp(1.2, 1.2, 0), 46);
  const tg = sp(0, 0, 0); sun.target.position.copy(tg); sun.position.copy(tg).add(V(-10, 18, 9));
  scene.children.forEach((m) => { if (m.material === skyMat) m.position.copy(camera.position); });
  if (bokeh) { bokeh.uniforms.focus.value = 7; bokeh.uniforms.aperture.value = 0.0006; }
  composer.render(); ctx.drawImage(glc, 0, 0, W, H);
};
