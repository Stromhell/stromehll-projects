#!/usr/bin/env python3
"""One Piece 1202 theory (ES) v9: script_opt1202_es_v8.txt + Chatterbox VO (VO_DIR, made by vo_chatterbox_v3.py) + Spanish re-lettered pages (OP_PAGES_ROOT) -> shots_opt1202_es_v10.json + script md + chapters.
Adapted from 02 Demon Slayer Full Story/04 Build Files/build_full.py, but single chapter: first column = PAGE number, and every
line gives its own crop (c=x,y,w,h, normalised) so panels are hand-picked. Render with Tools/mangacut/mangacut_v5.py, mix with mix.py.
Usage: python3 build_ch39.py [--vo] [--force]"""
import json, os, sys, math
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
PAGES = os.environ.get('OP_PAGES', '/tmp/claude-0/op/p1201')
BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
VO = os.path.join(V, os.environ.get('VO_DIR', '05 Production/voice_es_cbx_v1')); os.makedirs(VO, exist_ok=True)  # VO files named by text hash so edits never shift/overwrite
import hashlib
vo_name = lambda t: 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav'
GAP = 0.22
CAPS = json.load(open(os.path.join(HERE, 'caps_opt1202_v8.json')))
rows, sec = [], None
for ln in open(os.path.join(HERE, os.environ.get('OP_SCRIPT', 'script_opt1202_es_v8.txt'))):
    ln = ln.rstrip('\n')
    if not ln or ln.startswith('#'): continue
    if ln.startswith('@'): sec = ln[1:].strip(); continue
    pg, opts, text = [x.strip() for x in ln.split('|', 2)]; o = {}
    for t in opts.split():
        k, _, v = t.partition('='); o[k] = v.replace('_', ' ') if k == 'stamp' else (v or True)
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
    ch = int(o.get('ch', 1201)); pgname = f'c{ch:03d}-{r["p"]:03d}'; PDIR = os.path.join(os.environ.get('OP_PAGES_ROOT', '/tmp/claude-0/op'), f'p{ch}')  # v8: Spanish-lettered pages
    if 'ai' in o:
        sh['img'] = os.path.join(V, '03 Frames/art', o['ai']); sh['fit'] = 'auto'; sh['margin'] = 0.92; vis = 'ai:' + o['ai']
    elif 'page' in o:
        sh['img'] = os.path.join(PDIR, pgname + '.jpg'); sh['fit'] = 'width'; sh['margin'] = 0.62; sh['move'] = 'up'; sh['amount'] = 0.0; vis = pgname
    else:
        sh['img'] = os.path.join(PDIR, pgname + '.jpg'); sh['crop'] = [float(v) for v in o['c'].split(',')]
        sh['fit'] = 'auto'; sh['margin'] = 0.96; vis = f'{pgname} crop {o["c"]}'
    if o.get('punch'): sh['punch'] = True
    if 'gif' in o: sh['gif'] = {'file': f'gifs/{o["gif"]}.mp4', 'pos': o.get('gpos', 'br'), 'scale': 0.3, 'at': 0.25, 'tilt': -4 if i % 2 else 4}
    if 'stamp' in o: sh['stamp'] = {'text': o['stamp'], 'at': 0.3, 'wash': False, 'color': '#ffd23d'}
    sh['sfx'] = 'hit' if o.get('punch') else ('pop' if 'gif' in o or 'stamp' in o else ('whoosh_soft' if i % 3 == 0 else None))
    # v7: Spanish caption card + source tag on page panels; every piece <= 4 s (Boruto video-gate lesson: change visual every 3-5 s)
    if str(i + 1) in CAPS and 'ai' not in o: sh['cap'] = CAPS[str(i + 1)]
    if 'ai' not in o: sh['tag'] = f'MANGA · CAP. {ch}'
    n = max(1, math.ceil(dur / 4.0))
    if n == 1:
        shots.append(sh)
    else:
        base = sh.get('crop', [0, 0, 1, 1]); per = dur / n; used = 0.0; fr0 = 0
        moves = ['in', 'left', 'out', 'right', 'up']
        anchors = [(0.5, 0.5), (0.15, 0.3), (0.85, 0.3), (0.2, 0.8), (0.8, 0.8)]
        for k in range(n):
            p = dict(sh); d = round(per if k < n - 1 else dur - used, 3); used += d
            nf = int(round(d * 30)); p['env'] = env[fr0:fr0 + nf]; fr0 += nf; p['dur'] = d
            if k > 0:
                for key in ('gif', 'stamp', 'punch'): p.pop(key, None)
                zx = 0.7; ax, ay = anchors[k % len(anchors)]
                p['crop'] = [base[0] + base[2] * (1 - zx) * ax, base[1] + base[3] * (1 - zx) * ay, base[2] * zx, base[3] * zx]
                if k % 2 == 1 and 'crop' in sh:  # v8: odd pieces pull back to the wider page context (DS lesson: sub-crops of one panel read as one image)
                    ew, eh = min(1.0, base[2] * 1.8), min(1.0, base[3] * 1.8)
                    ex = min(max(0.0, base[0] + base[2] / 2 - ew / 2), 1 - ew); ey = min(max(0.0, base[1] + base[3] / 2 - eh / 2), 1 - eh)
                    from PIL import Image as _I; iw, ih = _I.open(sh['img']).size
                    eh = min(eh, ew * iw * 9 / (16 * ih)); ey = min(max(0.0, base[1] + base[3] / 2 - eh / 2), 1 - eh)  # v10: keep wide pulls 16:9 so no edge shows
                    p['crop'] = [ex, ey, ew, eh]; p.pop('cap', None); p['move'] = 'out'
                p['move'] = 'out' if (k % 2 == 1 and 'crop' in sh) else moves[k % len(moves)]; p['sfx'] = 'whoosh_soft' if k % 2 else None
            shots.append(p)
    t_now += dur
    md.append(f'{i + 1}. {r["text"]}  \n   _[{vis}, bg {sh["bg"]}{", gif " + o["gif"] if "gif" in o else ""}{", stamp " + o["stamp"] if "stamp" in o else ""}]_')
shots.append({'dur': 5.0, 'bg': 'halftone:#e3262e', 'img': f'{BR}/01 Drafts v2/ska_logo_1024.png', 'fit': 'height', 'margin': 0.55, 'move': 'in', 'amount': 0.04})
sf.write(os.path.join(VO, 'vo_full_v10.wav'), np.concatenate(parts), sr)
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.path.join(HERE, 'shots_opt1202_es_v10.json'), 'w'), indent=1)
words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(V, '01 Script', 'OPT1202_chapters_ES_v10.txt'), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(V, '01 Script', 'OPT1202_script_ES_v10.md'), 'w').write(
    f'# One Piece: que pasara en el 1202 (teoria), script v8 (ES)\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 5 s end screen. Voice Chatterbox Multilingual (LibriVox PD LatAm narrator reference).\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 1), 'min', words, 'words')
