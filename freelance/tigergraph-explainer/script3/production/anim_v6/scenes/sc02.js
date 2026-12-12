// Station 2 (dark): title. The question builds word by word; "Multi-hop" lights TG Blue as a light pulse hops across three nodes of a small graph.
const T = window.TOTAL;
world('dark');
const kick = node(`<div class="lab" style="position:absolute;left:230px;top:330px;font-size:20px;padding:8px 14px;border-radius:8px;background:rgba(67,164,220,.16)">Agentic AI · Part 3</div>`); rise(kick, .35, .4, 18);
const L = [words('Can|You|Trust|Your|AI', 230, 390, {w: 1100, align: 'left', size: 92}), words('Agent|with|<em class="mh">Multi-hop</em>', 230, 498, {w: 1100, align: 'left', size: 92}), words('Decision-making|Tasks?', 230, 606, {w: 1200, align: 'left', size: 92})];
let i = 0; L.forEach(l => l.ws.forEach(w => { tl.fromTo(w, {y: 40, opacity: 0, rotationX: -50, filter: 'blur(8px)'}, {y: 0, opacity: 1, rotationX: 0, filter: 'blur(0px)', duration: .5, ease: EZO}, .45 + i * .11); i++; }));
cue(.45, 'whoosh_s', .4);
const mh = L[1].querySelector('.mh'); mh.style.color = '#fff';
// graph on the right: three hops
const g = svgLayer($('#cam'));
const N = [[1290, 330], [1450, 430], [1640, 350], [1560, 590], [1760, 690]];
const E = [gedge(g, `M${N[0]} C1360,340 1400,400 ${N[1]}`), gedge(g, `M${N[1]} C1520,440 1580,380 ${N[2]}`), gedge(g, `M${N[1]} C1480,500 1500,560 ${N[3]}`, BLUE, 3.5), gedge(g, `M${N[3]} C1640,600 1700,650 ${N[4]}`, '#9fd3f2', 2.5, {dash: '3 9'})];
E.forEach((e, k) => e.draw(.5 + k * .22, .6));
const dots = N.map(([x, y], k) => { const c = svgDot(g, x, y, 11, k === 3 ? ORANGE : '#0b2545'); c.setAttribute('stroke', k === 3 ? ORANGE : '#9fd3f2'); c.setAttribute('stroke-width', 3.5); tl.fromTo(c, {attr: {r: 0}}, {attr: {r: 11}, duration: .4, ease: 'back.out(2)'}, .45 + k * .2); return c; });
// the hop: 0 -> 1 -> 3 -> 4, landing as "Multi-hop" lights
const tH = 1.75;
[[0, tH], [2, tH + .42], [3, tH + .84]].forEach(([k, t]) => E[k].flow(t, t + .6, .6, '#ffffff', 7));
[1, 3, 4].forEach((k, j) => { tl.to(dots[k], {attr: {r: 17}, duration: .16, yoyo: true, repeat: 1, ease: 'power2.out'}, tH + .38 + j * .42); cue(tH + .38 + j * .42, 'tink', .5, .5); });
tl.to(mh, {color: BLUE, textShadow: '0 0 34px rgba(67,164,220,.8)', duration: .5, ease: 'power2.out'}, tH + .3);
tl.fromTo(g, {x: 0, y: 0}, {x: -22, y: 10, duration: T + 1, ease: 'sine.inOut'}, 0);
E[0].flow(tH + 1.4, T + .5, 1.3); E[2].flow(tH + 1.9, T + .5, 1.3);
closeMove('rise');
finish();
