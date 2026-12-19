#!/usr/bin/env python3
"""JFN v1 (19 Dec 2026): copy of Tools/mangacut/vo_chatterbox_v4.py with the Naruto/Jump Festa RESPELL list.
v4 (18 Dec 2026, BO40P2): + RESPELL map (TTS-only spellings for Japanese names; file name still md5 of the SCRIPT text) and --only N,N to redo chosen lines (overwrites only those, write to a NEW dir if a take must be kept).
v2 (10 Dec 2026, OPT1202 QA): Chatterbox Multilingual per SENTENCE (long lines broke: 10 s silence + blip), joined with 0.14 s gaps,
edge silence trimmed, each sentence checked (sec/word 0.2-0.75, no inner silence > 1.2 s) and retried up to 4 times. v3: sentences under 3 words merged with a neighbour.
Usage (chatterbox venv): python vo_chatterbox_v2.py SCRIPT OUTDIR [REF]. File names = md5 of the full line text (same as the builders)."""
import sys, os, re, hashlib, numpy as np, torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
S, OUT = sys.argv[1], sys.argv[2]
REF = sys.argv[3] if len(sys.argv) > 3 and not sys.argv[3].startswith('--') else '/mnt/project-files/manga-comics-channel/00 Channel/Voice/chatterbox_es/ref_exploradores_librivox_PD.wav'
os.makedirs(OUT, exist_ok=True)
m = ChatterboxMultilingualTTS.from_pretrained(device='cpu'); SR = m.sr
def trim(w, th=0.01):
    e = np.abs(w); idx = np.where(e > th)[0]
    return w[max(0, idx[0] - int(0.05 * SR)): idx[-1] + int(0.12 * SR)] if len(idx) else w
def ok(w, words):
    d = len(w) / SR; r = d / max(words, 1)
    h = int(0.05 * SR); env = np.array([np.abs(w[i:i + h]).max() for i in range(0, len(w) - h, h)])
    run = mx = 0
    for v in env:
        run = run + 1 if v < 0.01 else 0; mx = max(mx, run)
    return 0.2 <= r <= 0.75 and mx * 0.05 <= 1.2, r, mx * 0.05
RESPELL = [('Hokage', 'Jokágue'), ('Hollywood', 'Jólivud'), ('Shadow Rising', 'Shádou Ráising'), ('Shonen Jump', 'Shónen Yamp'), ('Jump Festa', 'Yamp Festa'), ('Jujutsu Kaisen Modulo', 'Yuyútsu Káisen Módulo'), ('Yahagi', 'Yajágui'), ('Destin Daniel Cretton', 'Déstin Dániel Crétton'), ('Shang Chi', 'Shang Chi'), ('Project Rasengan', 'Próyect Rasénguen'), ('Card Game', 'Card Guéim'), ('Ninku', 'Nínku'), ('Junko Takeuchi', 'Yunko Takeúchi'), ('Noriaki Sugiyama', 'Noriáki Suguiyáma'), ('Chie Nakamura', 'Chíe Nakamúra'), ('Kishimoto', 'Kishimóto')]
only = set(map(int, sys.argv[sys.argv.index('--only') + 1].split(','))) if '--only' in sys.argv else None
lines = [l.split('|', 2)[2].strip() for l in open(S) if '|' in l and not l.startswith('#')]
for i, t in enumerate(lines):
    f = os.path.join(OUT, 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav')
    if only is not None and i + 1 not in only: continue
    if os.path.exists(f) and only is None: continue
    say = t
    for a, b in RESPELL: say = say.replace(a, b)
    raw = [p for p in re.split(r'(?<=[.!?])\s+', say) if p.strip()]
    parts = []
    for p in raw:  # v3: sentences under 3 words get merged with a neighbour (alone they hallucinate)
        if parts and (len(p.split()) < 3 or len(parts[-1].split()) < 3): parts[-1] += ' ' + p
        else: parts.append(p)
    out = []
    for p in parts:
        best = None
        for k in range(4):
            w = trim(m.generate(p, language_id='es', audio_prompt_path=REF, exaggeration=0.6, cfg_weight=0.4)[0].numpy())
            good, r, sil = ok(w, len(p.split()))
            if good: best = w; break
            if best is None or abs(r - 0.42) < abs(len(best) / SR / len(p.split()) - 0.42): best = w
            print('  retry', i + 1, k, round(r, 2), sil, p[:40], flush=True)
        out += [best, np.zeros(int(0.14 * SR))]
    ta.save(f, torch.from_numpy(np.concatenate(out[:-1])).float()[None], SR); print(i + 1, '/', len(lines), flush=True)
