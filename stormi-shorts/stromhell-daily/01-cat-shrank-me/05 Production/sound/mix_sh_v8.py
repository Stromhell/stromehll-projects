# "My Cat Shrank Me" mix: VO (denoised clone, +4 dB, no reverb) + one rhythmic bed (ducked) + SFX cued from timing.json. Writes sound/mix_vN.wav (never overwrites).
import json, subprocess, numpy as np, re, os
from scipy.io import wavfile
from scipy.signal import fftconvolve as fftconv
import scipy.signal as _sg
SR = 48000; B = '/tmp/sd/'; SFX = '/mnt/project-files/2d-dynamic/shared/sfx/'; MUS = '/mnt/project-files/2d-history/ethan-klein/04 Build Files/music/Investigations.mp3'
os.makedirs(B + 'sound', exist_ok=True)
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
T = json.load(open(B + 'production/acts/act1/timing.json')); S = T['shots']
for s in S: s['w'] = [w for w in T['words'] if w['s'] >= s['start'] - 0.05 and w['s'] < s['end']]
END = 3.2; TOT = S[-1]['end'] + END; N = int(TOT * SR)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'production/acts/act1/vo.wav', '-af', 'adeclick=w=55:o=75,agate=threshold=0.012:ratio=6:attack=4:release=180:range=0.02', '-ar', str(SR), '-ac', '1', B + 'sound/vo_gated.wav'], check=True)
vo = load(B + 'sound/vo_gated.wav')
_AC = [w for w in T['words'] if w['w'].lower().startswith('achoo')]
def sneeze():  # inhale "ah-ah" + sharp "CHOO" burst (noise + voiced buzz)
    n1 = int(0.45 * SR); t1 = np.arange(n1) / SR; inh = _sg.sosfilt(_sg.butter(2, [600, 3000], 'bp', fs=SR, output='sos'), rng.standard_normal(n1)) * (t1 / 0.45) ** 2 * 0.35
    n2 = int(0.4 * SR); t2 = np.arange(n2) / SR; env = np.minimum(1, t2 / 0.008) * np.exp(-t2 * 9)
    nz = _sg.sosfilt(_sg.butter(2, [1500, 7000], 'bp', fs=SR, output='sos'), rng.standard_normal(n2)) * env
    f0 = 260 - 120 * t2 / 0.4; bz = _sg.sawtooth(2 * np.pi * np.cumsum(f0) / SR) * env * 0.35; bz = _sg.sosfilt(_sg.butter(2, 2500, 'lp', fs=SR, output='sos'), bz)
    x = np.concatenate([inh, nz + bz]); return (x / np.abs(x).max()).astype(np.float32)

def place(buf, x, t, db=0.0):
    i = int(t * SR)
    if i >= N or i < 0: return
    x = x[: N - i] * (10 ** (db / 20)); buf[i:i + len(x)] += x
def st(i): return 0.0 if i == 0 else S[i]['start']
def W(i, rx, fb=0.5):
    for w in S[i]['w']:
        if re.search(rx, w['w'], re.I): return w['s']
    return st(i) + fb
lib = {k: load(SFX + k + '.wav') for k in ['tick', 'whoosh', 'whoosh_soft', 'hit', 'thud', 'pop', 'riser', 'swell', 'chime', 'heartbeat', 'scrape', 'breath', 'creak', 'paper_tear', 'tension', 'drone']}
rng = np.random.default_rng(7)
def wind(d, lvl):
    n = int(d * SR); x = rng.standard_normal(n); x = _sg.sosfilt(_sg.butter(2, [200, 2000], 'bp', fs=SR, output='sos'), x)
    x *= 1 + 0.45 * np.sin(2 * np.pi * 0.6 * np.arange(n) / SR); f = min(n, int(0.4 * SR)); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return (x / np.abs(x).max() * lvl).astype(np.float32)
def splash(d=0.7):
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n) * np.exp(-t * 7); x = _sg.sosfilt(_sg.butter(2, [400, 5000], 'bp', fs=SR, output='sos'), x)
    x += np.sin(2 * np.pi * (300 + 900 * t) * t) * np.exp(-t * 12) * 0.6; return (x / np.abs(x).max()).astype(np.float32)
def shrink(d=0.5, up=False):  # pitch zip
    n = int(d * SR); t = np.arange(n) / SR; f = (300 + 1600 * (t / d)) if up else (1900 - 1600 * (t / d)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 0.5
    return (x * 0.8).astype(np.float32)
def cut(x, d):
    x = x[: int(d * SR)].copy(); f = min(len(x), int(0.35 * SR)); x[-f:] *= np.linspace(1, 0, f); return x
fx = np.zeros(N, np.float32); vp_att = []
# 1 hook: ant steps, drop lands
place(fx, splash(), W(0, 'drop') - 0.05, -6); place(fx, lib['hit'], W(0, 'drop'), -12); place(fx, cut(lib['tension'], st(1)), 0.0, -18)
# 2 remote: click on 'click', shrink zip at end
place(fx, lib['tick'], W(1, 'click'), 0); place(fx, lib['tick'], W(1, 'button'), -6); place(fx, shrink(), S[1]['end'] - 0.5, -10); place(fx, lib['pop'], S[1]['end'], -8)
# 3 17 cm: paw tap, sniff on dust
place(fx, lib['thud'], W(2, 'toy'), -10); place(fx, lib['breath'], W(2, 'dust'), -14)
# 4 fall + land
place(fx, lib['whoosh'], W(3, 'fell'), -9); place(fx, lib['thud'], W(3, 'landed'), -7)
# 5 puck
place(fx, lib['whoosh'], st(4) + 0.1, -9); place(fx, lib['hit'], W(4, 'batted') + 0.15, 0); place(fx, lib['thud'], W(4, 'batted') + 0.15, -2); place(fx, cut(lib['scrape'], 1.4), W(4, 'batted') + 0.2, -6)
# 6 rice lift
place(fx, lib['shrink'] if False else shrink(), st(5) - 0.2, -14); place(fx, lib['riser'], W(5, 'lifted') - 1.2, -14); place(fx, lib['thud'], W(5, 'lifted') + 0.6, -10)
# 7 drop trap
place(fx, splash(), st(6) + 0.3, -3); place(fx, splash(0.9), W(6, 'wrapped') - 0.35, -10); place(fx, cut(lib['heartbeat'], st(7) - st(6)), st(6), -12)
# 8 tongue tear + slide out
place(fx, lib['paper_tear'], W(7, 'tore'), -8); place(fx, splash(0.5), W(7, 'tore') + 0.05, -9); place(fx, lib['whoosh_soft'], W(7, 'slid'), -9)
# 9 mite: creaky legs, click + shrink
place(fx, lib['creak'], W(8, 'turned'), -10); place(fx, lib['creak'], W(8, 'found'), -12); place(fx, lib['tick'], W(8, 'click'), -4); place(fx, shrink(), W(8, 'click') + 0.05, -10)
# 10 hurricane
place(fx, _sg.sosfilt(_sg.butter(2, 1000, 'lp', fs=SR, output='sos'), wind(st(10) - W(9, 'breathed'), 1.0)).astype(np.float32), W(9, 'breathed'), -12); place(fx, lib['breath'], W(9, 'breathed'), -6)
# 11 three clicks + drone
for k in range(3): place(fx, lib['tick'], st(10) + 0.3 + k * 0.35, -8)
place(fx, cut(lib['drone'], st(11) - st(10)), st(10), -12)
# 12 sneeze, paw slides, five clicks back up
ach = _AC[0]['s'] if _AC else W(11, 'sneezed') - 0.8
# the clone reads 'Achoo' flat: tuck it under a real sneeze
for ii in range(int((ach - 0.15) * SR), int((ach + 0.3) * SR)): vp_att.append(ii)
place(fx, sneeze(), ach - 0.5, -1); place(fx, lib['whoosh'], ach + 0.05, -6); place(fx, lib['hit'], ach + 0.05, -8); place(fx, lib['tick'], W(11, 'grow'), -4)
for k in range(5): place(fx, lib['pop'], W(11, 'Five') + k * 0.42, -13); place(fx, _sg.sosfilt(_sg.butter(2, 2500, 'lp', fs=SR, output='sos'), shrink(0.35, True)).astype(np.float32), W(11, 'Five') + k * 0.42, -16)
place(fx, lib['swell'], S[-1]['end'] - 0.3, -12); place(fx, lib['chime'], W(12, 'Would'), -12)
for i in range(1, len(S)): place(fx, lib['whoosh_soft'], S[i]['start'] - 0.15, -17)
tp = int((S[-1]['end'] - 0.6) * SR); n = N - tp; tt = np.arange(n) / SR
pad = sum(np.sin(2 * np.pi * f * tt) for f in (110, 164.8, 220, 277.2)) * 0.25 * np.minimum(1, tt / 0.6)
place(fx, (pad * 0.5).astype(np.float32), S[-1]['end'] - 0.6, -10)
mus = np.zeros(N, np.float32)
x = load(MUS); L = int((TOT + 1.0) * SR); x = np.resize(x, L) if len(x) < L else x[:L]; e = np.ones(L, np.float32); f = int(SR * 0.8); e[:f] = np.linspace(0, 1, f); place(mus, x * e, 0.0)
vp = np.pad(vo, (0, max(0, N - len(vo))))[:N]
if vp_att:
    a0, a1 = vp_att[0], vp_att[-1]; g = np.ones(a1 - a0, np.float32) * 10 ** (-40 / 20); f = int(0.03 * SR); g[:f] = np.linspace(1, g[f], f); g[-f:] = np.linspace(g[-f - 1], 1, f); vp[a0:a1] *= g
venv = fftconv(np.abs(vp), np.ones(int(0.25 * SR)) / (0.25 * SR), 'same')
duck = np.where(venv > 0.01, 10 ** (-22 / 20), 10 ** (-10 / 20)).astype(np.float32); duck[int((S[-1]['end'] - 0.3) * SR):] = 10 ** (-4 / 20); duck = fftconv(duck, np.ones(int(0.2 * SR)) / (0.2 * SR), 'same').astype(np.float32)
hits = fx * np.where(venv > 0.01, 10 ** (-4 / 20), 1.0).astype(np.float32)
mix = vp * 10 ** (4 / 20) + mus * duck * 0.45 + hits * 0.7
fade = int(1.0 * SR); mix[-fade:] *= np.linspace(1, 0, fade).astype(np.float32)
mix /= max(1e-6, np.abs(mix).max()) / 0.95
v = 1
while os.path.exists(f'{B}sound/mix_v{v}.wav'): v += 1
wavfile.write(B + 'sound/premix.wav', SR, mix.astype(np.float32))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'sound/premix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', f'{B}sound/mix_v{v}.wav'])
print('mix', round(TOT, 2), 's ->', f'mix_v{v}.wav')
