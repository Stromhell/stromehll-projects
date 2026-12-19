// v3 (review 19 Dec): directed by system/animation-director (shot cards in director_v3/DIRECTION_script7_v3.md)
// Script 7 scene cues v2 (review 18 Dec: mini-scenes per VO line, stable camera, no bounce). Paths like '8.0.0.1' are the storyboard frame's element tree (child index of .W, net at 0).
// Every cue is a film time taken from the voice-over word times: h.at('word', nth, offset).
(function () {
  const F = window.FILM, sc = F.scene;
  const seq = (n, f) => { for (let k = 0; k < n; k++) f(k); };

  sc('f01', h => { const neo = h.t0 + .3, amz = h.at('amazon', 0, -.1), tg = h.at('tiger', 0, -.1), ch = h.at('choosing'), ai = h.at('ai'), dv = h.at('developer'), now = h.at('now'), inf = h.at('infrastructure'), so = h.at('so');
    // v3 (director card 01): open close on Neo4j inside a field of cards, pan to Amazon Neptune, slow pull out as TigerGraph rises and both link to it; then the camera drops to the headline and the cards become dim clutter behind the text
    const net = MINI.net(h, {x: -260, y: -160, w: 2440, hh: 1400, n: 46, seed: 7, gap: 150, hubs: [[425, 444], [1486, 445], [961, 337]], hubT: [0, 0, tg], org: [961, 337], t0: 0, grow: .1, links: [[0, 2, tg + .45], [1, 2, tg + .65]], flow: now + .2, pr: 7, avoid: [[230, 600, 1690, 820], [241, 339, 609, 549], [1256, 344, 1717, 547], [771, 226, 1152, 448]], op: .26});
    const cl = h.mini(0, 0, 1920, 1080, '', {back: true, cls: 'bgc'}); cl.style.transformStyle = 'preserve-3d';
    const CP = [[80, 470, -420, 14], [-150, 250, -620, -20], [300, 90, -700, 24], [640, 560, -520, -12], [60, 760, -560, 18], [420, 820, -640, -22], [760, 40, -760, 10], [1130, 620, -520, 16], [1280, 80, -700, -18], [1620, 190, -600, 22], [1850, 470, -440, -14], [2090, 300, -660, 20], [1560, 800, -620, -10], [1930, 760, -560, 14], [960, 860, -700, 0], [-260, 620, -700, 12], [2180, 600, -720, -16], [1100, -90, -820, 8]];
    CP.forEach(([x, y, z, ry], k) => { const c = h.c(1 + (k % 7)).cloneNode(true); c.className = 'o'; c.style.cssText = `position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%) translate3d(0,0,${z}px) rotateX(8deg) rotateY(${ry}deg);opacity:.5`; cl.appendChild(c); });
    seq(7, k => { h.stay(h.c(k + 1)); h.c(k + 1).style.filter = 'none'; }); h.stay(h.c(11)); h.stay(h.c(12)); h.stay(h.c(8));
    [[9, amz, 160], [10, tg, 0]].forEach(([p, t, x]) => { h.inn(h.c(p), t - (x ? .9 : .2), {x, y: x ? 20 : 90, z: -260, s: .86, d: 1.1, e: 'power3.out'}); h.sfx(t, 'pop'); });
    // cards and the field fall back behind the text when the headline starts
    const back = [8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7].map(p => h.c(p)); back.forEach(c => { c.classList.add('an'); F.TL.fromTo(c, {'--fy': '0px', opacity: 1}, {'--fy': '255px', opacity: .2, duration: 1.5, ease: 'power2.inOut', immediateRender: false}, ch - .45); });
    [net, cl].forEach(m => F.TL.fromTo(m, {y: 0, opacity: 1}, {y: 255, opacity: .5, duration: 1.5, ease: 'power2.inOut', immediateRender: false}, ch - .45));
    h.inn(h.c(14), ch - .25, {y: 20, z: 0, s: 1}); const ws = h.kin(h.c(13), [ch, ch + .54, ch + .82, ch + 1.44, ai], {d: .42, y: 26}); h.emph(ws[ws.length - 1], ai + .05, '#ff8a3c'); h.sfx(ch, 'sweep', .6); h.sfx(ai, 'confirm', .7);
    const p1 = h.mini(560, 846, 800, 70, '<div class="pill2">A developer\'s call</div>'), p2 = h.mini(460, 846, 1000, 70, '<div class="pill2 or">An AI infrastructure decision</div>');
    MINI.show(p1, dv - .15, .4); MINI.hide(p1, now + .1, .3); h.sfx(dv, 'tick');
    // the AI card: unmask left to right, then one glow pulse
    MINI.show(p2, inf - .35, .2); const pp = p2.firstChild; F.TL.fromTo(pp, {clipPath: 'inset(-60px 100% -60px -60px)'}, {clipPath: 'inset(-60px -60px -60px -60px)', duration: .8, ease: 'power3.out'}, inf - .35); F.TL.fromTo(pp, {scale: 1, filter: 'brightness(1)'}, {scale: 1.07, filter: 'brightness(1.25)', duration: .35, ease: 'power2.out', yoyo: true, repeat: 1, immediateRender: false}, inf + .55); h.sfx(inf - .2, 'confirm', .8);
    const A2 = h.at('ai', 1) > so ? h.at('ai', 1) : so + 5.5, p3 = h.mini(360, 846, 1200, 70, '<div class="pill2">What should enterprises evaluate?</div>'), ch2 = h.mini(360, 944, 1200, 80, '<div class="row" style="top:0"><div class="vch">AI workloads</div><div class="vch">ML workloads</div></div>');
    MINI.hide(p2, so - .2, .3); MINI.show(p3, so + .15, .4); h.sfx(so + .15, 'tick'); ch2._t0 = A2; [...ch2.querySelectorAll('.vch')].forEach((c, k) => { h.pop(c, A2 - .05 + k * .75, {s: .7}); h.sfx(A2 + k * .75, 'pop', .6); });
    const TXT = [h.box(190, 690, 1730, 792), h.c(14), p2], TX2 = TXT.concat([h.box(600, 944, 1320, 1024)]);
    h.fr(0, [h.c(8)], .34, 0, 0, {max: 1.7, dr: 0}); h.fr(amz - .55, [h.c(8)], .42, 0, 0, {max: 1.7, nh: 1, dr: 0}); h.fr(amz + 1, [h.c(9)], .5, 0, 0, {max: 1.5, nh: 1, dr: 0}); h.fr(tg + 1.45, [h.c(8), h.c(9), h.c(10)], .8, 0, 0, {nh: 1, dr: 0});
    h.fr(ch + 1.35, TXT, .8, 0, 0, {nh: 1}); h.fr(inf + .9, TXT, .86, 0, 0, {dy: 24}); h.fr(so + 1.6, TX2, .84); h.fr(h.E, TX2, .8); });

  sc('f02', h => { const st = h.at('start'), wl = h.at('workload'), nt = h.at('not'), br = h.at('brand'), bf = h.at('before'), sl = h.at('shortlist'), an = h.at('anyone'), fi = h.at('find'), th = h.at('these'), qs = h.at('questions');
    MINI.net(h, {x: -200, y: -120, w: 2320, hh: 1320, n: 40, seed: 19, gap: 160, hubs: [], hubT: [], org: [960, 500], t0: h.t0 - .6, grow: 1.6, flow: h.t0 + .3, avoid: [[300, 240, 1620, 780]], op: .26, pr: 6});
    seq(5, k => { h.inn(h.c(k + 1), h.t0 - .3 + k * .07, {z: -500, y: 0, s: .8, d: 1.2}); F.TL.to(h.c(k + 1), {opacity: .22, duration: .6}, nt + .25); h.c(k + 1)._rest = .22; });
    h.kin(h.c(7), [st, st + .4, wl], {d: .42}); h.kin(h.c(8), [nt, nt + .2, br], {d: .42}); h.wipe(h.c(6), br + .15, {d: .8}); h.sfx(br + .15, 'sweep'); h.sfx(st, 'tick');
    // v3 (director card 02): a second slate for "Before you shortlist anyone, find the answers to these questions"
    const s2 = h.mini(260, 262, 1400, 510, '<div class="hl2 l1" style="top:0">Before you shortlist anyone,</div><div class="row" style="top:128px"><div class="vch">Vendor A</div><div class="vch">Vendor B</div><div class="vch">Vendor C</div></div><div class="hl2 l2" style="top:282px">find the answers to <b>these questions</b></div><div class="row" style="top:420px">' + [1, 2, 3, 4, 5].map(n => `<div class="qd">${n}</div>`).join('') + '</div>');
    s2._t0 = bf - .3; h.kin(s2.querySelector('.l1'), [bf, bf + .24, sl, an], {d: .42}); [...s2.querySelectorAll('.vch')].forEach((c, k) => { h.pop(c, sl + .1 + k * .16, {s: .7}); h.sfx(sl + .1 + k * .16, 'tick', .6); F.TL.to(c, {opacity: .45, duration: .5}, fi - .1); });
    h.kin(s2.querySelector('.l2'), [fi, fi + .13, h.at('answers'), h.at('to'), th, qs], {d: .42}); [...s2.querySelectorAll('.qd')].forEach((c, k) => { h.pop(c, th + .1 + k * .14, {s: .3}); h.sfx(th + .1 + k * .14, 'pop', .6); });
    h.fr(h.A, [h.c(6), h.c(7), h.c(8)], .62); h.act(bf + .3, [s2], .8, {lead: .8, out: .35}); h.fr(th + 1.1, [s2], .78, 0, 0, {nh: 1}); h.fr(h.E, [s2], .76); });

  sc('f03', h => { const T = [h.at('how', 0, -.1), h.at('how', 1, -.1), h.at('will', 1, -.1), h.at('who', 0, -.1), h.at('security', 0, -.6)], C = [1, 2, 3, 4, 5].map(k => h.c(k));
    // v3 (director card 03): each question card appears alone and the camera pushes to it; its explainer then slides in on the left while the camera eases out to the pair
    const PW = 610 * 1.18, PH = 372 * 1.18, GAP = 90, pos = k => { const b = BOXOF(C[k]); return [b[0] - GAP - PW, (b[1] + b[3]) / 2 - PH / 2]; }, p0 = pos(0);
    const pn = MINI.questions(h, [p0[0], p0[1], 610, 372, 1.18], T.map(t => t + .8), null); MINI.show(pn, T[0] + .8, .45); pn.classList.add('an'); F.TL.fromTo(pn, {'--tx': '70px'}, {'--tx': '0px', duration: .7, ease: 'power3.out'}, T[0] + .8);
    T.forEach((t, k) => { const c = C[k]; h.inn(c, t, {y: 70, z: -140, s: .9, d: .85, e: 'power3.out'}); h.pop(c.querySelector('.disc'), t + .3); h.sfx(t + .15, 'pop'); h.sfx(t + .85, 'tick', .6); });
    T.forEach((t, k) => { const c = C[k], p = pos(k), nx = T[k + 1] ?? t + 3;
      if (k) F.TL.set(pn, {left: p[0], top: p[1]}, t + .35);
      h.act(t + .2, [c], .5, {max: 1.55}); h.act(Math.min(t + 1.5, nx - .75), [pn, c], .88, {frame: [h.box(p[0], p[1], p[0] + PW, p[1] + PH), c], nh: 1}); });
    const rc = Math.min(T[4] + 2.45, h.E - .2); h.words(h.c(6), rc - .1, rc + .7); h.act(rc, C.concat([h.c(6)]), .88, {lead: .5, out: .35}); h.fr(h.E + .3, C.concat([h.c(6)]), .86); });

  sc('f04', h => { const pf = h.at('start'), ev = h.at('every'), mo = h.at('most', 1), si = h.at('simple'), sm = h.at('small'), scr = h.c(1), bars = [...h.c('1.0.1').children], b = BOXOF(scr), W = b[2] - b[0];
    // v3 (director card 04): the question alone, then the benchmark screen with a left-to-right pan as the bars grow, pull out on the stamp, lookup card centred under the screen
    const q = h.mini(260, 300, 1400, 470, '<div class="hl2" style="top:0;font-size:92px">Which capabilities</div><div class="hl2" style="top:112px;font-size:92px"><b>matter most?</b></div><div class="row" style="top:262px"><div class="vch">Analytics</div><div class="vch">AI workloads</div></div><div class="row" style="top:392px"><div class="vch or">Start with performance</div></div>', {cls: 'lt'}); q._t0 = h.t0;
    [...q.querySelectorAll('.vch')].forEach((c, k) => { const t = [h.at('analytics'), h.at('ai'), pf][k]; h.pop(c, t - .05, {s: .7}); h.sfx(t, 'tick', .6); });
    h.kin(q.children[0], [h.at('which'), h.at('capabilities')], {d: .42}); h.kin(q.children[1], [h.at('matter'), h.at('most')], {d: .42});
    h.inn(scr, ev - .55, {x: 0, y: 70, z: -320, s: .9, d: 1.1}); h.sfx(ev - .4, 'pop');
    h.fade(h.c('1.0.0.0'), ev - .2); const bd = Math.min(.32, (mo - ev - 1.2) / bars.length); bars.forEach((x, k) => { x._a = 1; x.style.transformOrigin = '50% 100%'; h.fromTo(x, {scaleY: 0}, {scaleY: 1, duration: .7, ease: 'power3.out'}, ev + .1 + k * bd); h.sfx(ev + .1 + k * bd, 'tick', .6); });
    h.pop(h.c('1.0.0.1'), h.at('fast', 0, -.1)); h.sfx(h.at('fast'), 'confirm', .5);
    h.fromTo(h.c(2), {opacity: 0, '--sc': 1.8, '--tz': '200px'}, {opacity: 1, '--sc': 1, '--tz': '0px', duration: .34, ease: 'power3.in'}, mo - .1); h.c(2).classList.add('an'); h.c(2)._t0 = mo - .1; h.sfx(mo + .22, 'thump');
    h.c(5)._a = 1; h.c(5).style.opacity = 0; h.c(3)._a = 1; h.c(3).style.opacity = 0;
    const lk = [b[0] + W / 2 - 240, b[3] + 60, 480, 160], sd0 = MINI.small(h, lk, si - .1, sm); sd0.style.transformOrigin = '50% 0'; sd0.style.scale = 1.5; sd0._box = [lk[0] - 120, lk[1], lk[0] + 600, lk[1] + 240];
    const rc = Math.min(sm + .55, h.E - .9); h.inn(h.c(6), rc - .2, {y: 20, z: 0, s: 1, f: 0}); h.words(h.c(4), rc - .1, rc + .7);
    h.fr(h.A, [h.box(480, 300, 1440, 770)], .62); h.act(ev - .1, [scr], .8, {lead: .95, frame: [h.box(b[0], b[1], b[0] + W * .9, b[3])]}); h.fr(mo - .5, [h.box(b[0] + W * .1, b[1], b[2], b[3])], .8, 0, 0, {nh: 1});
    h.act(mo + .75, [scr, h.c(2)], .8); h.act(si + .45, [scr, h.c(2), sd0], .86); h.act(rc, [scr, h.c(2), sd0, h.c(4), h.c(6)], .88); h.fr(h.E + .3, [scr, h.c(2), sd0, h.c(4), h.c(6)], .86); });

  sc('f05', h => { const be = h.at('benchmark'), key = h.at('key'), mo = h.at('most'), one = h.at('one'), qu = h.at('question'), T5 = h.at('five'), T10 = h.at('10') > h.t0 + 2 ? h.at('10') : h.at('ten'), T15 = h.at('15') > h.t0 + 2 ? h.at('15') : h.at('fifteen'), ac = h.at('across'), c0 = mo - .5;
    // v3 (director card 05): three phases with one subject each: your queries (depth panel), the chart with its headline, then chart plus hop chain while the steps are counted; wide recap at the end
    h.words(h.c(3), key - .1, h.at('depth') + .2); const pan = h.c(1), svg = h.c('1.0.0'), ps = [...svg.querySelectorAll('path')], cs = [...svg.querySelectorAll('circle')], tx = [...svg.querySelectorAll('text')];
    h.inn(pan, key - .55, {x: 0, y: 60, z: -300, s: .9, d: 1.1}); h.sfx(key - .35, 'pop');
    tx.forEach((t, k) => h.fade(t, key + .3 + k * .06)); [...svg.querySelectorAll('line')].forEach((l, k) => h.fade(l, key + .1 + k * .03, .4));
    h.draw(ps[2], mo, 2.6, 'power1.inOut'); h.fade(ps[0], mo + 1.2, 1.6); cs.slice(2, 6).forEach((c, k) => h.fade(c, mo + .1 + k * .8, .3)); h.sfx(mo, 'line');
    h.draw(ps[3], qu, 2.4, 'power1.inOut'); h.draw(ps[4], qu, 2.4, 'power1.inOut'); h.fade(ps[1], qu + 1, 1.5); cs.slice(6).forEach((c, k) => h.fade(c, qu + .1 + k * .75, .3)); h.sfx(qu, 'line');
    h.fade(cs[0], T15 + .1, .4); h.fade(cs[1], T15 + .25, .5);
    h.c(2)._a = 1; h.c(2)._t0 = c0; const kids = [...h.c('2.0.1').children], disc = kids.filter(e => e.classList.contains('disc')), lab = kids.filter(e => !e.classList.contains('disc'));
    const hopT = n => n <= 2 ? c0 + .5 + (one + .9 - c0 - .5) * n / 2 : n <= 5 ? one + .9 + (T5 - one - .9) * (n - 2) / 3 : n <= 10 ? T5 + (T10 - T5) * (n - 5) / 5 : T10 + (T15 - T10) * (n - 10) / 5;
    h.wipe(h.c('2.0.0'), c0 + .3, {d: T15 - c0, e: 'none'});
    disc.forEach((d0, n) => { h.pop(d0, n ? hopT(n) - .12 : c0 + .1, {s: .1, d: .4}); h.sfx(n ? hopT(n) : c0 + .1, [2, 5, 10, 15].includes(n) ? 'confirm' : 'tick', [2, 5, 10, 15].includes(n) ? .7 : .45); });
    h.pop(lab[0], c0 + .2); [2, 5, 10, 15].forEach((n, k) => h.pop(lab[k + 1], hopT(n)));
    const dp = MINI.depth(h, [30, 262, 460, 610], be - .1, h.at('actually'), T5, T10, T15, h.at('billions')); dp._t0 = be - .1;
    const U = [h.c(1), h.c(2)], ALL = [dp, h.c(1), h.c(2), h.c(3)];
    h.fr(h.A, [dp], .6, 0, 0, {max: 1.25}); h.act(key + .15, [h.c(3), h.c(1)], .78); h.act(mo - .1, U, .76, {dx: 50}); h.fr(T15 + .4, U, .82, 0, 0, {nh: 1, dx: 50}); h.act(ac + 1.3, ALL, .88); h.fr(h.E + .3, ALL, .86); });

  sc('f06', h => { const T = [h.at('hundreds', 0, -.3), h.at('data', 0, -.3), h.at('latency', 0, -.3)], END = [.74, .55, .9], MK = [MINI.users, MINI.live, MINI.latency], G = [1, 2, 3].map(k => h.c(k)), ms = [];
    // v3 (director card 06): headline on the voice; each gauge takes the centre alone, its explainer card appears under it (same width, same glass stroke, clear gap), the pair is read, then it steps aside for the next
    h.kin(h.c(4), [h.at('then'), h.at('add'), h.at('real'), h.at('conditions')], {d: .42});
    T.forEach((t, k) => { const c = G[k], gt = c.querySelector('.gt'), svg = c.querySelector('.gt > svg'), ps = [...svg.querySelectorAll('path')], arc = ps[3], nd = svg.querySelector('circle'), b = BOXOF(c), nx = T[k + 1] ?? h.at('not', 0, .2);
      h.inn(c, t, {y: 70, z: -200, s: .9, d: .9, e: 'power3.out'}); h.sfx(t + .1, 'pop');
      arc._a = 1; const o = {v: 0}; F.TL.fromTo(o, {v: 0}, {v: END[k], duration: 1.4, ease: 'power3.out', onUpdate: () => { arc.style.strokeDasharray = `${(458 * o.v).toFixed(1)} 2000`; const a = Math.PI * (1 - o.v); nd.setAttribute('cx', (170 - 146 * Math.cos(Math.PI - a)).toFixed(1)); nd.setAttribute('cy', (170 - 146 * Math.sin(a)).toFixed(1)); }}, t + .5); h.sfx(t + .55, 'sweep', .7);
      h.fade(ps[1], t + 1.1, .5); });
    T.forEach((t, k) => { const c = G[k], gt = c.querySelector('.gt'), b = BOXOF(c), nx = T[k + 1] ?? h.at('not', 0, .2), gw = parseFloat(gt.style.width) || 440, gh = parseFloat(gt.style.height) || 400;
      const tm = Math.min(t + 1.05, nx - 1.5), m = MK[k](h, [b[0], b[3] + 46, 456, 196, 1], tm, h.t1), sc0 = gw / 456; c.appendChild(m); m.style.left = '0px'; m.style.top = (gh + 46) + 'px'; m.style.transformOrigin = '0 0'; m.style.scale = sc0; m._keep = 1;
      const mb = h.box(b[0], b[3] + 30, b[2], b[3] + 30 + (b[2] - b[0]) * 196 / 456 * 1.3); ms.push(mb);
      h.act(t + .2, [c], .56, {max: 1.5}); h.fr(Math.min(tm + .75, nx - .7), [c, mb], .8, 0, 0, {nh: 1}); });
    const rc = Math.min(h.at('not', 0, .9), h.E - .3), ALL = G.concat(ms, [h.c(4)]);
    h.fr(h.A, [h.c(4)], .5); h.act(rc, G.concat([h.c(4)]), .88, {frame: ALL}); h.fr(h.E + .3, ALL, .86); });

  // the checklist returns at the end of every chapter: panel arrives, the camera pushes to the line as it gets its tick, then eases back out
  const check = (id, n, tw, hw) => sc(id, h => { const tk = h.at(tw[0], tw[1] || 0, tw[2] || 0), pan = h.c(1), rows = [...pan.firstChild.children].slice(1), row = rows[n - 1], hs = hw ? h.at(hw[0], hw[1] || 0) : h.t0 + .3;
    h.inn(pan, h.t0 - .3, {x: 0, y: 70, z: -360, s: .9, d: 1.2}); h.fade(h.c(2), h.t0 + .1, 1); h.sfx(h.t0 - .2, 'pop');
    h.pop(h.c(3), hs - .1, {s: .6}); h.words(h.c(4), hs, Math.max(hs + 1.2, tk - .2));
    const tick = (r, t) => { const d = r.querySelector('.disc'), sp = r.querySelector('span:not(.disc span)'); r._a = 1; const bg = r.style.background, bs = r.style.boxShadow; h.fromTo(r, {background: 'rgba(67,164,220,0)', boxShadow: '0 0 0 2px rgba(143,211,255,0),0 0 50px rgba(67,164,220,0)'}, {background: bg || 'rgba(67,164,220,.20)', boxShadow: bs || '0 0 0 2px #8fd3ff,0 0 50px rgba(67,164,220,.6)', duration: .45}, t - .1); h.pop(d, t, {s: 0, d: .6, e: 'power3.out'}); const p = d.querySelector('path'); if (p) h.draw(p, t + .15, .4); h.wipe(sp, t + .05, {d: .6}); h.sfx(t, 'confirm'); };
    tick(row, tk);
    if (id === 'f19') { rows.slice(0, 4).forEach((r, k) => tick(r, h.t0 + .5 + k * .42)); const r5 = rows[4]; F.TL.fromTo(r5, {'--sc': 1}, {'--sc': 1.05, duration: .5, ease: 'power2.out', yoyo: true, repeat: 1}, tk + .3); r5.classList.add('an'); }
    const ALL = [h.c(1), h.c(3), h.c(4)]; h.fr(h.A, ALL, .74); h.fr(tk + .6, ALL, .86); h.fr(h.E, ALL, .8); });
  check('f07', 1, ['purpose', 0, -.1]); check('f11', 2, ['database', 0, .25], ['that']); check('f15', 3, ['explain', 0, -.1]); check('f19', 5, ['own', 0, -.1], ['because']);

  sc('f08', h => { const td = h.at('today'), of = h.at('offer'), dz = h.at('does'), R = [1, 2, 3, 4, 5].map(k => h.c(k));
    h.inn(h.c(7), h.t0 - .1, {y: 20, z: 0, s: 1, f: 0}); h.words(h.c(6), h.at('what'), h.at('traditional'));
    seq(5, k => { const c = h.c(k + 1); h.inn(c, td - .35 + k * .14, {x: 0, y: 60, z: -300, s: .9, d: 1}); h.sfx(td - .25 + k * .14, 'tick', .7); h.pop(c.querySelector('.pill'), of + k * .26, {s: 0}); h.sfx(of + k * .26, 'confirm', .5); });
    h.c(8)._a = 1; h.c(8)._t0 = dz - .1; h.pop(h.c('8.0'), dz - .1, {s: .6}); h.sfx(dz, 'alert');
    h.fr(h.A, [h.c(6), h.c(7)], .6); h.act(td + .1, R, .8); h.fr(dz - .5, R, .86, 0, 0, {nh: 1}); h.act(dz + .9, R.concat([h.c(8)]), .86); const rc = h.E - .9; h.act(rc, R.concat([h.c(6), h.c(7), h.c(8)]), .88); h.fr(h.E + .3, R.concat([h.c(6), h.c(7), h.c(8)]), .86); });

  sc('f09', h => { const ve = h.at('vectors'), gr = h.at('graph'), tg = h.at('together'), on = h.at('one'), co = h.at('combine'), mu = h.at('multi'), up = h.at('update'), dots = [...h.c('1.0').children];
    h.words(h.c(9), up + .7, up + 1.6);
    h.c(1)._a = 1; h.c(1)._t0 = ve - .2; h.c(4)._t0 = gr - .15; h.c(6)._t0 = tg - .3; h.c(10)._t0 = on - .1; dots.forEach((d0, k) => h.pop(d0, ve - .2 + (k * 7 % 40) * .02, {s: 0, d: .4})); h.inn(h.c(2), ve - .25, {y: 20, z: 0, s: 1, f: 0}); h.inn(h.c(3), ve + .85, {y: 20, z: 0, s: 1, f: 0}); h.sfx(ve, 'tick'); h.sfx(ve + .85, 'confirm', .6);
    const g = h.c('4.0'); h.c(4)._a = 1; h.draw(g.querySelector('path'), gr - .1, 1); [...g.querySelectorAll('circle')].forEach((c, k) => h.fade(c, gr - .15 + k * .17, .25)); h.inn(h.c(5), gr - .2, {y: 20, z: 0, s: 1, f: 0}); h.sfx(gr, 'line');
    const st = [...h.c(6).querySelectorAll('path')]; h.c(6)._a = 1; h.flow(st[0], tg - .3); h.flow(st[1], tg - .15); h.flow(st[2], on + .2);
    h.inn(h.c(7), tg - .5, {y: 60, z: -500, s: .5, d: 1.2, f: 6}); h.sfx(tg - .3, 'pop');
    const card = h.c(8), sv = h.c('8.0.2'); h.inn(card, on, {x: -300, y: 0, z: -200, s: .7, d: 1.1, f: 4}); h.sfx(on + .2, 'sweep');
    [...sv.querySelectorAll('line')].forEach((l, k) => h.draw(l, k ? mu + (k - 1) * .16 : co, .5)); const cc = [...sv.querySelectorAll('circle')], tt = [...sv.querySelectorAll('text')]; cc.forEach((c, k) => h.fade(c, k < 2 ? co - .15 + k * .5 : mu + .3 + (k - 2) * .16, .25)); tt.forEach((t, k) => h.fade(t, k < 4 ? co + k * .14 : mu + .4 + (k - 4) * .14, .3)); h.sfx(mu + .3, 'confirm', .7);
    h.c(10)._a = 1; h.pop(h.c('10.0.0'), on - .1); h.pop(h.c('10.0.1'), up - .1); h.pop(h.c('10.0.2'), h.at('together', 1, -.1));
    // v2: the query point in the vector space pulls its nearest neighbours; a pulse walks the graph path
    { const b0 = BOXOF(h.c(1)), cx = (b0[0] + b0[2]) / 2, cy = (b0[1] + b0[3]) / 2, D = dots.map(d0 => { const b = BOXOF(d0); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; }).sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy)).slice(1, 7);
      const m = h.mini(b0[0], b0[1], b0[2] - b0[0], b0[3] - b0[1], `<svg width="${b0[2] - b0[0]}" height="${b0[3] - b0[1]}">${D.map(p => `<line x1="${cx - b0[0]}" y1="${cy - b0[1]}" x2="${p[0] - b0[0]}" y2="${p[1] - b0[1]}" stroke="#ff7a1f" stroke-width="3"/>`).join('')}<circle cx="${cx - b0[0]}" cy="${cy - b0[1]}" r="14" fill="none" stroke="#ff7a1f" stroke-width="4"/><circle cx="${cx - b0[0]}" cy="${cy - b0[1]}" r="6" fill="#fff"/></svg>`);
      [...m.querySelectorAll('line')].forEach((l, k) => MINI.draw(l, ve + .25 + k * .08, .35)); MINI.grow(m.querySelectorAll('circle')[0], ve + .05, .4); MINI.grow(m.querySelectorAll('circle')[1], ve + .05, .4); m.style.opacity = 0; MINI.show(m, ve, .2);
      const gp = h.c('4.0').querySelector('path'), gs = gp.ownerSVGElement, L = gp.getTotalLength(), dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('r', 9); dot.setAttribute('fill', '#fff'); dot.style.filter = 'drop-shadow(0 0 8px #ff7a1f)'; gs.appendChild(dot);
      h.live(T => { const u = (T - gr - .4) / 1.8; if (u < 0 || T > h.t1) { dot.style.opacity = 0; return; } const p = gp.getPointAtLength(L * (u % 1)); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); dot.style.opacity = Math.min(1, (u % 1) * 8, (1 - u % 1) * 8); }); }
    const V = [h.c(1), h.c(2), h.c(3)], GR = [h.c(4), h.c(5)], ALL9 = V.concat(GR, [h.c(6), h.c(7), h.c(8), h.c(9), h.c(10)]);
    const F9 = V.concat(GR, [h.c(7), h.c(8), h.c(9), h.c(10)]); h.fr(h.A, V, .5, 0, 0, {max: 1.45}); h.act(ve + .2, V, .6, {max: 1.45}); h.act(gr + .5, V.concat(GR), .84, {max: 1.5}); h.act(tg + .5, V.concat(GR, [h.c(6), h.c(7)]), .86, {frame: V.concat(GR, [h.c(7)]), max: 1.4}); h.act(co + .3, [h.c(6), h.c(7), h.c(8)], .86, {frame: [h.c(7), h.c(8)]}); h.act(up + .9, ALL9, .86, {frame: F9}); h.fr(h.E + .3, F9, .84); });

  sc('f10', h => { const cn = h.at('connected'), o2 = h.at('or', 1), pl = h.at('pile'), g = h.c('3.0'), ls = [...g.querySelectorAll('line')], nd = [...g.children].slice(1);
    h.words(h.c(6), h.t0 + .25, cn - .2); h.c(3)._a = 1; h.c(3)._t0 = cn - .3; h.c(1)._t0 = pl - .5;
    nd.forEach((n, k) => { h.pop(n, cn - .3 + (k < 2 ? k * .45 : .9 + (k - 2) * .2), {s: 0}); h.sfx(cn - .3 + (k < 2 ? k * .45 : .9 + (k - 2) * .2), 'tick', .7); }); ls.forEach((l, k) => h.draw(l, cn - .1 + (k ? .55 + (k - 1) * .2 : 0), .5));
    h.inn(h.c(4), cn + 1, {y: 24, z: 0, s: 1, f: 0}); h.pop(h.c(5), o2 - .1);
    h.c(1)._a = 1; [...h.c('1.0').children].forEach((p, k) => { p.classList.add('an'); h.fromTo(p, {opacity: 0, '--ty': '-420px', '--rt': (k % 2 ? 40 : -40) + 'deg'}, {opacity: 1, '--ty': '0px', '--rt': '0deg', duration: .75, ease: 'power2.out'}, pl - .5 + k * .09); }); h.sfx(pl - .2, 'thump', .7); h.shake(pl + .2, 6); h.inn(h.c(2), pl + .3, {y: 24, z: 0, s: 1, f: 0});
    nd.forEach(n => { if (n.firstElementChild) n.firstElementChild.style.scale = '1.4'; });
    const ALL = [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(6)];
    h.fr(h.A, [h.c(6)], .6); h.act(cn + .2, [h.c(3), h.c(4)], .84); h.act(pl + .1, [h.c(1), h.c(2)], .7, {max: 1.4, sx: 150}); const b1 = BOXOF(h.c(1)), FA = ALL.concat([h.box(b1[0] - 170, b1[1] - 40, b1[2], b1[3] + 40)]); h.act(pl + 1.6, ALL, .84, {frame: FA}); h.fr(h.E + .3, FA, .82); });

  sc('f12', h => { const B = [h.at('banking'), h.at('healthcare'), h.at('government')], so = h.at('someone'), wh = h.at('why'), scr = h.c(1), q = h.c('1.0.2'), cur = h.c('1.0.3');
    h.c(3)._a = 1; B.forEach((t, k) => { h.pop(h.c('3.0.' + k), t - .12); h.sfx(t, 'tick'); });
    h.inn(scr, so - .9, {x: 0, y: 70, z: -320, s: .9, d: 1.1}); h.sfx(so - .7, 'pop');
    h.pop(h.c('1.0.1.2'), so - .1, {s: 0}); h.sfx(so, 'alert'); h.shake(so + .05, 5);
    q._a = 1; h.fromTo(q, {clipPath: 'inset(0% 100% 0% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'steps(30)'}, wh - .2); h.sfx(wh - .2, 'type');
    cur._a = 1; h.live(t => { cur.style.opacity = t > wh - .3 && Math.sin(t * 7) > 0 ? 1 : 0; });
    h.inn(h.c(4), Math.min(h.at('decision') + .5, h.E - .6) - .3, {y: 20, z: 0, s: 1, f: 0}); h.words(h.c(2), Math.min(h.at('decision') + .5, h.E - .6) - .2, Math.min(h.at('decision') + .5, h.E - .6) + .6);
    const rw = h.mini(44, 433, 740, 160, '<div class="rows"><div><b>Alert</b>A-1187 · Rule v3.2</div><div><b>Status</b>Account flagged</div><div><b>Reason</b><span style="color:#ec6408">not shown</span></div></div>'); h.c('1.0').appendChild(rw); if (getComputedStyle(h.c('1.0')).position === 'static') h.c('1.0').style.position = 'relative'; [...rw.firstChild.children].forEach((r, k) => { h.fromTo(r, {opacity: 0, x: -24}, {opacity: 1, x: 0, duration: .45, ease: 'power2.out'}, so + .35 + k * .3); h.sfx(so + .35 + k * .3, 'tick', .5); });
    h.fr(h.A, [h.c(3)], .56, 0, 0, {max: 1.7}); h.act(so - .3, [h.c(1)], .76); h.fr(wh + .9, [h.c(1)], .84, 0, 0, {nh: 1}); const rc = Math.min(h.at('decision') + .5, h.E - .6); h.act(rc, [h.c(1), h.c(2), h.c(3), h.c(4)], .88); h.fr(h.E + .3, [h.c(1), h.c(2), h.c(3), h.c(4)], .86); });

  sc('f13', h => { const T = [h.at('whether', 0, -.1), h.at('dei', 0, -.1), h.at('path', 0, -.2), h.at('which', 0, -.1), h.at('which', 1, -.1), h.at('when', 0, -.1)], svg = h.c('1.0'), ln = [...svg.querySelectorAll('line')], pad = [...svg.querySelectorAll('ellipse')], N = [1, 2, 3, 4, 5, 6].map(k => h.c('1.' + k));
    { const rc0 = Math.min(T[5] + 1.5, h.E - .5); h.words(h.c(3), rc0 - .2, rc0 + .7); } h.c(2)._a = 1; h.c(2)._t0 = h.at('check', 0, -.1); h.pop(h.c('2.0'), h.at('check', 0, -.1), {s: .7}); h.c(1)._a = 1;
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('r', 13); dot.setAttribute('fill', '#fff'); dot.style.filter = 'drop-shadow(0 0 10px #ff7a1f) drop-shadow(0 0 22px #ff7a1f)'; svg.appendChild(dot); const seg = [];
    T.forEach((t, k) => { h.fade(pad[k], t - .2, .4); h.inn(N[k], t, {y: 0, z: 0, s: .6, d: .6, e: 'power3.out'}); h.sfx(t + .1, k === 5 ? 'alert' : 'pop', k === 5 ? 1 : .8);
      if (k) { const a = T[k - 1] + .35, d = Math.max(.4, t - T[k - 1] - .3), l = ln[k * 2 - 1]; h.draw(ln[k * 2 - 2], a, d, 'power1.inOut'); h.draw(l, a, d, 'power1.inOut'); seg.push([a, d, +l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')]); h.sfx(a, 'travel', .5); }
      if (k) h.fr(t + .45, N.slice(0, k + 1), .8, 0, 0, {max: 1.45, nh: 1}); });
    h.act(T[0] + .4, [h.c(1)], .6, {frame: [N[0]], max: 1.45});
    h.live(T0 => { const s0 = seg.find(g => T0 >= g[0] && T0 <= g[0] + g[1] + .25); if (!s0) { dot.style.opacity = 0; return; } const u = Math.min(1, (T0 - s0[0]) / s0[1]), e = u * u * (3 - 2 * u); dot.setAttribute('cx', s0[2] + (s0[4] - s0[2]) * e); dot.setAttribute('cy', s0[3] + (s0[5] - s0[3]) * e); dot.style.opacity = 1; });
    h.fr(h.A - .2, [N[0]], .5, 0, 0, {max: 1.45}); const rc = Math.min(T[5] + 1.5, h.E - .5); h.act(rc, [h.c(1), h.c(2), h.c(3)], .78, {frame: N.concat([h.c(2), h.c(3)])}); h.fr(h.E + .3, N.concat([h.c(2), h.c(3)]), .76); });

  sc('f14', h => { const T = [h.at('role', 0, -.2), h.at('encryption', 0, -.2), h.at('full', 0, -.2)], MK = [MINI.access, MINI.encrypt, MINI.audit], G = [1, 2, 3].map(k => h.c(k)), ms = [];
    h.kin(h.c(4), [h.at('then'), h.at('check'), h.at('the'), h.at('basics')], {d: .42});
    T.forEach((t, k) => { const c = G[k]; h.inn(c, t, {y: 70, z: -200, s: .9, d: .9, e: 'power3.out'}); h.pop(c.querySelector('.gt > div'), t + .3, {s: .3, d: .6}); h.fade(c.querySelector('.cap'), t + .45, .4); h.sfx(t + .15, 'pop'); h.sfx(t + .45, 'confirm', .5); });
    T.forEach((t, k) => { const c = G[k], gt = c.querySelector('.gt'), b = BOXOF(c), gw = parseFloat(gt.style.width) || (b[2] - b[0]), gh = parseFloat(gt.style.height) || (b[3] - b[1]);
      const m = MK[k](h, [b[0], b[3] + 46, 389, 214, 1], t + .5), sc0 = gw / 389; c.appendChild(m); m.style.left = '0px'; m.style.top = (b[3] - b[1] + 44) + 'px'; m.style.transformOrigin = '0 0'; m.style.scale = sc0; m._keep = 1;
      const mb = h.box(b[0], b[3] + 30, b[2], b[3] + 60 + (b[2] - b[0]) * 214 / 389 * 1.5); ms.push(mb); h.act(t + .45, [c], .78, {frame: [c, mb]}); });
    const ALL = G.concat(ms, [h.c(4)]), rc = Math.min(T[2] + 2.1, h.E - .3); h.fr(h.A, [h.c(4)], .5); h.act(rc, G.concat([h.c(4)]), .88, {frame: ALL}); h.fr(h.E + .3, ALL, .86); });

  sc('f16', h => { const fi = h.t0 - .2, nt = h.at('not'), pr = h.at('production'), wk = h.at('workloads'), sc0 = h.at('scale', 0, -.25), dk = [...h.c('2.0').children], tr = [...h.c(1).querySelectorAll('path')];
    h.inn(h.c(8), h.t0 - .25, {y: 20, z: 0, s: 1, f: 0}); const ws = h.split(h.c(7)); ws.forEach((w, k) => { const t = k < 2 ? nt + k * .2 : k < 4 ? pr + (k - 2) * .22 : sc0 + (k - 4) * .12; h.fromTo(w, {opacity: 0, '--ty': '44px', filter: 'blur(0px)'}, {opacity: 1, '--ty': '0px', filter: 'blur(0px)', duration: .5, ease: 'power3.out'}, t); });
    h.c(2)._a = 1; dk.forEach((d0, k) => { d0.classList.add('an'); h.fromTo(d0, {opacity: 0, '--ty': '120px', '--tz': '-300px'}, {opacity: 1, '--ty': '0px', '--tz': '0px', duration: .8, ease: 'power3.out'}, fi + k * .1); h.sfx(fi + k * .1, 'tick', .6);
      F.TL.to(d0, {opacity: 0, '--tx': (700 + k * 130) + 'px', '--ty': (-560 - k * 60) + 'px', '--tz': '300px', '--rt': (60 + k * 20) + 'deg', duration: .75, ease: 'power2.in'}, nt + .05 + k * .06); });
    h.c(1)._a = 1; tr.forEach((p, k) => { h.fromTo(p, {opacity: 0}, {opacity: 1, duration: .25}, nt + .15 + k * .07); F.TL.to(p, {opacity: 0, duration: .6}, nt + 1 + k * .07); }); h.sfx(nt + .1, 'sweep'); h.shake(nt + .15, 6);
    [3, 4, 5].forEach((p, k) => { h.inn(h.c(p), pr - .4 + k * .17, {y: 420, z: -200, s: .8, d: 1, e: 'power3.out', f: 6}); h.sfx(pr + k * .17, 'pop'); });
    h.c(6)._a = 1; h.pop(h.c('6.0'), wk - .1, {s: .5});
    h.fr(h.A, [h.c(2)], .3, 3, 0, {dx: 130, dy: -130}); h.fr(nt - 2.2, [h.c(3), h.c(4), h.c(5)], .74, 6); h.fr(nt + .9, [h.c(3), h.c(4), h.c(5), h.c(7), h.c(8)], .9, -3); h.fr(sc0 + .9, [h.c(3), h.c(4), h.c(5), h.c(6), h.c(7), h.c(8)], .93, -4); h.fr(h.E, [h.c(3), h.c(4), h.c(5), h.c(6), h.c(7), h.c(8)], .95, 0); });

  sc('f17', h => { const T = [h.at('top', 0, -.3), h.at('jaguar', 0, -.3), h.at('zander') > h.t0 + 2 ? h.at('zander', 0, -.3) : h.at('xand', 0, -.3)], N = [h.at('50') > h.t0 + 2 ? h.at('50') : h.at('fifty'), h.at('three'), h.at('15') > h.t0 + 2 ? h.at('15') : h.at('fifteen')];
    h.words(h.c(4), h.t0 + .3, T[0]);
    const mk = [MINI.bank(h, [262, 408, 400, 172], T[0] + .5, h.at('fraud', 0, -.1)), MINI.jlr(h, [738, 418, 444, 170], T[1] + .5, N[1], h.at('45', 0, -.05)), MINI.xandr(h, [1262, 404, 400, 180], T[2] + .5, N[2])];
    mk.forEach((m, k) => { const g = h.c((k + 1) + '.0'), b = BOXOF(g); g.appendChild(m); m.style.left = (m._box[0] - b[0]) + 'px'; m.style.top = (m._box[1] - b[1]) + 'px'; if (getComputedStyle(g).position === 'static') g.style.position = 'relative'; });
    T.forEach((t, k) => { const c = h.c(k + 1); h.c((k + 1) + '.0.1').style.visibility = 'hidden'; h.inn(c, t, {y: 120, z: -300, s: .86, d: 1, e: 'power3.out'}); h.sfx(t + .15, 'pop'); const num = h.c((k + 1) + '.0.2'), sub = h.c((k + 1) + '.0.3');
      h.pop(num, N[k] - .1, {s: .7}); h.fade(sub, N[k] + .3, .5); h.sfx(N[k], 'confirm', .7); });
    h.count(h.c('1.0.2'), N[0] - .1, 0, 50, v => Math.round(v) + 'M', 1.2); h.count(h.c('3.0.2'), N[2] - .1, 0, 15, v => String(Math.round(v)), 1);
    h.c(5)._a = 1; h.pop(h.c('5.0'), N[2] + 1.2, {s: .8});
    h.c(5)._t0 = N[2] + 1.2; const ALL = [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5)]; h.fr(h.A, [h.c(4)], .56);
    T.forEach((t, k) => { h.act(t + .3, [h.c(k + 1)], .62, {max: 1.4}); h.fr(Math.min(N[k] + 1.2, (T[k + 1] ?? N[k] + 9) - .7), [h.c(k + 1)], .7, 0, 0, {nh: 1, max: 1.5}); });
    const rc = Math.min(N[2] + 2.2, h.E - .4); h.act(rc, ALL, .88); h.fr(h.E + .3, ALL, .86); });

  sc('f18', h => { const ev = h.at('every', 0, -.3), Q = [h.at('does', 0, -.1), h.at('does', 1, -.1), h.at('can', 0, -.1)];
    h.words(h.c(2), h.t0 + .3, h.at('scorecard') + .2); h.c(1)._a = 1; [...h.c('1.0').children].forEach((r, k) => h.fade(r, ev + k * .15, .6));
    [1, 2, 3].forEach((p, k) => { const c = h.c('1.' + p); c.firstChild.style.scale = '1.13'; h.inn(c, ev + k * .16, {y: 60, z: 0, s: .9, d: .8, e: 'power3.out'}); h.sfx(ev + k * .16 + .1, 'pop'); Q.forEach((t, r) => { const row = c.firstChild.children[r + 1]; row._a = 1; h.fromTo(row, {opacity: 0, x: -30}, {opacity: 1, x: 0, duration: .45, ease: 'power2.out'}, t + k * .22); F.TL.fromTo(row, {filter: 'brightness(2)'}, {filter: 'brightness(1)', duration: .9}, t + k * .22); if (!k) h.sfx(t, 'tick'); }); });
    const K = [h.c('1.1'), h.c('1.2'), h.c('1.3')]; h.fr(h.A, K.concat([h.c(2)]), .7); h.fr(Q[0] + .8, K.concat([h.c(2)]), .74); h.fr(Q[2] + 1, K.concat([h.c(2)]), .78, 0, 0, {nh: 1}); h.fr(h.E, K.concat([h.c(2)]), .74); });

  sc('f20', h => { const ma = h.at('match'), tg = h.at('tiger');
    h.inn(h.c(1), h.t0 - .3, {y: 300, z: 0, s: 1, d: 1.6, f: 0}); h.inn(h.c(2), h.t0 - .25, {y: 40, z: -500, s: .7, d: 1.4, f: 0}); h.words(h.c(3), ma, h.at('workload') + .1); h.c(4)._a = 1; h.pop(h.c('4.0'), tg + .3, {s: .5}); h.sfx(tg + .3, 'confirm');
    h.cam(h.A, 960, 500, -40, 0, 0); h.cam(tg + 1.1, 960, 520, 60, 0, 0); });
})();
