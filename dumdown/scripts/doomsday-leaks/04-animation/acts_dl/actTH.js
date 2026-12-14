// thumbnail stills (not part of the film)
const BOX = (x, label, col, s = .56) => [{ k: 'toyBox', x, y: 1330, s, label, col }, { k: 'toyBox', x, y: 1330, s, label, col, front: 1, layer: 'front' }];
window.ACT = { timing: window.TIMING, shots: [
 { p: 0, t0: 0, plate: 'dvs_maproom', still: 1, noScale: 1, grade: ['#0a2a14', .18, 'multiply'], cam: { z: 1.0, x: 1280, y: 760 }, chars: [
   { c: 'doom', x: 640, y: 1330, s: 1.55, view: 'front', expr: 'smug', acts: [{ a: 'raiseHold', at: 0 }] },
   { c: 'strange', x: 1200, y: 1330, s: .9, view: 'front', expr: 'shock' }, { c: 'hulk', x: 1500, y: 1330, s: .77, view: 'front', expr: 'angry' },
   { c: 'wanda', x: 1800, y: 1330, s: .9, view: 'front', expr: 'smug' }, { c: 'carol', x: 2100, y: 1330, s: .9, view: 'front', expr: 'shock' }],
   props: [...BOX(1200, 'THE WIZARD', '#7a2a2a'), ...BOX(1500, 'BIG GREEN', '#2a7a3a'), ...BOX(1800, 'THE WITCH', '#8a1a3a'), ...BOX(2100, 'SPACE CAPTAIN', '#1b2470')] },
] };
