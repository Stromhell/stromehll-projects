# Finance with Stromi 18 How Inflation Works: full soundtrack (Kokoro voice + Kevin MacLeod music CC BY 4.0 + bigsoundbank SFX + synth foley), 48 kHz stereo.
import json, wave, subprocess, numpy as np
from scipy.signal import lfilter, resample_poly
SR = 48000; FPS = 24; NACT = 9; B = '/home/user/w18/audio/'
rng = np.random.default_rng(18)
EV = json.load(open(B + 'events18.json')); TM = json.load(open(B + 'vo/timing.json'))
SH = []; off = 0.0; ACT_LEN = []
for a in range(NACT):
    shots = EV[str(a)]['shots']; T = shots[-1]['start'] + shots[-1]['d']; L_ = round(T * FPS) / FPS
    for s in shots: SH.append(dict(s, g=off + s['start'], act=a))
    ACT_LEN.append(L_); off += L_
TOTAL = off; N = int(TOTAL * SR) + SR; print('total', round(TOTAL, 2))
V = np.zeros(N); M = np.zeros((N, 2)); X = np.zeros((N, 2)); A = np.zeros((N, 2))
def put(buf, sig, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i < 0: sig = sig[-i:]; i = 0
    n = min(len(sig), N - i)
    if n <= 0: return
    if buf.ndim == 1: buf[i:i + n] += sig[:n] * g
    else: buf[i:i + n, 0] += sig[:n] * g * (1 - pan) * 0.8; buf[i:i + n, 1] += sig[:n] * g * (1 + pan) * 0.8
def ts(d): return np.arange(int(d * SR)) / SR
def env(n, a=0.005, d=0.3): t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / d)
def noise(d): return rng.standard_normal(int(d * SR))
def lp(x, k): return lfilter([k], [1, k - 1], x)
def hp(x, k): return x - lp(x, k)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
def tone(f, dur, d=0.4, h=(1, .5, .25), a=0.004): t = ts(dur); return sum(x * np.sin(2 * np.pi * f * (k + 1) * t) for k, x in enumerate(h)) * env(len(t), a, d)
_C = {}
def load(path, ch=1):
    k = (path, ch)
    if k not in _C:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
        x = np.frombuffer(r.stdout, np.float32).astype(float); x = x.reshape(-1, ch) if ch > 1 else x; _C[k] = x / (np.abs(x).max() + 1e-9)
    return _C[k]
def smp(sid, a=None, d=None, fi=0.01, fo=0.05):
    x = load(B + 'sfx/' + sid + '.mp3')
    if a is None: nz = np.where(np.abs(x) > 0.05)[0]; a = max(0, nz[0] / SR - 0.01) if len(nz) else 0
    elif a == 'rnd': a = rng.uniform(0, max(0.01, len(x) / SR - (d or 1) - 0.1))
    i0 = int(a * SR); y = x[i0:] if d is None else x[i0:i0 + int(d * SR)]
    if d is not None and len(y) < int(d * SR): y = np.tile(x, int(np.ceil(d * SR / len(x))) + 1)[i0:i0 + int(d * SR)]
    n = len(y); e = np.minimum(1, np.minimum(np.arange(n) / max(1, fi * SR), (n - np.arange(n)) / max(1, fo * SR))); return y * e
def whoosh(d=0.55): n = int(d * SR); e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2; return lp(noise(d), 0.07) * e * 1.6
def popS(): t = ts(0.12); f = 900 * np.exp(-t * 18) + 500; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 0.05) * 0.8 + lp(noise(0.12), 0.4) * env(len(t), 0.001, 0.01) * 0.4
def thud(f0=90, d=0.5): t = ts(d); f = f0 * np.exp(-t * 10) + 40; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 0.15) * 1.4 + lp(noise(d), 0.3) * env(len(t), 0.001, 0.02) * 0.8
def ding(): return smp('2531', None, 1.6) * 0.8
def paper(d=0.3): return smp('1250', 'rnd', max(0.25, d), 0.01, 0.08) * 0.9
def rainS(d): t = ts(d); return (hp(noise(d), 0.3) * 0.18 + lp(noise(d), 0.05) * 0.5) * np.minimum(1, np.minimum(t, d - t) / 0.4)
def hum(d): t = ts(d); return np.sin(2 * np.pi * 60 * t) * 0.02 + np.sin(2 * np.pi * 120 * t) * 0.012 + lp(noise(d), 0.02) * 0.15
def wind(d): t = ts(d); return lp(noise(d), 0.01) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t)) * 0.9
def horn(): t = ts(2.2); return lp(np.sign(np.sin(2 * np.pi * 98 * t)) * 0.5 + np.sin(2 * np.pi * 147 * t) * 0.3, 0.08) * np.minimum(1, np.minimum(t, 2.2 - t) / 0.15) * 1.2
def gull(): t = ts(0.5); f = 1400 - 600 * t; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.02, 0.15) * 0.15
def static(d): return hp(noise(d), 0.5) * 0.12 * np.minimum(1, np.minimum(ts(d), d - ts(d)) / 0.05)
def engine(d): t = ts(d); return lp(np.sign(np.sin(2 * np.pi * 38 * t)) * 0.4 + noise(d) * 0.2, 0.08) * np.minimum(1, np.minimum(t, d - t) / 0.3)
def clunk(): y = thud(70, 0.7) * 1.4; z = smp('0229', 'rnd', 0.15, 0.005, 0.05); y[:len(z)] += z * 0.6; return y
def squish(): t = ts(0.5); f = 500 * np.exp(-t * 4) + 120; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.01, 0.2) * 0.4
def horn_party(): t = ts(0.8); f = 420 + 60 * np.sin(2 * np.pi * 7 * t); return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.15 * np.minimum(1, (0.8 - t) / 0.1)
# ---------- ambience ----------
AMB = {'I01': 'diner', 'I02': 'diner', 'I44': 'diner', 'I03': 'rain', 'I04': 'rain', 'I21': 'rain', 'I30': 'rain', 'I42': 'carrain', 'I43': 'carrain', 'I07': 'store', 'I08': 'store', 'I09': 'store', 'I27': 'store', 'I39': 'store',
       'I11': 'hum', 'I13': 'hum', 'I15': 'hum', 'I16': 'hum', 'I12': 'crowd', 'I14': 'port', 'I19': 'outdoor', 'I32': 'outdoor', 'I20': 'outdoor', 'I31': 'outdoor', 'I23': 'bank', 'I24': 'bank', 'I33': 'bank',
       'I25': 'clock', 'I48': 'clock', 'I26': 'hum', 'I40': 'wind', 'I38': 'crowd', 'I35': 'room', 'I36': 'room', 'I37': 'room', 'I18': 'room', 'I28': 'room', 'I46': 'room', 'I47': 'room'}
def amb(k, d):
    if k == 'diner': return smp('1193', 'rnd', d, 0.2, 0.2) + smp('3515', 'rnd', d, 0.2, 0.2) * 0.3
    if k == 'rain': return rainS(d) * 1.2 + smp('0502', 'rnd', d, 0.2, 0.2) * 0.2
    if k == 'carrain': return rainS(d) * 1.5 + engine(d) * 0.15
    if k == 'store': return hum(d) * 0.7 + smp('3515', 'rnd', d, 0.2, 0.2) * 0.35
    if k == 'crowd': return smp('3515', 'rnd', d, 0.2, 0.2) * 0.8
    if k == 'port': return wind(d) * 0.5 + lp(noise(d), 0.03) * 0.4
    if k == 'outdoor': return smp('0595', 'rnd', d, 0.2, 0.2) * 0.6 + wind(d) * 0.2
    if k == 'bank': return smp('3515', 'rnd', d, 0.2, 0.2) * 0.35 + hum(d) * 0.4
    if k == 'clock': return smp('2816', 'rnd', d, 0.2, 0.2) * 0.4 + hum(d) * 0.3
    if k == 'wind': return wind(d) * 0.8
    if k == 'hum': return hum(d)
    return lp(noise(d), 0.015) * 0.25
for s in SH:
    if s['card']: continue
    k = AMB.get(s['id'], 'room'); dd = s['d'] + 0.3; a = amb(k, dd); e = np.minimum(1, np.minimum(ts(dd), dd - ts(dd)) / 0.25)
    put(A, a * e, s['g'] - 0.15, 0.07, 0)
# ---------- voice + duck ----------
duck = np.ones(N)
for s in SH:
    if s['card'] or not TM[s['id']]['lines']: continue
    w = wave.open(B + f"vo/{s['id']}.wav"); sr0 = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768; w.close()
    x = resample_poly(x, SR // 8000, sr0 // 8000) if sr0 != SR else x; x = hp(x, 0.012); put(V, x, s['g'], 1.0)
    for l in TM[s['id']]['lines']:
        i0 = int((s['g'] + l['t0'] - 0.1) * SR); i1 = int((s['g'] + l['t1'] + 0.2) * SR); duck[max(0, i0):i1] = 0.3
duck = lfilter([0.0015], [1, -0.9985], duck)
# ---------- music ----------
TRK = {'curious': 'Investigations', 'sneaky': 'Sneaky Snitch', 'tense': 'Hidden Agenda', 'thought': 'Thinking Music', 'warm': 'Carefree', 'serious': 'Dark Times', 'sparse': 'Gymnopedie No 1', 'hep': 'Hep Cats', 'easy': 'Easy Lemon'}
MOODS = [('warm', 'I01 I02'), ('sneaky', 'I03 I04'), ('curious', 'I07 I08 I09'), ('sneaky', 'I11'), ('hep', 'I12 I13'), ('curious', 'I14 I15'), ('tense', 'I16'), ('thought', 'I18 I19 I20'), ('sneaky', 'I21'),
         ('sparse', 'I23 I24 I25'), ('thought', 'I26'), ('hep', 'I27'), ('sparse', 'I28'), ('sneaky', 'I30'), ('easy', 'I31 I32'), ('thought', 'I33'), ('tense', 'I35 I36 I37'), ('serious', 'I38 I39 I40'),
         ('sneaky', 'I42 I43'), ('warm', 'I44'), ('easy', 'I46 I47'), ('warm', 'I48 I49')]
MO = {i: m for m, ids in MOODS for i in ids.split()}
runs = []
for s in SH:
    if s['card'] and s['id'] != 'I49':
        for k, mm in enumerate([69, 73, 76, 81]): put(M, tone(NOTE(mm), 1.6, 0.6, (1, .45, .2, .08)), s['g'] + 0.15 + k * 0.18, 0.16, (k - 1.5) * 0.2)
        put(X, smp('1796', None, 1.1), s['g'] - 0.4, 0.6); continue
    st = MO[s['id']]
    if runs and runs[-1][0] == st and abs(runs[-1][2] - s['g']) < 0.05: runs[-1][2] = s['g'] + s['d']
    else: runs.append([st, s['g'], s['g'] + s['d']])
pos = {}
for st, g0, g1 in runs:
    x = load(B + 'mus/' + TRK[st] + '.mp3', 2); d = g1 - g0 + 1.0; o = pos.get(st, 0.0); n = int(d * SR); i0 = int(o * SR) % len(x); y = np.concatenate([x[i0:], x, x])[:n]
    pos[st] = (o + d) % (len(x) / SR); e = np.minimum(1, np.minimum(np.arange(n) / SR / 1.0, (n - np.arange(n)) / SR / 1.0))[:, None]
    i = max(0, int((g0 - 0.5) * SR)); m = min(n, N - i); M[i:i + m] += (y * e)[:m] * 0.5
# ---------- cuts + tag pops ----------
for s in SH[1:]: put(X, whoosh(0.5), s['g'] - 0.3, 0.3)
aoff = [sum(ACT_LEN[:a]) for a in range(NACT)]
for a in range(NACT):
    for tt in EV[str(a)]['pops']: put(X, popS(), aoff[a] + tt + 0.1, 0.35, rng.uniform(-0.3, 0.3))
# ---------- per-shot foley ----------
G = {s['id']: s for s in SH}
def at(i, lt, sig, g=1.0, pan=0.0): put(X, sig, G[i]['g'] + lt, g, pan)
def Lt(i, who, n=0, k='t0'):
    l = [x for x in TM[i]['lines'] if x['who'] == who]; return l[n][k] if len(l) > n else 0.5
def Q(i, q):
    for l in TM[i]['lines']:
        tx = l['text'].lower()
        if q.lower() in tx: return l['t0'] + (l['t1'] - l['t0']) * tx.index(q.lower()) / len(tx)
    print('miss', i, q); return 0.5
def steps(i, t0, t1, g=0.45, every=0.5): [at(i, t, smp('0514', 'rnd', 0.25, 0.005, 0.08), g * rng.uniform(0.7, 1), (-0.15, 0.15)[k % 2]) for k, t in enumerate(np.arange(t0, t1, every))]
steps('I01', 0.1, 1.6); at('I01', 2.0, thud(160, 0.3), 0.6); at('I01', Lt('I01', 'TONY') + 0.2, ding(), 0.5, 0.3)
at('I02', 0.3, paper(0.5), 0.8); at('I03', 0.3, thud(150, 0.3), 0.5); at('I03', 1.0, smp('3115', 'rnd', 3.5, 0.02, 0.8), 0.5)
at('I04', 2.0, paper(0.6), 0.6); [at('I04', 2.0 + k * 0.4, thud(300, 0.12), 0.35) for k in range(4)]; at('I04', 1.6, thud(110, 0.4), 1.0)
steps('I07', 0.3, 4.0); [at('I07', Q('I07', 'food') + k * 0.45, popS(), 0.3) for k in range(5)]
at('I08', 0.5, thud(90, 0.5), 0.8); at('I08', 2.0, ding(), 0.5, 0.4); at('I09', 0.3, hum(6) * 3, 0.5, 0.4)
steps('I11', 0.2, 4.0, 0.4, 0.45)
a = Q('I12', 'more cash'); [at('I12', a + k * 0.5, paper(0.3), 0.5, rng.uniform(-.5, .5)) for k in range(8)]; [at('I12', a + 1.4 * k, thud(200, 0.2), 0.6) for k in range(3)]
at('I13', 0.2, thud(120, 0.4), 0.7)
at('I14', 0.5, horn(), 0.5, -0.3); [at('I14', t, gull(), 0.4, rng.uniform(-.6, .6)) for t in (2.0, 5.5, 9.0)]
at('I15', 0.3, hp(noise(1.2), 0.5) * 0.08, 0.6); at('I16', 0.8, thud(80, 0.6), 1.0)
steps('I18', 0.3, 3.2); at('I18', 1.0, smp('0194', 'rnd', 1.5, 0.05, 0.3), 0.4)
at('I19', 0.3, smp('0193', 'rnd', min(10, G['I19']['d'] - 0.6), 0.2, 0.5), 0.35); at('I32', 0.2, smp('0194', 'rnd', min(8, G['I32']['d'] - 0.6), 0.2, 0.5), 0.3)
steps('I20', 0.0, 2.5); at('I20', Lt('I20', 'GUS', 1) + 0.5, ding(), 0.4)
at('I21', 0.6, thud(300, 0.1), 0.4); at('I21', 1.2, thud(300, 0.1), 0.4)
at('I23', 0.6, paper(0.4), 0.5); at('I24', Q('I24', 'sticker'), popS(), 0.6); at('I25', 0.5, paper(0.4), 0.6)
at('I26', 0.4, hum(4) * 2, 0.5); at('I27', 1.4, squish(), 0.8); at('I27', Lt('I27', 'WENDELL') + 1.0, squish(), 0.8)
at('I28', Q('I28', 'house prices up'), thud(110, 0.4), 1.0); at('I28', Q('I28', 'mortgage rates up'), thud(110, 0.4), 1.0)
at('I30', 0.3, thud(140, 0.4), 0.9); at('I31', 0.4, paper(0.4), 0.5)
at('I33', Q('I33', 'Second World War') - 0.8, paper(0.4), 0.5)
at('I35', Q('I35', 'carved'), thud(60, 0.8), 0.9); [at('I35', 1.0 + k * 1.3, smp('0194', 'rnd', 0.3, 0.01, 0.1), 0.3) for k in range(4)]
at('I36', 0.3, static(G['I36']['d'] * 0.5), 0.6, 0.4)
a = Q('I37', 'twenty percent'); at('I37', a - 0.3, clunk(), 1.0); at('I37', 1.5, hum(a - 1.5) * 2, 0.5)
at('I38', Q('I38', 'paid twice'), paper(1.5), 0.6); at('I38', Lt('I38', 'BAKER'), ding(), 0.4)
at('I39', 0.4, paper(0.5), 0.6); at('I40', 0.5, wind(4) * 0.6, 0.5)
at('I42', 0.3, smp('3115', 'rnd', 3.5, 0.02, 0.8), 0.4); at('I43', 0.5, thud(300, 0.1), 0.3)
at('I44', 0.5, ding(), 0.3, 0.3)
at('I46', Q('I46', 'One:'), thud(160, 0.3), 0.6); at('I46', Q('I46', 'Two:'), thud(160, 0.3), 0.6)
[at('I47', Q('I47', q), thud(160, 0.3), 0.6) for q in ('Three:', 'Four:', 'Five:')]
at('I48', 0.3, horn_party(), 0.6); at('I48', 0.5, paper(0.6), 0.6); at('I48', Lt('I48', 'DOT') + 0.3, paper(0.4), 0.6)
# ---------- master ----------
mus = M * duck[:, None] * 0.9
mix = mus + X * 0.6 + A + np.stack([V, V], 1) * 1.0
# clean last 5 s: nothing new, fade out
n5 = int((TOTAL - 5) * SR); fo = np.ones(N); fo[n5:] = np.linspace(1, 0, N - n5) ** 1.5; mix *= fo[:, None]
mix = mix[:int(TOTAL * SR)]
pk = np.abs(mix).max(); mix = mix / pk * 0.89
w = wave.open(B + 'mix18_v1_pre.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
print('wrote', round(TOTAL, 2))
