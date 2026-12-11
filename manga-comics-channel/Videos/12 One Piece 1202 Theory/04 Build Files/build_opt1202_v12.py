#!/usr/bin/env python3
"""One Piece 1202 theory (ES) v11: script_opt1202_es_v9.txt + caps v9 + Chatterbox VO (VO_DIR) + Spanish re-lettered pages (OP_PAGES_ROOT) -> shots_opt1202_es_v12.json + script md + chapters; 7 s end card.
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
CAPS = json.load(open(os.path.join(HERE, 'caps_opt1202_v9.json')))
rows, sec = [], None
for ln in open(os.path.join(HERE, os.environ.get('OP_SCRIPT', 'script_opt1202_es_v9.txt'))):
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

# v12 helpers: panel units per page (Tools/mangacut/panels_v1.py), global used list, nearest unused panel
sys.path.insert(0, '/mnt/project-files/manga-comics-channel/Tools/mangacut'); from panels_v1 import panels as _panels
from PIL import Image as _PI
USED, REPEATS, _UNITS = {}, [], {}
LETTERED = [l.strip() for l in os.environ.get('LETTERED', '').split(',') if l.strip()]
def iou(a, b):
    x1, y1 = max(a[0], b[0]), max(a[1], b[1]); x2, y2 = min(a[0] + a[2], b[0] + b[2]), min(a[1] + a[3], b[1] + b[3])
    it = max(0, x2 - x1) * max(0, y2 - y1); return it / (a[2] * a[3] + b[2] * b[3] - it)
def units(img):
    if img not in _UNITS:
        W, H = _PI.open(img).size; out = []
        for c in _panels(img):
            if c[2] * W > 2.2 * c[3] * H: out += [[c[0], c[1], c[2] / 2, c[3]], [c[0] + c[2] / 2, c[1], c[2] / 2, c[3]]]
            else: out.append(c)
        _UNITS[img] = out
    return _UNITS[img]
def subunits(img):  # v12b: new crop/angle inside a panel (gate v7 allows a new crop), 0.55-size corners
    out = []
    for c in units(img):
        for ax, ay in ((0, 0), (1, 0), (0, 1), (1, 1)):
            out.append([c[0] + c[2] * 0.45 * ax, c[1] + c[3] * 0.45 * ay, c[2] * 0.55, c[3] * 0.55])
    return out
def free(img, sub=False):
    return [u for u in (subunits(img) if sub else units(img)) if all(iou(u, v) < 0.3 for v in USED.get(img, []))]
def nearest_unit(img, crop, ch):
    cx, cy = crop[0] + crop[2] / 2, crop[1] + crop[3] / 2
    for sub in (False, True):
        f = free(img, sub)
        if f: return min(f, key=lambda u: (u[0] + u[2] / 2 - cx) ** 2 + (u[1] + u[3] / 2 - cy) ** 2)
    d = os.path.dirname(img); pg = int(os.path.basename(img)[6:9])
    for dist in range(1, 18):
        for q in (pg + dist, pg - dist):
            name = f'c{ch}-{q:03d}.jpg'; other = os.path.join(d, name)
            if name[:-4] in LETTERED and os.path.exists(other):
                f = free(other)
                if f: return (other, f[0])
    root = os.path.dirname(d)  # v12c: any lettered page of any chapter, panels first then new crops
    for sub in (False, True):
        for name in LETTERED:
            other = os.path.join(root, 'p' + name[1:5], name + '.jpg')
            if os.path.exists(other):
                f = free(other, sub)
                if f: return (other, f[0])
    return None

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
    # v12 (gate v7, Pushpam 11 Dec 15:22 UTC: no repeated frames): every piece gets a panel not shown before.
    n = max(1, math.ceil(dur / 4.8)); per = dur / n; used_t = 0.0; fr0 = 0
    page_key = sh['img'] if 'crop' in sh else None
    for k in range(n):
        p = dict(sh); d = round(per if k < n - 1 else dur - used_t, 3); used_t += d
        nf = int(round(d * 30)); p['env'] = env[fr0:fr0 + nf]; fr0 += nf; p['dur'] = d
        if page_key:
            want = sh['crop'] if k == 0 else None
            pick = None
            if want is not None and all(iou(want, u) < 0.3 for u in USED.get(page_key, [])): pick = want
            if pick is None: pick = nearest_unit(page_key, sh['crop'], ch)
            if pick is None: pick = sh['crop']; REPEATS.append((i + 1, k))
            img_used, crop_used = pick if isinstance(pick, tuple) else (page_key, pick)
            p['img'] = img_used; p['crop'] = crop_used; p['tag'] = f'MANGA · CAP. {os.path.basename(img_used)[1:5]}'; USED.setdefault(img_used, []).append(crop_used)
            m = ['in', 'left', 'out', 'right', 'up']; p['move'] = sh['move'] if k == 0 else m[(i + k) % 5]
            if k > 0:
                for key in ('gif', 'stamp', 'punch', 'cap'): p.pop(key, None)
                p['sfx'] = 'whoosh_soft' if k % 2 else None
        shots.append(p)
    t_now += dur
    md.append(f'{i + 1}. {r["text"]}  \n   _[{vis}, bg {sh["bg"]}{", gif " + o["gif"] if "gif" in o else ""}{", stamp " + o["stamp"] if "stamp" in o else ""}]_')
shots.append({'dur': 7.0, 'bg': 'halftone:#e3262e', 'img': f'{BR}/01 Drafts v2/ska_logo_1024.png', 'fit': 'height', 'margin': 0.55, 'move': 'in', 'amount': 0.04})
sf.write(os.path.join(VO, 'vo_full_v12.wav'), np.concatenate(parts), sr)
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.path.join(HERE, 'shots_opt1202_es_v12.json'), 'w'), indent=1)
words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(V, '01 Script', 'OPT1202_chapters_ES_v12.txt'), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(V, '01 Script', 'OPT1202_script_ES_v12.md'), 'w').write(
    f'# One Piece: que pasara en el 1202 (teoria), script v8 (ES)\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 5 s end screen. Voice Chatterbox Multilingual (LibriVox PD LatAm narrator reference).\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 1), 'min', words, 'words')
