// Station 9 (dark): the path, with every connection named. Legend chips light on "customers, systems, changes, rules" together with their nodes;
// relationship labels flip up as light passes; then one bright pulse walks the path the agent followed.
const T = window.TOTAL;
world('dark');
const plane = node('<div style="position:absolute;inset:0"></div>'); gsap.set(plane, {transformPerspective: 2400, transformOrigin: '960px 560px'});
tl.fromTo(plane, {rotationY: 6, rotationX: 5, scale: .97}, {rotationY: -4, rotationX: 2, scale: 1.02, duration: T + 1, ease: 'sine.inOut'}, 0);
const sv = svgLayer(plane);   // edges under every card [L 1.3]
const LG = ['Customers', 'Systems', 'Changes', 'Rules'].map((t, i) => { const c = node(`<div class="lab" style="position:absolute;left:${130 + i * 208}px;top:110px;font-size:19px;padding:10px 18px;border-radius:10px;background-color:rgba(67,164,220,.14);border:1.5px solid rgba(120,190,240,.4);color:#bfe6ff">${t}</div>`); rise(c, .5 + i * .1, .4, 18); return c; });
const D = {dark: true, parent: plane};
const AL = gnode(250, 640, 'warn', 'Alert', '', {...D, icol: ORANGE}), API = gnode(600, 610, 'api', 'Payments API', '', D), DB = gnode(1000, 570, 'db', 'DB cluster', '', D),
  CH = gnode(900, 310, 'gear', 'Change #4471', '', D), CK = gnode(1370, 380, 'cart', 'Checkout', '', D), PO = gnode(1640, 560, 'shield', 'Policy rollback-001', '', D),
  PC = gnode(1380, 800, 'users', 'Premium customer', '', {...D, icol: ORANGE, style: `border-color:${ORANGE}`});
const NS = [AL, API, DB, CH, CK, PO, PC];
const ED = [[AL, API, ''], [API, DB, 'DEPENDS_ON'], [CH, DB, 'CHANGED'], [DB, CK, 'FEEDS'], [CK, PO, 'GOVERNED_BY'], [DB, PC, 'SERVES']];
const ES = ED.map(([a, b, l], i) => { const e = gedge(sv, `M${a.cx},${a.cy} L${b.cx},${b.cy}`, l === 'SERVES' ? ORANGE : BLUE, 3.5); e.draw(.35 + i * .12, .55); e.flow(1.4 + i * .37, T + .6, 2.4, '#fff', 4.5);
  const lb = W_(`<div class="mono" style="position:relative;padding:5px 11px;border-radius:7px;background:#0b2545;border:1.5px solid rgba(120,190,240,.6);color:#bfe6ff;font-size:15px;font-weight:600;letter-spacing:1px;white-space:nowrap">${l}</div>`, (a.cx + b.cx) / 2, (a.cy + b.cy) / 2, {parent: plane});
  gsap.set(lb, {xPercent: -50, yPercent: -50, transformPerspective: 600}); if (!l) lb.style.display = 'none'; e.lb = lb; return e; });
NS.forEach((n, i) => { tl.fromTo(n, {opacity: 0, scale: .7}, {opacity: 1, scale: 1, duration: .45, ease: 'back.out(1.6)'}, .3 + i * .1); });
cue(.3, 'whoosh', .35); cue(.6, 'shimmer', .3);
const glow = (ns, t, col = '120,200,250') => ns.forEach(n => tl.fromTo(n.card, {boxShadow: `0 14px 34px rgba(0,0,0,.45), 0 0 0px rgba(${col},0)`}, {boxShadow: `0 14px 34px rgba(0,0,0,.45), 0 0 46px rgba(${col},1)`, duration: .35, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false}, t));
[['customers', [PC], '236,100,8'], ['systems', [API, DB, CK]], ['changes', [CH]], ['rules', [PO]]].forEach(([w, ns, col], i) => { const t = at(w) - .12;
  tl.to(LG[i], {backgroundColor: BLUE, color: '#fff', borderColor: '#bfe6ff', duration: .25}, t); tl.fromTo(LG[i], {scale: 1}, {scale: 1.14, duration: .16, yoyo: true, repeat: 1, immediateRender: false}, t); glow(ns, t, col); cue(t, 'tink', .5, (i - 1.5) * .3); });
// labels flip up on "connected explicitly"
const tC = at('connected') - .25; ES.forEach((e, i) => { tl.fromTo(e.lb, {opacity: 0, rotationX: -90, y: 10}, {opacity: 1, rotationX: 0, y: 0, duration: .4, ease: 'back.out(1.8)'}, tC + i * .13); cue(tC + i * .13, 'click', .4, (i - 2.5) * .25); });
// the path the agent followed: one bright pulse Alert -> API -> DB -> Premium customer
const tP = at('path') - .2, hop = [[0, AL, API], [1, API, DB], [5, DB, PC]];
glow([AL], tP, '236,100,8');
hop.forEach(([k, a, b], i) => { const t = tP + i * .5; ES[k].flow(t, t + .5, .7, '#ffffff', 9); tl.to(ES[k].p, {attr: {'stroke-width': 6}, duration: .3}, t); glow([b], t + .45, b === PC ? '236,100,8' : '120,200,250'); cue(t + .45, 'tink', .55, (b.cx - 960) / 1200); });
const sup = words('The path|<em>is</em>|the explanation', 130, 905, {size: 64, w: 1000, align: 'left'}); sup.querySelector('em').style.color = BLUE; wordsIn(sup, at('clear') - .5, .18); cue(at('clear') - .5, 'chime1', .4);
camPath([[0, 960, 540, 1], [.8, 960, 540, 1], [T * .62, 960, 500, 1.1], [T - 1.3, 960, 540, 1], [T, 960, 540, 1]]);   // v2: a slow push along the path and back, so the camera never sits still
closeMove('rise');
finish();
