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
  for (const c of Object.values(chars)) { c.root.visible = false; c.body.scale.setScalar(c.s); c.root.rotation.order = 'XYZ'; c.shirtMat.emissiveIntensity = 0; }
  for (const c of [kidC, mum]) { c.root.visible = false; c.body.scale.setScalar(c.s); c.root.rotation.set(0, 0, 0); c.body.rotation.set(0, 0, 0); }
  kidC.helmet.position.y = 0.32;
  cheetah.root.visible = false; concorde.root.visible = false; dog.root.visible = false; dog.root.scale.setScalar(1); dog.root.rotation.set(0, 0, 0); props.book.visible = false; props.roomLight.intensity = 0; SNOW = 0;
  for (const k of ['hall', 'moon', 'mars', 'titan', 'jup', 'nstar', 'spoon', 'earth']) props[k].visible = false;
  props.puff.forEach((m) => (m.visible = false)); camera.near = 0.1; nGlow(0); props.spoon.scale.setScalar(1);
}
window.__dbg = () => ({ sun, scene, renderer });
export function renderAt(t) {
  window.__chars = chars; window.__cam = camera;
  const shots = TIMING.shots; let i = shots.findIndex((s, j) => t < (shots[j + 1] ? shots[j + 1].start : Infinity)); if (i < 0) i = shots.length - 1;
  const sh = shots[i], next = shots[i + 1]; const st = i === 0 ? 0 : sh.start, en = next ? next.start : sh.end + END_CARD;
  resetFrame(); SHOTS[i]((en - st) * 0.5, en - st, { ...sh, start: st }, st + (en - st) * 0.5);
  const tgt = camTarget.clone(); tgt.x = Math.round(tgt.x); tgt.z = Math.round(tgt.z); tgt.y = 0;
  resetFrame(); const ov = SHOTS[i](t - st, en - st, { ...sh, start: st }, t) || {}; const bl = [bloom.strength, bloom.threshold];
  scene.children.forEach((m) => { if (m.material === skyMat) m.position.copy(camera.position); });
  for (const c of Object.values(chars)) if (c.root.visible) clampArms(c);
  sun.target.position.copy(tgt); sun.position.copy(tgt).add(NIGHT > 0.5 ? V(14, 26, 18) : (Q.get('sun') ? V(...Q.get('sun').split(',').map(Number)) : V(-10, 18, 9)));
  fill.target.position.copy(tgt); fill.position.copy(tgt).add(V(14, 10, 12));
  props.stars.material.opacity = STAR; props.stars.visible = STAR > 0.05; props.stars.position.copy(camera.position);
  for (const c of props.clouds) { c.userData.x0 ??= c.position.x; c.position.x = ((c.userData.x0 + 140 + t * 0.6) % 280) - 140; }
  if (bokeh) { const f = camera.position.distanceTo(camTarget); bokeh.uniforms.focus.value = f; bokeh.uniforms.aperture.value = 0.0022 / Math.max(1, f / 4); }
  if (Q.get('fx') === '0') renderer.render(scene, camera); else composer.render();
  ctx.drawImage(glc, 0, 0, W, H);
  drawOverlay(t, ov, sh, true);
  const lastEnd = shots[shots.length - 1].vo_end ?? shots[shots.length - 1].end; if (t > lastEnd + 0.6) drawEndCard(seg(t, lastEnd + 0.6, lastEnd + 1.2));
  if (!window.NOCAP) { ctx.globalAlpha = 0.85; ctx.drawImage(logoImg, W - 60 - 150, 230, 150, 150); ctx.globalAlpha = 1; }
}

window.renderThumb = () => {
  resetFrame(); look('hall'); hallDoors(0); openDoor(props.doors[4], 0.9); nGlow(0.8); props.nstar.visible = true;
  const k = kid(H0.x + 3.95, 0, H0.z + 2.9, 0.45, 'shock', true); k.armL.rotation.set(-1.3, 0, -0.35); k.armR.rotation.set(-0.4, 0, 0.5); k.root.updateMatrixWorld(true);
  const sp = props.spoon; sp.visible = true; sp.scale.setScalar(1.8); sp.position.copy(k.armL.localToWorld(V(0, -ARM - 0.1, 0.05))); sp.rotation.set(0.6, 1.2, 0);
  const dd = biscuit(H0.x + 5.95, 0, H0.z + 1.3, -0.5, true); dd.root.scale.setScalar(1.4); dd.tail.rotation.y = 0.4; dd.head.rotation.y = -0.5;
  cam(V(H0.x + 5.2, 1.5, H0.z + 8.8), V(H0.x + 5.0, 1.75, H0.z + 1.5), 44);
  const tgt = V(H0.x + 5, 0, H0.z); sun.target.position.copy(tgt); sun.position.copy(tgt).add(V(-10, 18, 9)); fill.target.position.copy(tgt); fill.position.copy(tgt).add(V(14, 10, 12));
  scene.children.forEach((m) => { if (m.material === skyMat) m.position.copy(camera.position); });
  bloom.strength = 0.25; bloom.threshold = 0.92; if (bokeh) { bokeh.uniforms.aperture.value = 0.00001; }
  composer.render(); ctx.drawImage(glc, 0, 0, W, H);
};
// overlap scan: mesh boxes of each character vs other characters and door panels/frames (glass, glow and wings skipped)
window.__ov = () => {
  const groups = { kid: kidC.root, dog: dog.root, mum: mum.root }; props.doors.forEach((d, i) => { groups['door' + (i + 1)] = d.hinge; groups['frame' + (i + 1)] = d.g; });
  const skip = new Set(); props.doors.forEach((d) => { skip.add(d.glow); d.hinge.traverse((m) => skip.add(m)); }); [kidC.helmet, dog.helmet].forEach((h) => h && h.traverse((m) => skip.add(m))); (kidC.wings || []).concat(dog.wings || []).forEach((w) => w.traverse((m) => skip.add(m)));
  const boxes = {}; const vis = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  for (const [k, g] of Object.entries(groups)) { if (!vis(g)) continue; g.updateMatrixWorld(true); const L = []; g.traverse((m) => { if (!m.isMesh || !vis(m)) return; if (k.startsWith('frame') ? skip.has(m) : (skip.has(m) && !k.startsWith('door'))) return; if (k.startsWith('door') && m === undefined) return; const b = new THREE.Box3().setFromObject(m); b.expandByScalar(-0.03); if (!b.isEmpty()) { b.nm = (m.parent && m.parent.name || '') + '/' + (m.name || m.geometry.type); L.push(b); } }); boxes[k] = L; }
  const out = []; const ks = Object.keys(boxes);
  for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const a = ks[i], b = ks[j]; if (a.slice(-1) === b.slice(-1) && a.startsWith('door') !== b.startsWith('door') && /door|frame/.test(a) && /door|frame/.test(b)) continue; if (/door|frame/.test(a) && /door|frame/.test(b)) continue;
    if (boxes[a].some((x) => boxes[b].some((y) => x.intersectsBox(y)))) { out.push(a + '+' + b); if (window.OVD) boxes[a].forEach((x) => boxes[b].forEach((y) => { if (x.intersectsBox(y)) console.log('OVD', a, x.nm, x.min.toArray().map((v) => v.toFixed(2)), x.max.toArray().map((v) => v.toFixed(2)), b, y.nm, y.min.toArray().map((v) => v.toFixed(2)), y.max.toArray().map((v) => v.toFixed(2))); })); } }
  return out;
};
