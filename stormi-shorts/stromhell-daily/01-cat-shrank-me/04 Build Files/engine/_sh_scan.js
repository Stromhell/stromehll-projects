// overlap scan for story 1: kid vs cat / micro creatures / home furniture (thin floor/rug boxes skipped)
window.__ov = () => {
  const vis = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  const boxesOf = (g, minH = 0) => { const L = []; if (!g || !vis(g)) return L; g.updateMatrixWorld(true); g.traverse((m) => { if (!m.isMesh || !vis(m)) return; const b = new THREE.Box3().setFromObject(m); const s = b.getSize(new THREE.Vector3()); if (s.y < minH) return; b.expandByScalar(-0.03); if (!b.isEmpty()) L.push(b); }); return L; };
  const kid = boxesOf(kidC.root); if (!kid.length) return [];
  const G = { cat: boxesOf(cat.root), mite: boxesOf(props.mite), hair: boxesOf(props.hair), rbc: boxesOf(props.rbc), virus: boxesOf(props.virus), tongue: boxesOf(props.tongue) };
  if (props.home && vis(props.home)) { const L = []; props.home.children.forEach((c) => L.push(...boxesOf(c, 0.25))); G.home = L; }
  const out = []; for (const [k, L] of Object.entries(G)) if (L.some((x) => kid.some((y) => x.intersectsBox(y)))) out.push('kid+' + k);
  return out;
};
