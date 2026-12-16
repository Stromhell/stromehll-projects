// MB act 5 - The New Number: 11.6 a day in 2026 (~12 with Beast Games, HIS COUNT), Beast Games: World Champions out today (16 Dec 2026),
// Jake walks out (never made it to day 30, paid, video never released, insomnia - JAKE'S ACCOUNT), the door costs everything, question + subscribe. Ends with endTitle(5).
// Plates: chart, arena, tampa_street (+ bedroom inset), sec_room, title (end card).
for (const n of ['chart', 'arena', 'tampa_street', 'bedroom', 'sec_room', 'title']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const seg = K.seg;
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const chartDress = (c, lt) => { c.fillStyle = 'rgba(6,10,30,.25)'; c.fillRect(0, 0, 2560, 1440); for (let k = 0; k < 6; k++) { const y = 200 + k * 200 + 30 * Math.sin(lt * .4 + k); c.strokeStyle = `rgba(120,170,255,${.06 + .03 * Math.sin(lt + k)})`; c.lineWidth = 3; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= 2560; x += 80) c.lineTo(x, y + 40 * Math.sin(x * .004 + lt * .6 + k)); c.stroke(); } dust(c, lt, 40, '160,200,255', 0, 2560, 0, 1440); };
const icon = (c, x, y, h, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y - h * .78, h * .2, 0, 7); c.fill(); rr(c, x - h * .22, y - h * .56, h * .44, h * .56, h * .16); c.fill(); };
// small duffel bag hanging from the hand (figure units)
const BAG = { near: cc => { cc.save(); unscale(cc); cc.strokeStyle = INK; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(-10, 0); cc.lineTo(-14, 16); cc.moveTo(10, 0); cc.lineTo(14, 16); cc.stroke(); cc.fillStyle = '#3a4a6a'; rr(cc, -30, 14, 60, 36, 12); cc.fill(); cc.stroke(); cc.fillStyle = '#2a3650'; cc.fillRect(-30, 26, 60, 5); cc.restore(); } };
const subBtn = (c, x, y, a) => { if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -200, -50, 400, 100, 20); c.fill(); c.stroke(); txt(c, '▶ SUBSCRIBE', 0, 2, 50, '#fff', 'center', 'Anton'); c.restore(); };
endTitle(5);

window.SHOTS = [
  // 5.1 chart: the 4.7 bar is dwarfed by 11.6 / DAY (2026), then ~12 with Beast Games (HIS COUNT); person icons pour in; THE COUNTER sub-line flips to TODAY: 11.6
  { plate: 'chart', cam: { z: [1.0, 1.18], x: [1220, 1380], y: [700, 740] }, bed: [['hum_loop', .07], ['tension', .04]], light: {},
    init: S => { const tNu = at(S, 'number'), tTo = at(S, 'today'), tTw = at(S, 'twenty-six'), tFo = at(S, 'four'), tEl = at(S, 'eleven'), tDa = at(S, 'day'), tCo = at(S, 'Count'), tBe = at(S, 'Beast'), tTl = at(S, 'twelve');
      S.D.live = [(c, lt) => chartDress(c, lt)];
      S.D.over = [(c, lt) => MB.card(c, 960, 150, 560, lt < tEl ? 'THE NUMBER THAT MATTERS' : '4.7 → 11.6', seg(lt, tNu - .3, tNu + .1), { px: lt < tEl ? 44 : 64 }),
        (c, lt) => MB.dateTag(c, 1500, 260, '2026 ALONE', seg(lt, tTw - .2, tTw + .2)),
        (c, lt) => { const a = seg(lt, tTo - .6, tTo - .2); if (a <= 0) return; c.save(); c.globalAlpha = a;
          MB.bars(c, 960, 520, 1, [{ label: '2022-26 AVG', value: 4.7, max: 12.5, t: tTo - .4, col: GOLD, suf: ' / DAY' }, { label: '2026', value: 11.6, max: 12.5, t: tEl - .1, col: '#ff6a5a', suf: ' / DAY' }, { label: '+ BEAST GAMES', value: 12, max: 12.5, t: tTl - .5, col: '#ff9a3a', text: '~12' }], lt);
          const dim = seg(lt, tEl, tEl + .8); if (dim > 0) { c.fillStyle = `rgba(6,8,16,${.45 * dim})`; rr(c, 520, 352, 880, 96, 10); c.fill(); } c.restore();
          // person icons pour into the 2026 bar
          c.save(); c.beginPath(); c.rect(0, 0, 1920, 336); c.clip(); for (let k = 0; k < 40; k++) { const t0 = tEl + k * .06, u = seg(lt, t0, t0 + .7); if (u <= 0 || u >= 1) continue; icon(c, 780 + (k * 97) % 560, 220 + 140 * u * u, 40, `rgba(255,${110 + (k * 13) % 80},90,.9)`); } c.restore(); },
        (c, lt) => EK.claim(c, 1210, 735, 1, 'HIS COUNT', seg(lt, tCo, tCo + .4)),
        (c, lt) => { const f = seg(lt, tEl, tEl + .35), sub = f < .5 ? 'PEOPLE INSIDE TODAY: 4.7' : 'TODAY: 11.6'; MB.counter(c, lt, 8450 + Math.max(0, lt - tEl) * 1.2, { sub, spin: .25 * seg(lt, tEl, tEl + 1) }); if (f > 0 && f < 1) TW.glow(c, 1715, 130, 160, '255,210,80', .5 * Math.sin(f * Math.PI)); }];
      S.D.sfx = [[tNu - .3, 'pop', .25], [tTo - .4, 'whoosh', .3], [tTw, 'pop', .2], [tEl - .1, 'riser', .25], [tEl + .3, 'hit', .35], [tEl + .4, 'coins_cascade', .15], [tDa, 'tick', .3], [tCo, 'pop', .25], [tTl - .5, 'whoosh', .3], [tTl, 'drum', .3]]; } },

  // 5.2 arena at night: globe of plain flags spins over the court, contestants walk in from both sides around Jimmy, card OUT NOW, date 16 DEC 2026, counter spins faster
  { plate: 'arena', cam: { z: [1.08, 1.26], x: [1280, 1330], y: [820, 790] }, bed: [['crowd_loop', .08]], light: { dir: 1, key: 'rgba(170,190,255,.18)' },
    init: S => { const tTn = at(S, 'week,'), tBe = at(S, 'Beast'), tPl = at(S, 'players'), tCn = at(S, 'country'), tCt = at(S, 'counter'), tJu = at(S, 'jumping');
      const FL = 1250, L = [1060, 895, 730, 565, 400], Rr = [1500, 1665, 1830, 1995, 2160], wd = 3.6, w0 = tPl - 2.2;
      S.D.figs = [{ x: 1280, y: FL, s: 1.0, ...MB.JIMMY(), pose: 'stand', facing: 1, mood: 'happy', anim: (o, lt) => { if (lt > tBe - .2) o.pose = 'present'; if (lt > tCt) { o.pose = 'cheer'; } } },
        ...L.map((x, k) => ({ x, y: FL, s: 1.0, ...MB.CONTESTANT(k * 2, 101 + k * 17), seed: 60 + k, pose: 'stand', mood: 'happy', walk: { x0: x - 1300, x1: x, t0: w0, dur: wd }, anim: (o, lt) => { if (lt > w0 + wd) { o.facing = 1; if (lt > tCt + k * .1) o.pose = k % 2 ? 'wave' : 'cheer'; } } })),
        ...Rr.map((x, k) => ({ x, y: FL, s: 1.0, ...MB.CONTESTANT(k * 2 + 1, 202 + k * 23), seed: 70 + k, pose: 'stand', mood: 'happy', walk: { x0: x + 1300, x1: x, t0: w0, dur: wd }, anim: (o, lt) => { if (lt > w0 + wd) { o.facing = -1; if (lt > tCt + k * .1) o.pose = k % 2 ? 'cheer' : 'wave'; } } }))];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(4,6,30,.42)'; c.fillRect(0, 0, 2560, 1440);
        c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 4; k++) { const sx = 300 + k * 650, sw = 260 * Math.sin(lt * .7 + k * 1.3); const g = c.createLinearGradient(sx, 0, sx + sw, FL); g.addColorStop(0, 'rgba(200,210,255,.18)'); g.addColorStop(1, 'rgba(200,210,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(sx - 30, 0); c.lineTo(sx + 30, 0); c.lineTo(sx + sw + 220, FL); c.lineTo(sx + sw - 220, FL); c.closePath(); c.fill(); } c.restore();
        TW.glow(c, 1280, 470, 420, '120,180,255', .25 + .05 * Math.sin(lt * 2)); MB.globe(c, 1280, 470, 165, lt * (1 + seg(lt, tCn, tCn + 1)));
        dust(c, lt, 30, '220,230,255', 0, 2560, 100, 1100); }];
      S.D.over = [(c, lt) => MB.card(c, 470, 220, 600, 'BEAST GAMES: WORLD CHAMPIONS', seg(lt, tBe - .2, tBe + .2), { px: 46, sub: 'OUT NOW · PLAYERS FROM EVERY COUNTRY' }),
        (c, lt) => MB.dateTag(c, 1460, 240, '16 DEC 2026', seg(lt, tTn - .2, tTn + .2)),
        (c, lt) => { const sp = seg(lt, tCt - .4, tJu + .2); MB.counter(c, lt, 8450 + 20 * sp + Math.max(0, lt - tCt) * 4, { sub: 'TODAY: 11.6', spin: .12 + .6 * sp }); if (sp > 0) TW.glow(c, 1715, 90, 200, '255,200,80', .25 * sp * (.6 + .4 * Math.sin(lt * 9))); }];
      S.D.sfx = [[tTn - .2, 'pop', .25], [tBe, 'swell', .3], [w0, 'footsteps', .35], [w0 + 1.5, 'footsteps', .35], [w0 + .2, 'crowd_cheer', .2], [tCn, 'whoosh', .25], [tCt, 'riser', .3], [tJu, 'hit', .35], [tJu + .1, 'crowd_cheer', .25]]; } },

  // 5.3 street: Jake pushes the door of the white room, walks out squinting with a small bag; room light clicks off; NEVER RELEASED stamp; insomnia inset (3:12). JAKE'S ACCOUNT
  { plate: 'tampa_street', cam: { z: [1.2, 1.36], x: [760, 1060], y: [840, 840] }, bed: [['birds_loop', .07], ['city_loop', .04]], light: { dir: 1, key: 'rgba(255,240,210,.18)' },
    init: S => { const tJa = at(S, 'Jake'), tTh = at(S, 'thirty'), tTa = at(S, 'tapped'), tEa = at(S, 'early'), tPa = at(S, 'paid'), tVi = at(S, 'video'), tRe = at(S, 'released'), tIn = at(S, 'insomnia'), tEv = at(S, 'ever');
      const FL = 1185, DX = 560, DS = 1.0, JS = 1.0, J1 = 1000, op = (lt) => seg(lt, tJa - .4, tJa + .4) * (1 - seg(lt, tTa + .6, tTa + 1.3)), w0 = tJa + .2, wd = 3.8, off = tTa + .4;
      const J = { x: DX, y: FL, s: JS, ...MB.JAKE(), facing: 1, mood: 'worried', hold: BAG, pose: 'stand', walk: { x0: DX, x1: J1, t0: w0, dur: wd }, anim: (o, lt) => { o.eyesClosed = lt < w0 + 2 ? .55 : .3; if (lt > w0 + wd + .3 && lt < tPa) { o.facing = -1; o.mood = 'sad'; } if (lt > tPa) { o.facing = 1; o.mood = 'neutral'; } if (lt > tIn) o.mood = 'sad'; } };
      S.D.live = [(c, lt) => { // the white room: facade with a lit window (cash on the table inside) + THE DOOR
          const on = 1 - seg(lt, off, off + .12); c.save(); c.fillStyle = '#e8eaee'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-60, 430, 760, FL - 430); c.strokeRect(-60, 430, 760, FL - 430); c.fillStyle = '#c8ccd4'; c.fillRect(-60, 430, 760, 30);
          c.fillStyle = on > .5 ? '#ffffff' : '#3a3e4a'; rr(c, 40, 560, 340, 240, 6); c.fill(); c.stroke(); if (on > .5) { MB.lightPanels(c, 210, 566, 300, 3, lt, { drop: 180, lit: on }); }
          c.fillStyle = '#8a6a4a'; c.fillRect(120, 730, 180, 14); c.fillRect(140, 744, 10, 56); c.fillRect(270, 744, 10, 56); MB.cash(c, 210, 730, .9, 10); c.restore(); if (on > .5) TW.glow(c, 210, 680, 300, '230,240,255', .35);
          MB.door(c, DX, FL, DS, { open: op(lt), t: lt, tag: 'EXIT' });
          if (lt > w0 - .1) A.figure(c, J, lt, 0, S); }];
      S.D.front = [(c, lt) => dust(c, lt, 20, '255,250,220', 300, 1800, 300, 800)];
      S.D.over = [(c, lt) => EK.claim(c, 300, 110, 1.05, "JAKE'S ACCOUNT", seg(lt, tJa - .3, tJa + .1)),
        (c, lt) => MB.card(c, 330, 230, 440, 'NEVER MADE IT TO DAY 30', seg(lt, tTh - .3, tTh + .1), { px: 36, col: '#f6eedc', sub: 'TAPPED OUT EARLY' }),
        (c, lt) => { if (lt > tIn - .4) return; MB.card(c, 960, 140, 420, 'PAID FOR HIS DAYS', seg(lt, tPa - .2, tPa + .2), { px: 40 }); },
        // film reel + NEVER RELEASED stamp
        (c, lt) => { const a = pop(lt, tVi - .2, .45) * (1 - seg(lt, tIn - .6, tIn - .2)); if (a <= 0) return; c.save(); c.translate(1500, 300); c.scale(a, a); c.rotate(lt * .8); c.fillStyle = '#2a2a32'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 130, 0, 7); c.fill(); c.stroke();
          c.fillStyle = '#5a5a66'; for (let k = 0; k < 6; k++) { const an = k * Math.PI / 3; c.beginPath(); c.arc(Math.cos(an) * 72, Math.sin(an) * 72, 32, 0, 7); c.fill(); } c.fillStyle = '#9aa0aa'; c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill(); c.restore();
          JD.stamp(c, 1500, 300, .9, 'NEVER RELEASED', seg(lt, tRe - .1, tRe + .4) * a); },
        // insomnia inset: Jake awake in a dark bedroom, clock 3:12
        (c, lt) => { const a = pop(lt, tIn - .3, .45); if (a <= 0) return; const X0 = 1080, Y0 = 110, W = 760, H = 440, sx = 360, sy = 480, sw = 1600, sc = W / sw;
          c.save(); c.translate(X0 + W / 2, Y0 + H / 2); c.scale(a, a); c.translate(-X0 - W / 2, -Y0 - H / 2); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(X0 + 10, Y0 + 12, W, H); c.beginPath(); c.rect(X0, Y0, W, H); c.save(); c.clip();
          c.translate(X0, Y0); c.scale(sc, sc); c.translate(-sx, -sy); c.drawImage(K.imgs.bedroom, 0, 0, 2560, 1440); c.fillStyle = 'rgba(8,10,40,.35)'; c.fillRect(0, 0, 2560, 1440);
          const BS = 2.1; A.figure(c, { x: 1060, y: 990 + 47.6 * BS, s: BS, ...MB.JAKE(), pose: 'sit', facing: 1, mood: 'worried', seed: 9, eyesClosed: 0 }, lt, 0, S);
          c.fillStyle = '#3a4a8a'; c.strokeStyle = INK; c.lineWidth = 8; rr(c, 560, 990, 1100, 160, 20); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(580, 1000, 1060, 20);
          c.fillStyle = '#111'; rr(c, 1700, 860, 190, 90, 10); c.fill(); c.stroke(); txt(c, (Math.sin(lt * 3) > -.6 ? '3:12' : '3 12'), 1795, 907, 64, '#ff3a2a', 'center', 'Anton'); TW.glow(c, 1795, 905, 200, '255,60,40', .35);
          c.restore(); c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(X0, Y0, W, H); c.restore(); MB.card(c, X0 + W / 2, Y0 + H + 20, 380, 'INSOMNIA EVER SINCE', seg(lt, tIn, tIn + .3), { px: 32, col: '#f6eedc' }); },
        (c, lt) => MB.counter(c, lt, 8450, { sub: 'TODAY: 11.6', alpha: lt > tIn - .5 ? 0 : .6 })];
      S.D.sfx = [[tJa - .4, 'creak', .3], [tJa, 'birds_loop', .15], [w0 + .2, 'footsteps', .35], [w0 + 1.8, 'footsteps', .35], [tTh, 'pop', .25], [off, 'tick', .45], [tTa + .9, 'door_slam', .3], [tPa, 'coins', .3], [tVi, 'scrape', .2], [tRe, 'stamp', .45], [tIn - .3, 'whoosh_soft', .3], [tIn, 'heartbeat', .3], [tEv, 'tick', .3]]; } },

  // 5.4 the white room: THE DOOR wide open to daylight (tag EVERYTHING), one chair and a cash stack; question card; comments + subscribe
  { plate: 'sec_room', cam: { z: [1.85, 1.15], x: [1640, 1280], y: [960, 820] }, bed: [['hum_loop', .08]], light: { dir: 1, key: 'rgba(255,250,240,.2)' },
    init: S => { const tDo = at(S, 'door'), tCs = at(S, 'costs'), tEv = at(S, 'everything'), tTe = at(S, 'ten'), tRo = at(S, 'room'), tHo = at(S, 'How'), tTl = at(S, 'Tell'), tCm = at(S, 'comments'), tSu = at(S, 'subscribe');
      const FL = 1300, DX = 1640, DS = 1.3, CX = 860, CS = 1.3;
      S.D.live = [(c, lt) => { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,255,255,.42)'; c.fillRect(0, 0, 2560, 1440); c.restore();
        MB.lightPanels(c, 1280, 40, 2100, 6, lt, { drop: 520 });
        // tally marks on the wall
        c.save(); c.strokeStyle = 'rgba(60,64,80,.55)'; c.lineWidth = 6; c.lineCap = 'round'; for (let g = 0; g < 4; g++) { const gx = 300 + g * 70; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(gx + k * 12, 640); c.lineTo(gx + k * 12 + 2, 700); c.stroke(); } c.beginPath(); c.moveTo(gx - 8, 690); c.lineTo(gx + 50, 650); c.stroke(); } c.restore();
        MB.door(c, DX, FL, DS, { open: .8 + .2 * seg(lt, tDo - .3, tDo + .6), tag: 'EVERYTHING', t: lt });
        if (lt > tEv - .2 && lt < tEv + 1.5) TW.glow(c, DX + 20, FL - 300, 260, '255,220,120', .4 * Math.sin(seg(lt, tEv - .2, tEv + 1.5) * Math.PI));
        TW.chair(c, CX, FL, FL - 47.6 * CS, 1, '#4a4e5a'); MB.cash(c, CX + 290, FL + 4, 1.2, 4 + 20 * seg(lt, tTe, tRo + .6)); MB.tripodCam(c, 380, FL + 10, 1.1, lt, 1);
        dust(c, lt, 30, '255,240,200', 1000, 1200, 500, 800); }];
      S.D.over = [(c, lt) => { if (lt > tTe - .2) return; MB.card(c, 470, 160, 520, 'THE DOOR IS ALWAYS OPEN', seg(lt, tDo - .3, tDo + .1), { px: 40, col: '#f6eedc' }); MB.card(c, 470, 290, 460, 'IT COSTS EVERYTHING', seg(lt, tCs - .2, tCs + .2), { px: 42, col: '#ff7a6a' }); },
        (c, lt) => MB.card(c, 560, 200, 820, lt < tHo - .1 ? '$10,000 A DAY TO STAY IN A ROOM' : '$10,000 A DAY. HOW LONG WOULD YOU LAST?', seg(lt, tTe - .2, tTe + .2), { px: 44, sub: 'YOUR ANSWER' }),
        (c, lt) => MB.card(c, 520, 400, 460, '↓ TELL US IN THE COMMENTS', seg(lt, tTl - .2, tTl + .2), { px: 34, col: '#f6eedc' }),
        (c, lt) => subBtn(c, 520, 540, E.back(seg(lt, tSu - .2, tSu + .2))),
        (c, lt) => MB.counter(c, lt, 8450 + lt * .5, { sub: 'TODAY: 11.6', alpha: .6 })];
      S.D.sfx = [[tDo, 'creak', .3], [tCs, 'pop', .25], [tEv, 'coins', .3], [tTe, 'pop', .3], [tRo, 'coins_cascade', .2], [tHo, 'hit', .3], [tTl, 'pop', .25], [tCm, 'typing', .2], [tSu, 'chime', .3]]; } },

  // 5.5 end card: clean 5 s, no VO, no subtitles, slow drift; subscribe card for Stormi Explain Everything
  { plate: 'title', cam: { z: [1.2, 1.26], x: [1300, 1260], y: [720, 710] }, bed: [['hum_loop', .05]], sub: 'off', light: {},
    init: S => { S.D.live = [(c, lt) => { for (let k = 0; k < 20; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .3 + k, .4 + .2 * Math.sin(lt * .5 + k)); }];
      S.D.over = [(c, lt) => { const a = seg(lt, .2, 1.2); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(12,12,18,.85)'; c.strokeStyle = GOLD; c.lineWidth = 4; rr(c, 610, 200, 700, 120, 12); c.fill(); c.stroke(); txt(c, 'THE MRBEAST FILES', 960, 232, 28, GOLD, 'center', 'Anton'); txt(c, 'HOW LONG WOULD YOU LAST?', 960, 282, 40, '#fff', 'center', 'Anton');
        txt(c, 'STORMI EXPLAIN EVERYTHING', 960, 470, 84, '#f2d06a', 'center', 'Anton'); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 760, 550, 400, 100, 20); c.fill(); c.stroke(); txt(c, '▶ SUBSCRIBE', 960, 602, 52, '#fff', 'center', 'Anton'); c.restore(); }]; } },
];
