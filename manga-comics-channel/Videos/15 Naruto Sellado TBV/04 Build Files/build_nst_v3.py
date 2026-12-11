#!/usr/bin/env python3
"""NST v3 (11 Dec 2026, visual QA v2): alt=PAGE c2=x,y,w,h -> second half of a line's chunks show another panel (no image held >8 s).
NST v2 (11 Dec 2026, video QA v2): small-crop chunks zoom in/out instead of panning (edge exposed fix).
NST v1 (11 Dec 2026): ¿Dónde está Naruto en Two Blue Vortex? Adapted from 13 Naruto Live Action build_nla_v7.py: pages = 00 Source/pages_es (Spanish re-lettered via balloon_ocr_v2 + letter_es_v4), VO = vo_chatterbox_v3 per-sentence files l_<md5>.wav in 05 Production/voice_cbx.
Usage: NST_VER=v2 python3 build_nst_v1.py"""

import json, os, sys, hashlib
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
PAGES = os.path.join(V, '00 Source/pages_es'); BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
VO = os.path.join(V, '05 Production', os.environ.get('NST_VODIR', 'voice_cbx')); os.makedirs(VO, exist_ok=True)
VER = os.environ.get('NST_VER', 'v2'); SCRIPT = os.environ.get('NST_SCRIPT', f'script_nst_es_{VER}.txt')
PHFIX = {'kakˈasi': 'kakˈaʃi', 'kˌisimˈoto': 'kˌiʃimˈoto', 'kisimˈoto': 'kiʃimˈoto'}
NEEDFIX = lambda t: any(w in t for w in ('Kakashi', 'Kishimoto'))
vo_name = lambda t: 'l_' + hashlib.md5((t + ('|ph1' if NEEDFIX(t) else '')).encode()).hexdigest()[:10] + '.wav'
GAP = 0.22; LEAD = 0.3
from PIL import Image as _I
SZ = lambda p: _I.open(p).size
rows, sec = [], None
for ln in open(os.path.join(HERE, SCRIPT)):
    ln = ln.rstrip('\n')
    if not ln or ln.startswith('#'): continue
    if ln.startswith('@'): sec = ln[1:].strip(); continue
    pg, opts, text = [x.strip() for x in ln.split('|', 2)]; o = {}
    for t in opts.split():
        k, _, v = t.partition('='); o[k] = v.replace('_', ' ') if k == 'stamp' else (v or True)
    rows.append(dict(sec=sec, p=pg, o=o, text=text))
vo_name = lambda t: 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav'  # vo_chatterbox_v3 naming
parts, shots, md, chapters, t_now, last = [], [], [], [], LEAD, None
for i, r in enumerate(rows):
    au, sr = sf.read(os.path.join(VO, vo_name(r['text'])))
    if au.ndim > 1: au = au.mean(1)
    if False:  # Chatterbox leaves ~1-1.5 s of silence: cut to the -40 dB edges with 0.05/0.15 s pads (from build_dsic2_v3)
        h = int(sr * 0.02); db = 20 * np.log10(np.array([np.sqrt(np.mean(au[k:k + h] ** 2)) for k in range(0, len(au) - h, h)]) + 1e-9); on = np.where(db > -40)[0]
        if len(on): au = au[max(0, on[0] * h - int(sr * 0.05)): min(len(au), (on[-1] + 1) * h + int(sr * 0.15))]
        fo = int(sr * 0.03); au = au.copy(); au[-fo:] *= np.linspace(1, 0, fo)
    if not parts: parts.append(np.zeros(int(sr * LEAD)))
    parts += [au, np.zeros(int(sr * GAP))]; dur = round(len(au) / sr + GAP, 3)
    hop = sr // 30; nfr = int(round(dur * 30)); x = np.concatenate([au, np.zeros(int(sr * GAP) + hop)])
    env = np.array([np.sqrt(np.mean(x[k * hop:(k + 1) * hop] ** 2)) for k in range(nfr)])
    env = np.clip(env / max(np.percentile(env, 95), 1e-6), 0, 1); env = [round(float(v), 2) for v in np.convolve(env, np.ones(4) / 4, mode='same')]
    if r['sec'] != last: chapters.append((0.0 if not chapters else t_now, r['sec'])); last = r['sec']
    o = r['o']; sh = {'env': env, 'dur': dur, 'bg': o.get('bg', 'paper'), 'move': o.get('move', 'in')}
    if 'es' in o:
        sh['img'] = os.path.join(V, '03 Frames/es', o['es'] + '.png'); sh['fit'] = 'auto'; sh['margin'] = 0.78; sh['amount'] = 0.05; vis = f'{r["p"]} ES captions {o["es"]}'
    elif 'ai' in o:
        sh['img'] = os.path.join(V, '03 Frames/art', o['ai']); sh['fit'] = 'auto'; sh['margin'] = 0.92; vis = 'ai:' + o['ai']
    elif 'page' in o:
        sh['img'] = os.path.join(PAGES, r['p'] + '.jpg'); sh['fit'] = 'width'; sh['margin'] = 0.62; sh['move'] = 'up'; sh['amount'] = 0.0; vis = r['p']
    else:
        sh['img'] = os.path.join(PAGES, r['p'] + '.jpg'); sh['crop'] = [float(v) for v in o['c'].split(',')]
        c_ = sh['crop']; sh['fit'] = 'auto'; sh['margin'] = 0.86 if c_[2] / c_[3] * 2 / 3 > 1.6 else 0.96; vis = f'{r["p"]} crop {o["c"]}'
    if o.get('punch'): sh['punch'] = True
    if 'gif' in o: sh['gif'] = {'file': f'gifs/{o["gif"]}.mp4', 'pos': o.get('gpos', 'br'), 'scale': 0.3, 'at': 0.25, 'tilt': -4 if i % 2 else 4}
    if 'stamp' in o: sh['stamp'] = {'text': o['stamp'], 'at': 0.3, 'wash': False, 'color': '#ffd23d', **({'y': float(o['sy'])} if 'sy' in o else {})}
    sh['sfx'] = 'hit' if o.get('punch') else ('pop' if 'gif' in o or 'stamp' in o else ('whoosh_soft' if i % 3 == 0 else None))
    n = max(1, int(np.ceil(dur / 4.0))); cuts = [round(dur * k / n, 3) for k in range(n + 1)]
    for k in range(n):
        c_ = dict(sh); c_['dur'] = round(cuts[k + 1] - cuts[k], 3); f0, f1 = int(round(cuts[k] * 30)), int(round(cuts[k + 1] * 30)); c_['env'] = env[f0:f1]
        if k and 'alt' in o and k >= n // 2:
            c_.pop('gif', None); c_.pop('stamp', None); c_.pop('punch', None)
            c_['img'] = os.path.join(PAGES, o['alt'] + '.jpg'); c_['crop'] = [float(v) for v in o.get('c2', '0,0,1,1').split(',')]
            b = c_['crop']; c_['fit'] = 'auto'; c_['margin'] = 0.86 if b[2] / b[3] * 2 / 3 > 1.6 else 0.96
            c_['move'] = ['in', 'out'][k % 2]; c_['amount'] = 0.06; c_['sfx'] = 'whoosh_soft' if k == n // 2 else None
            if not shots: c_['dur'] = round(c_['dur'] + LEAD, 3)
            shots.append(c_); continue
        if k:
            for kk in ('gif', 'stamp', 'punch'): c_.pop(kk, None)
            c_['sfx'] = 'whoosh_soft' if k % 2 else None; v = (k + i) % 3
            c_['move'] = ['left', 'out', 'right', 'in', 'down'][(k + i) % 5]
            if 'page' in o:
                c_['crop'] = [0, min(0.55, k / n * 0.75), 1, 0.45]; c_['fit'] = 'auto'; c_['margin'] = 0.86; c_['amount'] = 0.08
            elif 'es' in o:
                c_['amount'] = 0.06; c_['margin'] = [0.78, 0.74, 0.76][v]
            elif min(SZ(sh['img'])[0] * sh.get('crop', [0, 0, 1, 1])[2] * 0.62 / 700, SZ(sh['img'])[1] * sh.get('crop', [0, 0, 1, 1])[3] * 0.62 / 450) < 1:
                c_['amount'] = 0.12; c_['move'] = ['in', 'out'][k % 2]  # v2: no left/right pans on small crops (qa_auto edge exposed at 1:55, 2:37, 3:26 in v2)
            else:
                b0 = sh.get('crop', [0, 0, 1, 1]); zx = 0.62; x, y, w, h = b0
                c_['crop'] = [[x, y + h * (1 - zx) * 0.3, w * zx, h * zx], [x + w * (1 - zx), y + h * (1 - zx) * 0.5, w * zx, h * zx], [x + w * (1 - zx) / 2, y + h * (1 - zx) * 0.2, w * zx, h * zx]][v]
                c_['margin'] = 0.96
        if not shots: c_['dur'] = round(c_['dur'] + LEAD, 3); c_['env'] = [0.0] * int(LEAD * 30) + c_['env']
        shots.append(c_)
    t_now += dur
    md.append(f'{i + 1}. {r["text"]}  \n   _[{vis}, bg {sh["bg"]}{", gif " + o["gif"] if "gif" in o else ""}{", stamp " + o["stamp"] if "stamp" in o else ""}]_')
shots.append({'dur': 5.0, 'bg': 'halftone:#e3262e', 'img': f'{BR}/01 Drafts v2/ska_logo_1024.png', 'fit': 'height', 'margin': 0.55, 'move': 'in', 'amount': 0.04})
sf.write(os.path.join(VO, f'vo_full_{VER}.wav'), np.concatenate(parts), sr)
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.path.join(HERE, f'shots_nst_es_{VER}.json'), 'w'), indent=1)
words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(V, '01 Script', f'NST_chapters_ES_{VER}.txt'), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(V, '01 Script', f'NST_script_ES_{VER}.md'), 'w').write(
    f'# ¿Dónde está Naruto en Two Blue Vortex?, script {VER} (ES)\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 5 s end screen. Voice: {"Chatterbox Multilingual per sentence (vo_chatterbox_v3, LibriVox PD ref)"}.\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 1), 'min', words, 'words')
