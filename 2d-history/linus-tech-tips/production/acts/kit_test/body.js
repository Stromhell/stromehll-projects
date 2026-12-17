// LT kit test: shot 0 cast, shot 1 props
for (const n of ['chart', 'office']) K.load(n, PL + n + '.jpg');
const lab = (c, s, x, y) => { c.save(); c.font = '22px Oswald'; c.fillStyle = 'rgba(0,0,0,.6)'; const w = c.measureText(s).width + 14; c.fillRect(x - w / 2, y - 14, w, 28); TW.txt(c, s, x, y, 22, '#fff', 'center', 'Oswald'); c.restore(); };
const C1 = [['LINUS', LT.LINUS()], ['LINUS young', LT.LINUS('young')], ['LINUS tee', LT.LINUS('tee')], ['STAFF0', LT.STAFF(0)], ['STAFF1', LT.STAFF(1)], ['STAFF2', LT.STAFF(2)], ['STAFF3', LT.STAFF(3)]];
const C2 = [['LABTECH', LT.LABTECH()], ['STEVE', LT.STEVE()], ['FELIX', LT.FELIX()], ['MEGALAG', LT.MEGALAG()], ['ROSSMAN', LT.ROSSMAN()], ['BUYER', LT.BUYER()], ['MANAGER', LT.MANAGER()]];
const row = (L, y, s) => L.map(([n, l], i) => ({ x: 200 + i * (2160 / (L.length - 1)), y, s, ...l, facing: 1, mood: 'neutral', _n: n }));
const F1 = row(C1, 640, 1.0), F2 = row(C2, 1300, 1.0);
const cast = { plate: 'office', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, sub: 'off', figs: [...F1, ...F2], front: [(c) => { [...F1, ...F2].forEach(f => lab(c, f._n, f.x, f.y + 24)); }] };
const props = { plate: 'chart', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, sub: 'off', figs: [],
  front: [(c, lt) => { LT.meter(c, 200, 170, 1, .85, lt); LT.meter(c, 500, 170, 1, .15, lt); LT.waterblock(c, 830, 170, 1, .5); LT.gpu(c, 1220, 170, 1, 1, lt); LT.mouse(c, 1520, 220, 1, .6); LT.mouse(c, 1700, 220, 1, 1); LT.tag(c, 1950, 120, 1, 'AFFILIATE LINK'); LT.tag(c, 1950, 200, 1, 'SPONSORED', '#e8742a');
    LT.backpack(c, 2420, 1000, 1, 0); LT.tshirt(c, 200, 600, .9, 'TRUST ME BRO'); LT.cheque(c, 720, 560, .8, '$100,000,000', -.04); LT.browser(c, 1150, 380, .55, 'Billet Labs block review', (c, w, h) => { TW.txt(c, 'BODY CONTENT', w / 2, h / 2, 60, '#1a1a22', 'center'); });
    LT.quote(c, 2070, 600, .6, "We didn't test it on the right card. That's on us.", 'a stylised presenter', 1);
    LT.jet(c, 1280, 1390, .55, lt, 1); }],
  over: [(c, lt) => LT.meterHUD(c, lt, .9, .2, .6, .8)] };
window.SHOTS = [cast, props];
const z = (base, x, y, zz = 2.4) => Object.assign({}, base, { cam: { z: [zz, zz], x: [x, x], y: [y, y] } });
SHOTS.push(z(cast, 600, 470), z(cast, 1900, 470), z(cast, 600, 1130), z(cast, 1900, 1130), z(props, 1280, 1180, 1.7));
const _build = A.build; A.build = () => { const T2 = window.TIMING; K.setWords(T2.words); T2.shots.forEach((S, i) => { const D = window.SHOTS[i]; if (!D) return; D.live = D.live || []; D.front = D.front || []; D.over = D.over || []; S.D = D; S.vo_start = S.vo_start ?? S.start; if (D.init) D.init(S); }); _build(); };
A.build(); K.boot();
