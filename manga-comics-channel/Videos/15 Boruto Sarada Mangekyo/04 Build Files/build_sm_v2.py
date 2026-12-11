#!/usr/bin/env python3
"""v2 (11 Dec): pages from 00 Source/$SM_PAGES (default pages_es_v2), script key cap=TEXT_WITH_UNDERSCORES (Spanish caption card).
Sarada Mangekyo explained (ES) v1, 11 Dec 2026. Adapted from 12 One Piece 1202 Theory/04 Build Files/build_opt1202_v11.py.
Script line: PAGE | options | narration. PAGE = CCCC-PPP Boruto TBV page, Spanish re-lettered in 00 Source/pages_es_v1/cCCCC-PPP.jpg.
Chatterbox VO (05 Production/voice_es_cbx_v1, file = md5 of the line text). Every shot piece <= 4 s; odd pieces pull back to page context.
Usage: SM_SCRIPT=script_sm_es_v3.txt SM_VER=v1 python3 build_sm_v1.py  -> shots_sm_es_<VER>.json, 01 Script md + chapters.
Render: Tools/mangacut/mangacut_v6b.py shots.json out.mp4 ; mix: Tools/mangacut/mix_v6.py."""
import json, os, math, hashlib
import numpy as np, soundfile as sf
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
PAGES = os.path.join(V, '00 Source', os.environ.get('SM_PAGES', 'pages_es_v2')); BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
VO = os.path.join(V, '05 Production/voice_es_cbx_v1')
VER = os.environ.get('SM_VER', 'v1'); SCRIPT = os.environ.get('SM_SCRIPT', 'script_sm_es_v3.txt')
vo_name = lambda t: 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav'
GAP = 0.22
rows, sec = [], None
for ln in open(os.path.join(HERE, SCRIPT)):
    ln = ln.rstrip('\n')
    if not ln or ln.startswith('#'): continue
    if ln.startswith('@'): sec = ln[1:].strip(); continue
    pg, opts, text = [x.strip() for x in ln.split('|', 2)]; o = {}
    for t in opts.split():
        k, _, v = t.partition('='); o[k] = v.replace('_', ' ').strip('"') if k in ('stamp', 'cap') else (v or True)
    rows.append(dict(sec=sec, p=pg, o=o, text=text))
parts, shots, md, chapters, t_now, last = [], [], [], [], 0.0, None
for i, r in enumerate(rows):
    au, sr = sf.read(os.path.join(VO, vo_name(r['text'])))
    if au.ndim > 1: au = au.mean(1)
    parts += [au, np.zeros(int(sr * GAP))]; dur = round(len(au) / sr + GAP, 3)
    hop = sr // 30; nfr = int(round(dur * 30)); x = np.concatenate([au, np.zeros(int(sr * GAP) + hop)])
    env = np.array([np.sqrt(np.mean(x[k * hop:(k + 1) * hop] ** 2)) for k in range(nfr)])
    env = np.clip(env / max(np.percentile(env, 95), 1e-6), 0, 1); env = [round(float(v), 2) for v in np.convolve(env, np.ones(4) / 4, mode='same')]
    if r['sec'] != last: chapters.append((t_now, r['sec'])); last = r['sec']
    o = r['o']; ch = int(r['p'].split('-')[0])
    sh = {'env': env, 'dur': dur, 'bg': o.get('bg', 'paper'), 'move': o.get('move', 'in')}
    sh['img'] = os.path.join(PAGES, f'c{r["p"]}.jpg'); sh['crop'] = [float(v) for v in o['c'].split(',')]; sh['fit'] = 'auto'; sh['margin'] = 0.96
    vis = f'{r["p"]} crop {o["c"]}'
    if o.get('punch'): sh['punch'] = True
    if 'gif' in o: sh['gif'] = {'file': f'gifs/{o["gif"]}.mp4', 'pos': o.get('gpos', 'br'), 'scale': 0.3, 'at': 0.25, 'tilt': -4 if i % 2 else 4}
    if 'cap' in o: sh['cap'] = o['cap']  # v2: Spanish caption card, kept on every piece
    if 'stamp' in o: sh['stamp'] = {'text': o['stamp'], 'at': 0.3, 'wash': False, 'color': '#ffd23d'}
    sh['sfx'] = 'hit' if o.get('punch') else ('pop' if 'gif' in o or 'stamp' in o else ('whoosh_soft' if i % 3 == 0 else None))
    sh['tag'] = 'BORUTO TBV · CAP. %d' % ch if ch != 10 else 'BORUTO TBV · CAP. 10'
    n = max(1, math.ceil(dur / 4.0))
    if n == 1:
        shots.append(sh)
    else:
        base = sh['crop']; per = dur / n; used = 0.0; fr0 = 0
        moves = ['in', 'left', 'out', 'right', 'up']; anchors = [(0.5, 0.5), (0.15, 0.3), (0.85, 0.3), (0.2, 0.8), (0.8, 0.8)]
        iw, ih = Image.open(sh['img']).size
        for k in range(n):
            p = dict(sh); d = round(per if k < n - 1 else dur - used, 3); used += d
            nf = int(round(d * 30)); p['env'] = env[fr0:fr0 + nf]; fr0 += nf; p['dur'] = d
            if k > 0:
                for key in ('gif', 'stamp', 'punch'): p.pop(key, None)
                if k % 2 == 1:  # pull back to wider page context (one panel held 20 s reads as one image)
                    ew, eh = min(1.0, base[2] * 1.8), min(1.0, base[3] * 1.8)
                    eh = min(eh, ew * iw * 9 / (16 * ih))
                    ex = min(max(0.0, base[0] + base[2] / 2 - ew / 2), 1 - ew); ey = min(max(0.0, base[1] + base[3] / 2 - eh / 2), 1 - eh)
                    p['crop'] = [ex, ey, ew, eh]; p['move'] = 'out'
                else:
                    zx = 0.72; ax, ay = anchors[k % len(anchors)]
                    p['crop'] = [base[0] + base[2] * (1 - zx) * ax, base[1] + base[3] * (1 - zx) * ay, base[2] * zx, base[3] * zx]; p['move'] = moves[k % len(moves)]
                p['sfx'] = 'whoosh_soft' if k % 2 else None
            shots.append(p)
    t_now += dur
    md.append(f'{i + 1}. {r["text"]}  \n   _[{vis}, bg {sh["bg"]}{", gif " + o["gif"] if "gif" in o else ""}{", stamp " + o["stamp"] if "stamp" in o else ""}]_')
shots.append({'dur': 7.0, 'bg': 'halftone:#e3262e', 'img': f'{BR}/01 Drafts v2/ska_logo_1024.png', 'fit': 'height', 'margin': 0.55, 'move': 'in', 'amount': 0.04})
sf.write(os.path.join(VO, f'vo_full_{VER}.wav'), np.concatenate(parts), sr)
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.path.join(HERE, f'shots_sm_es_{VER}.json'), 'w'), indent=1)
words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(V, '01 Script', f'SM_chapters_ES_{VER}.txt'), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(V, '01 Script', f'SM_script_ES_{VER}.md'), 'w').write(
    f'# El Mangekyo de Sarada explicado (Ohirume), {SCRIPT} (ES)\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 7 s end card. Voice Chatterbox Multilingual ES.\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 2), 'min', words, 'words')
