// Station 11 (TG blue): hub and orbit. An "Explainable decisions" shield in the middle; Reviewer, Evidence and Policy checked swing in on
// their orbits and stay in slow motion round the hub; proof chips land on their words.
const T = window.TOTAL;
world('blue');
const CX = 960, CY = 520;
const grp = node(`<div style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:${CX}px ${CY}px"></div>`);
const sv = svgLayer(grp);
[[560, 250], [800, 360]].forEach(([rx, ry], i) => { const p = svgPath(sv, `M${CX - rx},${CY} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0`, 'rgba(255,255,255,.5)', 2); p.setAttribute('stroke-dasharray', '3 12'); tl.fromTo(p, {opacity: 0}, {opacity: 1, duration: .8}, .2 + i * .2); tl.fromTo(p, {attr: {'stroke-dashoffset': 0}}, {attr: {'stroke-dashoffset': i ? 300 : -300}, duration: T + 1, ease: 'none'}, 0); });
const A0 = -14, A1 = 6; tl.fromTo(grp, {rotation: A0}, {rotation: A1, duration: T + .8, ease: 'sine.out'}, 0);
const disc = (cx, cy, s, ic, label, t, from) => {
  const e = gedge(sv, `M${CX},${CY} L${cx},${cy}`, '#ffffff', 4); e.draw(t + .15, .45); e.flow(t + .7, T + .6, 1.5, '#0a2647', 5);
  const w = W_(`<div style="position:relative;width:${s}px;height:${s}px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 12px rgba(255,255,255,.28),0 24px 50px rgba(8,40,70,.35)">${icon(ic, Math.round(s * .5), NAVY, 1.7)}</div><div style="position:absolute;left:50%;top:${s + 16}px;transform:translateX(-50%);white-space:nowrap;font-size:${s > 160 ? 40 : 34}px;font-weight:700;color:#fff;text-shadow:0 2px 14px rgba(8,40,70,.5)">${label}</div>`, cx - s / 2, cy - s / 2, {parent: grp, z: 5});
  tl.fromTo(w, {opacity: 0, x: from[0], y: from[1], scale: .4}, {opacity: 1, x: 0, y: 0, scale: 1, duration: .7, ease: 'back.out(1.3)'}, t); cue(t, 'pop', .6, (cx - CX) / 900);
  tl.fromTo(w.in, {rotation: -A0}, {rotation: -A1, duration: T + .8, ease: 'sine.out'}, 0);   // labels stay upright while the group turns
  return w; };
// hub
const hub = W_(`<div style="position:relative;width:210px;height:210px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 16px rgba(255,255,255,.3),0 0 90px rgba(255,255,255,.8)">${icon('shield', 116, NAVY, 1.6)}</div>`, CX - 105, CY - 105, {z: 8});
tl.fromTo(hub, {opacity: 0, y: -400}, {opacity: 1, y: 0, duration: .6, ease: 'bounce.out'}, .1); cue(.3, 'thump', .6);
tl.fromTo(hub.in, {scale: 1}, {scale: 1.06, duration: .9, ease: 'sine.inOut', repeat: 6, yoyo: true}, .8);
const hl = node(`<div style="position:absolute;left:0;width:1920px;top:${CY + 126}px;text-align:center;z-index:9"><span style="display:inline-block;padding:8px 28px;border-radius:40px;background:#0a2647;font-size:38px;font-weight:700;color:#fff;box-shadow:0 12px 30px rgba(8,40,70,.35)">Explainable decisions</span></div>`); rise(hl, at('decision') - .3, .45, 20);
disc(1420, 300, 140, 'user', 'Reviewer', at('reviewer') - .2, [300, -200]);
disc(440, 610, 180, 'search', 'Evidence', at('evidence') - .3, [-400, 100]);
disc(1500, 770, 160, 'doc', 'Policy checked', at('policy') - .3, [300, 260]);
[['why this decision', 250, 250, at('decision') + .1], ['which facts', 640, 850, at('evidence') + .25], ['which policy', 960, 950, at('policy') + .25], ['data source + time', 1130, 150, at('checked') - .1]].forEach(([t, x, y, tt]) => {
  const c = W_(`<div style="position:relative;display:flex;gap:8px;align-items:center;padding:10px 20px;border-radius:30px;background:#fff;color:${NAVY};font-size:24px;font-weight:600;white-space:nowrap;box-shadow:0 12px 28px rgba(8,40,70,.28)">${checkSvg(22, BLUE)} ${t}</div>`, x, y, {z: 7});
  pop(c, tt, .4); drawCheck(c, tt + .15, .25); tl.fromTo(c.in, {y: 0}, {y: -8, duration: 1.3, ease: 'sine.inOut', repeat: 3, yoyo: true}, tt + .4); });
closeMove('rise');
finish();
