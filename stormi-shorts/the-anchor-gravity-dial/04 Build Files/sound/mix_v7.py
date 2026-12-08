# Builds sound/mix.wav: VO (louder, Stormi rule) + 3 music beds + SFX cued from timing.json words.
import json, subprocess, numpy as np, re
SR = 48000
B = '/tmp/bt/'; SFX = '/mnt/project-files/2d-dynamic/shared/sfx/'; AUD = '/mnt/project-files/2d-ai-anime/what-if-calf-bull-10min/04 Build Files/engine/aud/'
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
T = json.load(open(B + 'production/acts/act1/timing.json')); S = T['shots']
for s in S: s['w'] = [w for w in T['words'] if w['s'] >= s['start'] - 0.05 and w['s'] < s['end']]
END = 3.2; TOT = S[-1]['end'] + END
N = int(TOT * SR); out = np.zeros(N, np.float32)
vo = load(B + 'production/acts/act1/vo.clean.wav')
import scipy.signal as _sg
_ir = (np.random.default_rng(3).standard_normal(int(0.35 * SR)) * np.exp(-np.arange(int(0.35 * SR)) / SR * 14)).astype(np.float32) * 0.04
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
lib = {k: load(SFX + k + '.wav') for k in ['tick', 'whoosh', 'whoosh_soft', 'hit', 'thud', 'pop', 'scrape', 'paper', 'footsteps', 'riser', 'swell', 'chime', 'crowd_cheer']}
lib['laugh'] = load(AUD + 'laugh0475.mp3')[: int(1.8 * SR)] * np.minimum(1, np.linspace(1.8, 0, int(1.8 * SR))).astype(np.float32)
t_ = np.arange(int(0.35 * SR)) / SR
lib['boing'] = (np.sin(2 * np.pi * (220 * t_ + 900 * t_ ** 2)) * np.exp(-t_ * 9) * 0.5).astype(np.float32)
rng = np.random.default_rng(7)
def noise(sec): return rng.standard_normal(int(sec * SR)).astype(np.float32)
def lp(x, a):  # one-pole lowpass
    y = np.empty_like(x); acc = 0.0
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x).astype(np.float32)
thunder = lp(noise(3), 0.995) * np.exp(-np.arange(3 * SR) / SR * 1.6).astype(np.float32) * 6
fx = np.zeros(N, np.float32); bedfx = np.zeros(N, np.float32)
# shot cues
place(fx, lib['footsteps'][: int(4 * SR)], 0.1, -14)
place(fx, lib['tick'], st(1) + 0.35, -6); place(fx, lib['tick'], st(1) + 0.5, -6); place(fx, lib['whoosh_soft'], st(1) + 0.5, -8)
place(fx, lib['tick'], st(2) + 0.45, -6); place(fx, lib['tick'], st(2) + 0.6, -6); place(fx, lib['thud'], st(2) + 0.75, -2); place(fx, lib['scrape'], st(2) + 0.78, -10)
place(fx, lib['paper'], st(3) + 0.4, -10); place(fx, lib['whoosh_soft'], st(3) + 0.1, -12)
place(fx, lib['whoosh'], W(4, 'wind') - 0.2, -14)
place(fx, lib['tick'], st(5) + 0.9, -6); place(fx, lib['swell'], W(5, 'because'), -14)
place(fx, lib['laugh'], W(7, 'kids'), -20); place(fx, lib['pop'], W(7, 'anchor') - 0.05, -6); place(fx, lib['thud'], st(7) + 0.55, -12)
for k in range(5): place(fx, lib['boing'], st(8) + 0.05 + k * (np.pi / 3.2), -10)
for k in range(4): place(fx, lib['boing'], st(9) + 0.05 + k * (np.pi / 3.6), -12)
place(fx, lib['footsteps'][: int(3.5 * SR)], st(9), -16)
place(fx, lib['riser'], st(10) - 0.8, -16); place(bedfx, thunder, st(10) + (S[10]['end'] - st(10)) * 0.7, -11)
for rx in ['^two', '^one', '^zero']: place(fx, lib['tick'], W(11, rx), -3)
place(fx, lib['hit'], W(11, '^zero'), -8)
place(fx, lib['whoosh'], st(12) + 0.1, -6); place(fx, lib['whoosh'], st(13) + 0.3, -14); place(fx, lib['whoosh'], W(13, 'wind'), -13)
place(bedfx, thunder, st(14) + 0.3, -14)
place(fx, lib['tick'], W(15, 'turned'), -5); place(fx, lib['tick'], W(15, 'eleven'), -3); place(fx, lib['thud'], W(15, 'eleven'), -4); place(fx, lib['tick'], W(15, 'twelve'), -3); place(fx, lib['thud'], W(15, 'twelve'), -5); place(fx, lib['scrape'], W(15, 'twelve'), -12)
place(fx, lib['whoosh'], st(16) + 0.2, -6); place(fx, lib['hit'], W(16, 'grabbed'), -4)
place(fx, lib['swell'], st(18), -10); place(fx, lib['chime'], st(18) + 1.2, -12)
place(fx, lib['footsteps'][: int(4.5 * SR)], st(19), -15); place(fx, lib['tick'], W(19, '^up'), -6)
place(fx, lib['pop'], S[-1]['vo_end'] + 0.4, -6); place(fx, lib['chime'], S[-1]['vo_end'] + 0.5, -10)
# wind + rain bed through the storm
a, b = st(10), st(18) + 3.5
bed = lp(noise(b - a + 2), 0.97) * 2.2 + lp(noise(b - a + 2), 0.6) * 0.18
env = np.clip(np.minimum((np.arange(len(bed)) / SR) / 1.2, (b - a + 2 - np.arange(len(bed)) / SR) / 5.0), 0, 1).astype(np.float32)
gust = (0.7 + 0.3 * np.sin(np.arange(len(bed)) / SR * 1.7)).astype(np.float32)
place(bedfx, bed * env * gust, a, -28)
# music: light -> storm -> warm, 1 s crossfades
mus = np.zeros(N, np.float32)
def bed_m(p, t0, t1, off=0.0):
    x = load(AUD + p)[int(off * SR):]; L = int((t1 - t0 + 1.0) * SR); x = np.resize(x, L) if len(x) < L else x[:L]
    e = np.ones(L, np.float32); f = int(SR * 1.0); e[:f] = np.linspace(0, 1, f); e[-f:] = np.linspace(1, 0, f); place(mus, x * e, max(0.0, t0 - 0.5))
bed_m('Folk Round.mp3', 0.0, st(10), 0); bed_m('Prelude and Action.mp3', st(10), st(18) + 0.5, 0); bed_m('At Rest.mp3', st(18) + 0.5, TOT, 0)
# duck music under voice
venv = np.convolve(np.abs(np.pad(vo, (0, max(0, N - len(vo))))[:N]), np.ones(int(0.25 * SR)) / (0.25 * SR), 'same')
duck = np.where(venv > 0.01, 10 ** (-18 / 20), 10 ** (-8 / 20)).astype(np.float32)
duck = np.convolve(duck, np.ones(int(0.2 * SR)) / (0.2 * SR), 'same').astype(np.float32)
vduck = np.where(venv > 0.01, 10 ** (-12 / 20), 1.0).astype(np.float32); vduck = np.convolve(vduck, np.ones(int(0.2 * SR)) / (0.2 * SR), 'same').astype(np.float32)
hits = fx * np.where(venv > 0.01, 10 ** (-4 / 20), 1.0).astype(np.float32)
mix = np.pad(vo, (0, max(0, N - len(vo))))[:N] * 10 ** (4 / 20) + mus * duck * 0.8 + hits * 0.85 + bedfx * vduck
fade = int(2.0 * SR); mix[-fade:] *= np.linspace(1, 0, fade).astype(np.float32)
mix /= max(1e-6, np.abs(mix).max()) / 0.95
from scipy.io import wavfile
wavfile.write(B + 'sound/premix.wav', SR, mix.astype(np.float32))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'sound/premix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', B + 'sound/mix_v7.wav'])
print('mix', TOT, 's')
