// Station 4 (dark): "The model predicts." in light grey lifts away; "The graph proves." lands bold, an orange line whips under "graph".
const T = window.TOTAL;
world('dark');
const g = svgLayer($('#cam'));
const c1 = gedge(g, 'M1300,210 C1450,200 1520,300 1700,290', BLUE, 3), c2 = gedge(g, 'M220,880 C420,760 620,760 860,900', BLUE, 3);
c1.draw(.3, 1.2); c2.draw(.5, 1.2); c1.flow(1.2, T + .6, 1.1); c2.flow(1.5, T + .6, 1.1);
const l1 = words('The|model|predicts.', 0, 360, {size: 88}); gsap.set(l1, {fontWeight: 300, color: '#cfe1ee', letterSpacing: '0px'});
[at('the') - .1, at('model') - .08, at('predicts') - .08].forEach((t, i) => tl.fromTo(l1.ws[i], {opacity: 0, y: 24, filter: 'blur(6px)'}, {opacity: 1, y: 0, filter: 'blur(0px)', duration: .35, ease: EZO}, t));
const tG = at('the', 2) - .3;
tl.to(l1, {y: -40, scale: .78, opacity: .5, duration: .6, ease: EZ}, tG);
const l2 = words('The|<em class="gr">graph</em>|proves.', 0, 470, {size: 132}); l2.querySelector('.gr').style.color = BLUE;
[tG + .15, at('graph') - .08, at('proves') - .08].forEach((t, i) => tl.fromTo(l2.ws[i], {opacity: 0, y: 50, scale: 1.25, filter: 'blur(10px)'}, {opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: .42, ease: EZO}, t));
cue(at('proves') - .05, 'thump', .6);
// orange underline under "graph", measured from the word itself so it is centred on it [L 1.5]
const gr = l2.querySelector('.gr'), r = gr.getBoundingClientRect(), hr = l2.getBoundingClientRect();
const ul = node(`<div style="position:absolute;left:${gr.offsetLeft + gr.parentElement.offsetLeft - 6}px;top:${gr.parentElement.offsetTop + gr.parentElement.offsetHeight + 2}px;width:${gr.offsetWidth + 12}px;height:9px;border-radius:5px;background:${ORANGE};box-shadow:0 0 22px rgba(236,100,8,.8);transform-origin:0 50%"></div>`, l2);
tl.fromTo(ul, {scaleX: 0}, {scaleX: 1, duration: .38, ease: 'power3.out'}, at('proves') + .2); cue(at('proves') + .2, 'whoosh_s', .4);
tl.fromTo(l2, {scale: 1}, {scale: 1.04, duration: T - tG, ease: 'sine.inOut'}, tG + .5);
closeMove('push');
finish();
