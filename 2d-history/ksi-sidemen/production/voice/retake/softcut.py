# Soften hard stops: for each (file, t) find the steepest level drop within +-80 ms of t and apply a 35 ms cosine fade into it. Keeps _orig copy in retake/.
import sys, shutil, os, numpy as np
from scipy.io import wavfile
for arg in sys.argv[1:]:
    f, t = arg.split('@'); t = float(t)
    o = 'retake/' + f.replace('/', '_') + '_presoft.wav'
    if not os.path.exists(o): shutil.copy(f, o)
    sr, x = wavfile.read(f); y = x.astype(np.float32)
    mono = y if y.ndim == 1 else y.mean(1)
    w = int(sr * .005); a, b = int((t - .08) * sr), int((t + .08) * sr)
    env = np.array([np.abs(mono[i:i + w]).max() for i in range(a, b, w)])
    k = int(np.argmax(env[:-2] - env[2:])); drop = a + (k + 2) * w
    n = int(sr * .035); s = max(0, drop - n)
    fade = (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, drop - s)))
    y[s:drop] = (y[s:drop].T * fade).T; y[drop:drop + int(sr * .02)] *= 0
    wavfile.write(f, sr, y.astype(x.dtype)); print(f, 'softened at', round(drop / sr, 3))
