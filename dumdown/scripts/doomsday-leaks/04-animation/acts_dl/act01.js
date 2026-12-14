// ACT 1 THE TOY BOX + GAG 2 MARVEL HQ PHONE + GAG 3 UNDER THE THRONE
const M = 'hala_throne', TS = 'candyshop', OF = 'dvs_retro_office', P2 = GP('GAG 2'), G2 = i => GS('GAG 2', i), P3 = GP('GAG 3'), D3 = () => DUR(P3), G3 = i => GS('GAG 3', i);
const BOX = (x, label, col, extra = {}) => [Object.assign({ k: 'toyBox', x, y: 1330, s: .62, label, col }, extra), Object.assign({ k: 'toyBox', x, y: 1330, s: .62, label, col, front: 1, layer: 'front' }, extra)];
const GRN = ['#2a0a0a', .08, 'multiply'];
window.ACT = { timing: window.TIMING, shots: [
 { p: 0, plate: TS, title: ['PART 1', 'THE TOY BOX'], cam: { frame: 'full', on: 0, push: [1, 1.05] }, chars: [{ c: 'doom', x: [700, 1150], y: 1320, s: 1.3, view: 'threequarter', dir: 1, expr: 'smug', anim: 'walk', lin: 1 }],
   props: [...BOX(1600, 'THE BUCKET', '#1e4a2e'), ...BOX(1950, 'DOOMBOT', '#3a424c')], cards: [{ c: 'doom', name: 'THE BUCKET', sub: 'DOOM PARODY · COLLECTS HEROES', w: 'toy', dur: 3 }] },
 { p: 0, f: .62, plate: TS, cam: { frame: 'med', on: 0, push: [1, 1.07] }, chars: [{ c: 'doom', x: 1150, y: 1320, s: 1.4, view: 'front', expr: 'happy', acts: [{ a: 'raise', w: 'figures' }] }],
   pops: [{ t: 'DEC 11: TOY PROMO', w: 'promo', dur: 2.2 }] },
 // four heroes pop into their boxes one by one (each named on the word)
 { p: 1, plate: TS, cam: { z: [1.12, 1.22], x: 1280, y: 820 }, chars: [
   { c: 'strange', x: 800, y: 1320, s: .95, view: 'front', expr: 'shock', tw: 'Wizard', acts: [{ a: 'raise', w: 'Wizard' }] }, { c: 'hulk', x: 1150, y: 1320, s: .82, view: 'front', expr: 'angry', tw: 'Green', acts: [{ a: 'smash', w: 'Green' }] },
   { c: 'wanda', x: 1500, y: 1320, s: .95, view: 'front', expr: 'smug', tw: 'Witch', acts: [{ a: 'shrug', w: 'Witch' }] }, { c: 'carol', x: 1850, y: 1320, s: .95, view: 'front', expr: 'nervous', tw: 'Captain', acts: [{ a: 'powerUp', w: 'Captain' }] }],
   props: [...BOX(800, 'THE WIZARD', '#7a2a2a'), ...BOX(1150, 'BIG GREEN', '#2a7a3a'), ...BOX(1500, 'THE WITCH', '#8a1a3a'), ...BOX(1850, 'SPACE CAPTAIN', '#1b2470'), { k: 'stamp', x: 1330, y: 520, s: .6, text: 'LEAK', tw: 'Captain', d: .6 }] },
 { p: 2, plate: TS, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [
   { c: 'stormi', x: 900, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'nervous', acts: [{ a: 'facepalm', w: 'problem' }] },
   { c: 'carol', x: 1600, y: 1320, s: 1.0, view: 'front', expr: 'shock' }], props: [...BOX(1600, 'SPACE CAPTAIN', '#1b2470')], pops: [{ t: 'NEVER ANNOUNCED', w: 'never', dur: 2.2 }] },
 { p: 2, f: .6, plate: TS, cam: { frame: 'med', on: 0, push: [1, 1.08] }, chars: [{ c: 'hulk', x: 1280, y: 1320, s: 1.15, view: 'front', expr: 'angry', acts: [{ a: 'hitBack', w: 'box' }] }],
   props: [...BOX(1280, 'BIG GREEN', '#2a7a3a', { s: .7 }), { k: 'tag', x: 1700, y: 760, s: 1, t: '$299.99', t2: 'PRICE TAG', layer: 'front' }] },
 // GAG 2 MARVEL HQ PHONE
 { p: P2, plate: OF, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'down', x: 1060, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'nervous', talk: TK('GAG 2', [0]), acts: [{ a: 'raise', at: G2(0) - .6 }] },
   { c: 'dum', x: 1500, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'deadpan', talk: TK('GAG 2', [1]), acts: [{ a: 'facepalm', at: G2(1) + .1 }] }],
   props: [{ k: 'oldPhone', on: 0, side: 'R', s: .5 }], pops: [{ t: 'RING RING RING', at: .1, dur: 1.3 }] },
 { p: 4, plate: M, grade: GRN, cam: { frame: 'med', on: 0, push: [1, 1.06] }, chars: [{ c: 'carol', x: 1280, y: 1320, s: 1.4, view: 'front', expr: 'shock', acts: [{ a: 'powerUp', w: 'flash' }] }],
   props: [{ k: 'glowRing', x: 1280, y: 820, s: 1.6, col: '255,220,120', tw: 'flash' }] },
 { p: 4, f: .5, plate: M, grade: GRN, cam: { z: [1.2, 1.35], x: 1280, y: 820 }, chars: [{ c: 'doom', x: 1280, y: 1320, s: 1.15, view: 'front', expr: 'smug', acts: [{ a: 'sit', w: 'throne' }] }],
   props: [{ k: 'throne', x: 1280, y: 1330, s: 1.05, layer: 'back' }, { k: 'lights3', x: 1280, y: 1400, s: 1.2, gap: 260, tw: 'three', layer: 'front' }], pops: [{ t: 'UNDER THE THRONE', w: 'Under', dur: 2 }] },
 { p: 5, plate: M, grade: GRN, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [
   { c: 'doom', x: 1000, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'smug', acts: [{ a: 'pointHold', w: 'work' }] },
   { c: 'witchO', x: 1600, y: 1320, s: 1.25, view: 'threequarter', dir: -1, expr: 'deadpan', acts: [{ a: 'kneelHold', w: 'work' }] }] },
 // GAG 3 UNDER THE THRONE
 { p: P3, plate: M, grade: GRN, cam: { z: [1.35, 1.45], x: 1280, y: 820 }, chars: [{ c: 'doom', x: 1280, y: 1320, s: 1.15, view: 'front', expr: 'smug', talk: TK('GAG 3', [0]), acts: [{ a: 'shrug', at: G3(0) }] }],
   props: [{ k: 'throne', x: 1280, y: 1330, s: 1.05, layer: 'back' }, { k: 'lights3', x: 1280, y: 1400, s: 1.2, gap: 260, layer: 'front' }] },
 { p: P3, f: (G3(1) - .2) / D3(), plate: M, grade: GRN, cam: { z: [1.7, 1.8], x: 1280, y: 1180 }, chars: [{ c: 'wanda', x: 1520, y: 1330, s: 1.0, view: 'threequarter', dir: -1, expr: 'sad', talk: TK('GAG 3', [1], G3(1) - .2), acts: [{ a: 'kneelHold', at: 0 }] }],
   props: [{ k: 'throne', x: 1280, y: 1330, s: 1.05, layer: 'front' }] },
] };
