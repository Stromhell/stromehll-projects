#!/usr/bin/env python3
"""v1 (DBJF, copy of vo_chatterbox_bo40s_v1.py with Dragon Ball respells).
(BO40S notes:) lines over 150 chars split by sentence.
Chatterbox Multilingual Spanish VO per script line (from 12 One Piece 1202 Theory/04 Build Files/vo_chatterbox_v1.py).
Adds: RESPELL map (TTS-only spelling fixes, file still named by md5 of the SCRIPT text, so build_imu_v2.py finds it),
and --only N,N (1-based line numbers) to redo chosen lines into OUTDIR (never touches other dirs).
Run: /tmp/claude-0/cbx/bin/python vo_chatterbox_dbjf_v1.py SCRIPT OUTDIR [--only 3,5]"""
import sys, os, hashlib, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
RESPELL = [('Jump Original Art World', 'Yomp Oríyinal Art Guorld'), ('Jump Festa', 'Yomp Festa'), ('V Jump', 'Vi Yomp'), ('Shonen Jump', 'Shonen Yomp'), ('la Jump', 'la Yomp'), ('Shueisha', 'Shuéisha'), ('Saiyaman', 'Sáiyaman'), ('Metaphor ReFantazio', 'Métafor Refantasio'), ('Bulma', 'Bulma'), ('Akio Iyoku', 'Ákio Iyóku'), ('Iyoku', 'Iyóku'), ('Capsule Corporation Tokyo', 'Cápsul Corporéishon Tókio'), ('Bird Studio', 'Berd Estudio'), ('Genkidamatsuri', 'Guenkidamatsuri'), ('Fuji TV', 'Fúyi Ti Vi'), ('Crunchyroll', 'Cránchirol'), ('Super Divers', 'Súper Dáivers'), ('Dragon Ball SD', 'Dragon Ball Ese De'), ('Saiyaman X', 'Sáiyaman Equis'), ('Beerus', 'Bils'), ('Vegeta', 'Veguéta'), ('Gohan', 'Gojan'), ('Goten', 'Góten'), ('Dragon Ball', 'Dragon Bol')]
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
    import re, torch
    parts = [say] if len(say) <= 150 else [p for p in re.split(r'(?<=[.?!:])\s+', say) if p.strip()]
    ws = []
    for p in parts:
        ws += [m.generate(p, language_id='es', audio_prompt_path=REF, exaggeration=0.6, cfg_weight=0.4), torch.zeros(1, int(m.sr * 0.2))]
    w = torch.cat(ws[:-1], dim=1)
    ta.save(f, w, m.sr); print(i + 1, '/', len(lines), flush=True)
