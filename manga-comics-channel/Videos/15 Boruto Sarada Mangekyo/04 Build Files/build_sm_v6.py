#!/usr/bin/env python3
"""v6: overlap rule 0.25 (SM_OVL), pages_es_v5, CAP. 10 tag marked (RECUERDO).
v5: big panels split into tiers + every panel offers two half-crops (new crops, overlap rule still applies); captions only on the script page; extra (blanked) pages are the last resort.
v4: + pages_es_v3 (70 extra pages, English balloons blanked) as fallback panels, Spanish-lettered pages preferred.
v3 (11 Dec, gate v7 no repeated frames): each shot piece = a new panel region (panels.json via Tools/mangacut/panels.py on pages_es_v2), never reused; pieces <= SM_MAXP s.\nv2 (11 Dec): pages from 00 Source/$SM_PAGES (default pages_es_v2), script key cap=TEXT_WITH_UNDERSCORES (Spanish caption card).
Sarada Mangekyo explained (ES) v1, 11 Dec 2026. Adapted from 12 One Piece 1202 Theory/04 Build Files/build_opt1202_v11.py.
Script line: PAGE | options | narration. PAGE = CCCC-PPP Boruto TBV page, Spanish re-lettered in 00 Source/pages_es_v1/cCCCC-PPP.jpg.
Chatterbox VO (05 Production/voice_es_cbx_v1, file = md5 of the line text). Every shot piece <= 4 s; odd pieces pull back to page context.
Usage: SM_SCRIPT=script_sm_es_v3.txt SM_VER=v1 python3 build_sm_v1.py  -> shots_sm_es_<VER>.json, 01 Script md + chapters.
Render: Tools/mangacut/mangacut_v6b.py shots.json out.mp4 ; mix: Tools/mangacut/mix_v6.py."""
import json, os, math, hashlib
import numpy as np, soundfile as sf
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
PAGES = os.path.join(V, '00 Source', os.environ.get('SM_PAGES', 'pages_es_v5')); BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
VO = os.path.join(V, '05 Production/voice_es_cbx_v1')
VER = os.environ.get('SM_VER', 'v1'); SCRIPT = os.environ.get('SM_SCRIPT', 'script_sm_es_v3.txt')
vo_name = lambda t: 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav'
OVL = float(os.environ.get('SM_OVL', '0.25'))  # v6: stricter overlap (judge counted near-repeats at 0.45)
MAXP = float(os.environ.get('SM_MAXP', '6.5'))
PAN = json.load(open(os.environ.get('SM_PANELS', os.path.join(HERE, 'panels_sm_v3.json'))))
USED, REPEATS = {}, []
def ov(a, b):
    ix = max(0, min(a[0] + a[2], b[0] + b[2]) - max(a[0], b[0])); iy = max(0, min(a[1] + a[3], b[1] + b[3]) - max(a[1], b[1]))
    return ix * iy / max(1e-6, min(a[2] * a[3], b[2] * b[3]))
def is_used(pg, box): return any(ov(box, u) > OVL for u in USED.get(pg, []))
def mark(pg, box): USED.setdefault(pg, []).append(box)
ALLP = sorted(PAN)
LETTERED = {f[1:-4] for f in os.listdir(os.path.join(V, '00 Source', 'pages_es_v2'))}  # Spanish-lettered pages first; pages_es_v3 extras have blanked balloons
def pieces_of(q):
    # a region and its sub-frames: big regions -> tiers (thirds) first; every panel also -> two halves (new crops, not repeats)
    out = []
    if q[2] * q[3] > 0.45:
        out += [[q[0], q[1] + q[3] * t / 3, q[2], q[3] / 3] for t in range(3)]
    else:
        out.append(q)
    halves = []
    for r in list(out):
        if r[2] * 1145 > r[3] * 784 * 1.2: halves += [[r[0], r[1], r[2] / 2, r[3]], [r[0] + r[2] / 2, r[1], r[2] / 2, r[3]]]
        else: halves += [[r[0], r[1], r[2], r[3] / 2], [r[0], r[1] + r[3] / 2, r[2], r[3] / 2]]
    return out, [h for h in halves if h[2] * h[3] > 0.03]
def cand_regions(pg, crop):
    pad = lambda q: [max(0, q[0] - 0.01), max(0, q[1] - 0.01), min(1 - max(0, q[0] - 0.01), q[2] + 0.02), min(1 - max(0, q[1] - 0.01), q[3] + 0.02)]
    def page(x):
        whole, halves = [], []
        for q in PAN.get('c' + x, []):
            if q[2] * q[3] <= 0.04: continue
            w_, h_ = pieces_of(pad(q)); whole += w_; halves += h_
        return [(x, q) for q in whole], [(x, q) for q in halves]
    w0, h0 = page(pg); out = [(pg, crop)] + w0 + h0
    ch = pg.split('-')[0]; near = sorted([x[1:] for x in ALLP if x[1:5] == ch and x[1:] != pg], key=lambda x: (x not in LETTERED, abs(int(x[5:]) - int(pg[5:]))))
    for x in near:
        w_, h_ = page(x); out += w_ + (h_ if x in LETTERED else [])
    return out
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
    # v3 (Pushpam 11 Dec 15:22 UTC, gate v7 "no repeated frames"): every piece shows a NEW panel region, never one used before
    # anywhere in the video (overlap > 45% of the smaller box = repeat). Pieces <= MAXP s (one continuous move each).
    n = max(1, math.ceil(dur / MAXP)); per = dur / n; used_t = 0.0; fr0 = 0
    cands = cand_regions(r['p'], [float(v) for v in o['c'].split(',')])
    picks = []
    for c in cands:
        if len(picks) == n: break
        if not is_used(c[0], c[1]): picks.append(c); mark(c[0], c[1])
    if len(picks) < n:
        n = max(1, len(picks)); per = dur / n
        if not picks: picks = [cands[0]]; REPEATS.append(r['p'])
    moves = ['in', 'left', 'out', 'right', 'up']
    for k in range(n):
        p = dict(sh); d = round(per if k < n - 1 else dur - used_t, 3); used_t += d
        nf = int(round(d * 30)); p['env'] = env[fr0:fr0 + nf]; fr0 += nf; p['dur'] = d
        pg, box = picks[k]; p['img'] = os.path.join(PAGES, f'c{pg}.jpg'); p['crop'] = box; p['move'] = moves[(i + k) % len(moves)]
        p['tag'] = 'BORUTO TBV · CAP. %d' % int(pg.split('-')[0]) + (' (RECUERDO)' if pg.startswith('0010') else '')
        if pg != r['p']: p.pop('cap', None)  # caption belongs to the script page only
        if k > 0:
            for key in ('gif', 'stamp', 'punch'): p.pop(key, None)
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
print('REPEATS', REPEATS); print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 2), 'min', words, 'words')
