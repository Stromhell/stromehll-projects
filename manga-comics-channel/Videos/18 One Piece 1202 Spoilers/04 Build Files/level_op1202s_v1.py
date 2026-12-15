#!/usr/bin/env python3
"""Level a raw mix to a target loudness with a lookahead true-peak limiter (numpy), because ffmpeg alimiter+AAC kept missing the -1 dBTP gate.
Usage: python3 level_op1202s_v1.py IN.wav OUT.wav --gain-db G --ceiling-db -2.0"""
import sys, numpy as np, soundfile as sf, scipy.signal as ss, scipy.ndimage as nd
inp, out = sys.argv[1], sys.argv[2]; g = float(sys.argv[sys.argv.index('--gain-db') + 1]); c = 10 ** (float(sys.argv[sys.argv.index('--ceiling-db') + 1]) / 20)
x, sr = sf.read(inp, dtype='float32'); x = x * 10 ** (g / 20)
if x.ndim == 1: x = x[:, None]
up = np.abs(ss.resample_poly(x, 4, 1, axis=0)).max(axis=1)        # 4x oversampled true-peak estimate
pk = up.reshape(-1, 4).max(axis=1)[:len(x)]
la = int(sr * 0.005); rel = int(sr * 0.08)
need = np.minimum(1.0, c / np.maximum(pk, 1e-9))                     # required gain per sample
need = nd.minimum_filter1d(need, size=2 * la + 1)                    # lookahead window
gr = np.minimum(need, nd.uniform_filter1d(need, size=rel))           # smooth release, never above required
gr = nd.uniform_filter1d(gr, size=la) ; gr = np.minimum(gr, need)
y = x * gr[:, None]
sf.write(out, y, sr, subtype='PCM_24'); print('max gr dB', round(20 * np.log10(gr.min()), 1))
