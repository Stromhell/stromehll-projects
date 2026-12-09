import json, os, subprocess, sys, wave
import numpy as np
sys.path.insert(0,'/tmp/p10')
SR = 48000
TL = json.load(open('/tmp/p10/build/timeline.json'))
K = TL['k']; DUR = TL['DUR']; N = int(DUR * SR) + SR
OUT = '/tmp/p10/mix'; os.makedirs(OUT, exist_ok=True)
A = '/tmp/p10/aud/'

def T(key): return K[key][0]
def E(key): return K[key][0] + K[key][1]
def load(path, ch=1, ss=0, t=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(ss)] + (['-t', str(t)] if t else []) + ['-i', path, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-']
    b = subprocess.run(cmd, capture_output=True).stdout
    x = np.frombuffer(b, np.float32)
    return x.reshape(-1, ch) if ch > 1 else x
def norm(x, peak=0.7):
    m = np.abs(x).max() or 1; return x * (peak / m)
def fade(x, fi=0.05, fo=0.05):
    x = x.copy(); a = int(fi * SR); b = int(fo * SR)
    sh = (-1,) + (1,) * (x.ndim - 1)
    if a: x[:a] *= np.linspace(0, 1, a).reshape(sh)
    if b: x[-b:] *= np.linspace(1, 0, b).reshape(sh)
    return x
def put(buf, x, t, g=1.0):
    i = int(t * SR)
    if i >= len(buf): return
    x = x[:len(buf) - i]; buf[i:i + len(x)] += x * g
def save(name, x):
    x = np.clip(x, -1, 1)
    if x.ndim == 1: x = x[:, None]
    w = wave.open(f'{OUT}/{name}.wav', 'wb'); w.setnchannels(x.shape[1]); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x[:int(DUR * SR)] * 32767).astype(np.int16).tobytes()); w.close()
def loop(x, d):
    n = int(d * SR); r = x
    while len(r) < n: r = np.concatenate([r, x])
    return r[:n]

# ---------- VO ----------
PICK={k:'_2' for k in '07_4 16_6 20_1 51_2 73_4 46_2 63_4 31_6 05_1 16_1 55_1'.split()}
PICK.update({k:'_t' for k in '02_1 02_5 16_2 17_5 43_5 70_2 73_7 74_2 11_2 65_1'.split()})
vo = np.zeros(N, np.float32); missing = 0
for k, st, d in TL['vo']:
    f = f"/tmp/p10/vs/{k}{PICK.get(k,'')}.wav"
    if not os.path.exists(f): missing += 1; continue
    x = load(f); x = fade(norm(x, 0.8), 0.01, 0.03)
    put(vo, x, st)
save('vo_raw', vo)
print('vo missing', missing)

# ---------- MUSIC (stereo) ----------
# (file, start key, end key|None, gain, source offset)
MUS = [
 ('Prelude and Action', None, '04_1', 0.9, 0),
 ('Master of the Feast', '04_1', '08_1', 0.8, 4),
 ('Anguish', '08_1', '12_1', 0.9, 6),
 ('At Rest', '12_1', '15_1', 1.0, 4),
 ('Thatched Villagers', '15_1', '26_1', 0.8, 2),
 ('Long Road Ahead', '26_1', '27_1', 0.8, 2),
 ('Sad Trio', '27_1', '35_1', 1.0, 8),
 ('Folk Round', '35_1', '37_1', 0.8, 2),
 ('Achaidh Cheide', '37_1', '45_1', 0.85, 2),
 ('Suonatore di Liuto', '45_1', '51_1', 0.8, 2),
 ('Crossing the Chasm', '51_1', '61_1', 0.85, 4),
 ('Lord of the Land', '61_1', '65_1', 0.8, 4),
 ('Heroic Age', '66_2', '71_1', 1.15, 2),
 ('At Rest', '71_1', None, 1.0, 30),
]
mus = np.zeros((N, 2), np.float32)
for name, a, b, g, off in MUS:
    t0 = 0 if a is None else T(a) - 0.6
    t1 = DUR if b is None else T(b) + 0.9
    if name == 'Lord of the Land': t1 = T('65_1') - 0.1
    d = t1 - t0
    x = load(A + name + '.mp3', 2, off)
    rms = np.sqrt((x[SR * 5:SR * 60] ** 2).mean()) or 1
    x = x * (0.09 / rms)
    r = x
    while len(r) < d * SR: r = np.concatenate([r, fade(x, 1.5, 1.5)])
    x = fade(r[:int(d * SR)], 1.4 if a else 0.3, 0.25 if name == 'Lord of the Land' else (4.5 if b is None else 1.5))
    put(mus, x, max(0, t0), g)
save('music', mus)

# ---------- AMBIENCE ----------
amb = np.zeros(N, np.float32)
def bed(file, a, b, g, off=0, fi=1.0, fo=1.2):
    x = load(A + file, 1, off); rms = np.sqrt((x ** 2).mean()) or 1
    x = loop(x * (0.06 / rms), b - a); put(amb, fade(x, fi, fo), a, g)
bed('s2969.mp3', T('04_1'), T('11_1'), 0.9, 5)          # games crowd
bed('s2969.mp3', T('61_1'), T('65_1') - 0.05, 1.0, 20, 1.0, 0.15)
bed('s2969.mp3', T('68_1'), T('71_1'), 0.45, 40)
bed('s1019.mp3', T('27_1') - 0.5, T('30_1'), 1.2, 5)     # rain, the fall
bed('s0595.mp3', T('25_1'), T('26_1'), 1.0, 3)           # winter wind
bed('s0595.mp3', T('46_1'), T('50_1'), 0.7, 10)
bed('s0595.mp3', T('65_1'), T('66_2'), 0.35, 20, 0.3, 0.5)
def one(file, t, g, ss=0, d=None, fo=0.4):
    x = load(A + file, 1, ss, d); put(amb, fade(norm(x, 0.5), 0.03, fo), t, g)
one('laugh0490.mp3', T('08_1') - 0.2, 0.5, 0, 4.5, 1.2)
one('laugh0475.mp3', T('07_3') + 1.0, 0.35, 0, 3)
one('s0237.mp3', E('06_1') - 1.0, 0.45, 0, 4.5, 1.5)
one('s0237.mp3', T('62_3') - 0.3, 0.5, 0, 4.5, 1.5)
one('s2363.mp3', E('69_1') - 0.3, 0.45, 0, 6, 2.5)
one('s2383.mp3', T('12_2'), 0.28)
one('s2383.mp3', T('29_1') + 0.6, 0.3)
one('s2383.mp3', T('66_2') + 0.4, 0.4)
one('s2383.mp3', T('74_3'), 0.25)
save('amb', amb)

# ---------- SFX (synth) ----------
import sfxlib as S
fx = np.zeros(N, np.float32)
def sx(sig, t, g=1.0): put(fx, np.asarray(sig, np.float32), max(0, t), g)
# chapter whooshes
for k in ['04_1','12_1','15_1','20_1','26_1','37_1','45_1','51_1','57_1','61_1','71_1']:
    sx(S.whoosh(0.7), T(k) - 0.45, 0.5)
# day-counter ticks on every "Day ..." line
man = json.load(open('/tmp/p10/manifest.json'))
for k, s in man:
    if s.startswith(('Day ', 'Year ', 'Around day')): sx(S.tick(), T(k) + 0.05, 0.7); sx(S.thunk(), T(k) + 0.12, 0.35)
# science inserts: soft chalk scratch
for k in ['17_1','18_2','19_1','21_2','23_2','36_2','38_3','39_2','41_2','42_1','43_2','54_1','58_2','73_2']:
    if k in K: sx(S.chalk(0.5), T(k) + 0.15, 0.45)
# story hits
sx(S.riser(1.6), T('01_2') - 0.2, 0.35); sx(S.impact(1.2), E('01_2') - 0.5, 0.7)
sx(S.impact(1.0), T('03_1') + 0.9, 0.8)
sx(S.thunk(), T('06_1') + 0.9, 0.8)
sx(S.grow(1.6), T('07_2'), 0.4); sx(S.thunk(), T('07_3') + 0.2, 0.6)
sx(S.impact(0.9, 80, 40), T('09_3'), 0.6)
sx(S.thunk(), T('20_3'), 0.6)
sx(S.whoosh(0.4), T('27_3') + 0.6, 0.8)
sx(S.impact(1.4, 110, 30), T('28_3') + 0.5, 1.0); sx(S.drone(3.0, 48), T('28_3') + 0.6, 0.35)
sx(S.grow(1.4), T('32_3'), 0.4); sx(S.thunk(), T('32_4'), 0.5)
sx(S.thunk(), T('35_1') + 0.8, 0.5)
sx(S.thunk(), T('49_1') + 0.9, 0.8)
sx(S.grow(1.5), T('50_3'), 0.4)
sx(S.impact(1.0), T('53_2'), 0.6)
sx(S.drone(5.0, 50), T('55_2'), 0.3)
sx(S.whoosh(0.5), T('64_1') + 0.5, 0.6); sx(S.impact(1.0, 120, 45), T('64_1') + 1.7, 0.9)
sx(S.drone(K['65_1'][1] + 1.0, 44), T('65_1'), 0.18)
for i in range(6): sx(S.impact(0.5, 70, 38), T('66_2') + 0.5 + i * 0.55, 0.35 + i * 0.05)   # hooves
sx(S.riser(1.8), T('67_4') - 1.7, 0.5); sx(S.impact(1.5, 90, 30), T('67_4') + 0.35, 1.0)
for i in range(8): sx(S.impact(0.45, 75, 36), T('68_1') + 0.3 + i * 0.6, 0.4)                # your steps
sx(S.whoosh(0.35), T('69_1') + 1.0, 0.7)
sx(S.impact(1.2), T('75_2') + 0.2, 0.5)
sx(S.riser(1.2), T('76_2') - 1.0, 0.3); sx(S.impact(1.3), T('76_2') + 0.1, 0.6)
save('sfx', fx)
print('built', DUR)
