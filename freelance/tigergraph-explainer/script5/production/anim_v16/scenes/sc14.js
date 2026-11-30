// Scene 14 (v4 end slate, storyboard v5 centred lockup): glowing TG Blue horizon, centred white logo, "Look alike vs belong
// together" beneath, centred CTA pill, tigergraph.com at the bottom. Horizon particles converge, the whole lockup settles
// 96% -> 100%, then a clean hold with only a light sweep across the CTA.
const T = window.TOTAL;
world('dark', {particles: 24, horizon: 860});
document.querySelector('.bg').style.background = 'radial-gradient(1200px 700px at 50% 110%,rgba(67,164,220,.55),transparent 60%),linear-gradient(180deg,#0A1628 0%,#0a2647 100%)';
// particles converge toward the centre axis along the horizon
for (let i = 0; i < 26; i++) {
  const side = i % 2 ? 1 : -1, x0 = 960 + side * (420 + R() * 600), y0 = 820 + R() * 90;
  const p = node(`<div class="dot" style="left:${x0}px;top:${y0}px;width:5px;height:5px;background:#bfe6ff;box-shadow:0 0 8px #43a4dc"></div>`);
  tl.fromTo(p, {x: 0, opacity: 0}, {x: (960 - x0) * .85, opacity: .9, duration: 1.6 + R() * .6, ease: 'power2.inOut'}, .1 + R() * .5);
  tl.to(p, {opacity: 0, duration: .4}, 2.0 + R() * .3);
}
// v6 carry in: the 90% ring sweeps past camera and settles as the glowing horizon arc under the brand
if (0) { const rg = chip('border-radius:50%;border:12px solid #8fd0f5;box-shadow:0 0 50px rgba(67,164,220,.8), inset 0 0 40px rgba(67,164,220,.5)');
  morph(rg, pose(960, 600, 560, 560), pose(960, 860 + 1700, 3400, 3400), .6, 1.8, 'sine.inOut');
  tl.to(rg, {borderWidth: '5px', duration: 1.6, ease: 'sine.inOut'}, .6); tl.to(rg, {opacity: 0, duration: .8, ease: 'sine.inOut'}, 1.9); }
const lock = node('<div class="w" style="left:0;top:0;width:1920px;height:1080px"></div>');
gsap.set(lock, {transformOrigin: '960px 430px', y: 70});
tl.fromTo(lock, {scale: .96}, {scale: 1, duration: 1.2, ease: 'sine.out'}, .6);
tl.to(lock, {scale: 1.03, duration: T - 1.8, ease: 'sine.inOut'}, 1.8);
// v11 logo build (Pushpam: more animation on the logo): the tiger mark spins up out of a light burst, the wordmark slides out
// from behind it, a light sweep runs across the whole lockup, then it breathes.
const LG = '../../../storyboard/build/logo_white.png';
const logo = W_(`<div style="position:relative;width:460px;height:114px">
  <div class="lr" style="position:absolute;left:6px;top:-49px;width:120px;height:120px;margin:0;border-radius:50%;border:3px solid rgba(191,230,255,.9);box-shadow:0 0 30px rgba(67,164,220,.9);opacity:0;left:6px;top:-3px"></div>
  <div class="lm" style="position:absolute;inset:0;background:url(${LG}) 0 0/460px 114px no-repeat;clip-path:inset(0 74% 0 0);transform-origin:66px 57px"></div>
  <div class="lw" style="position:absolute;inset:0;background:url(${LG}) 0 0/460px 114px no-repeat;clip-path:inset(0 100% 0 29%)"></div>
  <div class="ls" style="position:absolute;inset:0;-webkit-mask:url(${LG}) 0 0/460px 114px no-repeat;mask:url(${LG}) 0 0/460px 114px no-repeat;background:linear-gradient(100deg,transparent 35%,rgba(120,205,255,.95) 50%,transparent 65%) -460px 0/920px 114px no-repeat"></div></div>`, 730, 190, {z: 4, parent: lock});
const lm = logo.querySelector('.lm'), lw = logo.querySelector('.lw'), lr = logo.querySelector('.lr'), ls = logo.querySelector('.ls');
tl.fromTo(lm, {scale: 0, rotation: -40, opacity: 0, filter: 'blur(10px)'}, {scale: 1, rotation: 0, opacity: 1, filter: 'blur(0px)', duration: .9, ease: 'back.out(1.6)'}, .4);
tl.fromTo(lr, {scale: .3, opacity: .9}, {scale: 2.6, opacity: 0, duration: 1.0, ease: 'power2.out'}, .55);
tl.fromTo(lw, {clipPath: 'inset(0 100% 0 29%)', x: -70}, {clipPath: 'inset(0 0% 0 29%)', x: 0, duration: .85, ease: 'power3.out'}, .95);
tl.fromTo(ls, {backgroundPosition: '-460px 0px'}, {backgroundPosition: '460px 0px', duration: 1.2, ease: 'power2.inOut'}, 1.7);
tl.to(lm, {scale: 1.06, duration: .5, ease: 'sine.inOut', yoyo: true, repeat: 1}, 2.9);
cue(.4, 'shimmer', .45); cue(.55, 'chime1', .3); cue(.95, 'whoosh_s', .25); cue(1.7, 'shimmer', .3);
const s1 = W_(`<div style="position:relative;width:1920px;text-align:center;font-size:64px;font-weight:700;color:#fff">Look alike <span style="font-weight:300;opacity:.85">vs</span> <span class="bt" style="color:${ORANGE}">belong together</span></div>`, 0, 380, {parent: lock});
const bt = s1.querySelector('.bt');
tl.fromTo(s1, {opacity: 0, y: 24}, {opacity: 1, y: 0, duration: .6, ease: EZO}, 1.0);
tl.fromTo(bt, {opacity: 0}, {opacity: 1, duration: .5}, 1.45);
const cta = pill(960, 560, 'See entity resolution in action →', 'w', {z: 5, parent: lock}); rise(cta, 1.9, .55, 30);
gsap.set(cta.in.firstElementChild, {overflow: 'hidden', fontSize: 30, padding: '20px 44px'});
const sw = node('<div class="sweep" style="width:30%"></div>', cta.in.firstElementChild);
tl.fromTo(sw, {xPercent: -200}, {xPercent: 400, duration: 1.1, ease: 'power2.inOut'}, 3.4);
const url = W_('<div style="position:relative;width:1920px;text-align:center;font-size:30px;font-weight:500;color:#d6eefb">tigergraph.com</div>', 0, 650, {parent: lock});
rise(url, 2.2, .5, 24);
tl.fromTo(logo.in, {filter: 'drop-shadow(0 0 0 rgba(67,164,220,0))'}, {filter: 'drop-shadow(0 0 22px rgba(67,164,220,.8))', duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 1}, 2.4);
cue(1.9, 'pop', .35);
window.CLOSED = true;   // v16 (Pushpam 2:21): no exit whoosh on the last scene
finish();
