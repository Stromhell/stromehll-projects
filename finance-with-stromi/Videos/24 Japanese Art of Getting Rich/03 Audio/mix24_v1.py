# Finance with Stromi 24 The Japanese Art of Getting Rich on an Ordinary Salary: full soundtrack (Kokoro voice + Kevin MacLeod music CC BY 4.0 + bigsoundbank SFX + synth foley), 48 kHz stereo.
import json, wave, numpy as np
from scipy.signal import lfilter, resample_poly
SR = 48000; FPS = 24; NACT = 12
rng = np.random.default_rng(24)
EV = json.load(open('/home/user/w24/audio/events24.json'))
TM = json.load(open('/home/user/w24/audio/vo24/timing.json'))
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
SFXD = '/home/user/w21/audio/sfx/'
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
import sys; sys.path.insert(0, '/home/user/w24'); import shots24 as _S
_SL = getattr(_S, 'SHOTS', None) or _S.shots
_AMB = {'flat24': 'room', 'tokyo24': 'town', 'office24': 'office', 'cafe24': 'diner', 'bank24': 'vault', 'garage24': 'yard', 'mabelflat24': 'room', 'street24': 'town', 'wallet24': 'room', 'endcard24': 'room'}
SET = {s['id']: _AMB.get(s.get('set'), 'room') for s in _SL}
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
    w = wave.open(f"/home/user/w24/audio/vo24/{s['id']}.wav"); sr0 = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768; w.close()
    x = resample_poly(x, SR // 8000, sr0 // 8000) if sr0 != SR else x; x = hp(x, 0.012)
    put(V, x, s['g'], 1.0)
    for l in TM[s['id']]['lines']:
        i0 = int((s['g'] + l['t0'] - 0.1) * SR); i1 = int((s['g'] + l['t1'] + 0.2) * SR); duck[max(0, i0):i1] = 0.22
duck = lfilter([0.0015], [1, -0.9985], duck)
# ---------- music: one Kevin MacLeod track per mood, continuing where it stopped; card stings ----------
TRK = {'tense': 'Hidden Agenda', 'bouncy': 'Sneaky Snitch', 'curious': 'Investigations', 'thought': 'Thinking Music', 'warm': 'Carefree', 'serious': 'Dark Times', 'sparse': 'Gymnopedie No 1', 'hep': 'Hep Cats', 'wall': 'Wallpaper', 'easy': 'Easy Lemon', 'march': 'Bumbly March', 'rag': 'The Entertainer', 'maple': 'Maple Leaf Rag'}
MOODS = [('rag', 'K01'), ('sparse', 'K02'), ('curious', 'K03'), ('warm', 'K04'), ('rag', 'K05'), ('sparse', 'K07 K08'), ('thought', 'K09'),
         ('hep', 'K11'), ('bouncy', 'K12'), ('tense', 'K13'), ('easy', 'K15'), ('curious', 'K16'), ('bouncy', 'K17'), ('thought', 'K18'),
         ('march', 'K20'), ('bouncy', 'K21'), ('maple', 'K22'), ('warm', 'K23'), ('tense', 'K25'), ('thought', 'K26'), ('easy', 'K27'), ('march', 'K28'),
         ('sparse', 'K30 K31'), ('warm', 'K32'), ('hep', 'K34'), ('curious', 'K35'), ('tense', 'K36'), ('easy', 'K37'), ('thought', 'K39'), ('curious', 'K40'),
         ('warm', 'K41'), ('bouncy', 'K42'), ('thought', 'K44'), ('curious', 'K45'), ('warm', 'K46'), ('easy', 'K48 K49'), ('warm', 'K50'), ('tense', 'K51'),
         ('warm', 'K52'), ('sparse', 'K53'), ('rag', 'K54')]
MO = {i: m for m, ids in MOODS for i in ids.split()}
runs = []
for s in SH:
    if s['card'] is not False and s['id'] != 'NONE':
        r0 = 45  # chapter card sting: rising piano + whoosh
        for k, mm in enumerate([r0 + 24, r0 + 28, r0 + 31, r0 + 36]): put(M, tone(NOTE(mm), 1.6, 0.6, (1, .45, .2, .08)), s['g'] + 0.15 + k * 0.18, 0.16, (k - 1.5) * 0.2)
        put(X, smp('1796', None, 1.1), s['g'] - 0.4, 0.6); continue
    st = MO[s['id']]
    if runs and runs[-1][0] == st and abs(runs[-1][2] - s['g']) < 0.05: runs[-1][2] = s['g'] + s['d']
    else: runs.append([st, s['g'], s['g'] + s['d']])
pos = {}
for st, g0, g1 in runs:
    x = load('/home/user/w21/audio/mus/' + TRK[st] + '.mp3', 2); d = g1 - g0 + 1.0; o = pos.get(st, 0.0)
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
q = lambda i, ph: gs(i, TM_(i, ph))# ---------- per-shot foley (video 15, Rockefeller) ----------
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
# ---------- per-shot foley (video 24, The Plug) ----------
P = lambda i, q: gs(i, TM_(i, q))
def knock(i, t): [at(i, t + k * 0.32, thud(140, 0.25), 0.55) for k in range(3)]
def drain(i, t0, d, g=0.7): at(i, t0, gurgle(d), g); at(i, t0, water(d), g * 0.6)
def pen(i, t0, d=1.5, g=0.45): at(i, t0, scrib(d), g)
def whistle(d): t = ts(d); f = 2100 + 60 * np.sin(2 * np.pi * 5 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 0.2) * 0.12
def brush(i, t0, t1, g=0.4): [at(i, t, hp(noise(0.22), 0.3) * env(int(0.22 * SR), 0.03, 0.08), g) for t in np.arange(t0, t1, 0.3)]
# K01 payday buzz, cheer, tap gushes, drain gurgles
at('K01', 0.2, smp('0023', None, 1.0), 0.6); at('K01', 0.25, notif(), 0.5); drain('K01', 2.0, D('K01') - 2.5, 0.55); at('K01', 3.0, smp('0193', 'rnd', 3.0, 0.1, 0.5), 0.25)
# K02 calendar pages flip, balance drops
[at('K02', t, flip(), 0.6) for t in np.arange(0.4, 8.0, 1.9)]; [at('K02', t + 0.2, bleep(1, f=700), 0.3) for t in np.arange(0.4, 8.0, 1.9)]; at('K02', 8.6, paper(0.5), 0.35)
# K03 knock, door creak, toolbox set down, sink gurgle
knock('K03', 0.05); at('K03', 0.3, creak(0.6), 0.3); at('K03', 1.5, metal(), 0.35); at('K03', 3.0, gurgle(4.0), 0.25)
# K04 notebook taps
at('K04', 0.4, thud(220, 0.2), 0.5); at('K04', W('K04', 'MABEL') - 0.6, thud(300, 0.12), 0.5); at('K04', W('K04', 'MABEL') - 0.3, thud(300, 0.12), 0.5)
# K05 title card
at('K05', 0.1, whoosh(0.7), 0.4); at('K05', 0.6, ding(), 0.4)
# K07 Tokyo 1904: rickshaw, printing press clanks
hooves('K07', 0.5, 4.0, 0.15); at('K07', 1.0, press(D('K07') - 2.0), 0.35)
# K08 brush strokes for four questions
[at('K08', P('K08', q), scrib(0.8), 0.45) for q in ['coming in', 'save', 'spend', 'better']]
# K09 pen, tea sip
pen('K09', 1.0, 1.2); pen('K09', W('K09', 'PIP', 2) + 0.4, 2.0); at('K09', W('K09', 'MABEL') - 0.5, clink(), 0.3)
# K11 office keys, Gus eats
keys('K11', 0.0, D('K11'), 0.18); at('K11', 0.3, paper(0.4), 0.3)
# K12 flap board flips, transfer ping, confetti
flaps('K12', 0.6, 2.2, 0.5); at('K12', P('K12', 'twenty percent') + 1.0, tap_ok(), 0.45); at('K12', P('K12', 'twenty percent') + 1.4, pop(), 0.5); keys('K12', 0.0, D('K12'), 0.1)
# K13 phone opened and snapped shut
at('K13', W('K13', 'GUS', 2) + 2.0, reg_beep(), 0.3); at('K13', D('K13') - 2.2, click(), 0.8); keys('K13', 0.0, D('K13'), 0.1)
# K15 card tap beep, coins on counter
at('K15', 1.0, tap_ok(), 0.5); [at('K15', t, clink(), 0.55, rng.uniform(-0.3, 0.3)) for t in np.arange(P('K15', 'notes leave'), P('K15', 'notes leave') + 3.0, 0.45)]
# K16 auction gavel, bars rising
at('K16', 1.0, gavel(), 0.5); at('K16', P('K16', 'twice') - 0.5, whoosh(1.2), 0.3)
# K17 pen, delivery buzzes, bags rustle
pen('K17', 1.0, 1.4); [at('K17', t, notif(), 0.35) for t in (3.0, 4.2, 5.4)]; at('K17', W('K17', 'GUS', 2) + 0.5, paper(0.5), 0.3)
# K18 pages fill, strike-through
[at('K18', t, scrib(0.4), 0.35) for t in np.arange(0.5, D('K18') - 3, 1.1)]; at('K18', D('K18') - 2.5, scrib(0.6), 0.6)
# K20 boxes set down
[at('K20', 1.0 + k * 0.5, thud(250, 0.2), 0.5) for k in range(4)]
# K21 numbers pop as written
[at('K21', W('K21', 'PIP') + k * 1.2, pop(), 0.35) for k in range(3)]; at('K21', W('K21', 'MABEL', 1) + 0.3, ding(), 0.25)
# K22 bank: counting twenties, envelope
[at('K22', t, paper(0.15), 0.5) for t in np.arange(0.6, 4.2, 0.2)]; at('K22', W('K22', 'JUNE', 1) - 0.4, paper(0.4), 0.5)
# K23 envelope thinning, board game dice, final grin ding
[at('K23', t, paper(0.3), 0.4) for t in np.arange(2.0, D('K23') - 4, 3.0)]; at('K23', P('K23', 'first month') + 4, rattle(0.6), 0.4); at('K23', D('K23') - 2.5, ding(), 0.35)
# K25 ad pings, LAST CHANCE
at('K25', 1.0, notif(), 0.45); at('K25', 3.0, notif(), 0.4); at('K25', W('K25', 'PIP') - 0.4, tone(NOTE(84), 0.5, 0.4), 0.15)
# K26 flip to last page, pen
[at('K26', 0.4 + k * 0.18, flip(), 0.4) for k in range(6)]; pen('K26', 3.0, 2.5)
# K27 ad pops again, shrug
at('K27', 0.2, notif(), 0.4); at('K27', 3.0, whoosh(0.5), 0.2)
# K28 garage door rolls up, boxes topple
at('K28', 0.0, roll(1.6), 0.6); at('K28', W('K28', 'GUS', 1) - 0.3, creak(0.6), 0.4); at('K28', D('K28') - 4, thud(180, 0.3), 0.4)
# K30 kettle whistles, tea pour
at('K30', 0.0, whistle(2.5), 0.6); at('K30', 2.6, water(2.0, 0.5), 0.35); clinks('K30', W('K30', 'MABEL', 1), W('K30', 'MABEL', 1) + 1, 2)
# K31 card set down
at('K31', 0.5, paper(0.3), 0.4)
# K32 shoe brushing, shine ding
brush('K32', 1.2, 5.0); at('K32', W('K32', 'PIP') - 0.4, ding(), 0.35)
# K34 sports car purrs, honk
at('K34', 0.0, engine(D('K34')), 0.4); at('K34', 0.4, honk(), 0.4)
# K35 two sinks: big gush vs trickle
at('K35', 1.0, gush(4.0), 0.4); drain('K35', P('K35', 'huge tap'), 5.0, 0.5); at('K35', P('K35', 'huge tap') + 6, water(3.0, 0.3), 0.3)
# K36 restaurant door, gold card shine, envelopes
at('K36', 0.2, creak(0.5), 0.3); steps('K36', 0.3, 2.5, 0.35, 0.5); at('K36', W('K36', 'WENDELL', 1) + 0.5, ding(), 0.25); at('K36', W('K36', 'N') - 1.0, paper(0.5), 0.45)
# K37 bus arrives, doors, traffic
at('K37', 0.0, engine(D('K37')) * 0.8, 0.45); at('K37', 2.0, hp(noise(0.6), 0.2) * env(int(0.6 * SR), 0.05, 0.2), 0.5); at('K37', 5.0, honk(), 0.25); ticks('K37', 5.5, D('K37') - 0.5, 0.25)
# K39 month end pages, red circle
at('K39', 0.5, paper(0.6), 0.4); at('K39', P('K39', 'honest look') - 2.0, scrib(0.8), 0.6); at('K39', P('K39', 'honest look') - 1.2, buzz(0.3), 0.6)
# K40 taxi lines light up
[at('K40', W('K40', 'PIP') + k * 0.9, pop(), 0.4) for k in range(3)]; [at('K40', t, flip(), 0.35) for t in (0.2, 1.0, 1.8)]
# K41 bag packing, bus
at('K41', P('K41', 'packs a snack'), paper(0.5), 0.4); at('K41', W('K41', 'JUNE') - 4.0, engine(4.0), 0.4); steps('K41', W('K41', 'JUNE') - 4.0, W('K41', 'JUNE') - 1.0, 0.35, 0.55)
# K42 pencil chart, pops per year
pen('K42', 0.5, 4.0, 0.35); [at('K42', 1.0 + k * 2.0, pop(), 0.35) for k in range(4)]
# K44 fat pencil, chalky numbers
pen('K44', W('K44', 'MABEL', 1) - 0.2, 1.8, 0.55); at('K44', W('K44', 'N') + 0.5, whoosh(0.8), 0.3)
# K45 progress bar fills vs stuck
ticks('K45', 2.0, 12.0, 0.2); at('K45', W('K45', 'GUS') - 0.5, errbuzz(), 0.4); at('K45', W('K45', 'MABEL') + 1.0, cheer(1.2), 0.06)
# K46 table card, 35% glows
at('K46', 0.5, paper(0.3), 0.4); at('K46', D('K46') - 6, ding(), 0.3)
# K48 Stromi pins cards
[at('K48', W('K48', 'STROMI', k) - 0.2, thud(400, 0.12), 0.5) for k in range(1, 4)]
# K49 last two cards
[at('K49', W('K49', 'STROMI', k) - 0.2, thud(400, 0.12), 0.5) for k in range(0, 2)]
# K50 payday buzz, plug in, basin fills with coins
at('K50', 0.5, smp('0023', None, 1.0), 0.5); at('K50', W('K50', 'PIP') - 0.5, squeak(), 0.6); at('K50', W('K50', 'PIP'), water(D('K50') - W('K50', 'PIP') - 0.3, 0.6), 0.4); coins('K50', W('K50', 'PIP') + 0.4, D('K50') - 0.5, 6)
# K51 loud knock, door
knock('K51', 0.0); at('K51', 0.0, thud(120, 0.25), 0.6); at('K51', 0.4, creak(0.6), 0.3)
# K52 notebook slides, toolbox
at('K52', 0.2, paper(0.6), 0.5); at('K52', W('K52', 'MABEL') - 0.6, metal(), 0.25); at('K52', W('K52', 'N') + 0.3, ding(), 0.2)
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
w = wave.open('/home/user/w24/audio/mix24_v1.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes()); w.close()
json.dump({'act_len': ACT_LEN, 'total': TOTAL}, open('/home/user/w24/audio/acts24.json', 'w'))
print('ok', ACT_LEN)
