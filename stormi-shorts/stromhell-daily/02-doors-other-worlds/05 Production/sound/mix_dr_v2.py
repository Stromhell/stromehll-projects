# "Doors to other worlds" mix: VO (denoised clone, +4 dB, no reverb) + one rhythmic bed (ducked) + SFX cued from timing.json. Writes sound/mix_vN.wav (never overwrites).
import json, subprocess, numpy as np, re, os
from scipy.io import wavfile
from scipy.signal import fftconvolve as fftconv
import scipy.signal as _sg
SR = 48000; B = '/tmp/dr/'; SFX = '/mnt/project-files/2d-dynamic/shared/sfx/'; MUS = '/tmp/dr/music/Hyperfun.mp3'
os.makedirs(B + 'sound', exist_ok=True)
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
T = json.load(open(B + 'eng/production/acts/act1/timing.json')); S = T['shots']
for s in S: s['w'] = [w for w in T['words'] if w['s'] >= s['start'] - 0.05 and w['s'] < s['end']]
END = 3.2; TOT = S[-1]['end'] + END; N = int(TOT * SR)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'eng/production/acts/act1/vo.wav', '-af', 'adeclick=w=55:o=75,deesser=i=0.3,agate=threshold=0.012:ratio=6:attack=4:release=180:range=0.02', '-ar', str(SR), '-ac', '1', B + 'sound/vo_gated.wav'], check=True)
vo = load(B + 'sound/vo_gated.wav')
def place(buf, x, t, db=0.0):
    i = int(t * SR)
    if i >= N or i < 0: return
    x = x[: N - i] * (10 ** (db / 20)); buf[i:i + len(x)] += x
def st(i): return 0.0 if i == 0 else S[i]['start']
def W(i, rx, fb=0.5):
    for w in S[i]['w']:
        if re.search(rx, w['w'], re.I): return w['s']
    return st(i) + fb
lib = {k: load(SFX + k + '.wav') for k in ['tick', 'whoosh', 'whoosh_soft', 'hit', 'thud', 'pop', 'riser', 'swell', 'chime', 'heartbeat', 'scrape', 'breath', 'creak', 'paper_tear', 'tension', 'drone', 'footsteps', 'door_slam']}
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
fx = np.zeros(N, np.float32)
# 1 hook: creak as door 5 cracks, teaspoon smashes through floor, door swings on 'opened'
place(fx, cut(lib['tension'], st(1)), 0.0, -16); place(fx, lib['creak'], 0.25, -12); place(fx, lib['whoosh'], 0.5, -12); place(fx, lib['hit'], 1.1, -2); place(fx, lib['thud'], 1.1, -2); place(fx, lib['swell'], W(0, 'opened') - 0.6, -9); place(fx, lib['creak'], W(0, 'dog'), -6)
# 2 hallway: footsteps, helmet click, chime on Biscuit
place(fx, cut(lib['footsteps'], max(0.5, W(1, 'Mum') - st(1))), st(1) + 0.1, -14); place(fx, lib['tick'], W(1, 'suit') + 0.3, -4); place(fx, lib['pop'], W(1, 'rule'), -10); place(fx, lib['chime'], W(1, 'Biscuit'), -12)
# 3 Moon: door whoosh, slow jump, rim clang
place(fx, lib['whoosh'], st(2) - 0.1, -8); place(fx, lib['whoosh_soft'], W(2, 'jump'), -6); place(fx, lib['riser'], W(2, 'jump') - 0.2, -16); place(fx, lib['hit'], W(2, 'rim'), -12); place(fx, lib['thud'], W(2, 'rim') + 1.4, -14)
# 4 Mars: thin wind, pop on boil
place(fx, lib['whoosh'], st(3) - 0.1, -8); place(fx, _sg.sosfilt(_sg.butter(2, 3000, 'hp', fs=SR, output='sos'), wind(st(4) - st(3), 1.0)).astype(np.float32), st(3), -24)
for k in range(4): place(fx, lib['pop'], W(3, 'boil') + 0.12 * k, -12 - k * 2)
# 5 Titan: thick low wind, cardboard flaps, riser into flight
place(fx, lib['whoosh'], st(4) - 0.1, -8); place(fx, _sg.sosfilt(_sg.butter(2, 600, 'lp', fs=SR, output='sos'), wind(st(5) - st(4), 1.0)).astype(np.float32), st(4), -14); place(fx, lib['scrape'], W(4, 'strapped'), -12)
place(fx, lib['riser'], W(4, 'flew') - 1.4, -10); place(fx, lib['whoosh'], W(4, 'flew'), -6)
for k in range(6): place(fx, lib['whoosh_soft'], W(4, 'flew') + 0.5 + k * 0.35, -16)
# 6 Biscuit flaps, pop on 'not'
for k in range(5): place(fx, lib['whoosh_soft'], st(5) + 0.2 + k * 0.45, -20)
place(fx, lib['pop'], W(5, 'not'), -8)
# 7 Jupiter: heavy thuds, failed jump, drone dive
place(fx, lib['whoosh'], st(6) - 0.1, -8); place(fx, lib['thud'], W(6, 'heavier'), -6); place(fx, lib['thud'], W(6, 'jump') + 0.4, -4); place(fx, lib['pop'], W(6, 'Nothing'), -10)
place(fx, cut(lib['drone'], st(7) - W(6, 'ground')), W(6, 'ground'), -10); place(fx, lib['whoosh'], W(6, 'ground'), -6)
# 8 neutron: heartbeat, riser, squash hit
place(fx, cut(lib['heartbeat'], max(0.5, W(7, 'near') - st(7))), st(7), -10); place(fx, lib['creak'], W(7, 'neutron') - 0.4, -8); place(fx, lib['riser'], W(7, 'near') - 1.2, -10)
place(fx, lib['hit'], W(7, 'near') + 0.35, 0); place(fx, lib['thud'], W(7, 'near') + 0.35, -2); place(fx, lib['pop'], W(7, 'atom'), -6)
# 9 slam, click, Biscuit
place(fx, lib['door_slam'], W(8, 'shut'), -4); place(fx, lib['tick'], W(8, 'click'), 0); place(fx, lib['creak'], W(8, 'click') + 0.1, -6); place(fx, lib['hit'], W(8, 'Biscuit'), -8)
place(fx, lib['swell'], S[-1]['end'] - 0.3, -12); place(fx, lib['chime'], W(9, 'Which'), -12)
for i in range(1, len(S)): place(fx, lib['whoosh_soft'], S[i]['start'] - 0.15, -17)
tp = int((S[-1]['end'] - 0.6) * SR); n = N - tp; tt = np.arange(n) / SR
pad = sum(np.sin(2 * np.pi * f * tt) for f in (110, 164.8, 220, 277.2)) * 0.25 * np.minimum(1, tt / 0.6)
place(fx, (pad * 0.5).astype(np.float32), S[-1]['end'] - 0.6, -10)
mus = np.zeros(N, np.float32)
x = load(MUS); L = int((TOT + 1.0) * SR); x = np.resize(x, L) if len(x) < L else x[:L]; e = np.ones(L, np.float32); f = int(SR * 0.8); e[:f] = np.linspace(0, 1, f); place(mus, x * e, 0.0)
vp = np.pad(vo, (0, max(0, N - len(vo))))[:N]
venv = fftconv(np.abs(vp), np.ones(int(0.25 * SR)) / (0.25 * SR), 'same')
duck = np.where(venv > 0.01, 10 ** (-22 / 20), 10 ** (-10 / 20)).astype(np.float32); duck[int((S[-1]['end'] - 0.3) * SR):] = 10 ** (-4 / 20); duck = fftconv(duck, np.ones(int(0.2 * SR)) / (0.2 * SR), 'same').astype(np.float32)
hits = fx * np.where(venv > 0.01, 10 ** (-4 / 20), 1.0).astype(np.float32)
mix = vp * 10 ** (4 / 20) + mus * duck * 0.45 + hits * 0.7
fade = int(1.8 * SR); mix[-fade:] *= np.linspace(1, 0, fade).astype(np.float32)
mix /= max(1e-6, np.abs(mix).max()) / 0.95
v = 1
while os.path.exists(f'{B}sound/mix_v{v}.wav'): v += 1
wavfile.write(B + 'sound/premix.wav', SR, mix.astype(np.float32))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'sound/premix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', f'{B}sound/mix_v{v}.wav'])
print('mix', round(TOT, 2), 's ->', f'mix_v{v}.wav')
