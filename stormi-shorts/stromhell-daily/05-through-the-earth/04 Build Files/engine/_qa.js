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
// story 5: characters vs solid props (cheque, boat hull)
window.__overlapsAll = () => {
  const out = window.__overlaps();
  const vis = [['jmp', jmp], ['bil', bil], ['fish', fish]].filter(([, c]) => c.root.visible);
  const pts = (m) => { const a = m.geometry.attributes.position, r = []; for (let i = 0; i < a.count; i += 3) r.push(new THREE.Vector3().fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld)); return r; };
  for (const [n, c] of vis) { c.root.updateMatrixWorld(true); const ms = []; c.root.traverse((m) => { if (m.isMesh && m.geometry.type !== 'PlaneGeometry') ms.push(m); });
    for (const s of SOLIDS) { let vis2 = true; s.traverseAncestors((p) => { if (p.visible === false) vis2 = false; }); if (!s.visible || !vis2) continue; s.updateMatrixWorld(true); s.geometry.computeBoundingBox(); const bb = s.geometry.boundingBox.clone().expandByScalar(-0.03); const inv = s.matrixWorld.clone().invert(); let k = 0; for (const m of ms) for (const p of pts(m)) if (bb.containsPoint(p.clone().applyMatrix4(inv))) k++; if (k > 2) out.push(`${n}~prop ${k}`); } }
  return out;
};
