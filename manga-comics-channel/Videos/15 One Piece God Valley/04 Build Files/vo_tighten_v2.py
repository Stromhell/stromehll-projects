#!/usr/bin/env python3
"""v2 (God Valley, listen check said pace too fast): keep inner pauses up to 0.45 s (v1 0.32). Tighten Chatterbox lines: trim lead/tail silence, shorten any inner silence > 0.55 s to 0.3 s. usage: vo_tighten_v1.py INDIR OUTDIR"""
import sys, os, glob, numpy as np, soundfile as sf
I, O = sys.argv[1:3]; os.makedirs(O, exist_ok=True)
for f in sorted(glob.glob(os.path.join(I, 'l_*.wav'))):
    a, sr = sf.read(f); hop = int(sr * 0.02)
    e = np.array([np.sqrt(np.mean(a[k:k + hop] ** 2)) for k in range(0, len(a), hop)]); th = max(0.008, np.percentile(e, 90) * 0.025)
    v = e > th; idx = np.where(v)[0]
    if not len(idx): sf.write(os.path.join(O, os.path.basename(f)), a, sr); continue
    out, run = [], 0; s0 = max(0, idx[0] - 2); s1 = min(len(e), idx[-1] + 8)
    for k in range(s0, s1):
        if v[k]: run = 0
        else: run += 1
        if run * 0.02 <= 0.45 or v[k]: out.append(a[k * hop:(k + 1) * hop])
    sf.write(os.path.join(O, os.path.basename(f)), np.concatenate(out), sr)
