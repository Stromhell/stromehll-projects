// Station 8 (light): why a graph. Left: vector search, three loose text chunks with similarity scores that drift, unlinked.
// Right: graph search, a dark panel where the path draws itself and every link is named. A big "not equal" lands between them.
const T = window.TOTAL;
world('light');
const q = words('Why does this need a|<em>graph?</em>', 0, 84, {size: 62}); q.querySelector('em').style.color = BLUE; q.ws.forEach((w, i) => rise(w, at('why') - .15 + i * (at('graph') - at('why')), .5, 30));
const tV = at('vector') - .25, tP = at('passages') - .35;
const lv = node(`<div class="lab" style="position:absolute;left:170px;top:262px;font-size:28px;font-weight:800;letter-spacing:5px;color:${NAVY}">Vector search</div>`); rise(lv, tV, .4, 16);
const CH = [['“…rollback procedures for payment…”', .87, 190, 330], ['“…configuration changes may cause…”', .84, 250, 500], ['“…premium customer SLA terms…”', .81, 170, 670]];
CH.forEach(([txt, sc, x, y], i) => {
  const c = box(x, y, 560, `<div style="display:flex;align-items:center;gap:14px">${icon('doc', 26, '#8fa3b3')}<span class="mono" style="font-size:19px;color:#5b6f80;flex:1;white-space:nowrap">${txt}</span><span class="mono sc" style="font-size:22px;font-weight:700;color:#8fa3b3">0.00</span></div>`, 'lt', 'padding:20px 22px;border-radius:14px;border-color:#d5e0e8;box-shadow:0 14px 34px rgba(10,38,71,.10);background:#f6f9fb');
  const t = tP + i * .38; tl.fromTo(c, {opacity: 0, y: -260}, {opacity: 1, y: 0, duration: .42, ease: 'power3.in'}, t); tl.fromTo(c.in, {scaleY: .88}, {scaleY: 1, duration: .4, ease: 'elastic.out(1.1,.5)', immediateRender: false}, t + .42); shake(t + .42, 8, .34);   // v2: each chunk drops and the camera feels it
  count(c.querySelector('.sc'), Math.max(tP + 1.3, at('similar') - .3) + i * .12, 0, sc, .7, v => v.toFixed(2)); cue(Math.max(tP + 1.3, at('similar') - .3) + i * .12, 'tick', .4, -.5);
  // floaty and unanchored: each chunk keeps drifting its own way
  tl.to(c.in, {x: [-26, 30, -18][i], y: [-14, 8, 18][i], rotation: [-2.2, 1.6, -1.4][i], duration: 2.6 + i * .5, ease: 'sine.inOut', repeat: 3, yoyo: true}, t + .9);
});
// graph search panel
const tGp = Math.max(at('similar') + .55, tP + 2.0);
const pn = box(1040, 250, 760, `<div class="lab" style="color:#bfe6ff;font-size:28px;font-weight:800;letter-spacing:5px">Graph search</div><svg class="gs" width="700" height="430" style="position:relative;display:block;margin-top:8px"></svg>
  <div class="bd" style="display:inline-flex;align-items:center;gap:10px;margin-top:6px;padding:10px 20px;border-radius:30px;background:rgba(34,181,115,.16);border:1.5px solid ${GREEN};color:#7be0b0;font-size:22px;font-weight:700">${checkSvg(24, '#7be0b0')} Explained path · 4 hops</div>`, 'dk', 'padding:28px 30px;border-radius:28px', {z: 4});
gsap.set(pn, {transformPerspective: 1600}); tl.fromTo(pn, {opacity: 0, x: 240, rotationY: -22}, {opacity: 1, x: 0, rotationY: 0, duration: .75, ease: EZO}, tGp); cue(tGp, 'whoosh', .4, .5);
const sv = pn.querySelector('.gs'), N = {al: [70, 300, 'Alert'], api: [240, 190, 'API'], db: [430, 300, 'DB'], ch: [430, 80, 'Change'], ac: [610, 380, '12 accts']};
const EG = [['al', 'api', ''], ['api', 'db', 'DEPENDS_ON'], ['ch', 'db', 'CHANGED'], ['db', 'ac', 'SERVES']];
const tD = Math.max(at('cant') - .2, tGp + 1.5);
EG.forEach(([a, b, l], i) => { const A = N[a], Bn = N[b], e = gedge(sv, `M${A[0]},${A[1]} L${Bn[0]},${Bn[1]}`, b === 'ac' ? ORANGE : BLUE, 3.5); e.draw(tD + i * .32, .4, 'none'); e.flow(tD + 1.6 + i * .3, T + .5, 1.8, '#fff', 4);
  const mx = (A[0] + Bn[0]) / 2, my = (A[1] + Bn[1]) / 2, g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = `<rect x="${mx - 58}" y="${my - 13}" width="116" height="26" rx="6" fill="#0b2545" stroke="rgba(120,190,240,.55)"/><text x="${mx}" y="${my + 5}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="13" font-weight="600" fill="#bfe6ff">${l}</text>`;
  if (l) { sv.appendChild(g); tl.fromTo(g, {opacity: 0}, {opacity: 1, duration: .3}, tD + i * .32 + .3); } });
Object.values(N).forEach(([x, y, l], i) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), w = l.length * 13 + 40, o = l === '12 accts';
  g.innerHTML = `<rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="48" rx="12" fill="#143a63" stroke="${o ? ORANGE : '#7cc4ee'}" stroke-width="2"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Urbane,sans-serif" font-size="22" font-weight="700" fill="#fff">${l}</text>`;
  sv.appendChild(g); gsap.set(g, {transformOrigin: `${x}px ${y}px`, svgOrigin: `${x} ${y}`}); tl.fromTo(g, {opacity: 0, y: -170}, {opacity: 1, y: 0, duration: .38, ease: 'power3.in'}, tGp + .5 + i * .13); tl.fromTo(g, {scaleY: .82}, {scaleY: 1, duration: .35, ease: 'elastic.out(1.1,.5)', immediateRender: false}, tGp + .88 + i * .13); cue(tGp + .88 + i * .13, 'step', .5, .4); });   // v2: the nodes drop in
const bd = pn.querySelector('.bd'); gsap.set(bd, {opacity: 0}); tl.fromTo(bd, {opacity: 0, y: 16}, {opacity: 1, y: 0, duration: .4, ease: EZO}, at('decision') - .2); drawCheck(bd, at('decision') - .05, .3);
tl.fromTo(pn.in.firstElementChild, {boxShadow: '0 30px 70px rgba(10,38,71,.35), 0 0 0 rgba(67,164,220,0)'}, {boxShadow: '0 30px 70px rgba(10,38,71,.35), 0 0 70px rgba(67,164,220,.75)', duration: 1.2, ease: 'sine.inOut', repeat: 3, yoyo: true}, tGp + .8);
const ne = W_(`<div style="position:relative;font-size:170px;font-weight:700;color:${ORANGE};line-height:1;text-shadow:0 0 40px rgba(236,100,8,.45)">≠</div>`, 868, 440, {z: 9});
const tNe = tD + 1.25; slam(ne, tNe, .4); shake(tNe + .3, 9, .34);
const sup = words('Similar|<em>≠</em>|explained', 0, 930, {size: 68}); wordsIn(sup, at('why', 2) - .2, .2);
// ---- v2 camera: in on the loose chunks as they drop, across to the graph panel as its nodes drop in, back out to the whole comparison
camPath([[0, 960, 540, 1], [tV - .2, 960, 540, 1], [tP + .5, 480, 520, 1.5], [tGp - .25, 490, 525, 1.53], [tGp + 1.0, 1410, 520, 1.42], [tD + .5, 1415, 522, 1.45], [tNe + .1, 960, 540, 1], [T, 960, 540, 1]]);
closeMove('push');
finish();
