# vo_chatterbox_gv_v6 (11 Dec): v5 + "nivel S" -> "nivel ese" (read as "sí").
# vo_chatterbox_gv_v5 (11 Dec): v4 + Rocks->Rocs (listen heard "Brox").
#!/usr/bin/env python3
"""GV v4: respell One Piece Film, Toei, teaser (listen QA v3). GV v3: "que Davy D. Jones" -> "que Déivi Yons". GV v2 (listen QA v2): respell Davy D. -> Déivi Di, Rayleigh -> Réili, Ace -> Eis. v2: lines over 150 chars are spoken sentence by sentence and joined with 0.2 s gaps (v1 truncated or added 10 s of garbage on long lines); comma respell for "Imu no" dropped (made it sound like "humo").
Chatterbox Multilingual Spanish VO per script line (from 12 One Piece 1202 Theory/04 Build Files/vo_chatterbox_v1.py).
Adds: RESPELL map (TTS-only spelling fixes, file still named by md5 of the SCRIPT text, so build_imu_v2.py finds it),
and --only N,N (1-based line numbers) to redo chosen lines into OUTDIR (never touches other dirs).
Run: /tmp/claude-0/cbx/bin/python vo_chatterbox_imu_v1.py SCRIPT OUTDIR [--only 3,5]"""
import sys, os, hashlib, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
RESPELL = [('nivel S.', 'nivel ese.'), ('Rocks', 'Rocs'), ('One Piece Film God Valley', 'Uan Pís Film, Gód Váli'), ('Toei', 'Tóei'), ('teaser', 'tíser'), ('que Davy D. Jones', 'que Déivi Yons'), ('Davy D. Jones', 'Déivi Di Yons'), ('Davy D. Xebec', 'Déivi Di Zébec'), ('Rayleigh', 'Réili'), (' Ace.', ' Eis.'), ('God Valley', 'Gód Váli'), ('Xebec', 'Zébec'), ('Davy', 'Déivi'), ('Jones', 'Yons'), ('Roger', 'Róyer'), ('Shakky', 'Sháki'), ('Garling', 'Gárlin'), ('Teach', 'Tich'), ('Imu', 'Ímu'), ('Harald', 'Járald'), ('Domi Reversi', 'Dómi Revérsi'), ('Elbaph', 'Elbaf'), ('Shamrock', 'Shámrok'), ('Ginny', 'Yíni'), ('Jump Festa', 'Yamp Festa'), ('Nikyu Nikyu', 'Níkiu Níkiu'), ('Maffey', 'Máfei'), ('Sommers', 'Sómers'), ('Baad', 'Bad'), ('West Blue', 'Uest Blu'), ('Kuja', 'Kúya'), ('Haki', 'Jáki')]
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
