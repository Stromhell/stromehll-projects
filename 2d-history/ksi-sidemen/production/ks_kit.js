// KSI / Sidemen (KS) kit: cast + props for "Why KSI Really Left the Sidemen". Loaded after pr_kit, wn_kit, jd_kit, lt_kit. window.KS.
// All people are stylised Gumball-rig stand-ins: NO likeness of real people, no real logos (Sidemen, Prime, Misfits, BGT, YouTube = plain text only, our font).
// CAST (each returns { look }; spread into a figure: { x, y, s, ...KS.KSI(), pose, mood, t }):
//   KS.KSI(v)        v 'adult' (default = PR.KSI: short black hair, black tee, chain), 'box' (= PR.KSI_BOX, red shorts), 'young' (teen JJ: navy school jumper, no chain, scale .9),
//                    'hoodie' (black hoodie, later years), 'kit' (football kit: white shirt w/ red trim, captain armband), 'suit' (TV judge: black blazer over tee)
//   KS.LOGAN(v)      'adult' (= PR.LOGAN), 'box' (= PR.LOGAN_BOX)
//   KS.WELLER()      boxer: pale skin, short blond hair, blue shorts, bare arms (stylised)
//   KS.FURY()        boxer: tall (scale 1.1), dark short hair + dark beard, white shorts (stylised)
//   KS.SIDEMAN(k)    the six other members, k 0..5, each distinct (hair/skin/top colour), all ordinary young British men in hoodies/tees; k 5 = 'Toby' (glasses, beard)
//   KS.TOBY()        = KS.SIDEMAN(5)
//   KS.SIMON()       = KS.SIDEMAN(0) (young version with v='young' -> scale .9)
//   KS.PARENT(k)     k 0 dad (shirt + tie, glasses), k 1 mum (wrap dress, headwrap); Nigerian-British parents, stylised
//   KS.DEJI()        KSI's younger brother: shorter (scale .95), bleached short hair, grey hoodie
//   KS.EDITOR()      video editor: headphones round neck, dark hoodie, slim
//   KS.SENATOR()     = PR.SENATOR(); KS.KID(k) = PR.KID(k); KS.SHOPPER(k) = PR.SHOPPER(k); KS.FAN(k) crowd fan in a football shirt
// PROPS (kit agent fills these in; until then they are no-op stubs, so code against the API):
//   KS.recordHUD(c, lt, rows, opts)   THE RECORD: screen-space boxing scorecard, top-right (x 1500..1880, y 40..). rows = [{who:'WELLER', res:'W', t:2.1}, ...] each row slides in at its
//                                      own time t (seconds, same clock as lt) with a bell 'ding' flash; res 'W' green, 'L' red, 'D' grey, 'NC' gold 'NO CONTEST' (slot spins for ~1 s before settling).
//                                      opts {big: 0..1} grows it into a full-screen scoreboard at centre (act6 shot 3); opts.alpha
//   KS.stamp(c, x, y, s, which, t, crack)  story stamp, CENTRE: which 1 -> 'VERSION 1: NOTHING BAD HAPPENED' (blue-grey ink), 2 -> 'VERSION 2: TOXIC' (red ink); t 0..1 thump-in; crack 0..1 splits it
//   KS.claimTag(c, x, y, s, text, t)    small 'HIS CLAIM' / 'SIDEMEN: NO RESPONSE' pill tags, CENTRE
//   KS.subCounter(c, x, y, s, v, label) YouTube-style subscriber pill (no logo, generic red play triangle), CENTRE; v number, label e.g. 'SUBSCRIBERS'
//   KS.ringlight(c, x, y, s, on)        ring light on a stand, bottom-centre (~ head height of a standing figure at same s)
//   KS.camera(c, x, y, s, rec)          camera on tripod, bottom-centre; rec 0..1 blinks red light
//   KS.chairRow(c, x, y, s, n, t)       row of n empty mixed chairs with mic stands, bottom-centre of the row
//   KS.bottle(c, x, y, s, col)          = PR.bottle wrapper; KS.ball(c, x, y, r, spin) football; KS.gloves(c, x, y, s) pair of boxing gloves hanging (CENTRE)
//   KS.phone(c, x, y, s, msgs, t)       phone chat UI, CENTRE, msgs [{from:'LOGAN', text:'work or shoot?', side:'r', t:1.2}, ...], typing dots before each message
//   KS.scarf(c, x, y, s, text)          football scarf held out, CENTRE
//   KS.statement(c, x, y, s, sig, hi)   statement sheet with 6 signature lines, CENTRE; sig 0..6 signatures drawn; hi 0..1 highlight sweep on the key line
// Re-use: JD.post (social post card), JD.counter (rolling numbers), JD.stamp, LT.quote (quote card), LT.tag, WN.phone, PR.bottle, PR.counter, PR.priceTag.
window.KS = (() => {
  const KS = {};
  const L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); if (add) { if (add.look) Object.assign(r.look, add.look); if (add.wn) r.look.wn = Object.assign({}, r.look.wn || {}, add.wn); if (add.pr) r.look.pr = Object.assign({}, r.look.pr || {}, add.pr); } return r; };
  KS.KSI = (v = 'adult') => {
    if (v === 'box') return PR.KSI_BOX();
    const b = PR.KSI();
    if (v === 'young') return L(b, { look: { top: 'hoodie', topCol: '#22305a', inner: '#22305a', innerStripe: '#1a2648', bareArms: false, seed: 2001 }, pr: { chain: false, stubble: null, scale: .9 } });
    if (v === 'hoodie') return L(b, { look: { top: 'hoodie', topCol: '#18181c', inner: '#18181c', innerStripe: '#101014', bareArms: false, seed: 2002 } });
    if (v === 'kit') return L(b, { look: { top: 'tee', topCol: '#f4f4f6', inner: '#f4f4f6', legs: '#c8262e', seed: 2003 }, pr: { chain: false } });
    if (v === 'suit') return L(b, { look: { top: 'hoodie', topCol: '#141418', inner: '#2a2a30', bareArms: false, seed: 2004 } });
    return b; };
  KS.LOGAN = (v = 'adult') => v === 'box' ? PR.LOGAN_BOX() : PR.LOGAN();
  KS.WELLER = () => L(PR.LOGAN_BOX(), { look: { hairCol: '#e0c070', streak: '#f0d890', skin: '#f6d4b8', legs: '#f6d4b8', seed: 2010 }, pr: { stubble: null, scale: 1.0, gloves: '#2f6fd0', shorts: '#2f6fd0' } });
  KS.FURY = () => L(PR.LOGAN_BOX(), { look: { hairCol: '#1d1712', streak: '#2a2018', skin: '#ecc0a0', legs: '#ecc0a0', seed: 2011 }, pr: { stubble: '#1d1712', scale: 1.1, gloves: '#f4f4f4', shorts: '#f4f4f4' } });
  const SM = [
    { hair: 'short', hairCol: '#2a1a12', skin: '#f2c6a0', top: 'hoodie', topCol: '#3a5a8a', inner: '#3a5a8a' },
    { hair: 'swept', hairCol: '#c89a5a', skin: '#f4d0b0', top: 'tee', topCol: '#d84a3a', inner: '#d84a3a' },
    { hair: 'short', hairCol: '#141010', skin: '#c99068', top: 'hoodie', topCol: '#2a6a4a', inner: '#2a6a4a' },
    { hair: 'neat', hairCol: '#5a3a20', skin: '#f0c6a4', top: 'tee', topCol: '#e8e4da', inner: '#e8e4da' },
    { hair: 'short', hairCol: '#141010', skin: '#7a4a2e', top: 'hoodie', topCol: '#6a3a7a', inner: '#6a3a7a' },
    { hair: 'short', hairCol: '#3a2a1a', skin: '#e8b890', top: 'hoodie', topCol: '#4a4a50', inner: '#4a4a50' }];
  KS.SIDEMAN = (k = 0, v) => { const b = WN.VIEWER(k + 1); const r = L(b, { look: Object.assign({ bareArms: false, seed: 2020 + k }, SM[k % 6]), pr: k % 6 === 5 ? { stubble: '#3a2a1a' } : {} }); if (v === 'young') r.look.pr = Object.assign({}, r.look.pr || {}, { scale: .9 }); return r; };
  KS.TOBY = () => KS.SIDEMAN(5);
  KS.SIMON = (v) => KS.SIDEMAN(0, v);
  KS.PARENT = (k = 0) => WN.PARENT ? L(WN.PARENT(k), { look: { skin: '#7a4a2e', hairCol: '#141010', seed: 2030 + k } }) : PR.SHOPPER(k);
  KS.DEJI = () => L(PR.KSI(), { look: { hairCol: '#e8d8b0', top: 'hoodie', topCol: '#8a8a90', inner: '#8a8a90', bareArms: false, seed: 2040 }, pr: { chain: false, scale: .95 } });
  KS.EDITOR = () => L(WN.CREATOR(1), { look: { topCol: '#2a2a34', inner: '#2a2a34', skin: '#b07a50', seed: 2050 } });
  KS.SENATOR = () => PR.SENATOR(); KS.KID = (k) => PR.KID(k); KS.SHOPPER = (k) => PR.SHOPPER(k);
  KS.FAN = (k = 0) => L(WN.VIEWER(k + 3), { look: { top: 'tee', topCol: ['#c8262e', '#f4f4f6', '#2f5ab0', '#f2c14a'][k % 4], seed: 2060 + k } });
  // ---- PROPS (stubs until the kit agent writes them) ----
  const noop = () => {};
  ['recordHUD', 'stamp', 'claimTag', 'subCounter', 'ringlight', 'camera', 'chairRow', 'bottle', 'ball', 'gloves', 'phone', 'scarf', 'statement'].forEach(k => KS[k] = noop);
  return KS;
})();
