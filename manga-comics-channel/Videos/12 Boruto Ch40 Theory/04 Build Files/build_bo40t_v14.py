#!/usr/bin/env python3
"""v14 (10 Dec): + cap/who/tag Spanish caption + chapter chip (mangacut_v6), every shot split so no visual lasts > ~4.2 s (AI art too), outputs via env BO_OUT dir.
Boruto ch40 theory (ES), copied from 08 One Piece Gear 6 Theory build_opg6_v2.py.
One Piece 1199 (ES), copied from Boruto build_ch39.py build: script_op1198_es.txt -> per-line Kokoro VO (em_santa 1.1, es) + '+os.environ.get('BO_SHOTS','shots_bo40t_es_v2.json')+' + script md + chapters.
Adapted from 02 Demon Slayer Full Story/04 Build Files/build_full.py, but single chapter: first column = PAGE number, and every
line gives its own crop (c=x,y,w,h, normalised) so panels are hand-picked. Render with Tools/mangacut/mangacut_v5.py, mix with mix.py.
Usage: python3 build_ch39.py [--vo] [--force]"""
import json, os, sys
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
PAGES = os.environ.get('OP_PAGES', '/tmp/claude-0/op/pages')
BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
VO = os.environ.get('BO_VO') or os.path.join(V, '05 Production/voice_es'); os.makedirs(VO, exist_ok=True)  # VO files named by text hash so edits never shift/overwrite
import hashlib
vo_name = lambda t: 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav'
GAP = 0.22
rows, sec = [], None
for ln in open(os.environ['BO_SCRIPT']):
    ln = ln.rstrip('\n')
    if not ln or ln.startswith('#'): continue
    if ln.startswith('@'): sec = ln[1:].strip(); continue
    pg, opts, text = [x.strip() for x in ln.split('|', 2)]; o = {}
    for t in opts.split():
        k, _, v = t.partition('='); o[k] = v.replace('_', ' ') if k in ('stamp', 'cap', 'who', 'tag') else (v or True)
    rows.append(dict(sec=sec, p=int(pg), o=o, text=text))
if '--vo' in sys.argv:
    from kokoro_onnx import Kokoro
    k = Kokoro('/tmp/claude-0/kok/kokoro-v1.0.onnx', '/tmp/claude-0/kok/voices-v1.0.bin')
    for i, r in enumerate(rows):
        f = os.path.join(VO, vo_name(r['text']))
        if os.path.exists(f) and '--force' not in sys.argv: continue
        au, sr = k.create(r['text'], voice='em_santa', speed=1.1, lang='es'); sf.write(f, au, sr)
parts, shots, md, chapters, t_now, last = [], [], [], [], 0.0, None
for i, r in enumerate(rows):
    au, sr = sf.read(os.path.join(VO, vo_name(r['text'])))
    parts += [au, np.zeros(int(sr * GAP))]; dur = round(len(au) / sr + GAP, 3)
    hop = sr // 30; nfr = int(round(dur * 30)); x = np.concatenate([au, np.zeros(int(sr * GAP) + hop)])
    env = np.array([np.sqrt(np.mean(x[k * hop:(k + 1) * hop] ** 2)) for k in range(nfr)])
    env = np.clip(env / max(np.percentile(env, 95), 1e-6), 0, 1); env = [round(float(v), 2) for v in np.convolve(env, np.ones(4) / 4, mode='same')]
    if r['sec'] != last: chapters.append((t_now, r['sec'])); last = r['sec']
    o = r['o']; sh = {'env': env, 'dur': dur, 'bg': o.get('bg', 'paper'), 'move': o.get('move', 'in')}
    ch = int(o.get('ch', 39)); pgname = f'c{ch:03d}-{r["p"]:03d}'; PDIR = f'/tmp/claude-0/bo/p{ch}'
    if 'ai' in o:
        sh['img'] = os.path.join(V, '03 Frames/art', o['ai']); sh['fit'] = 'auto'; sh['margin'] = 0.92; vis = 'ai:' + o['ai']
    elif 'page' in o:
        sh['img'] = os.path.join(PDIR, pgname + '.jpg'); sh['fit'] = 'width'; sh['margin'] = 0.62; sh['move'] = 'up'; sh['amount'] = 0.0; vis = pgname
    else:
        sh['img'] = os.path.join(PDIR, pgname + '.jpg'); sh['crop'] = [float(v) for v in o['c'].split(',')]
        sh['fit'] = 'auto'; sh['margin'] = 0.96; vis = f'{pgname} crop {o["c"]}'
    if o.get('punch'): sh['punch'] = True
    if 'gif' in o: sh['gif'] = {'file': f'gifs/{o["gif"]}.mp4', 'pos': o.get('gpos', 'br'), 'scale': 0.3, 'at': 0.25, 'tilt': -4 if i % 2 else 4}
    if 'stamp' in o: sh['stamp'] = {'text': o['stamp'], 'at': 0.3, 'wash': False, 'color': '#ffd23d', 'y': 0.2 if 'cap' in o else 0.74}
    if 'cap' in o: sh['cap'] = {'text': o['cap'], 'at': 0.06, **({'who': o['who']} if 'who' in o else {})}
    if 'tag' in o: sh['tag'] = {'text': o['tag']}
    sh['sfx'] = 'hit' if o.get('punch') else ('pop' if 'gif' in o or 'stamp' in o else ('whoosh_soft' if i % 3 == 0 else None))
    n = max(1, int(np.ceil(dur / 4.2))) if dur > 4.6 else 1
    if n > 1:
        c = sh.get('crop') or [0.0, 0.0, 1.0, 1.0]; zx = 0.7; fr0 = 0
        anchors = [(0.85, 0.3), (0.15, 0.6), (0.5, 0.15), (0.2, 0.2), (0.8, 0.7)]
        for k in range(n):
            p = dict(sh); p['dur'] = round(dur / n, 3) if k < n - 1 else round(dur - round(dur / n, 3) * (n - 1), 3)
            nf = int(round(p['dur'] * 30)); p['env'] = env[fr0:fr0 + nf]; fr0 += nf
            if k > 0:
                ax, ay = anchors[(k - 1 + i) % len(anchors)]
                p['crop'] = [c[0] + c[2] * (1 - zx) * ax, c[1] + c[3] * (1 - zx) * ay, c[2] * zx, c[3] * zx]
                p['move'] = ['left', 'in', 'right', 'out'][(k + i) % 4]; p['sfx'] = 'whoosh_soft'
                for kk in ('punch', 'gif', 'stamp'): p.pop(kk, None)
                if p.get('cap'): p['cap'] = dict(p['cap'], at=0.0)
            shots.append(p)
    else:
        shots.append(sh)
    t_now += dur
    md.append(f'{i + 1}. {r["text"]}  \n   _[{vis}, bg {sh["bg"]}{", gif " + o["gif"] if "gif" in o else ""}{", stamp " + o["stamp"] if "stamp" in o else ""}]_')
shots.append({'dur': 5.0, 'bg': 'halftone:#e3262e', 'img': f'{BR}/01 Drafts v2/ska_logo_1024.png', 'fit': 'height', 'margin': 0.55, 'move': 'in', 'amount': 0.04})
sf.write(os.path.join(VO, 'vo_full_'+os.environ.get('BO_V','v2')+'.wav'), np.concatenate(parts), sr)
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.environ['BO_SHOTS'], 'w'), indent=1)
words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(os.environ['BO_OUT'], 'BO40T_chapters_ES_'+os.environ.get('BO_V','v2')+'.txt'), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(os.environ['BO_OUT'], 'BO40T_script_ES_'+os.environ.get('BO_V','v2')+'.md'), 'w').write(
    f'# Boruto: teorías capítulo 40, Stormi Knows Anime script (ES)\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 5 s end screen. Voice Chatterbox Multilingual ES.\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 1), 'min', words, 'words')
