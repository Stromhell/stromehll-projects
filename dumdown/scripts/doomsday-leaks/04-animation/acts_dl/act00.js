// ACT 0 COLD OPEN + GAG 1 SPOILER ALARM (Doomsday leaks)
const M = 'hala_throne', TS = 'candyshop', LV = 'apt_warm', P1 = GP('GAG 1'), D1 = () => DUR(P1), G1 = i => GS('GAG 1', i);
const BOX = (x, label, col, extra = {}) => [Object.assign({ k: 'toyBox', x, y: 1330, s: .62, label, col }, extra), Object.assign({ k: 'toyBox', x, y: 1330, s: .62, label, col, front: 1, layer: 'front' }, extra)];
window.ACT = { timing: window.TIMING, shots: [
 // the Bucket rips open a box on frame 1 (hook: character from the first frame)
 { p: 0, plate: M, fadeIn: .5, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.08] }, chars: [
   { c: 'doom', x: [700, 980], y: 1320, s: 1.4, view: 'threequarter', dir: 1, expr: 'smug', anim: 'walk', t0: 0, acts: [{ a: 'grab', at: 1.2 }, { a: 'smash', at: 2.0 }, { a: 'toss', w: 'toy' }] },
   { c: 'strange', x: 1600, y: 1320, s: 1.0, view: 'front', expr: 'shock', t0: 0, acts: [{ a: 'wince', at: 2.1 }, { a: 'fall', w: 'toy', d: .2 }] }],
   props: [...BOX(1600, 'THE WIZARD', '#7a2a2a'), { k: 'stamp', x: 2120, y: 430, s: 1.3, text: 'SPOILED', tw: 'toy', d: .1 }] },
 { p: 1, plate: TS, grade: ['#2a1040', .15, 'soft-light'], cam: { z: [1.35, 1.25], x: [900, 1660], y: 820 }, noSplit: 1, chars: [
   { c: 'strange', x: 760, y: 1320, s: .95, view: 'front', expr: 'shock' }, { c: 'hulk', x: 1110, y: 1320, s: .82, view: 'front', expr: 'angry' },
   { c: 'wanda', x: 1450, y: 1320, s: .95, view: 'front', expr: 'smug' }, { c: 'carol', x: 1800, y: 1320, s: .95, view: 'front', expr: 'nervous' }],
   props: [...BOX(760, 'THE WIZARD', '#7a2a2a'), ...BOX(1110, 'BIG GREEN', '#2a7a3a'), ...BOX(1450, 'THE WITCH', '#8a1a3a'), ...BOX(1800, 'SPACE CAPTAIN', '#1b2470')],
   pops: [{ t: 'NOT A HACKER', w: 'hacker', dur: 1.4, x: 960, y: 250 }] },
 { p: 2, plate: M, cam: { frame: 'med', on: 0, push: [1, 1.07] }, chars: [{ c: 'doom', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'smug', acts: [{ a: 'raise', w: 'four' }] }],
   props: [{ k: 'stamp', x: 1780, y: 380, s: .9, text: 'LEAK', tw: 'leaks' }] },
 { p: 2, f: .62, plate: M, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [
   { c: 'doom', x: 900, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'smug', acts: [{ a: 'pointHold', w: 'one' }] },
   { c: 'hulk', x: 1640, y: 1320, s: 1.15, view: 'threequarter', dir: -1, expr: 'nervous', acts: [{ a: 'shrug', w: 'expect' }] }] },
 // GAG 1 SPOILER ALARM
 { p: P1, plate: LV, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04], shake: 2 }, chars: [
   { c: 'down', x: 760, y: 1320, s: 1.35, view: 'front', expr: 'shock', talk: TK('GAG 1', [0]), acts: [{ a: 'scream', at: G1(0) }] },
   { c: 'dum', x: 1840, y: 1320, s: 1.35, view: 'front', expr: 'deadpan', talk: TK('GAG 1', [1]), acts: [{ a: 'shrug', at: G1(1) + .4 }] }],
   pops: [{ t: 'SPOILER ALERT!', at: .1, dur: 2.2 }] },
 { p: 4, plate: LV, cam: { z: [1.45, 1.55], x: 1300, y: 780 }, chars: [{ c: 'stormi', x: 1020, y: 1320, s: 1.4, view: 'front', expr: 'excited', talk: true, acts: [{ a: 'point', w: 'dumbing' }, { a: 'holdUp1', w: 'stamp' }] }],
   props: [{ k: 'stamp', x: 1640, y: 560, s: .5, text: 'REAL', green: 1, tw: 'real' }, { k: 'stamp', x: 1640, y: 800, s: .5, text: 'RUMOR', tw: 'rumor' }] },
 { p: 4, f: .7, plate: M, cam: { z: [1.3, 1.5], x: 1280, y: 760 }, chars: [{ c: 'doom', x: 1280, y: 1320, s: 1.2, view: 'front', expr: 'smug' }],
   props: [{ k: 'throne', x: 1280, y: 1330, s: 1.1, layer: 'back' }, { k: 'lights3', x: 1280, y: 1400, s: 1.2, gap: 260, t0: .8, layer: 'front' }] },
] };
