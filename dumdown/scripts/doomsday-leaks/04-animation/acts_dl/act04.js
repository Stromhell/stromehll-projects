// ACT 4 WHO BROKE THE MULTIVERSE + GAGS 11-13
const HM = 'sd_living', LB = 'sd_lab', TS = 'candyshop', TQ = 'times_sq', LV = 'sd_party_apt', M = 'dvs_maproom', GRN = ['#0a2a14', .3, 'multiply'];
const P11 = GP('GAG 11'), G11 = i => GS('GAG 11', i), P12 = GP('GAG 12'), D12 = () => DUR(P12), G12 = i => GS('GAG 12', i), P13 = GP('GAG 13'), G13 = i => GS('GAG 13', i);
const BOTS = (n, x0, gap, y = 1320, s = .9, extra = {}) => Array.from({ length: n }, (_, i) => Object.assign({ c: 'doombot', x: [x0 + i * gap - 500, x0 + i * gap + 500], y, s, view: 'side', dir: 1, expr: 'deadpan', anim: 'walk', lin: 1, ph: i * .17 }, extra));
window.ACT = { timing: window.TIMING, shots: [
 { p: 0, plate: HM, title: ['PART 4', 'WHO BROKE THE MULTIVERSE'], cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [
   { c: 'oldCap', x: 1150, y: 1320, s: 1.3, view: 'threequarter', dir: 1, expr: 'happy', acts: [{ a: 'dance', at: .3 }, { a: 'dance', w: 'son' }] }, { c: 'agentPeg', x: 1450, y: 1320, s: 1.25, view: 'threequarter', dir: -1, expr: 'smile', acts: [{ a: 'dance', at: .5 }] }],
   props: [{ k: 'crack', x: 1700, y: 600, s: 1.2, tw: 'break' }], pops: [{ t: 'SHOWN IN THE FINAL TRAILER', w: 'trailer', dur: 2.4 }] },
 { p: 0, f: .62, plate: HM, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.06], shake: 2 }, chars: [{ c: 'oldCap', x: 1050, y: 1320, s: 1.3, view: 'front', expr: 'shock', acts: [{ a: 'wince', w: 'multiverse' }] }, { c: 'kid', x: 1600, y: 1320, s: 1.25, view: 'front', expr: 'happy' }],
   props: [{ k: 'shatter', x: 1280, y: 620, s: 1.1, tw: 'multiverse' }] },
 // GAG 11 ONE DANCE
 { p: P11, plate: HM, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'kid', x: 1000, y: 1320, s: 1.25, view: 'threequarter', dir: 1, expr: 'angry', talk: TK('GAG 11', [0]), acts: [{ a: 'point', at: G11(0) }] },
   { c: 'oldCap', x: 1600, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'nervous', talk: TK('GAG 11', [1]), acts: [{ a: 'raise', at: G11(1) }] }],
   props: [{ k: 'crack', x: 1280, y: 560, s: 1.4, t0: G11(1) + 1.0 }] },
 { p: 2, plate: LB, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [
   { c: 'stretch', x: 900, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'nervous', acts: [{ a: 'grab', w: 'help' }] },
   { c: 'doom', x: 1650, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'smug', acts: [{ a: 'grab', w: 'fix' }] }], pops: [{ t: 'STRETCHY DAD', w: 'Stretchy', dur: 2 }] },
 { p: 3, plate: LB, cam: { frame: 'med', on: 0, push: [1, 1.08] }, chars: [{ c: 'doom', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'smug', acts: [{ a: 'shrug', w: 'Sure' }, { a: 'raiseHold', w: 'stickers' }] }],
   props: [{ k: 'stamp', x: 1820, y: 400, s: .5, text: 'SUSPICIOUS', sz: 70, tw: 'Sure' }] },
 { p: 3, f: .6, plate: TS, cam: { frame: 'full', on: 0, push: [1, 1.05] }, chars: [{ c: 'doom', x: [700, 1300], y: 1320, s: 1.3, view: 'side', dir: 1, expr: 'happy', anim: 'walk', lin: 1 }],
   props: [{ k: 'cart', x: [1050, 1650], y: 1330, s: .9, layer: 'front' }] },
 // GAG 12 SHOPPING LIST
 { p: P12, plate: TS, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'doom', x: 950, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'smug', talk: TK('GAG 12', [0, 1]), acts: [{ a: 'point', at: G12(0) }, { a: 'shrug', at: G12(1) + .8 }] },
   { c: 'ex3', x: 1750, y: 1320, s: 1.25, view: 'threequarter', dir: -1, expr: 'nervous', acts: [{ a: 'wince', at: G12(1) + 1.5 }] }],
   props: [{ k: 'cart', x: 1350, y: 1330, s: .8, layer: 'front', boxes: 5 }] },
 { p: 5, plate: TQ, cam: { frame: 'full', on: 0, push: [1, 1.04] }, chars: BOTS(6, 300, 380, 1320, .66, { view: 'front', anim: undefined, x: undefined }).map((b, i) => Object.assign(b, { x: 300 + i * 390, acts: [{ a: 'run', at: .2 }] })),
   props: [{ k: 'stamp', x: 1280, y: 480, s: .5, text: 'LEAKED DESCRIPTION', sz: 64, t0: .3 }, { k: 'ticker', x: 1900, y: 1000, s: .8, t0: .8, d: 3, layer: 'front' }] },
 // GAG 13 ROBOT CONGA
 { p: P13, plate: TQ, cam: { frame: 'full', on: 0, push: [1, 1.03] }, chars: BOTS(7, -200, 380, 1320, .6).concat([
   { c: 'down', x: 600, y: 1360, s: 1.2, view: 'front', expr: 'shock', talk: TK('GAG 13', [0]), t0: G13(0) - .5 }, { c: 'dum', x: 1960, y: 1360, s: 1.2, view: 'front', expr: 'deadpan', talk: TK('GAG 13', [1]), t0: G13(0) - .5 }]) },
] };
