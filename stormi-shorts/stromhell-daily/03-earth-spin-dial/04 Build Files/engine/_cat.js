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
