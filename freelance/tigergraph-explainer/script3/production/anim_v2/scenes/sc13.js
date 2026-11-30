// Station 13 (TG blue): end card. "Regular models predict." then the TigerGraph logo with "proves.", two buttons and the address.
// It settles early and holds clean; only a soft glow keeps moving. No exit sound on the last station [L 2.2].
const T = window.TOTAL;
world('blue', {drift: false});
const g = svgLayer($('#cam'));
[gedge(g, 'M120,900 C270,900 270,800 420,800 C560,800 560,960 700,960', '#ffffff', 2.5, {dash: '2 9'}), gedge(g, 'M1300,140 C1440,140 1440,260 1580,260 C1700,260 1700,150 1820,150', '#ffffff', 2.5, {dash: '2 9'})].forEach((e, i) => { e.draw(.3 + i * .2, 1.0); tl.to([e.p, e.glow], {opacity: i => (i ? .1 : .6), duration: 1}, 1.5); });
const col = node(`<div style="position:absolute;left:0;top:0;width:1920px;height:1080px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#fff">
  <div class="l1" style="font-size:48px;font-weight:300;letter-spacing:.5px">${['Regular', 'models', 'predict.'].map(w => `<span class="wd" style="display:inline-block;margin:0 7px">${w}</span>`).join('')}</div>
  <div style="font-size:118px;font-weight:700;margin-top:26px;display:flex;align-items:flex-end;gap:34px;line-height:1"><img class="lg" src="../assets/logo_white_tight.png" style="height:170px;display:block;margin-bottom:-48px"><span class="pr" style="display:inline-block">proves.</span></div>
  <div style="margin-top:100px;display:flex;gap:30px;justify-content:center"><span class="btn o b1" style="font-size:34px;padding:18px 40px">Request a demo</span><span class="btn g b2" style="font-size:34px;padding:18px 40px;border-color:#fff">Start free</span></div>
  <div class="mono url" style="margin-top:56px;font-size:26px;font-weight:500">tigergraph.com</div></div>`);
[at('regular'), at('models'), at('predict')].forEach((t, i) => tl.fromTo(col.querySelectorAll('.wd')[i], {opacity: 0, y: 22}, {opacity: .92, y: 0, duration: .4, ease: EZO}, t - .1));
const lg = col.querySelector('.lg'), pr = col.querySelector('.pr'), tT = at('tiger') - .3;
tl.fromTo(lg, {clipPath: 'inset(0% 100% 0% 0%)', opacity: 0}, {clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: .7, ease: 'power2.inOut'}, tT); cue(tT, 'shimmer', .4);
tl.fromTo(pr, {opacity: 0, y: 40, scale: 1.15}, {opacity: 1, y: 0, scale: 1, duration: .45, ease: EZO}, at('proves') - .1); cue(at('proves') - .05, 'thump', .5);
[['.b1', 3.5], ['.b2', 3.68]].forEach(([s, t]) => tl.fromTo(col.querySelector(s), {opacity: 0, y: 44}, {opacity: 1, y: 0, duration: .5, ease: 'back.out(1.6)'}, t)); cue(3.5, 'pop', .4);
tl.fromTo(col.querySelector('.url'), {opacity: 0}, {opacity: 1, duration: .5}, 4.0);
tl.fromTo(lg, {filter: 'drop-shadow(0 0 0px rgba(255,255,255,0))'}, {filter: 'drop-shadow(0 0 22px rgba(255,255,255,.75))', duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false}, 4.4);
camPath([[0, 960, 540, 1], [T + (window.TAIL || 0), 960, 540, 1.07]], 'sine.out');   // v2: a slow, slight push on the end slate
window.CLOSED = true;
finish();
