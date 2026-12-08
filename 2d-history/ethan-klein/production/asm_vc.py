# Rebuild acts/actN/vo_vc.wav from voice_vc/actN/vo-NN.wav using the ORIGINAL clips' trim points and wt.py gaps,
# so it lines up sample-for-sample with acts/actN/vo.wav and timing.json (no re-render needed).
import sys, glob, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
SR = 48000; P = '/home/user/stromehll-projects/2d-history/ethan-klein/production'
def load(p):
    sr, x = wavfile.read(p); x = x.astype(np.float32); x = x.mean(1) if x.ndim > 1 else x
    if np.max(np.abs(x)) > 2: x /= 32768
    if sr != SR: g = np.gcd(sr, SR); x = resample_poly(x, SR // g, sr // g)
    return x
for a in [int(s) for s in sys.argv[1].split(',')]:
    out = [np.zeros(int(.6 * SR))]
    for cp in sorted(glob.glob(f'{P}/voice/act{a}/vo-*.wav')):
        o = load(cp); v = load(cp.replace('/voice/', '/voice_vc/'))
        v = np.pad(v, (0, max(0, len(o) - len(v))))[:len(o)]
        idx = np.where(np.abs(o) > .012)[0]; s, e = max(0, idx[0] - int(.03 * SR)), idx[-1] + int(.12 * SR)
        out += [v[s:e], np.zeros(int(.55 * SR))]
    y = np.concatenate(out + [np.zeros(int(.4 * SR))]); ref = load(f'{P}/acts/act{a}/vo.wav')
    wavfile.write(f'{P}/acts/act{a}/vo_vc.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
    print(f'act{a}: vo_vc {len(y)/SR:.3f}s vs vo {len(ref)/SR:.3f}s')
