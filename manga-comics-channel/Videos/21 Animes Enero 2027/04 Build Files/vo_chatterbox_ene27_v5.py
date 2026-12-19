#!/usr/bin/env python3
"""ENE27 v1 (18 Dec 2026, copy of vo_chatterbox_bo40s_v1.py with a new RESPELL map for English anime titles). Original doc: v1 (BO40S, from OP1202S v2): lines over 150 chars are spoken sentence by sentence and joined with 0.2 s gaps (v1 truncated or added 10 s of garbage on long lines); comma respell for "Imu no" dropped (made it sound like "humo").
Chatterbox Multilingual Spanish VO per script line (from 12 One Piece 1202 Theory/04 Build Files/vo_chatterbox_v1.py).
Adds: RESPELL map (TTS-only spelling fixes, file still named by md5 of the SCRIPT text, so build_imu_v2.py finds it),
and --only N,N (1-based line numbers) to redo chosen lines into OUTDIR (never touches other dirs).
Run: /tmp/claude-0/cbx/bin/python vo_chatterbox_op1202s_v2.py SCRIPT OUTDIR [--only 3,5]"""
import sys, os, hashlib, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
RESPELL = [('The Guy She Was Interested In Wasn\'t a Guy at All', 'De Gái, Shi Uós Ínterested In, Uásent a Gái at Ól'), ('CloverWorks', 'Clóver Uórks'), ('Bocchi the Rock', 'Bócchi de Rok'), ('Breed', 'Bríid'), ('Nirvana', 'Nirvána'), ('Jump Festa', 'Yamp Festa'), ('Stormi Knows Anime', 'Stórmi Nóus Ánime'), ('Bling Bang Bang Born', 'Blín, Bán, Bán, Bórn'), ('Frieren', 'Fríren'), ('Innocent Zero', 'Ínosent Síro'), ('dos episodios seguidos', 'dos capítulos seguidos'), ('Spice and Wolf, Merchant Meets the Wise Wolf', 'Spáis and Uólf, Mérchant Mits de Uáis Uólf'), ('Spice and Wolf', 'Spáis and Uólf'), ('Samurai Legend', 'Samurái Léyend'), ('The One Piece', 'De Uan Pis'), ('One Piece', 'Uan Pis'), ('One Punch Man', 'Uan Panch Man'), ('Sakamoto Days', 'Sakamoto Déis'), ('Shangri-La Frontier', 'Shangri La Fróntier'), ('Netflix', 'Nétflix'), ('Crunchyroll', 'Cránchirol'), ('Porno Graffitti', 'Porno Grafiti'), ('Fullmetal Alchemist', 'Fúlmetal Álquemist'), ('Attack on Titan', 'Átac on Táitan'), ('Wit Studio', 'Uit Estudio'), ('Creepy Nuts', 'Crípi Nats'), ('Innocent Zero', 'Ínosent Sírou'), ('FromSoftware', 'From Sóftuer'), ('Elden Ring', 'Élden Ring'), ('Frieren', 'Fríren'), ('Vinland Saga', 'Vínland Saga'), ('Shonen Jump', 'Shónen Yamp'), ('shonen', 'shónen'), ('Jujutsu Kaisen', 'Yuyutsu Káisen'), ('Hitoshi Iwaaki', 'Jitoshi Iwáki'), ('No Defeat', 'Nóu Difít'), ('Lawrence', 'Lórens'), ('Holo', 'Jolo'), ('Garou', 'Garóu'), ('MAPPA', 'Mapa'), ('Akane-banashi', 'Akane Banashi'), ('Parasyte', 'Párasait'), ('Slur', 'Eslur'), ('Bling Bang Bang Born', 'Bling Bang Bang Born'), ('East Blue', 'Ist Blu'), ('Detective Conan', 'Detective Cónan')]
S, OUT = sys.argv[1], sys.argv[2]
only = set(map(int, sys.argv[sys.argv.index('--only') + 1].split(','))) if '--only' in sys.argv else None
REF = '/mnt/project-files/manga-comics-channel/00 Channel/Voice/chatterbox_es/ref_exploradores_librivox_PD.wav'
os.makedirs(OUT, exist_ok=True)
m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
lines = [l.split('|', 2)[2].strip() for l in open(S) if l.startswith('- ') and l.count('|') >= 2]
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
