// THUMBNAIL page (single 3 s shot). Snap at 1.5 s.
K.load('creator_room', PL + 'creator_room.jpg');
const FL = 1300;
const outl = (c, s, x, y, px, fill, lw, al = 'left') => { c.save(); c.font = `${px}px Anton`; c.textAlign = al; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; c.strokeStyle = '#000'; c.lineWidth = lw; c.strokeText(s, x, y); c.fillStyle = fill; c.fillText(s, x, y); c.restore(); };
window.SHOTS = [
  { plate: 'creator_room', cam: { z: [1.0, 1.0], x: [1280, 1280], y: [720, 720] },
    init: S => {
      const arms = () => ({ shR: 60, elR: -25, shL: 85, elL: -15 });
      const fr = (k, x) => ({ x, y: FL, s: 1.4, ...SC.FRIEND(k), pose: 'stand', facing: -1, mood: 'happy', t: x });
      S.D.figs = [
        fr(0, -30), fr(3, 170), fr(1, 380),
        { x: 880, y: 2390, s: 6.0, ...SC.KAI(), pose: 'stand', facing: 1, mood: 'worried', arms },
        { x: 1854, y: 1367, s: 3.2, ...SC.SPEED(), pose: 'stand', facing: -1, mood: 'happy', arms: () => ({ shR: 60, elR: -150, shL: 60, elL: -150 }) },
        { x: 2274, y: 1023, s: 1.0, ...SC.CAMERAMAN(), pose: 'stand', facing: -1, mood: 'neutral', arms: () => ({ shR: 70, elR: -40 }) }];
      S.D.live = [(c, lt) => { c.save(); c.fillStyle = 'rgba(5,3,12,.36)'; c.fillRect(-500, -500, 3600, 2500); c.restore();
        SC.circle(c, 880, 560, 680, { n: 8, t: 2.6, leave: [0, .8, 0, 0, 0, .9, 0, .6], crack: .5 });
        SC.circle(c, 2026, 661, 440, { n: 0, t: 1, glow: '90,180,255' }); }];
      S.D.front = [(c, lt) => { for (const [x, k] of [[-30, 4], [170, 5], [380, 4]]) MB.cash(c, x - 70, FL - 170, 1.4, k); }];
      S.D.over = [(c, lt) => {
        const v = c.createRadialGradient(960, 540, 300, 960, 540, 1150); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080);
        outl(c, '$3.7M', 40, 250, 260, '#ffe11a', 34);
        c.save(); c.font = '84px Anton'; const tw = c.measureText('THE CLIP WAS CUT').width; c.fillStyle = '#e0141e'; c.strokeStyle = '#fff'; c.lineWidth = 8; c.beginPath(); c.roundRect(1880 - tw - 60, 40, tw + 60, 130, 65); c.fill(); c.stroke(); c.restore();
        outl(c, 'THE CLIP WAS CUT', 1880 - 30, 140, 84, '#fff', 10, 'right'); }];
    } },
];
window.TIMING = { dur: 3, shots: [{ i: 0, start: 0, end: 3, vo_start: 0, vo_end: 3, text: '' }], words: [], estimated: true };
