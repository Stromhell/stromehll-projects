#!/usr/bin/env python3
"""Chatterbox Multilingual (MIT, resemble-ai) Spanish VO per script line, files named by text hash (same as build_opt1202).
Run with the chatterbox venv: /tmp/claude-0/cbx/bin/python vo_chatterbox_v1.py SCRIPT OUTDIR [REF]
Setup: python3 -m venv cbx && cbx/bin/pip install chatterbox-tts "setuptools<81"
Ref = public-domain LibriVox narrator (Los Exploradores Españoles del Siglo XVI, 20 s from 1:00), default settings exaggeration 0.6 cfg 0.4."""
import sys, os, hashlib, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
S, OUT = sys.argv[1], sys.argv[2]
REF = sys.argv[3] if len(sys.argv) > 3 else '/mnt/project-files/manga-comics-channel/00 Channel/Voice/chatterbox_es/ref_exploradores_librivox_PD.wav'
os.makedirs(OUT, exist_ok=True)
m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
lines = [l.split('|', 2)[2].strip() for l in open(S) if '|' in l and not l.startswith('#')]
for i, t in enumerate(lines):
    f = os.path.join(OUT, 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav')
    if os.path.exists(f): continue
    w = m.generate(t, language_id='es', audio_prompt_path=REF, exaggeration=0.6, cfg_weight=0.4)
    ta.save(f, w, m.sr); print(i + 1, '/', len(lines), flush=True)
