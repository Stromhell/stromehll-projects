#!/usr/bin/env python3
"""Objective checks on a DRY vocal: pitch wobble (cents jitter on held notes) and sibilance per section.
Usage: python vocal_metrics.py VOCAL.wav  (needs numpy, librosa)"""
import sys, numpy as np, librosa
y, sr = librosa.load(sys.argv[1], sr=22050, mono=True)
f0, vf, _ = librosa.pyin(y, fmin=70, fmax=700, sr=sr, frame_length=2048, hop_length=256, resolution=0.02)
cents = 1200*np.log2(f0/110.0); hop = 256/sr
d = np.abs(np.diff(cents)); ok = vf[1:] & vf[:-1] & ~np.isnan(d)
held = ok & (d < 60)   # inside a note, not a jump
base = np.nanmean(d[held]); print(f"voiced {np.mean(vf)*100:.0f}% | mean frame jitter on held notes {np.nanmean(d[held]):.1f} cents (compare with the AI source vocal; higher = more warble)")
S = np.abs(librosa.stft(y, n_fft=2048, hop_length=512)); fr = librosa.fft_frequencies(sr=sr, n_fft=2048)
sib = S[(fr>5000)].sum(0)/(S.sum(0)+1e-9)
for s in range(0, int(len(y)/sr), 15):
    a, b = int(s/hop), int((s+15)/hop); m = held[a:b]
    j = np.nanmean(d[a:b][m]) if m.sum() > 20 else float('nan')
    sa, sb = int(s*sr/512), int((s+15)*sr/512)
    flag = " <- WOBBLY" if j > 1.4*base else ""
    print(f"{s//60}:{s%60:02d}-{(s+15)//60}:{(s+15)%60:02d}  jitter {j:5.1f} c  sibilance {np.mean(sib[sa:sb])*100:4.1f}%{flag}")
