// UC kit test: 0 cast, 1-4 props, 5 cast close-up
for (const n of ['studio']) K.load(n, PL + n + '.jpg');
const lab = (c, s, x, y) => { c.save(); c.font = '22px Oswald'; c.fillStyle = 'rgba(0,0,0,.6)'; const w = c.measureText(s).width + 14; c.fillRect(x - w / 2, y - 14, w, 28); TW.txt(c, s, x, y, 22, '#fff', 'center', 'Oswald'); c.restore(); };
const C1 = [['FROGMAN', UC.FROGMAN()], ['FROGMAN dive', UC.FROGMAN('dive')], ['CAPTAIN', UC.CAPTAIN()], ['CREW0', UC.CREW(0)], ['CREW1', UC.CREW(1)], ['CREW2', UC.CREW(2)], ['TECH0', UC.TECH(0)], ['TECH1', UC.TECH(1)], ['CLERK', UC.CLERK()], ['LABOURER0', UC.LABOURER(0)], ['LABOURER1', UC.LABOURER(1)]];
const C2 = [['OPERATOR0', UC.OPERATOR(0)], ['OPERATOR1', UC.OPERATOR(1)], ['LOCAL0', UC.LOCAL(0)], ['LOCAL1', UC.LOCAL(1)], ['LOCAL2', UC.LOCAL(2)], ['LOCAL3', UC.LOCAL(3)], ['LOCAL4', UC.LOCAL(4)], ['PROFESSOR', UC.PROFESSOR()], ['SAILOR', UC.SAILOR()], ['CAPTAIN2', UC.CAPTAIN2()], ['JUDGE', UC.JUDGE()]];
const row = (L, y, s) => L.map(([n, l], i) => ({ x: 140 + i * (2280 / (L.length - 1)), y, s, ...l, facing: 1, mood: 'neutral', _n: n }));
const F1 = row(C1, 640, .9), F2 = row(C2, 1300, .9);
const SEA = (c, lt) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#0e5a6a'); g.addColorStop(1, '#03161e'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); UC.godrays(c, lt, .8); UC.snow(c, lt, 70); c.restore(); };
const cam0 = { z: [1, 1], x: [1280, 1280], y: [720, 720] }, scr = { z: [1, 1], x: [960, 960], y: [540, 540] };
const cast = { plate: 'studio', cam: cam0, sub: 'off', figs: [...F1, ...F2], front: [(c) => { [...F1, ...F2].forEach(f => lab(c, f._n, f.x, f.y + 24)); }] };
const pA = { draw: SEA, cam: scr, sub: 'off', figs: [],
  front: [(c, lt) => { UC.cable(c, 60, 170, 1860, 210, lt, { flow: 2, icons: true }); UC.cable(c, 60, 360, 1100, 330, lt, { flow: 2, cut: Math.min(1, lt / 2) });
    UC.cutaway(c, 330, 720, 210, (lt * 1.6) % 7, lt, { labels: true }); UC.cutters(c, 1300, 560, .9, .5 + .5 * Math.sin(lt * 3), -.2); UC.amp(c, 1350, 900, 1, .5 + .5 * Math.sin(lt * 2)); }],
  over: [(c, lt) => UC.snipHUD(c, lt * .8, lt, { clock: { label: 'TONGA', text: '5 WEEKS', on: 1 } })] };
const pB = { draw: SEA, cam: scr, sub: 'off', figs: [],
  front: [(c, lt) => { c.fillStyle = 'rgba(120,180,200,.25)'; c.fillRect(0, 300, 1920, 4); UC.ship(c, 420, 300, .6, lt, 'cable'); UC.ship(c, 1300, 300, .55, lt, 'tanker', { anchor: Math.min(1, lt / 2), seabedY: 1000 }); UC.ship(c, 1780, 300, .5, lt, 'trawler');
    UC.rov(c, 300, 700, 1, lt, .5 + .5 * Math.sin(lt * 2)); UC.grapnel(c, 860, 780, .9, lt); UC.fish(c, 1500, 780, .8, lt); UC.bubbles(c, 1100, 1000, lt, 10); UC.marine(c, lt, 10); }] };
const pC = { draw: (c) => { c.fillStyle = '#141826'; c.fillRect(0, 0, 1920, 1080); }, cam: scr, sub: 'off', figs: [],
  front: [(c, lt) => { UC.fibre(c, 80, 900, 120, 120, lt, {}); UC.fibre(c, 80, 900, 290, 120, lt, { colours: 4 }); UC.fibre(c, 80, 900, 460, 120, lt, { hollow: true });
    UC.satellite(c, 1260, 130, .7, lt); UC.laser(c, 1150, 380, .7, .5 + .5 * Math.sin(lt * 2)); UC.wave(c, 80, 900, 640, 50, lt, { rot: (lt * .3) % 1 });
    UC.spectrum(c, 80, 760, 820, .5 + .4 * Math.sin(lt)); UC.splicer(c, 1050, 560, 380, 220, lt, Math.min(1, lt / 2.5)); UC.globe(c, 1700, 820, 200, lt, { draw: Math.min(1, lt / 3), laps: 6 }); UC.ship(c, 1650, 500, .45, lt, 'cargo'); }] };
const pD = { draw: SEA, cam: scr, sub: 'off', figs: [],
  front: [(c, lt) => { UC.shark(c, 450, 300, .8, lt, Math.min(1, lt / 2)); UC.cable(c, 0, 520, 900, 540, lt, {}); UC.toll(c, 1200, 420, .9, Math.min(1, lt / 2)); UC.pauseSign(c, 1750, 200, 1);
    UC.ladder(c, 80, 640, [{ label: 'SATELLITE', v: 0.2, txt: '0.2 Tbps' }, { label: 'ONE CABLE', v: 250, txt: '250 Tbps' }, { label: 'ALL CABLES', v: 3000, txt: '99%' }], Math.min(1, lt / 2), { w: 1200, log: true }); }] };
const zoom = Object.assign({}, cast, { figs: [...F1.slice(0, 6), ...F2.slice(6)], cam: { z: [2.1, 2.1], x: [800, 800], y: [470, 470] } });
const zoom2 = Object.assign({}, cast, { cam: { z: [2.1, 2.1], x: [2000, 2000], y: [1130, 1130] } });
window.SHOTS = [cast, pA, pB, pC, pD, zoom, zoom2];
