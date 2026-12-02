// UC act 3 - Ones and Zeros: laptop bits drift to a puzzled laser; a sailor's signal lamp (on/off) then the modulator that only dims; four brightness levels = 2 bits;
// phase + polarisation (sunglasses lens); dozens of colours stacked; bar race Starlink swarm vs one cable; back on the seabed: SNIP (counter 0 -> 1).
// Plates: office, ship_deck (night-tinted), chart, lab_wb (tight left of the board), serverhall (blurred backdrop), control_room, seabed (close, right of centre).
for (const n of ['office', 'ship_deck', 'chart', 'lab_wb', 'serverhall', 'control_room', 'seabed']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/), i = Math.max(0, T.indexOf(w.split(' ')[0])), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const ntag = (c, name, x, y, lt, t0, opts = {}) => { const a = pop(lt, t0, .4), o = 1 - K.seg(lt, (opts.until ?? 999) - .3, opts.until ?? 999); if (a <= 0 || o <= 0) return; const px = opts.px ?? 38; c.save(); c.globalAlpha = o; c.translate(x, y); c.scale(a, a); c.rotate(opts.rot ?? 0); c.font = `${px}px Anton`;
  const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = opts.bg || GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, opts.col || INK, 'center', 'Anton'); c.restore(); };
const topc = (c, s, lt, t0, o = {}) => K.card(c, s, lt, Object.assign({ at: t0, x: 960, y: 96, px: 50, rot: -1.5, bg: GOLD }, o));
const motes = (c, lt, n, x0, w, y0, h, col = '255,240,200', a = .25) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263.7 + lt * 9 * (1 + k % 3)) % w, y = y0 + (k * 151.3 + Math.sin(lt * .7 + k) * 30 + 4000) % h; c.fillStyle = `rgba(${col},${a * (.5 + .5 * Math.sin(lt * 2 + k))})`; c.beginPath(); c.arc(x, y, 2 + k % 3, 0, 7); c.fill(); } };
const spark = (c, x, y, lt, t0, r = 80, col = '255,240,180') => { const u = (lt - t0) / .7; if (u < 0 || u > 1) return; c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(${col},${1 - u})`; c.lineWidth = 5; c.lineCap = 'round'; for (let k = 0; k < 12; k++) { const a = k * .524 + .3, d0 = r * u * .4, d1 = r * (.3 + u); c.beginPath(); c.moveTo(x + Math.cos(a) * d0, y + Math.sin(a) * d0); c.lineTo(x + Math.cos(a) * d1, y + Math.sin(a) * d1); c.stroke(); } c.restore(); };
const panel = (c, x, y, w, h, a, fill = 'rgba(8,16,28,.88)') => { c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, x + 8, y + 8, w, h, 20); c.fill(); c.fillStyle = fill; c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, x, y, w, h, 20); c.fill(); c.stroke(); c.restore(); };
// face on the laser box (eyes + brows), tilt like a head
const laserFace = (c, x, y, s, tilt, lt, puzzled) => { c.save(); c.translate(x, y); c.rotate(tilt); UC.laser(c, 0, 0, s, 0); c.scale(s, s); const bl = (lt % 3.2) < .12 ? .15 : 1;
  for (const ex of [-80, -30]) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ex, -10, 14, 16 * bl, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(ex + 4, -8, 6 * bl, 0, 7); c.fill(); }
  if (puzzled) { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-96, -38); c.lineTo(-66, -32); c.moveTo(-44, -30); c.lineTo(-16, -42); c.stroke(); } c.restore(); };
const FROG = { ...UC.FROGMAN('dive') };

window.SHOTS = [
  // 3.00 office desk at night: the laptop spits 1s and 0s that drift across to a laser box with a puzzled face; it tilts its 'head'; '?'
  { plate: 'office', cam: { z: [1.28, 1.4], x: [1280, 1300], y: [880, 900] }, bed: [['office_loop', .12], ['hum_loop', .06]], light: { dir: -1, key: 'rgba(180,210,255,.14)' },
    init: S => { const tCl = at(S, 'clever'), tCo = at(S, 'computer'), tOn = at(S, 'ones'), tHo = at(S, 'how'), tLi = at(S, 'light?'), LX = 860, LY = 1150, RX = 1640, RY = 1062;
      S.D.live = [(c, lt) => { motes(c, lt, 18, 300, 2000, 300, 800, '200,220,255', .2); }];
      S.D.front = [(c, lt) => { // desk in the foreground
          const g = c.createLinearGradient(0, 1150, 0, 1440); g.addColorStop(0, '#6a4a32'); g.addColorStop(1, '#2a1a10'); c.fillStyle = g; c.strokeStyle = INK; c.lineWidth = 5; rr(c, 380, 1150, 1800, 60, 10); c.fill(); c.stroke(); c.fillStyle = '#3a2618'; c.fillRect(420, 1210, 1720, 240);
          WN.laptop(c, LX, LY, 1.05, (cc, w, h) => { cc.fillStyle = '#0a1a10'; cc.fillRect(0, 0, w, h); for (let r2 = 0; r2 < 7; r2++) { let s = ''; for (let k = 0; k < 14; k++) s += ((Math.floor(lt * 6) + r2 * 7 + k * 3) % 5 < 2) ? '1' : '0'; txt(cc, s, w / 2, 20 + r2 * 26, 24, '#5aff8a', 'center', 'Oswald'); } });
          WN.shadow(c, RX, 1150, 150, .4); laserFace(c, RX, RY, 1.05, lt > tHo ? Math.sin(lt * 2.2) * .12 - .08 : 0, lt, lt > tHo);
          // floating digits laptop -> laser
          if (lt > tCo - .2) for (let k = 0; k < 18; k++) { const p = ((lt - tCo + .2) * .35 + k / 18) % 1; if (lt - tCo + .2 < k / 18 / .35) continue; const x = LX + 40 + (RX - 120 - LX - 40) * p, y = LY - 260 - Math.sin(p * Math.PI) * 220 + Math.sin(lt * 3 + k) * 14;
            c.save(); c.globalAlpha = Math.min(1, p * 6) * (1 - Math.max(0, (p - .85) / .15)); txt(c, k % 3 ? '1' : '0', x, y, 54, k % 2 ? '#5aff8a' : '#ffffff', 'center', 'Anton'); c.restore(); }
          if (lt > tLi - .2) { const a = pop(lt, tLi - .2, .5); c.save(); c.translate(RX - 40, RY - 190); c.scale(a, a); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill(); c.stroke(); txt(c, '?', 0, 4, 80, '#e2342e', 'center', 'Anton'); c.restore(); } }];
      S.D.over = [(c, lt) => topc(c, '1s AND 0s → LIGHT?', lt, tOn - .1), (c, lt) => ntag(c, 'THE CLEVER BIT', 360, 250, lt, tCl, { px: 34, rot: -.04, until: tHo })];
      S.D.sfx = [[tCl, 'pop', .25], [tCo, 'typing', .3], [tOn, 'tick', .25], [tOn + .4, 'tick', .25], [tHo, 'creak', .2], [tLi - .2, 'pop', .35]]; } },

  // 3.01 cable-ship deck at night: a sailor works a signal lamp, flashes = 1, dark = 0; then an inset: the laser stays on, a shutter (modulator) dims it 100% / 90%
  { plate: 'ship_deck', cam: { z: [1.2, 1.3], x: [1040, 1120], y: [900, 920] }, bed: [['ocean_loop', .2], ['wind_loop', .12]], light: { dir: 1, key: 'rgba(160,180,255,.12)', amb: 'rgba(20,30,80,.3)' },
    init: S => { const tSi = at(S, 'signal'), tOn = at(S, 'on,'), tOne = at(S, 'one,'), tZe = at(S, 'zero.'), tEx = at(S, 'Except'), tSh = at(S, 'shutter'), tMo = at(S, 'modulator,'), tDi = at(S, 'dims'), LX = 1240, LY = 930;
      const BITS = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1], bit = lt => BITS[Math.floor(Math.max(0, lt - tSi) / .45) % BITS.length];
      const lvl = lt => (Math.floor(lt / .45) % 3 === 1) ? .9 : 1;
      S.D.live = [(c, lt) => { c.save(); c.fillStyle = 'rgba(6,12,40,.62)'; c.fillRect(0, 0, 2560, 1440); for (let k = 0; k < 60; k++) { c.fillStyle = `rgba(255,255,255,${.3 + .3 * Math.sin(lt * 2 + k)})`; c.fillRect((k * 173) % 2560, (k * 61) % 560, 3, 3); } c.restore();
          // lamp on a deck pedestal
          c.fillStyle = '#4a4e58'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, LX - 14, LY + 40, 28, 1250 - LY - 40, 4); c.fill(); c.stroke(); rr(c, LX - 50, 1236, 100, 16, 4); c.fill(); c.stroke();
          const on = lt > tSi - .3 && bit(lt); if (on) { c.save(); c.globalCompositeOperation = 'screen'; const g = c.createLinearGradient(LX + 80, 0, LX + 1300, 0); g.addColorStop(0, 'rgba(255,245,200,.8)'); g.addColorStop(1, 'rgba(255,245,200,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(LX + 70, LY - 40); c.lineTo(LX + 1300, LY - 220); c.lineTo(LX + 1300, LY + 160); c.lineTo(LX + 70, LY + 40); c.closePath(); c.fill(); c.restore(); TW.glow(c, LX + 60, LY, 220, '255,245,200', .8); }
          c.fillStyle = '#2a2e36'; rr(c, LX - 80, LY - 60, 150, 120, 14); c.fill(); c.stroke(); c.fillStyle = on ? '#fff8d8' : '#3a3e46'; c.beginPath(); c.arc(LX + 70, LY, 52, -Math.PI / 2, Math.PI / 2); c.fill(); c.stroke();
          // shutter slats
          c.strokeStyle = '#1a1a1e'; c.lineWidth = 6; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(LX + 74, LY + k * 20 - (on ? 2 : 9)); c.lineTo(LX + 118, LY + k * 20 + (on ? -2 : 9)); c.stroke(); }
          // handle the sailor holds
          c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(LX - 80, LY + 10); c.lineTo(LX - 130, LY + (on ? 40 : 10)); c.stroke(); }];
      S.D.figs = [{ x: 960, y: 1258, s: 1.5, ...UC.SAILOR(), facing: 1, mood: 'happy', arms: () => ({ shR: 55, elR: -20 }), anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; o.pose = 'work'; } }];
      S.D.over = [(c, lt) => topc(c, 'ON = 1 · OFF = 0', lt, tOn - .2),
        (c, lt) => { if (lt < tSi) return; const n = Math.min(BITS.length, Math.floor((lt - tSi) / .45) + 1), a = 1 - K.seg(lt, tEx - .4, tEx); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(8,16,28,.8)'; rr(c, 1180, 220, 660, 100, 16); c.fill(); for (let k = 0; k < n; k++) txt(c, String(BITS[k]), 1220 + k * 52, 272, 60, BITS[k] ? GOLD : '#6a7080', 'center', 'Anton'); c.restore(); },
        (c, lt) => { const a = K.seg(lt, tEx - .2, tEx + .3); if (a <= 0) return; const s = E.back(a); c.save(); c.translate(1500, 480); c.scale(s, s); c.translate(-1500, -480); panel(c, 1140, 250, 720, 460, 1);
          const sh = lt > tSh ? lvl(lt) : 1; UC.laser(c, 1300, 420, .55, sh * (lt > tSh ? 1 : 1)); c.save(); c.beginPath(); c.rect(1140, 250, 720, 460); c.clip(); c.restore();
          // meter
          c.fillStyle = '#1a1e26'; rr(c, 1200, 540, 600, 60, 12); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); c.fillStyle = sh < 1 ? '#ffb04a' : '#4ae060'; rr(c, 1206, 546, 588 * sh, 48, 9); c.fill(); txt(c, Math.round(sh * 100) + '%', 1500, 571, 40, '#ffffff', 'center', 'Anton');
          txt(c, sh < 1 ? '0' : '1', 1790, 420, 70, sh < 1 ? '#ffb04a' : GOLD, 'center', 'Anton'); txt(c, 'NEVER OFF', 1500, 650, 34, '#bfe8ff', 'center', 'Oswald'); c.restore(); },
        (c, lt) => ntag(c, 'MODULATOR', 1440, 790, lt, tMo, { px: 34 })];
      const clicks = []; for (let t = tSi; t < tEx - .2; t += .45) clicks.push([t, 'tick', .25]);
      S.D.sfx = [...clicks, [tEx - .2, 'whoosh', .3], [tSh, 'creak', .25], [tMo, 'pop', .3], [tDi, 'tick', .3], [tDi + .45, 'tick', .3]]; } },

  // 3.02 chart: a brightness dial with four notches 00 01 10 11 clicks round; the lamp beside it glows at four levels; bits per flash counter jumps 1 -> 2 (x2)
  { plate: 'chart', cam: { z: [1.0, 1.08], x: [1280, 1240], y: [720, 700] }, bed: [['hum_loop', .1], ['drone', .05]], light: { dir: -1 },
    init: S => { const tFo = at(S, 'four'), tTw = at(S, 'two'), tFl = at(S, 'flash'), tBi = at(S, 'bits'), tDo = at(S, 'Double'), tSa = at(S, 'same'), DX = 720, DY = 520, R = 250;
      const notch = lt => lt < tFo ? 0 : Math.min(3, Math.floor((lt - tFo) / .7)) + (lt > tFl ? Math.floor((lt - tFl) / .8) : 0), N = lt => notch(lt) % 4;
      const LBL = ['00', '01', '10', '11'], ANG = [-2.4, -1.6, -.8, 0];
      S.D.over = [(c, lt) => { motes(c, lt, 24, 0, SW, 0, 860, '150,200,255', .25); const k = 1 + .04 * Math.sin(lt * .5);
          c.save(); c.translate(DX, DY); c.scale(k, k); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(10, 14, R, 0, 7); c.fill(); const g = c.createRadialGradient(-60, -60, 20, 0, 0, R); g.addColorStop(0, '#5a6270'); g.addColorStop(1, '#22262e'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
          for (let i = 0; i < 4; i++) { const a = ANG[i], on = N(lt) === i && lt > tFo - .1; c.strokeStyle = on ? GOLD : '#c8ccd4'; c.lineWidth = 10; c.beginPath(); c.moveTo(Math.cos(a) * R * .78, Math.sin(a) * R * .78); c.lineTo(Math.cos(a) * R * .95, Math.sin(a) * R * .95); c.stroke(); txt(c, LBL[i], Math.cos(a) * R * 1.22, Math.sin(a) * R * 1.22, 52, on ? GOLD : '#ffffff', 'center', 'Anton'); }
          const tgt = lt < tFo - .1 ? -2.4 : ANG[N(lt)]; c.rotate(tgt + Math.sin(lt * 30) * .01 * (lt > tFo ? 1 : 0)); c.fillStyle = '#e2342e'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -18); c.lineTo(R * .72, 0); c.lineTo(0, 18); c.closePath(); c.fill(); c.stroke(); c.rotate(-tgt); c.fillStyle = '#1a1a1e'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.stroke(); c.restore();
          // lamp at the current brightness
          const br = lt < tFo - .1 ? 1 : [.25, .5, .75, 1][N(lt)]; TW.glow(c, 1440, 380, 260, '255,240,180', .8 * br); c.fillStyle = `rgba(255,${200 + 50 * br},${120 + 100 * br},1)`; c.beginPath(); c.arc(1440, 380, 90, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); txt(c, Math.round(br * 100) + '%', 1440, 380, 44, INK, 'center', 'Anton');
          // bits per flash
          if (lt > tBi - .4) { c.fillStyle = 'rgba(8,16,28,.85)'; rr(c, 1180, 560, 520, 220, 18); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); txt(c, 'BITS PER FLASH', 1440, 600, 34, '#bfe8ff', 'center', 'Oswald'); JD.counter(c, 1440, 700, 110, 1 + E.io(K.seg(lt, tBi - .2, tBi + .4))); } },
        (c, lt) => topc(c, '4 LEVELS = 2x DATA', lt, tFo - .2), (c, lt) => { const a = pop(lt, tDo, .5); if (a <= 0) return; c.save(); c.translate(1440, 830); c.scale(a, a); c.rotate(-.06); txt(c, '×2 DATA', 0, 0, 72, GOLD, 'center', 'Anton'); c.restore(); },
        (c, lt) => ntag(c, 'SAME CABLE', 720, 860, lt, tSa, { px: 34 })];
      const cl = []; for (let i = 0; i < 4; i++) cl.push([tFo + i * .7, 'tick', .4]); for (let i = 0; i < 4; i++) cl.push([tFl + i * .8 + .02, 'tick', .3]);
      S.D.sfx = [...cl, [tBi - .2, 'coins', .3], [tDo, 'swell', .3], [tDo + .1, 'pop', .35], [tSa, 'pop', .25]]; } },

  // 3.03 lab whiteboard, tight on the left: a light-wave ribbon slides (phase), then twists (polarisation); a sunglasses lens slides over and one wobble vanishes; tech points
  { plate: 'lab_wb', cam: { z: [1.12, 1.2], x: [1240, 1280], y: [740, 740] }, bed: [['hum_loop', .12], ['office_loop', .05]], light: { dir: 1, key: 'rgba(255,230,200,.14)' },
    init: S => { const tTi = at(S, 'timing'), tPh = at(S, 'phase.'), tAn = at(S, 'angle'), tPo = at(S, 'polarisation,'), tSu = at(S, 'sunglasses'), tUs = at(S, 'use.');
      const ph = lt => lt < tTi ? 0 : .25 * Math.sin((lt - tTi) * 2.2) * (1 - K.seg(lt, tAn - .4, tAn)), rot = lt => ease(lt, tPo - 1, 0, 1, 1.4), lens = lt => E.out(K.seg(lt, tSu - .4, tSu + .4));
      S.D.live = [(c, lt) => { const X0 = 640, X1 = 1880, Y = 470; UC.wave(c, X0, X1, Y, 120, lt, { phase: ph(lt), rot: rot(lt), len: 240, w: 8 });
          if (lt > tTi) { c.save(); c.globalAlpha = .45 * (1 - K.seg(lt, tAn - .4, tAn)); UC.wave(c, X0, X1, Y, 120, lt, { phase: 0, len: 240, w: 4, col: '#8ab4d8' }); c.restore(); }
          // sunglasses lens: the twisted (vertical) wobble is blocked inside it
          const u = lens(lt); if (u > 0) { const lx = 2200 - 820 * u; c.save(); c.beginPath(); c.ellipse(lx, Y, 210, 190, 0, 0, 7); c.fillStyle = 'rgba(20,24,34,.92)'; c.fill(); c.strokeStyle = INK; c.lineWidth = 10; c.stroke(); c.clip(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.setLineDash([8, 8]); c.lineWidth = 2; c.beginPath(); c.moveTo(lx - 210, Y); c.lineTo(lx + 210, Y); c.stroke(); c.setLineDash([]);
            c.strokeStyle = '#ffde3a'; c.lineWidth = 7; c.beginPath(); for (let x = lx - 210; x <= lx + 210; x += 4) { const v = Math.sin((x - X0) / 240 * 6.283 - lt * 4) * 40; x === lx - 210 ? c.moveTo(x, Y + v) : c.lineTo(x, Y + v); } c.stroke(); c.restore();
            c.save(); c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.moveTo(lx - 210, Y - 60); c.quadraticCurveTo(lx - 260, Y - 90, lx - 320, Y - 80); c.stroke(); c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(lx - 70, Y - 90, 60, 24, -.4, 0, 7); c.fill(); c.restore(); } }];
      S.D.figs = [{ x: 2030, y: 1330, s: 1.45, ...UC.TECH(1), facing: -1, mood: 'happy', walk: { x0: 2800, x1: 2030, t0: .2, dur: 1.6 }, anim: (o, lt) => { if (o.pose === 'walk') return; o.lean = Math.sin(lt * 1.3) * 2; o.pose = lt > tSu ? 'cheer' : lt > tTi ? 'point' : 'present'; if (lt > tSu) o.mood = 'smug'; } }];
      S.D.over = [(c, lt) => topc(c, 'PHASE · POLARISATION', lt, tPh - .3), (c, lt) => ntag(c, 'PHASE = TIMING', 420, 250, lt, tPh, { px: 34, until: tPo - .2 }), (c, lt) => ntag(c, 'POLARISATION = WOBBLE ANGLE', 560, 250, lt, tPo, { px: 32, until: tUs + .6 }),
        (c, lt) => ntag(c, 'POLARISED SUNGLASSES', 1250, 820, lt, tSu + .2, { px: 32, bg: '#3a3e46', col: '#fff' })];
      S.D.sfx = [[.2, 'footsteps', .25], [tTi, 'whoosh_soft', .3], [tPh, 'pop', .3], [tAn, 'whoosh', .25], [tPo, 'pop', .3], [tSu - .4, 'whoosh', .35], [tSu + .1, 'hit', .25], [tUs, 'chime', .25]]; } },

  // 3.04 blurred server hall: one fibre carries more and more colours; below, colour lanes stream data blocks; trick chips stack up: = SILLY NUMBERS
  { draw: (c, lt, u) => { c.save(); const k = 1 + .05 * u; c.translate(960, 540); c.scale(k, k); c.translate(-960, -540); backdrop('serverhall', .32, 8)(c); c.restore(); }, bed: [['hum_loop', .14], ['drone', .06]],
    init: S => { const tDo = at(S, 'dozens'), tCo = at(S, 'colours'), tSt = at(S, 'strand'), tCh = at(S, 'channel.'), tSk = at(S, 'Stack'), tSi = at(S, 'silly.'), COLS = ['#ff3a3a', '#ffa020', '#f0f040', '#40e060', '#30b0ff', '#a060ff'];
      const nCol = lt => lt < tDo - .3 ? 1 : Math.min(6, 1 + Math.floor((lt - tDo + .3) / .35));
      S.D.over = [(c, lt, u) => { motes(c, lt, 20, 0, SW, 0, 860, '150,220,255', .2); const dx = -60 * u; c.save(); c.translate(dx, 0); UC.fibre(c, 120, 1900, 330, 250, lt, { colours: nCol(lt), speed: .3 }); c.restore();
          // lanes
          const n = nCol(lt); for (let i = 0; i < 6; i++) { const y = 520 + i * 52, a = K.seg(lt, tCh - .6 + i * .12, tCh - .3 + i * .12); if (a <= 0 || i >= n) continue; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, 120, y - 20, 1500, 40, 10); c.fill();
            for (let b = 0; b < 12; b++) { const x = 120 + ((lt * (160 + i * 23) + b * 130) % 1500); c.fillStyle = COLS[i]; rr(c, x, y - 13, 70, 26, 6); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); } c.restore(); txt(c, 'CH ' + (i + 1), 1680, y, 30, COLS[i], 'left', 'Anton'); } },
        (c, lt) => topc(c, 'DOZENS OF COLOURS', lt, tDo - .2),
        (c, lt) => { const T = ['4 LEVELS', '× PHASE', '× POLARISATION', '× COLOURS']; for (let i = 0; i < 4; i++) ntag(c, T[i], 260 + i * 330 + (i > 1 ? 60 * (i - 1) : 0), 230, lt, tSk + i * .3, { px: 30, rot: (i % 2 ? .03 : -.03) }); },
        (c, lt) => { if (lt < tSi - .1) return; JD.stamp(c, 1450, 330, .7, 'SILLY NUMBERS', K.seg(lt, tSi - .1, tSi + .4)); }];
      const ch = []; for (let i = 0; i < 5; i++) ch.push([tDo - .3 + (i + 1) * .35, 'chime', .25]);
      S.D.sfx = [...ch, [tCh - .6, 'whoosh_soft', .3], [tSk, 'pop', .3], [tSk + .3, 'pop', .3], [tSk + .6, 'pop', .3], [tSk + .9, 'pop', .3], [tSi, 'stamp', .45]]; } },

  // 3.05 control room: the centre monitor shows the satellite swarm twinkling; bar race 450 Tbps vs ~200 Tbps; the frogman (standing by the racks) drops his jaw
  { plate: 'control_room', cam: { z: [1.15, 1.25], x: [1300, 1360], y: [780, 800] }, bed: [['hum_loop', .14], ['office_loop', .06]], light: { dir: -1, key: 'rgba(170,220,255,.16)' },
    init: S => { const tAd = at(S, 'Add'), tSl = at(S, 'Starlink'), tEl = at(S, 'eleven'), tFo = at(S, 'four'), tSi = at(S, 'single'), tCa = at(S, 'carry'), tCo = at(S, 'couple'), tOn = at(S, 'One'), tHa = at(S, 'half');
      S.D.live = [(c, lt) => { c.save(); c.beginPath(); c.rect(900, 180, 760, 420); c.clip(); c.fillStyle = '#040812'; c.fillRect(900, 180, 760, 420); TW.glow(c, 1280, 760, 420, '60,140,255', .5);
          c.fillStyle = '#1a4a8a'; c.beginPath(); c.arc(1280, 900, 420, 0, 7); c.fill(); const n = Math.floor(160 * K.seg(lt, tAd - .3, tEl + .5)); for (let k = 0; k < n; k++) { const a = (k * 2.399) % 6.283, r = 470 + (k * 37) % 90, x = 1280 + Math.cos(a + lt * .05) * r, y = 900 + Math.sin(a + lt * .05) * r * .9; c.fillStyle = `rgba(255,255,255,${.5 + .5 * Math.sin(lt * 5 + k)})`; c.fillRect(x - 2, y - 2, 4, 4); }
          txt(c, '~11,000 SATELLITES', 1280, 230, 34, '#bfe8ff', 'center', 'Oswald'); c.restore(); for (const [x, y] of [[540, 390], [2020, 390]]) TW.glow(c, x, y, 260, '80,160,255', .12); }];
      S.D.figs = [{ x: 2080, y: 1262, s: 1.48, ...FROG, facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; o.pose = lt > tHa ? 'shrug' : lt > tCa ? 'think' : 'stand'; if (lt > tOn) o.mood = 'shocked'; } }];
      S.D.over = [(c, lt) => { const a = K.seg(lt, tFo - .4, tFo); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(8,16,28,.86)'; rr(c, 60, 560, 1180, 290, 18); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); c.restore();
          const t1 = K.seg(lt, tFo - .3, tFo + 1.4), t2 = K.seg(lt, tCo - .3, tCo + 1.2); UC.ladder(c, 80, 590, [{ label: 'ALL SATELLITES', v: 450, col: '#a8c8ff' }, { label: 'ONE CABLE', v: 200, col: GOLD }], K.seg(lt, tFo - .3, tCo + 1.2), { w: 1120, rowH: 120 });
          if (t1 > .5) JD.counter(c, 1110, 634, 46, 450 * E.io(t1), '0'); if (t2 > .4) txt(c, '~200 TBPS', 1110, 754, 40, GOLD, 'center', 'Anton'); },
        (c, lt) => ntag(c, '450 TBPS (ESTIMATE)', 400, 240, lt, tFo + .6, { px: 30, bg: '#a8c8ff', until: tSi }),
        (c, lt) => topc(c, '1 CABLE ≈ HALF OF STARLINK', lt, tOn - .2)];
      const tw = []; for (let i = 0; i < 6; i++) tw.push([tAd - .2 + i * .3, 'tick', .15]);
      S.D.sfx = [...tw, [tSl, 'chime', .25], [tFo - .3, 'riser', .3], [tCo - .3, 'whoosh', .3], [tOn, 'swell', .3], [tHa, 'pop', .35]]; } },

  // 3.06 back on the seabed, close: the frogman squats with the bolt-cutters on the cable; SNIP, light sprays from both cut ends; SNIPS counter flips 0 -> 1
  { plate: 'seabed', cam: { z: [1.45, 1.7], x: [1300, 1320], y: [1000, 1040] }, bed: [['ocean_loop', .3], ['tension', .1]], light: { dir: 1, key: 'rgba(160,240,230,.16)' },
    init: S => { const tSa = at(S, 'Satellites'), tRe = at(S, 'remote'), tNo = at(S, 'nothing'), tCa = at(S, 'cable.'), tWh = at(S, 'Which'), tCu = at(S, 'cut'), CY = 1200, X = 1000;
      const snip = tCu + .25, close = lt => lt < snip - .6 ? .9 : lt < snip ? .9 * (1 - E.io(K.seg(lt, snip - .6, snip))) : 0;
      S.D.live = [(c, lt) => { UC.fish(c, 2300 - ((lt * 70) % 2800), 640, .7, lt, 8); UC.bubbles(c, X - 60, CY - 520, lt, 6);
          UC.cable(c, -100, CY, 2700, CY, lt * .3, { w: 14, sag: 0, cut: E.out(K.seg(lt, snip, snip + .5)) });
          if (lt > snip) { c.save(); c.globalCompositeOperation = 'lighter'; for (const sg of [-1, 1]) for (let k = 0; k < 14; k++) { const p = ((lt - snip) * .9 + k / 14) % 1, x = 1280 + sg * (60 + p * 220 * (1 + k % 3 * .3)), y = CY - p * 140 * (k % 4 + 1) * .4 + p * p * 60; c.fillStyle = ['rgba(255,90,90,', 'rgba(255,220,120,', 'rgba(140,220,255,'][k % 3] + (1 - p) + ')'; c.beginPath(); c.arc(x, y, 6 * (1 - p) + 2, 0, 7); c.fill(); } c.restore(); TW.glow(c, 1280, CY, 200, '255,200,180', .5 * (1 - K.seg(lt, snip + 2, snip + 4))); } }];
      S.D.figs = [{ x: X, y: CY + 6, s: 1.5, ...FROG, facing: 1, mood: 'smug', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; o.pose = lt > snip + .5 ? 'cheer' : lt > tWh - .6 ? 'squat' : 'stand'; Object.assign(o, lt > tWh - .6 && lt < snip + .5 ? { arms: () => ({ shL: 70, elL: -10, shR: 70, elR: -10 }) } : { arms: () => ({}) }); if (lt > snip + .5) o.mood = 'happy'; } }];
      S.D.front = [(c, lt) => { const u = E.out(K.seg(lt, tWh - .8, tWh)); if (u <= 0 || lt > snip + .5) return; c.save(); c.globalAlpha = Math.min(1, u * 2) * (1 - K.seg(lt, snip + .3, snip + .5)); UC.cutters(c, 1180, CY - 120 - (1 - u) * 60, .42, close(lt), .55); c.restore(); spark(c, 1280, CY, lt, snip, 140); }];
      S.D.over = [(c, lt) => { UC.snow(c, lt, 60); UC.godrays(c, lt, .4); },
        (c, lt) => ntag(c, 'SATELLITES: GREAT FOR REMOTE PLACES', 1300, 330, lt, tRe - .3, { px: 30, bg: '#a8c8ff', until: tNo }), (c, lt) => ntag(c, 'BULK DATA: CABLE WINS', 1300, 330, lt, tNo, { px: 32, until: tWh }),
        (c, lt) => { const a = pop(lt, snip, .5); if (a <= 0) return; c.save(); c.translate(960, 300); c.scale(a, a); c.rotate(-.08); txt(c, 'SNIP!', 0, 0, 170, '#ff5a50', 'center', 'Anton'); c.restore(); },
        (c, lt) => { const a = K.seg(lt, tWh - 1.2, tWh - .6); if (a > 0) UC.snipHUD(c, K.seg(lt, snip + .3, snip + 1.1), lt, { a }); }];
      S.D.sfx = [[tSa, 'whoosh_soft', .25], [tRe, 'pop', .25], [tNo, 'pop', .25], [tWh - .8, 'whoosh', .3], [snip - .3, 'tension', .2], [snip, 'scrape', .5], [snip + .02, 'hit', .5], [snip + .1, 'pop', .45], [snip + .2, 'swell', .3], [snip + .5, 'chime', .3], [snip + .9, 'thud', .45]]; } },
];

// QA fix v2: slideshow flag (camera still too long) -> every shot gets at least a gentle push-in + drift.
for (const S of window.SHOTS) { const m = S.cam; if (!m) continue; const dz = m.z[1] - m.z[0], dx = m.x[1] - m.x[0];
  if (Math.abs(dz) < .12) m.z = (dz < 0 && m.z[0] - .14 >= 1.02) ? [m.z[0], m.z[0] - .14] : [m.z[0], m.z[0] + .14];
  if (Math.abs(dx) < 60) m.x = [m.x[0], m.x[0] + (dx < 0 ? -70 : 70)]; }
