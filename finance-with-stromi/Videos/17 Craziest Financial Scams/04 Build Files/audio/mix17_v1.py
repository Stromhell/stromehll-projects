# Finance with Stromi 15 Rockefeller: The First Confirmed Billionaire: full soundtrack (Kokoro voice + Kevin MacLeod music CC BY 4.0 + bigsoundbank SFX + synth foley), 48 kHz stereo.
import json, wave, numpy as np
from scipy.signal import lfilter, resample_poly
SR = 48000; FPS = 24; NACT = 11
rng = np.random.default_rng(17)
EV = json.load(open('/home/user/w17/audio/events17.json'))
TM = json.load(open('/home/user/w17/audio/vo/timing.json'))
SH = []; off = 0.0; ACT_LEN = []
for a in range(NACT):
    shots = EV[str(a)]['shots']; T = shots[-1]['start'] + shots[-1]['d']; L = round(T * FPS) / FPS
    for s in shots: SH.append(dict(s, g=off + s['start'], act=a))
    ACT_LEN.append(L); off += L
TOTAL = off; N = int(TOTAL * SR) + SR
print('total', round(TOTAL, 2), 's')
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
def tone(f, dur, d=0.4, h=(1, .5, .25), a=0.004):
    t = ts(dur); return sum(x * np.sin(2 * np.pi * f * (k + 1) * t) for k, x in enumerate(h)) * env(len(t), a, d)
# ---------- real recordings (bigsoundbank.com, royalty-free; music: Kevin MacLeod incompetech.com CC BY 4.0) ----------
import subprocess, os
_C = {}
def load(path, ch=1):
    k = (path, ch)
    if k not in _C:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
        x = np.frombuffer(r.stdout, np.float32).astype(float); x = x.reshape(-1, ch) if ch > 1 else x
        _C[k] = x / (np.abs(x).max() + 1e-9)
    return _C[k]
SFXD = '/home/user/w17/audio/sfx/'
def smp(sid, a=None, d=None, fi=0.01, fo=0.05):
    x = load(SFXD + sid + '.mp3')
    if a is None: nz = np.where(np.abs(x) > 0.05)[0]; a = max(0, nz[0] / SR - 0.01) if len(nz) else 0
    elif a == 'rnd': a = rng.uniform(0, max(0.01, len(x) / SR - (d or 1) - 0.1))
    i0 = int(a * SR); y = x[i0:] if d is None else x[i0:i0 + int(d * SR)]
    if d is not None and len(y) < int(d * SR): y = np.tile(x, int(np.ceil(d * SR / len(x))) + 1)[i0:i0 + int(d * SR)]
    n = len(y); e = np.minimum(1, np.minimum(np.arange(n) / max(1, fi * SR), (n - np.arange(n)) / max(1, fo * SR))); return y * e
# ---------- foley ----------
def whoosh(d=0.55): n = int(d * SR); e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2; return lp(noise(d), 0.07) * e * 1.6
def pop(): t = ts(0.12); f = 900 * np.exp(-t * 18) + 500; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 0.05) * 0.8 + lp(noise(0.12), 0.4) * env(len(t), 0.001, 0.01) * 0.4
def thud(f0=90, d=0.5): t = ts(d); f = f0 * np.exp(-t * 10) + 40; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 0.15) * 1.4 + lp(noise(d), 0.3) * env(len(t), 0.001, 0.02) * 0.8
def clink(): f = rng.uniform(2600, 4200); t = ts(0.25); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t)) * env(len(t), 0.0005, 0.05) * 0.35
def bell(f=523, d=2.5): t = ts(d); return sum(a * np.sin(2 * np.pi * f * r * t) for r, a in [(1, 1), (2.4, .6), (4.1, .4), (5.4, .25)]) * env(len(t), 0.001, 0.7) * 0.5
def ding(): return bell(1568, 1.2) * 0.6
def paper(d=0.3): n = int(d * SR); return lp(noise(d), 0.5) * np.abs(np.sin(np.linspace(0, 25, n))) * env(n, 0.01, 0.12) * 0.6
def flip(): return paper(0.18) * 0.8
def click(): t = ts(0.04); return lp(noise(0.04), 0.6) * env(len(t), 0.0005, 0.004) * 1.2
def creak(d=1.0): t = ts(d); f = 180 + 40 * np.sin(2 * np.pi * 1.3 * t); s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3; return lp(s, 0.2) * np.minimum(1, np.minimum(t, d - t) / 0.1) * 0.5
def buzz(d=0.33): t = ts(d); return np.sign(np.sin(2 * np.pi * 180 * t)) * (0.5 + 0.5 * np.sin(2 * np.pi * 24 * t)) * np.minimum(1, np.minimum(t, d - t) / 0.01) * 0.12
def thunder(): d = 3.5; t = ts(d); return lp(noise(d), 0.01) * (np.exp(-t / 1.2) * np.minimum(t / 0.05, 1)) * 9
def clack(): t = ts(0.06); return lp(noise(0.06), 0.5) * env(len(t), 0.0005, 0.008) + np.sin(2 * np.pi * 300 * t) * env(len(t), 0.0005, 0.01) * 0.4
def snip(): t = ts(0.12); return hp(noise(0.12), 0.3) * env(len(t), 0.001, 0.02) * 0.8
def cheer(d): t = ts(d); return lp(noise(d), 0.12) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * t)) * np.minimum(1, np.minimum(t, d - t) / 0.6) * 1.2
def gull(): t = ts(0.5); f = 1400 - 600 * t; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.02, 0.15) * 0.15
def tick(): t = ts(0.03); return np.sin(2 * np.pi * 2500 * t) * env(len(t), 0.0005, 0.004) * 0.4
def register():
    d = np.concatenate([np.zeros(int(0.12 * SR)), ding()]); d[:int(0.2 * SR)] += thud(200, 0.2) * 0.4; return d
# ---------- ambience beds by set ----------
def amb_synth(kind, d):
    t = ts(d); n = len(t); f = lambda k, g: lp(rng.standard_normal(n), k) * g
    if kind == 'hum': return np.sin(2 * np.pi * 60 * t) * 0.02 + np.sin(2 * np.pi * 120 * t) * 0.012 + f(0.02, 0.15)
    return f(0.015, 0.25)
def amb(kind, d):
    if kind == 'diner': return smp('1193', 'rnd', d, 0.2, 0.2) * 1.0 + smp('3515', 'rnd', d, 0.2, 0.2) * 0.35
    if kind == 'porch': return smp('0595', 'rnd', d, 0.2, 0.2) * 0.5
    if kind == 'office': return smp('0502', 'rnd', d, 0.2, 0.2) * 0.8
    if kind == 'crowd': return smp('3515', 'rnd', d, 0.2, 0.2) * 0.8
    if kind == 'town': return smp('0595', 'rnd', d, 0.2, 0.2) * 0.4 + smp('3515', 'rnd', d, 0.2, 0.2) * 0.25
    return amb_synth(kind, d)
SET = {}
for k_, ids in {'town': 'S01 S33 S44 S52', 'crowd': 'S02 S06 S07 S35', 'room': 'S03 S09 S14 S19 S21 S26 S28 S29 S30 S37 S42 S47 S49 S50 S51', 'office': 'S08 S11 S12 S13 S16 S17 S18 S20 S23 S24 S31 S36 S45', 'night': 'S25 S34 S46 S53', 'yard': 'S39 S40 S41'}.items():
    for i_ in ids.split(): SET[i_] = k_
AG = {'porch': 0.6, 'crowd': 0.45, 'diner': 0.6, 'room': 0.5, 'office': 0.5, 'yard': 0.7, 'green': 0.6, 'night': 0.8, 'town': 0.6, 'store': 0.6, 'vault': 0.6}
def wind(d): t = ts(d); n = len(t); return lp(rng.standard_normal(n), 0.01) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t + rng.uniform(0, 6))) * 0.9 + lp(rng.standard_normal(n), 0.04) * 0.15
def crickets(d):
    t = ts(d); c = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 28 * t) > 0.3) * (np.sin(2 * np.pi * 1.1 * t) > -0.2); return c * 0.08 + lp(rng.standard_normal(len(t)), 0.01) * 0.3
def amb11(k, d):
    if k == 'yard': return smp('0595', 'rnd', d, 0.2, 0.2) * 0.6 + wind(d) * 0.35
    if k == 'green': return smp('0595', 'rnd', d, 0.2, 0.2) * 0.4 + amb_synth('hum', d) * 0.4
    if k == 'night': return crickets(d) + wind(d) * 0.3
    if k == 'store': return amb_synth('hum', d) * 0.6 + smp('3515', 'rnd', d, 0.2, 0.2) * 0.3
    if k == 'vault': return amb_synth('hum', d) * 0.7
    return amb(k, d)
for s in SH:
    if s['card'] is not False: continue
    k = SET.get(s['id'], 'room'); a = amb11(k, s['d'] + 0.3); e = np.minimum(1, np.minimum(ts(s['d'] + 0.3), s['d'] + 0.3 - ts(s['d'] + 0.3)) / 0.25)
    put(A, a * e, s['g'] - 0.15, 0.12 * AG[k], 0)
# ---------- voice + duck envelope ----------
duck = np.ones(N)
for s in SH:
    if s['card'] is not False or s['id'] not in TM or not TM[s['id']]['lines']: continue
    w = wave.open(f"/home/user/w17/audio/vo/{s['id']}.wav"); sr0 = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768; w.close()
    x = resample_poly(x, SR // 8000, sr0 // 8000) if sr0 != SR else x; x = hp(x, 0.012)
    put(V, x, s['g'], 1.0)
    for l in TM[s['id']]['lines']:
        i0 = int((s['g'] + l['t0'] - 0.1) * SR); i1 = int((s['g'] + l['t1'] + 0.2) * SR); duck[max(0, i0):i1] = 0.22
duck = lfilter([0.0015], [1, -0.9985], duck)
# ---------- music: one Kevin MacLeod track per mood, continuing where it stopped; card stings ----------
TRK = {'tense': 'Hidden Agenda', 'bouncy': 'Sneaky Snitch', 'curious': 'Investigations', 'thought': 'Thinking Music', 'warm': 'Carefree', 'serious': 'Dark Times', 'sparse': 'Gymnopedie No 1', 'hep': 'Hep Cats', 'wall': 'Wallpaper', 'easy': 'Easy Lemon', 'march': 'Bumbly March', 'rag': 'The Entertainer', 'maple': 'Maple Leaf Rag', 'duck': 'Fluffing a Duck', 'monkeys': 'Monkeys Spinning Monkeys'}
MOODS = [('rag', 'S01 S02'), ('tense', 'S03'), ('maple', 'S06'), ('thought', 'S07'), ('bouncy', 'S08'), ('sparse', 'S09'), ('hep', 'S11'), ('curious', 'S12'), ('bouncy', 'S13'), ('serious', 'S14'),
         ('wall', 'S16'), ('curious', 'S17'), ('tense', 'S18'), ('thought', 'S19'), ('serious', 'S20'), ('sparse', 'S21'), ('tense', 'S23 S24'), ('bouncy', 'S25'), ('serious', 'S26'),
         ('warm', 'S28'), ('bouncy', 'S29'), ('duck', 'S30'), ('serious', 'S31'), ('warm', 'S33'), ('tense', 'S34'), ('monkeys', 'S35'), ('curious', 'S36'), ('serious', 'S37'),
         ('easy', 'S39'), ('bouncy', 'S40'), ('tense', 'S41'), ('sparse', 'S42'), ('curious', 'S44'), ('duck', 'S45'), ('tense', 'S46'), ('serious', 'S47'), ('easy', 'S49 S50 S51'), ('rag', 'S52'), ('thought', 'S53 S54')]
MO = {i: m for m, ids in MOODS for i in ids.split()}
runs = []
for s in SH:
    if s['card'] is not False and s['id'] != 'S54':
        r0 = 45  # chapter card sting: rising piano + whoosh
        for k, mm in enumerate([r0 + 24, r0 + 28, r0 + 31, r0 + 36]): put(M, tone(NOTE(mm), 1.6, 0.6, (1, .45, .2, .08)), s['g'] + 0.15 + k * 0.18, 0.16, (k - 1.5) * 0.2)
        put(X, smp('1796', None, 1.1), s['g'] - 0.4, 0.6); continue
    st = MO[s['id']]
    if runs and runs[-1][0] == st and abs(runs[-1][2] - s['g']) < 0.05: runs[-1][2] = s['g'] + s['d']
    else: runs.append([st, s['g'], s['g'] + s['d']])
pos = {}
for st, g0, g1 in runs:
    x = load('/home/user/w17/audio/mus/' + TRK[st] + '.mp3', 2); d = g1 - g0 + 1.0; o = pos.get(st, 0.0)
    n = int(d * SR); i0 = int(o * SR) % len(x); y = np.concatenate([x[i0:], x, x])[:n]
    pos[st] = (o + d) % (len(x) / SR)
    e = np.minimum(1, np.minimum(np.arange(n) / SR / 1.0, (n - np.arange(n)) / SR / 1.0))[:, None]
    i = max(0, int((g0 - 0.5) * SR)); m = min(n, N - i); M[i:i + m] += (y * e)[:m] * 0.5
# ---------- cuts + motion-graphics / tag pops ----------
for s in SH[1:]: put(X, whoosh(0.5), s['g'] - 0.3, 0.35)
aoff = [sum(ACT_LEN[:a]) for a in range(NACT)]
for a in range(NACT):
    for tt in EV[str(a)]['pops']: put(X, pop(), aoff[a] + tt + 0.1, 0.35, rng.uniform(-0.3, 0.3))
# ---------- per-shot foley ----------
G = {s['id']: s for s in SH}
def at(i, lt, sig, g=1.0, pan=0.0): put(X, sig, G[i]['g'] + lt, g, pan)
def coins(i, t0, t1, rate):  # real coin pours, layered for density
    d = t1 - t0
    if d <= 0: return
    for k in range(1 + int(rate > 11)): at(i, t0, smp(('0194', '0193')[k], 'rnd', d, 0.05, 0.3), 0.5 + rate / 30, (-0.3, 0.4)[k])
# real-recording replacements for the synth foley
ding = lambda: smp('2531', None, 1.6) * 0.8
bell = lambda f=660, d=3.0: smp('1927', None, min(d, 4.0)) * 0.9
gull = lambda: smp('2573', 'rnd', 2.0, 0.1, 0.4) * 0.8
thunder = lambda: smp('3115', 'rnd', 3.5, 0.02, 0.8) * 1.2
paper = lambda d=0.3: smp('1250', 'rnd', max(0.25, d), 0.01, 0.08) * 0.9
flip = lambda: smp('1250', 'rnd', 0.3, 0.01, 0.08) * 0.8
def ticks(i, t0, t1, g=0.6): at(i, t0, smp('2816', 'rnd', t1 - t0, 0.05, 0.1), g)
_ST = {}
def step_hits(sid):  # cut single footsteps out of a real recording by onset
    if sid not in _ST:
        x = load(SFXD + sid + '.mp3'); e = np.convolve(np.abs(x), np.ones(240) / 240, 'same'); th = e.max() * 0.25; on = []
        i = 0
        while i < len(e):
            if e[i] > th: on.append(i); i += int(0.3 * SR)
            else: i += 48
        _ST[sid] = [x[max(0, o - 240): o + int(0.22 * SR)] * np.minimum(1, (int(0.22 * SR) + 240 - np.arange(len(x[max(0, o - 240): o + int(0.22 * SR)]))) / 2400) for o in on]
    return _ST[sid]
def steps(i, t0, t1, g=0.5, every=0.75, sid='0514'):  # one real footstep per stride, timed to the walk cycle
    h = step_hits(sid)
    for k, t in enumerate(np.arange(t0, t1, every)): at(i, t + rng.uniform(-0.02, 0.02), h[rng.integers(len(h))], g * rng.uniform(0.8, 1.0), (-0.15, 0.15)[k % 2])
def keys(i, t0, t1, g=0.5): at(i, t0, smp('0229', 'rnd', t1 - t0, 0.05, 0.1), g)

def L(i, who, n=0):
    l = [x for x in TM.get(i, {}).get('lines', []) if x['who'] == who]; return l[n] if len(l) > n else None
D = lambda i: G[i]['d']
def clinks(i, t0, t1, n): [at(i, t, clink(), 0.7, rng.uniform(-0.3, 0.3)) for t in np.linspace(t0, t1, n)]
# ---------- per-shot foley (video 03) ----------
def reg_beep(): t = ts(0.12); return np.sin(2 * np.pi * 1800 * t) * env(len(t), 0.002, 0.08) * 0.5
def tap_ok(): return np.concatenate([reg_beep(), np.zeros(int(0.06 * SR)), reg_beep()])
def roll(d): t = ts(d); return lp(noise(d), 0.05) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, (d - t) / 0.2) * 0.8
def engine(d): t = ts(d); return lp(np.sign(np.sin(2 * np.pi * 38 * t)) * 0.4 + noise(d) * 0.2, 0.08) * np.minimum(1, np.minimum(t, d - t) / 0.3)
def sputter(): d = 2.0; t = ts(d); return engine(d) * (np.sin(2 * np.pi * 3 * t) > 0) * np.exp(-t * 0.8)
def stamp(): return thud(120, 0.4) * 1.2
def saw_s(): n = int(0.12 * SR); return hp(noise(0.12), 0.4) * env(n, 0.005, 0.05)
def TM_(i, q):
    for l in TM.get(i, {}).get('lines', []):
        tx = l['text'].lower()
        if q.lower() in tx: return l['t0'] + (l['t1'] - l['t0']) * tx.index(q.lower()) / len(tx)
    print('foley anchor miss', i, q); return 0.5

def spray(d=1.5): return smp('0740', 'rnd', d, 0.02, 0.4) * 1.5
def bleep(n, gap=0.12, f=1200):
    t = ts(0.07); b = np.sin(2 * np.pi * f * t) * env(len(t), 0.002, 0.04) * 0.4; return np.concatenate([np.concatenate([b, np.zeros(int(gap * SR))]) for _ in range(n)])
def errbuzz(): return lp(np.concatenate([buzz(0.18), np.zeros(int(0.08 * SR)), buzz(0.18)]), 0.15) * 3.0
def powerdown(): t = ts(0.8); f = 600 * np.exp(-t * 3) + 60; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.005, 0.4) * 0.4
def flaps(i, t0, t1, g=0.6): ticks(i, t0, t1, g); [at(i, t, clack(), 0.35, rng.uniform(-0.4, 0.4)) for t in np.arange(t0, t1, 0.11)]
def Lt(i, who, n=0, k='t0'): l = L(i, who, n); return l[k] if l else 0.5

def water(d, g=1.0): t = ts(d); return (hp(noise(d), 0.35) * 0.25 + lp(noise(d), 0.08) * 0.8) * np.minimum(1, np.minimum(t, d - t) / 0.3) * g
def gurgle(d): t = ts(d); return lp(noise(d), 0.03) * (0.5 + 0.5 * np.sin(2 * np.pi * 5 * t) ** 2) * np.minimum(1, np.minimum(t, d - t) / 0.3) * 1.5
def sweep(d): t = ts(d); return hp(noise(d), 0.25) * (0.3 + 0.7 * np.abs(np.sin(2 * np.pi * 0.48 * t))) * 0.35
def squeak(): t = ts(0.25); f = 1800 + 400 * np.sin(2 * np.pi * 9 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.01, 0.12) * 0.12
def rattle(d): t = ts(d); return lp(noise(d), 0.25) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 6 * t))) * 0.35
def flutter(d): t = ts(d); return hp(noise(d), 0.2) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 7 * t))) * np.minimum(1, (d - t) / 0.3) * 0.5
G2 = lambda i, w, n=0, k='t0': Lt(i, w, n, k)
# ---------- per-shot foley (video 08) ----------
def notif(): return np.concatenate([tone(NOTE(76), 0.12, 0.08), tone(NOTE(83), 0.3, 0.2)]) * 0.2
def sad_tb(): return np.concatenate([tone(NOTE(m), 0.45, 0.35, (1, .6, .3)) for m in (55, 54, 53)] + [tone(NOTE(52), 1.2, 0.8, (1, .6, .3))]) * 0.3
def ring(): t = ts(1.6); r = (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * (np.sin(2 * np.pi * 20 * t) > 0) * (t % 0.8 < 0.55); return lp(r, 0.5) * np.minimum(1, (1.6 - t) / 0.05) * 0.25
def doorbell(): return smp('2531', None, 1.6) * 0.8
fl = lambda i, t0, d=1.2, g=0.5: flaps(i, t0, t0 + d, g)
gs = lambda i, t: min(max(0.2, t), D(i) - 0.3)
cbell = lambda: smp('2531', None, 1.6) * 0.8
wt = lambda i, w, n=0: G2(i, w, n)
# ---------- per-shot foley (video 11) ----------
def caw(): t = ts(0.35); f = 650 - 350 * t; s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (0.6 + 0.4 * np.sin(2 * np.pi * 70 * t)); return lp(s, 0.25) * env(len(t), 0.01, 0.18) * 0.35
def caws(i, t0, n=3): [at(i, t0 + k * 0.42 + rng.uniform(0, 0.08), caw(), 0.45, rng.uniform(-0.5, 0.5)) for k in range(n)]
def drumroll(d): t = ts(d); return lp(noise(d), 0.2) * (0.55 + 0.45 * np.abs(np.sin(2 * np.pi * 14 * t))) * np.minimum(1, t / max(0.01, d)) * 0.7
def sizzle(d): t = ts(d); n = len(t); c = hp(noise(d), 0.5) * (rng.random(n) > 0.985) * 2.0; return (hp(noise(d), 0.35) * 0.25 + c) * np.minimum(1, np.minimum(t, d - t) / 0.3)
def scrib(d): t = ts(d); return hp(noise(d), 0.45) * (0.3 + 0.7 * np.abs(np.sin(2 * np.pi * 5 * t))) * 0.3
def lever(): return np.concatenate([creak(0.35) * 0.6, clack() * 2])
def pecks(i, t0, t1, g=0.5): [at(i, t, clack(), g, rng.uniform(-0.3, 0.3)) for t in np.arange(t0, t1, 0.22)]
def honk(): t = ts(0.5); return lp(np.sign(np.sin(2 * np.pi * 410 * t)) + np.sign(np.sin(2 * np.pi * 520 * t)), 0.3) * np.minimum(1, (0.5 - t) / 0.05) * 0.12
def tear(): return hp(noise(0.5), 0.3) * env(int(0.5 * SR), 0.01, 0.25) * 0.6
def cannon():
    x = thud(60, 0.7) * 1.5; p = pop(); i = int(0.05 * SR); x[i:i + len(p)] += p; return x
q = lambda i, ph: gs(i, TM_(i, ph))# ---------- per-shot foley (video 17, Scam Machine) ----------
def murmur(i, t0, t1, g=0.12): at(i, t0, cheer(max(0.5, t1 - t0)), g)
def flurry(i, t0, t1, g=0.5): [at(i, t, paper(0.25), g, rng.uniform(-0.5, 0.5)) for t in np.arange(t0, t1, 0.14)]
def stampx(i, t): at(i, t, stamp(), 0.7)
def hl(i, w, n=0): return gs(i, Lt(i, w, n))
def rain(d): t = ts(d); n = len(t); c = hp(noise(d), 0.4) * (rng.random(n) > 0.97) * 1.2; return (lp(noise(d), 0.2) * 0.5 + c) * np.minimum(1, np.minimum(t, d - t) / 0.5)
def fire(d): t = ts(d); n = len(t); c = hp(noise(d), 0.5) * (rng.random(n) > 0.993) * 2.5; return (lp(noise(d), 0.03) * 0.8 + c) * np.minimum(1, np.minimum(t, d - t) / 0.4)
def gavel(): return thud(160, 0.35) * 0.9 + np.concatenate([clack() * 2.5, np.zeros(int(0.35 * SR) - len(clack()))])
def clinkb(): return clink() * 1.4
def hooves(i, t0, t1, g=0.4): [at(i, t + o, clack(), g * w, -0.2) for t in np.arange(t0, t1, 0.5) for o, w in ((0, 1), (0.09, 0.7), (0.25, 0.9), (0.33, 0.6))]
def press(d): t = ts(d); return (lp(noise(d), 0.3) * (np.sin(2 * np.pi * 4 * t) > 0.6) * 0.8 + lp(noise(d), 0.05) * 0.3) * np.minimum(1, np.minimum(t, d - t) / 0.3)
def flash(): return np.concatenate([click() * 1.5, np.zeros(int(0.02 * SR)), hp(noise(0.3), 0.15) * env(int(0.3 * SR), 0.002, 0.08) * 0.5])
def gush(d=3.0): t = ts(d); return smp('0740', 'rnd', d, 0.05, 0.6) * 1.4 + lp(noise(d), 0.02) * np.exp(-t / 1.5) * 3.0
def screw(i, t0, n=4): [at(i, t0 + k * 0.5, squeak(), 0.5) for k in range(n)]
def metal(): f = rng.uniform(300, 500); t = ts(0.6); return (np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 2.7 * t)) * env(len(t), 0.001, 0.15) * 0.4 + thud(100, 0.6) * 0.5
def pump(i, t0, n): [at(i, t0 + k * 0.6, hp(noise(0.35), 0.15) * env(int(0.35 * SR), 0.08, 0.15) * 0.7, 0.5) for k in range(n)]
W = lambda i, w, n=0: hl(i, w, n)
def ring(d=1.2): t = ts(d); return (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * (np.sin(2 * np.pi * 20 * t) > 0) * (t % 0.6 < 0.4) * 0.12
def typing(i, t0, t1, g=0.4): keys(i, t0, t1, g)
def hiss(d): t = ts(d); return hp(noise(d), 0.3) * 0.06 * np.minimum(1, np.minimum(t, d - t) / 0.3)
def waves(d): t = ts(d); return lp(noise(d), 0.03) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * t)) * np.minimum(1, np.minimum(t, d - t) / 0.5) * 1.2
def scoot(d): t = ts(d); return lp(np.sign(np.sin(2 * np.pi * 70 * t)) * 0.3 + noise(d) * 0.2, 0.1) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.3 * t)) * np.minimum(1, np.minimum(t, d - t) / 0.4)
def buzzp(): return np.concatenate([buzz(0.25), np.zeros(int(0.1 * SR)), buzz(0.25)]) * 2
def lev(i, t): at(i, t, metal(), 0.35); at(i, t + 0.05, clack(), 0.5)
# S01 Boston queue: newsboy runs, crowd murmur, jar of coins
murmur('S01', 0.2, D('S01') - 0.2, 0.08); steps('S01', 0.2, gs('S01', W('S01', 'PIP') + 3), 0.25, 0.32); at('S01', W('S01', 'PIP') - 0.2, paper(0.5), 0.5); [at('S01', W('S01', 'GUS') - 0.3 + k * 0.1, clink(), 0.3) for k in range(3)]
# S02 Ponzi's office: cash stacking, drawers, cash register
murmur('S02', 0.2, D('S02') - 0.2, 0.1); flurry('S02', 0.8, 3.0, 0.3); at('S02', 2.0, register(), 0.35); coins('S02', 4.0, 7.0, 6); at('S02', gs('S02', 9.0), creak(0.4), 0.3)
# S03 the machine: steam, hum, levers clunk
at('S03', 0.0, amb_synth('hum', D('S03')), 0.4); at('S03', 0.6, spray(1.2), 0.25); [lev('S03', gs('S03', W('S03', 'N', 1) + 2 + k * 0.5)) for k in range(5)]; at('S03', gs('S03', W('S03', 'N', 1) + 5), ding(), 0.2)
# S06 coupon under the lamp, paper
at('S06', 0.5, paper(0.4), 0.6); at('S06', W('S06', 'CHARLES') - 0.2, flip(), 0.4)
# S07 coupons stacking up
[at('S07', gs('S07', 0.7 + k * 0.08), flip(), 0.25, rng.uniform(-0.4, 0.4)) for k in range(30)]; at('S07', gs('S07', W('S07', 'N', 1) + 1.2), metal(), 0.35); at('S07', gs('S07', W('S07', 'N', 1) + 4.6), metal(), 0.35)
# S08 newsroom: typewriter, paper slams, crowd
typing('S08', 0.2, gs('S08', 1.2), 0.5); at('S08', 1.1, thud(140, 0.3), 0.5); at('S08', 1.3, whoosh(0.5), 0.4); at('S08', W('S08', 'PIP', 1) - 0.3, sad_tb(), 0.15)
# S09 courthouse steps, camera flashes, ship horn
[at('S09', gs('S09', 1.0 + k * 0.9), flash(), 0.5, rng.uniform(-0.5, 0.5)) for k in range(4)]; steps('S09', 0.5, gs('S09', 3.5), 0.3, 0.55)
# S11 phone room: phones ringing, shouting
murmur('S11', 0.2, D('S11') - 0.2, 0.18); [at('S11', gs('S11', 0.4 + k * 1.3), ring(1.0), 0.4, rng.uniform(-0.6, 0.6)) for k in range(5)]; typing('S11', 1.0, gs('S11', 5.0), 0.3)
# S12 balloon pump, pop
[at('S12', gs('S12', W('S12', 'N') + 4 + k * 0.6), hp(noise(0.3), 0.2) * env(int(0.3 * SR), 0.05, 0.1), 0.4) for k in range(8)]; at('S12', gs('S12', 0.3), ring(0.8), 0.2)
# S13 phone call: ring, pick up, TV dinner
at('S13', 0.2, ring(1.2), 0.5); at('S13', 1.4, click(), 0.6); at('S13', W('S13', 'N') - 0.2, metal(), 0.35)
# S14 expelled stamp, gavel
at('S14', 0.6, stamp(), 0.7); at('S14', W('S14', 'N', 1) - 0.3, gavel(), 0.8)
# S16 Madoff office: quiet clock, velvet rope, murmurs
ticks('S16', 0.3, D('S16') - 0.3, 0.25); murmur('S16', 0.2, D('S16') - 0.2, 0.04)
# S17 chart, pointing, lever
at('S17', W('S17', 'GUS') - 0.2, flip(), 0.3); at('S17', W('S17', 'N') - 0.1, metal(), 0.35)
# S18 printers spewing fake statements
at('S18', 0.3, press(D('S18') - 0.6), 0.35); flurry('S18', 1.0, gs('S18', 6.0), 0.25)
# S19 envelopes thump onto the pile
[at('S19', gs('S19', 0.5 + k * 1.1), thud(200, 0.2), 0.35) for k in range(6)]; at('S19', gs('S19', W('S19', 'HARRY') - 0.4), paper(0.4), 0.4)
# S20 crash: alarms, crowd panic, line snaps
at('S20', 0.4, errbuzz(), 0.3); at('S20', 3.0, thud(70, 0.6), 0.6); murmur('S20', 2.0, gs('S20', 9.0), 0.15)
# S21 gavel, sentence
at('S21', 0.5, gavel(), 0.8); at('S21', gs('S21', W('S21', 'N') + 10), stamp(), 0.6)
# S23 trading floor: keys, ticker
typing('S23', 0.3, D('S23') - 0.3, 0.25); ticks('S23', 0.3, D('S23') - 0.3, 0.2)
# S24 board call, phone rings, buy clicks
at('S24', 0.4, paper(0.3), 0.3); at('S24', gs('S24', W('S24', 'N') + 9.5), ring(1.0), 0.5); [at('S24', gs('S24', W('S24', 'N') + 12 + k * 0.2), click(), 0.4) for k in range(6)]
# S25 FBI van: tape hiss, reels, coffee
at('S25', 0.0, hiss(D('S25')), 1.0); at('S25', 0.0, amb_synth('hum', D('S25')), 0.3); at('S25', W('S25', 'AGENT', 2) - 0.2, clink(), 0.4)
# S26 gavel, stamp
at('S26', 0.6, gavel(), 0.8); stampx('S26', gs('S26', W('S26', 'N') + 4))
# S28 lab: polite applause, machine beep
at('S28', 3.0, cheer(2.0), 0.15); at('S28', 1.5, reg_beep(), 0.4); at('S28', gs('S28', W('S28', 'N', 1)), tap_ok(), 0.4)
# S29 the shy machine, hidden door creaks
[at('S29', gs('S29', 0.8 + k * 1.2), reg_beep(), 0.2) for k in range(4)]; at('S29', W('S29', 'N') - 0.2, creak(0.8), 0.5)
# S30 magazine covers, camera flashes
[at('S30', gs('S30', 0.6 + k * 0.4), flash(), 0.4, (k - 1) * 0.4) for k in range(3)]; at('S30', W('S30', 'GUS') - 0.3, whoosh(0.4), 0.3)
# S31 newsroom: paper slams, sparks
typing('S31', 0.2, 2.0, 0.4); at('S31', gs('S31', W('S31', 'N') + 3), thud(140, 0.3), 0.5); at('S31', W('S31', 'N', 1) - 0.4, errbuzz(), 0.25)
# S33 KL: fireworks crackle, applause
at('S33', 0.8, cheer(3.0), 0.25); [at('S33', gs('S33', 1.0 + k * 0.7), thud(60, 0.6), 0.25, rng.uniform(-0.6, 0.6)) for k in range(5)]
# S34 pipes: flowing water, valve squeak
at('S34', gs('S34', W('S34', 'N') + 6), water(4.0), 0.3); at('S34', gs('S34', W('S34', 'N') + 6.5), squeak(), 0.5)
# S35 yacht, jet, party
at('S35', 0.0, waves(min(6.0, D('S35'))), 0.35); at('S35', 2.0, gull(), 0.4); murmur('S35', gs('S35', W('S35', 'GUS') - 0.5), D('S35') - 0.2, 0.15)
# S36 bond signing, stamp
at('S36', 1.0, scrib(1.5), 0.4); stampx('S36', gs('S36', W('S36', 'N', 1) + 8))
# S37 protests, gavel
murmur('S37', 0.2, 4.0, 0.15); at('S37', gs('S37', 6.0), gavel(), 0.8)
# S39 Bahamas office: waves, keyboard clicks, video game bleeps
at('S39', 0.0, waves(D('S39')), 0.12); at('S39', 0.0, gull(), 0.3); [at('S39', gs('S39', 1.0 + k * 0.5), bleep(2, 0.08, 900 + 200 * (k % 3)), 0.15) for k in range(8)]
# S40 back door conveyor
at('S40', 0.5, roll(gs('S40', W('S40', 'GUS')) - 0.6), 0.25); at('S40', W('S40', 'SAM', 1) - 0.2, creak(0.4), 0.3)
# S41 token tower falls, crash
at('S41', gs('S41', W('S41', 'N') + 6), thud(90, 0.6), 0.5); at('S41', gs('S41', W('S41', 'N', 1) + 4), errbuzz(), 0.3); murmur('S41', gs('S41', W('S41', 'N', 1) + 6), D('S41') - 0.2, 0.15)
# S42 empty vault door, moth, gavel
at('S42', 0.4, creak(1.2), 0.5); at('S42', gs('S42', W('S42', 'N') + 6), gavel(), 0.7)
# S44 Saigon street: scooters, horns, chatter
at('S44', 0.0, scoot(D('S44')), 0.15); murmur('S44', 0.2, D('S44') - 0.2, 0.08); [at('S44', gs('S44', 1.5 + k * 3.1), bleep(1, 0.1, 700), 0.15) for k in range(4)]
# S45 loan desk stamps
[stampx('S45', gs('S45', W('S45', 'CLERK') + k * 0.5)) for k in range(3)]; at('S45', W('S45', 'CLERK', 3) - 0.2, sad_tb(), 0.15)
# S46 crates of cash thud into a van
[at('S46', gs('S46', 0.7 + k * 0.17), thud(110, 0.25), 0.25, rng.uniform(-0.4, 0.4)) for k in range(24)]; at('S46', 0.4, engine(3.0), 0.15)
# S47 gavel, pen crosses it out
at('S47', 0.5, gavel(), 0.8); at('S47', gs('S47', W('S47', 'N') + 6), stamp(), 0.6)
# S49-S51 Stromi's desk: little levers
lev('S49', W('S49', 'STROMI', 1)); lev('S49', W('S49', 'STROMI', 2)); lev('S50', W('S50', 'STROMI')); lev('S50', W('S50', 'STROMI', 1)); at('S50', W('S50', 'STROMI', 1) + 2, ring(0.6), 0.3); at('S50', W('S50', 'STROMI', 1) + 2.3, thud(200, 0.15), 0.4); lev('S51', 0.4); at('S51', 1.5, tick(), 0.4)
# S52 back in Boston, Gus steps out of line
murmur('S52', 0.2, D('S52') - 0.2, 0.08); steps('S52', 0.6, 2.4, 0.35, 0.5)
# S53 2026: phone buzz, delete swoosh
at('S53', 0.5, buzzp(), 0.5); at('S53', W('S53', 'GUS') + 0.2, whoosh(0.4), 0.4); at('S53', W('S53', 'GUS') + 0.4, reg_beep(), 0.4)
# ---------- mix ----------
# voice polish (pedalboard, free): gentle EQ + compression on everything; a small room on character lines so they sit in the scene
import pedalboard as pb, pyloudnorm as pyln
import gc
f32 = np.float32
V = V.astype(f32); M = M.astype(f32); X = X.astype(f32); A = A.astype(f32); duck = duck.astype(f32); gc.collect()
cm = np.zeros(N, f32)
for s in SH:
    if s['card'] is not False or s['id'] not in TM: continue
    for l in TM[s['id']]['lines']:
        if l['who'] != 'N': cm[int((s['g'] + l['t0']) * SR):int((s['g'] + l['t1'] + 0.4) * SR)] = 1
cm = lfilter([0.002], [1, -0.998], cm).astype(f32)
dry = pb.Pedalboard([pb.HighpassFilter(75), pb.LowShelfFilter(160, 1.5), pb.PeakFilter(3200, 1.5, 0.9), pb.Compressor(-22, 2.5, 8, 120)])(V[None, :], SR)[0]
del V; gc.collect()
wet = pb.Pedalboard([pb.Reverb(room_size=0.18, damping=0.6, wet_level=0.12, dry_level=0.9, width=0.0)])(dry[None, :], SR)[0]
Vn = dry * (1 - cm) + wet * cm; del dry, wet, cm; gc.collect()
Vn *= 0.9 / max(1e-9, np.abs(Vn).max())
out = np.repeat((Vn * 0.95)[:, None], 2, 1); del Vn
M *= 0.42 / max(1e-9, np.abs(M).max()); M *= (duck[:, None] * 0.95); out += M; del M
X *= 0.30 / max(1e-9, np.abs(X).max()); X *= (0.4 + 0.6 * duck[:, None]); out += X; del X
A *= 0.14 / max(1e-9, np.abs(A).max()); A *= (0.3 + 0.7 * duck[:, None]); out += A; del A; gc.collect()
out = out[:int(TOTAL * SR)]
fade = int(2.5 * SR); out[-fade:] *= np.linspace(1, 0, fade)[:, None]
lufs = pyln.Meter(SR).integrated_loudness(out); out *= 10 ** ((-14 - lufs) / 20)  # YouTube target
out = np.ascontiguousarray(pb.Pedalboard([pb.Limiter(-1.0, 80)])(np.ascontiguousarray(out.T), SR).T)
l2 = pyln.Meter(SR).integrated_loudness(out); out *= 10 ** ((-14 - l2) / 20)
out /= max(1.0, np.abs(out).max() / 0.89)
print('LUFS before', round(lufs, 1), 'peak', round(float(np.abs(out).max()), 3))
w = wave.open('/home/user/w17/audio/mix17_v1.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes()); w.close()
json.dump({'act_len': ACT_LEN, 'total': TOTAL}, open('/home/user/w17/audio/acts17.json', 'w'))
print('ok', ACT_LEN)
