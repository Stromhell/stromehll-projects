# Compound-interest twins reel: VO (denoised clone, +4 dB) + 2 music beds (ducked) + SFX cued from timing.json words. Writes sound/mix_vN.wav (never overwrites).
import json, subprocess, numpy as np, re, os, sys
from scipy.io import wavfile
from scipy.signal import fftconvolve as fftconv
SR = 48000; B = '/tmp/lt/'; SFX = '/mnt/project-files/2d-dynamic/shared/sfx/'; AUD = '/mnt/project-files/2d-ai-anime/what-if-calf-bull-10min/04 Build Files/engine/aud/'
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
T = json.load(open(B + 'production/acts/act1/timing.json')); S = T['shots']
for s in S: s['w'] = [w for w in T['words'] if w['s'] >= s['start'] - 0.05 and w['s'] < s['end']]
END = 3.2; TOT = S[-1]['end'] + END; N = int(TOT * SR)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'production/acts/act1/vo_v2.wav', '-af', 'adeclick=w=55:o=75,agate=threshold=0.012:ratio=6:attack=4:release=180:range=0.02', '-ar', str(SR), '-ac', '1', B + 'sound/vo_gated.wav'], check=True)
vo = load(B + 'sound/vo_gated.wav')
import scipy.signal as _sg
_ir = (np.random.default_rng(3).standard_normal(int(0.3 * SR)) * np.exp(-np.arange(int(0.3 * SR)) / SR * 16)).astype(np.float32) * 0.03
vo = (vo + _sg.fftconvolve(vo, _ir)[: len(vo)]).astype(np.float32)
def place(buf, x, t, db=0.0):
    i = int(t * SR)
    if i >= N or i < 0: return
    x = x[: N - i] * (10 ** (db / 20)); buf[i:i + len(x)] += x
def st(i): return 0.0 if i == 0 else S[i]['start']
def W(i, rx, fb=0.5):
    for w in S[i]['w']:
        if re.search(rx, w['w'], re.I): return w['s']
    return st(i) + fb
lib = {k: load(SFX + k + '.wav') for k in ['footsteps', 'tick', 'whoosh', 'whoosh_soft', 'hit', 'thud', 'pop', 'stamp', 'coins', 'coins_cascade', 'riser', 'swell', 'chime', 'paper']}
fx = np.zeros(N, np.float32)
place(fx, lib['hit'], 0.05, -10); place(fx, lib['tick'], W(0, 'twin'), -6); place(fx, lib['coins_cascade'], W(0, 'twin') + 0.2, -14)
for rx in ['job', 'pay', 'flat']: place(fx, lib['stamp'], W(1, rx), -4)
place(fx, lib['whoosh_soft'], st(2) + 0.1, -10)
for k in range(10): place(fx, lib['thud'], st(3) + k / 3.2 + 0.18, -12)
place(fx, lib['pop'], st(3) + 0.05, -6)
for k in range(5): place(fx, lib['coins'], st(4) + 0.3 + k * 0.72, -14)
place(fx, lib['pop'], W(4, 'index'), -6); place(fx, lib['hit'], W(4, 'jumped'), -6); place(fx, lib['chime'], W(4, 'jumped') + 0.1, -10)
place(fx, lib['coins'], st(5) + 0.5, -16); place(fx, lib['coins'], st(5) + 1.6, -16)
g7 = S[6]; d7 = (S[7]['start'] if len(S) > 7 else g7['end']) - g7['start']
for k in range(1, 6): place(fx, lib['pop'], g7['start'] + 0.4 + (d7 - 0.7) * k / 6, -8)
place(fx, lib['pop'], st(7) + 0.05, -6)
for k in range(4): place(fx, lib['coins'], st(7) + 0.3 + k * 0.72, -15)
for k in range(8): place(fx, lib['tick'], st(8) + 0.25 + k * 0.18, -9)
place(fx, lib['chime'], W(8, '^Not'), -10)
place(fx, lib['hit'], W(9, 'cost'), -6); place(fx, lib['hit'], W(10, 'worth'), -4); place(fx, lib['riser'], W(10, 'worth') - 1.2, -16); place(fx, lib['coins_cascade'], W(10, 'worth') + 0.1, -10)
place(fx, lib['whoosh_soft'], st(11) + 0.1, -10); place(fx, lib['pop'], st(12) + 0.1, -6); place(fx, lib['chime'], S[-1]['vo_end'] + 0.5, -10)
for i in range(1, len(S)): place(fx, lib['whoosh_soft'], S[i]['start'] - 0.15, -16)
place(fx, lib['footsteps'][: int(3.5 * SR)], st(2), -16); place(fx, lib['footsteps'][: int(4.5 * SR)], st(11), -15)
for k in range(int(S[6]['start'] - st(5))): place(fx, lib['tick'], st(5) + 0.2 + k, -18)
mus = np.zeros(N, np.float32)
def bed_m(p, t0, t1, off=0.0):
    x = load(AUD + p)[int(off * SR):]; L = int((t1 - t0 + 1.0) * SR); x = np.resize(x, L) if len(x) < L else x[:L]
    e = np.ones(L, np.float32); f = int(SR * 1.0); e[:f] = np.linspace(0, 1, f); e[-f:] = np.linspace(1, 0, f); place(mus, x * e, max(0.0, t0 - 0.5))
bed_m('Folk Round.mp3', 0.0, st(9), 0); bed_m('At Rest.mp3', st(9), TOT + 1.0, 0); place(fx, lib['swell'], S[-1]['end'] - 0.2, -12)
vp = np.pad(vo, (0, max(0, N - len(vo))))[:N]
venv = fftconv(np.abs(vp), np.ones(int(0.25 * SR)) / (0.25 * SR), 'same')
duck = np.where(venv > 0.01, 10 ** (-18 / 20), 10 ** (-8 / 20)).astype(np.float32); duck[int((S[-1]['end'] - 0.3) * SR):] = 10 ** (-3 / 20); duck = fftconv(duck, np.ones(int(0.2 * SR)) / (0.2 * SR), 'same').astype(np.float32)
hits = fx * np.where(venv > 0.01, 10 ** (-4 / 20), 1.0).astype(np.float32)
mix = vp * 10 ** (4 / 20) + mus * duck * 0.8 + hits * 0.85
fade = int(1.0 * SR); mix[-fade:] *= np.linspace(1, 0, fade).astype(np.float32)
mix /= max(1e-6, np.abs(mix).max()) / 0.95
v = 1
while os.path.exists(f'{B}sound/mix_v{v}.wav'): v += 1
wavfile.write(B + 'sound/premix.wav', SR, mix.astype(np.float32))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'sound/premix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', f'{B}sound/mix_v{v}.wav'])
print('mix', TOT, 's ->', f'mix_v{v}.wav')
