// Station 10 (light): policies live in the graph as guardrails. Policy chips lock onto a rail; an agent action races at the rail, is stopped
// and bounces back; the "Blocked" card opens from the rail and gives the reason.
const T = window.TOTAL;
world('light');
const sv = svgLayer($('#cam'));   // all lines first: behind every card [L 1.3]
const rail = node(`<div style="position:absolute;left:951px;top:250px;width:18px;height:520px;border-radius:9px;background:linear-gradient(180deg,#7fcaf2,${BLUE} 50%,#1f6fa3);box-shadow:0 0 34px rgba(67,164,220,.75);transform-origin:50% 100%"></div>`);
const tG = at('guardrails') - .45;
tl.fromTo(rail, {scaleY: 0}, {scaleY: 1, duration: 1.2, ease: 'power2.inOut'}, tG - .2); cue(tG - .2, 'whoosh_s', .4);   // v2: grows up from where the policy paths meet, the camera follows it
tl.fromTo(rail, {boxShadow: '0 0 20px rgba(67,164,220,.5)'}, {boxShadow: '0 0 54px rgba(67,164,220,1)', duration: 1.1, ease: 'sine.inOut', repeat: 5, yoyo: true, immediateRender: false}, tG + .6);
const gr = gnode(960, 215, 'shield', 'Guardrail', '', {z: 5}); tl.fromTo(gr, {opacity: 0, y: -30}, {opacity: 1, y: 0, duration: .5, ease: 'back.out(1.6)'}, tG + .75); cue(tG + .8, 'lock', .6);
// policy chips fly in and connect up to the rail
const PX = [420, 780, 1140, 1500], PE = [], PC_ = [], tP = at('policies') - .2;
['rollback-001', 'access-012', 'pii-003', 'retention-007'].forEach((n, i) => { const c = gnode(PX[i], 880, 'shield', n, '', {z: 5}); c.querySelector('.t').insertAdjacentHTML('beforebegin', '<div class="sub" style="margin:0 0 1px">POLICY</div>');
  tl.fromTo(c, {opacity: 0, y: 220, rotation: (i - 1.5) * 7}, {opacity: 1, y: 0, rotation: 0, duration: .55, ease: 'back.out(1.4)'}, tP + i * .14); cue(tP + i * .14, 'pop', .5, (i - 1) * .5);
  const e = gedge(sv, `M${PX[i]},880 C${PX[i]},800 960,840 960,768`, BLUE, 3); PE.push(e); PC_.push(c); e.draw(at('graph') - .3 + i * .12, .5); e.flow(at('graph') + .5 + i * .3, T + .5, 2.1, '#fff', 4);
  tl.fromTo(c.card, {boxShadow: '0 14px 34px rgba(10,38,71,.16), 0 0 0 0 rgba(67,164,220,0)'}, {boxShadow: '0 14px 34px rgba(10,38,71,.16), 0 0 0 12px rgba(67,164,220,.3)', duration: .25, yoyo: true, repeat: 1, immediateRender: false}, at('graph') + .15 + i * .12); });
cue(at('graph') + .2, 'lock', .5);
// the agent action
const ag = gnode(330, 500, 'bolt', 'Agent action', 'delete customer data', {z: 5, icol: ORANGE, style: `border-color:${ORANGE}`});
const tA = at('agent') - .55; slideIn(ag, tA, -1, .55, 420);
const arrow = svgPath(sv, 'M330,500 L945,500', ORANGE, 5); arrow.style.filter = `drop-shadow(0 0 8px ${ORANGE})`;
const L = arrow.getTotalLength(), tH = at('refuses') - .05;
gsap.set(arrow, {attr: {'stroke-dasharray': L, 'stroke-dashoffset': L}});
tl.to(arrow, {attr: {'stroke-dashoffset': 0}, duration: .32, ease: 'power2.in'}, tH - .32); cue(tH - .32, 'whoosh_s', .5, -.3);
tl.to(arrow, {attr: {'stroke-dashoffset': L * .42}, duration: .5, ease: 'elastic.out(1,.45)'}, tH);   // bounces back
shock(952, 500, tH, ORANGE, 190); cue(tH, 'thump', .8); cue(tH + .02, 'alarm', .2);
tl.fromTo(rail, {x: 0}, {x: 9, duration: .05, repeat: 7, yoyo: true, ease: 'sine.inOut', immediateRender: false}, tH);
tl.fromTo(ag, {x: 0}, {x: -22, duration: .12, ease: 'power2.out', yoyo: true, repeat: 1, immediateRender: false}, tH + .04);
tl.to(arrow, {opacity: .55, duration: 1.2, ease: 'sine.inOut', repeat: 3, yoyo: true}, tH + .6);
// blocked, with the reason
const REASON = 'Customer records under legal hold cannot be deleted. 3 of 40 records are on hold.';
const bl = box(1040, 400, 720, `<div class="lab" style="display:flex;gap:10px;align-items:center;color:${ORANGE}">${icon('block', 22, ORANGE)} Blocked by policy · retention-007</div>
  <div style="position:relative;font-size:29px;font-weight:500;line-height:1.36;margin-top:12px"><span style="visibility:hidden">${REASON}</span><span class="ty" style="position:absolute;left:0;top:0"></span></div>`, 'lt', `padding:26px 30px;border-color:${ORANGE};box-shadow:0 24px 60px rgba(10,38,71,.18),0 0 0 6px rgba(236,100,8,.12)`, {z: 6});
gsap.set(bl, {transformOrigin: '0% 50%'}); const tB = at('act') - .35;
tl.fromTo(bl, {opacity: 0, scaleX: .1, scaleY: .6}, {opacity: 1, scaleX: 1, scaleY: 1, duration: .5, ease: 'back.out(1.3)'}, tB); cue(tB, 'pop', .6, .4);
const cb = gedge(sv, 'M969,500 L1040,500', ORANGE, 4); cb.draw(tB - .05, .25);
// v5 (client 10 Dec): retention-007 is in the graph, and its link to the blocked deletion lights up as the reason appears
const rc = PC_[3], hot = gedge(sv, 'M1500,880 C1500,800 960,840 960,768 L960,500', ORANGE, 4.5); hot.draw(tB + .15, .9); hot.flow(tB + 1.1, T + .5, 1.5, '#fff', 5);
tl.to(rc.card, {borderColor: ORANGE, boxShadow: '0 14px 34px rgba(10,38,71,.16), 0 0 0 8px rgba(236,100,8,.28)', duration: .35}, tB + .1);
tl.fromTo(rc, {scale: 1}, {scale: 1.12, duration: .22, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false}, tB + .1); cue(tB + .15, 'tink', .6, .4);
shock(1500, 880, tB + .12, ORANGE, 120);
const ty = bl.querySelector('.ty'), o = {n: 0}, tE = at('explain') - .5;
tl.fromTo(o, {n: 0}, {n: REASON.length, duration: 1.7, ease: 'none', onUpdate: () => { ty.textContent = REASON.slice(0, Math.round(o.n)); }, immediateRender: true}, tE);
[0, .3, .6, .9, 1.2, 1.5].forEach(d => cue(tE + d, 'tick', .3, .4));
const sup = words('Guardrails|with|<em>reasons</em>', 0, 66, {size: 62}); sup.querySelector('em').style.color = BLUE; wordsIn(sup, at('explain') + .1, .16);
shake(tH, 13);
// ---- v2 camera: starts close on the policy cards; as their paths rise it pulls back slowly and travels up the rail to show the guardrail
camPath([[0, 960, 850, 1.24], [at('graph') - .35, 960, 845, 1.27], [tG + 1.5, 960, 540, 1], [T, 960, 540, 1]]);
closeMove('pull');
finish();
