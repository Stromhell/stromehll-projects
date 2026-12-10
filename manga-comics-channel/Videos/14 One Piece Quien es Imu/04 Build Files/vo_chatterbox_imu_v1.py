#!/usr/bin/env python3
"""Chatterbox Multilingual Spanish VO per script line (from 12 One Piece 1202 Theory/04 Build Files/vo_chatterbox_v1.py).
Adds: RESPELL map (TTS-only spelling fixes, file still named by md5 of the SCRIPT text, so build_imu_v2.py finds it),
and --only N,N (1-based line numbers) to redo chosen lines into OUTDIR (never touches other dirs).
Run: /tmp/claude-0/cbx/bin/python vo_chatterbox_imu_v1.py SCRIPT OUTDIR [--only 3,5]"""
import sys, os, hashlib, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
RESPELL = [('Imu no ', 'Imu, no '), ('Imu ya ', 'Imu, ya '), ('Mary Geoise', 'Mari Yois'), ('Joy Boy e Imu.', 'Yói Bói... e Ímu.'), ('Joy Boy', 'Yói Bói'), ('la D es', 'la letra D es'), ('Elbaph', 'Elbaf')]
S, OUT = sys.argv[1], sys.argv[2]
only = set(map(int, sys.argv[sys.argv.index('--only') + 1].split(','))) if '--only' in sys.argv else None
REF = '/mnt/project-files/manga-comics-channel/00 Channel/Voice/chatterbox_es/ref_exploradores_librivox_PD.wav'
os.makedirs(OUT, exist_ok=True)
m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
lines = [l.split('|', 2)[2].strip() for l in open(S) if '|' in l and not l.startswith('#')]
for i, t in enumerate(lines):
    if only and i + 1 not in only: continue
    f = os.path.join(OUT, 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav')
    if os.path.exists(f) and not only: continue
    say = t
    for a, b in RESPELL: say = say.replace(a, b)
    w = m.generate(say, language_id='es', audio_prompt_path=REF, exaggeration=0.6, cfg_weight=0.4)
    ta.save(f, w, m.sr); print(i + 1, '/', len(lines), flush=True)
