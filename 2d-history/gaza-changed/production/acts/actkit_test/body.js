// GZ kit test: cast line-up, props, maps, map device states
for (const n of ['street_day', 'dunes_tents', 'map_table']) K.load(n, PL + n + '.jpg');
const lab = (c, s, x, y) => { c.save(); c.font = '18px Oswald'; c.fillStyle = 'rgba(0,0,0,.6)'; const w = c.measureText(s).width + 12; c.fillRect(x - w / 2, y - 12, w, 24); TW.txt(c, s, x, y, 18, '#fff', 'center', 'Oswald'); c.restore(); };
const C1 = [['FATHER', GZ.FATHER()], ['MOTHER', GZ.MOTHER()], ['BOY', GZ.BOY()], ['GIRL', GZ.GIRL()], ['GRANDMA', GZ.GRANDMA()], ['JOURNO0', GZ.JOURNO(0)], ['JOURNO1', GZ.JOURNO(1)], ['SOLDIER', GZ.SOLDIER_SIL()], ['OFFICIAL', GZ.OFFICIAL_SIL()]];
const C2 = [0, 1, 2, 3, 4, 5].map(k => ['MAN' + k, GZ.MAN(k)]).concat([0, 1, 2, 3, 4, 5].map(k => ['WOMAN' + k, GZ.WOMAN(k)]));
const row = (L, x0, x1, y, s) => L.map(([n, l], i) => ({ x: x0 + i * ((x1 - x0) / (L.length - 1)), y, s, ...l, facing: 1, mood: 'neutral', _n: n }));
const F1 = row(C1, 160, 2400, 640, 1), F2 = row(C2, 120, 2440, 1300, .9);
const cast = { plate: 'street_day', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, sub: 'off', figs: [...F1, ...F2], front: [(c) => { [...F1, ...F2].forEach(f => lab(c, f._n, f.x, f.y + 16)); GZ.silhouette(c, 2460, 640, 1, 'podium'); }] };
const props = { plate: 'dunes_tents', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, sub: 'off',
  figs: [{ x: 120, y: 1300, s: 1.6, ...GZ.FATHER(), facing: 1, mood: 'sad' }],
  front: [(c, lt) => { const s = 1.6; GZ.icecreamVan(c, 560, 1300, s, .7); GZ.lorry(c, 1500, 1300, s, 'FLOUR', 1, lt * 3); GZ.tent(c, 2250, 1300, s, '#d8d0c0', .6, lt);
    GZ.tank(c, 700, 700, .9); GZ.dozer(c, 1500, 700, .9); GZ.ambulance(c, 2200, 700, .9, lt);
    GZ.waterTap(c, 120, 400, 1.4, lt); GZ.parachute(c, 400, 400, 1, Math.min(1, lt / 2)); GZ.camPole(c, 620, 470, .9, lt); GZ.yellowBlock(c, 820, 400, 1.2, 12); GZ.swing(c, 1050, 400, 1, lt); GZ.shoes(c, 1200, 400, 1.4); GZ.jerrycan(c, 1290, 400, 1.2); GZ.sack(c, 1380, 400, 1.2);
    GZ.key(c, 1550, 330, 1.2, -.2); GZ.vest(c, 1700, 120, 1.2); GZ.leaflet(c, 1880, 300, 1.4, .1, 'qr'); GZ.leaflet(c, 1990, 300, 1.4, -.1, 'text'); GZ.leaflet(c, 2100, 300, 1.4, .05, 'map'); GZ.qr(c, 2210, 300, 1.2); GZ.blindfold(c, 2380, 300, 1); }] };
const ui = { plate: 'map_table', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, sub: 'off', figs: [],
  front: [(c, lt) => { const g = GZ.gaza(c, 300, 60, 300, { zones: [['north', Math.min(1, lt / 3)]], corridors: { netzarim: 1, philadelphi: 1, morag: Math.min(1, lt / 2) }, gates: { erez: 'shut', kerem: 'open', rafah: 'shut' }, mawasi: 1, yellow: Math.min(1, lt / 3), grid: Math.min(1, lt / 4), rings: [{ p: 'gazacity', t: (lt % 2) / 2 }] });
    const gc = g.pt('gazacity'); c.fillStyle = '#0f0'; c.fillRect(gc[0] - 3, gc[1] - 3, 6, 6);
    GZ.phone(c, 1100, 300, 1.2, 'nosignal', lt); GZ.phone(c, 1260, 300, 1.2, 'grid', lt); GZ.phone(c, 1420, 300, 1.2, 'scan', lt); GZ.phone(c, 1580, 300, 1.2, 'alert', lt); GZ.phone(c, 1740, 300, 1.2, 'map', lt);
    GZ.scanBox(c, 1200, 720, 200, 240, 87, lt); GZ.dotGrid(c, 1380, 600, 300, 220, 120, Math.min(1, lt / 2), .3); GZ.dial(c, 1850, 720, 1.2, 87);
    GZ.docCard(c, 1300, 1150, .8, 'EVACUATION ORDER', ['BLOCKS 101-140', { text: 'MOVE SOUTH NOW', t: 1, red: true }], { text: 'URGENT', t: 2 }, lt); GZ.optionCard(c, 1950, 1050, 1, 'A', 'STAY IN THE NORTH', 'cross', Math.min(1, lt)); GZ.optionCard(c, 1950, 1240, 1, 'B', 'GO SOUTH TO AL-MAWASI', 'circle', Math.min(1, lt)); GZ.gaza(c, 2250, 200, 150, { paper: 'ops', red: 1, sea: false }); }],
  over: [(c, lt) => { GZ.src(c, 400, 1000, 1, 'ISRAEL SAYS', 1); GZ.src(c, 400, 1060, 1, 'UN', 1); GZ.src(c, 700, 1000, 1, '+972 / LOCAL CALL REPORT', 1); GZ.src(c, 700, 1060, 1, 'GAZA HEALTH MINISTRY', 1); GZ.src(c, 1050, 1000, 1, 'DISPUTED', 1); GZ.datetag(c, 1000, 900, 1, '7 OCTOBER 2023', 1);
    GZ.mapDevice(c, lt, { pct: 40, from: 55, t: Math.min(1, lt / 2), grey: ['north', 'border', ['corridors', Math.min(1, lt / 2)]], corridors: ['netzarim', 'philadelphi', 'morag'], text: 'CUT INTO PIECES', flash: 1 - Math.min(1, lt) }); }] };
const big = { plate: 'map_table', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, sub: 'off', figs: [],
  over: [(c, lt) => { GZ.mapDevice(c, lt, { pct: 100, text: 'SEALED', red: 1, slide: Math.min(1, lt) }, { big: 0 }); GZ.mapDevice(c, lt, { pct: 30, grey: ['all_but_coast'], mawasi: 1, yellow: 1, text: 'LESS THAN HALF' }, { big: Math.min(1, lt / 2) }); }] };
window.SHOTS = [cast, props, ui, big];
