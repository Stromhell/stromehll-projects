#!/usr/bin/env python3
"""JFN v2 (19 Dec 2026, listen check: same whoosh every 10-15 s = audio fatigue): sfx=NAME script key overrides the shot SFX, and plain cuts rotate whoosh_soft / paper / swell instead of one whoosh. JFN v1 (19 Dec 2026): copy of build_bo40p2_v3.py, Jump Festa Naruto header only. BO40P2 v3 (18 Dec 2026): page-crop lines split only past 7 s (edit rules v2 E5: cut every 5-8 s, motion never stops) and sub-crops zoom less (0.86/0.78) so they do not land on blanked balloons; art lines keep <=4.2 s chunks. BO40P2 v2 (18 Dec 2026, edit rules v2): + burst=a.png,b.png,... splits a line into quick colour-art shots (re-hook montage, E3) with a hit each; blur bg panels fill more (margin 1.0). BO40P2 v1 (18 Dec 2026, from build_bo40s_v1.py): + cap= Spanish caption (underscores=spaces) and a "MANGA · CAP. NN" proof tag on every page shot (mangacut_v6b keys cap/tag). BO40S v1 (16 Dec 2026, copy of build_op1202s_v1.py; header text only). v4: OP_PAGEROOT (balloon-cleaned pages). v3: every shot split into <=4.2 s chunks with new sub-crops/moves. v2: OP_VODIR (per-line VO dir, e.g. Chatterbox) + OP_VOFULL (full VO path). One Piece Imu (ES), copied from Boruto build_ch39.py build: script_op1200_es.txt -> per-line Kokoro VO (em_santa 1.1, es) + ' + os.environ.get('OP_SHOTS', 'shots_imu_es_v1.json') + ' + script md + chapters.
Adapted from 02 Demon Slayer Full Story/04 Build Files/build_full.py, but single chapter: first column = PAGE number, and every
line gives its own crop (c=x,y,w,h, normalised) so panels are hand-picked. Render with Tools/mangacut/mangacut_v5.py, mix with mix.py.
Usage: python3 build_ch39.py [--vo] [--force]"""
import json, os, sys
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
PAGES = os.environ.get('OP_PAGES', '/tmp/claude-0/op/p1201')
BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
VO = os.environ.get('OP_VODIR', os.path.join(V, '05 Production/voice_es')); os.makedirs(VO, exist_ok=True)  # VO files named by text hash so edits never shift/overwrite
import hashlib
vo_name = lambda t: 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav'
GAP = 0.22
rows, sec = [], None
for ln in open(os.path.join(HERE, os.environ.get('OP_SCRIPT', 'script_imu_es_v1.txt'))):
    ln = ln.rstrip('\n')
    if not ln or ln.startswith('#'): continue
    if ln.startswith('@'): sec = ln[1:].strip(); continue
    pg, opts, text = [x.strip() for x in ln.split('|', 2)]; o = {}
    for t in opts.split():
        k, _, v = t.partition('='); o[k] = v.replace('_', ' ') if k in ('stamp', 'cap') else (v or True)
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
    ch = int(o['ch']); pgname = f'c{ch:03d}-{r["p"]:03d}'; PDIR = os.environ.get('OP_PAGEROOT', '/tmp/claude-0/op') + f'/p{ch}'
    if 'burst' in o: o.setdefault('ai', o['burst'].split(',')[0])
    if 'ai' in o:
        sh['img'] = os.path.join(V, '03 Frames/art', o['ai']); sh['fit'] = 'auto'; sh['margin'] = 0.92; vis = 'ai:' + o['ai']
    elif 'page' in o:
        sh['img'] = os.path.join(PDIR, pgname + '.jpg'); sh['fit'] = 'width'; sh['margin'] = 0.62; sh['move'] = 'up'; sh['amount'] = 0.0; vis = pgname
    else:
        sh['img'] = os.path.join(PDIR, pgname + '.jpg'); sh['crop'] = [float(v) for v in o['c'].split(',')]
        sh['fit'] = 'auto'; sh['margin'] = 0.96; vis = f'{pgname} crop {o["c"]}'
    if o.get('punch'): sh['punch'] = True
    if 'cap' in o: sh['cap'] = o['cap']
    if 'ai' not in o: sh['tag'] = f'MANGA · CAP. {ch}'
    if 'gif' in o: sh['gif'] = {'file': f'gifs/{o["gif"]}.mp4', 'pos': o.get('gpos', 'br'), 'scale': 0.3, 'at': 0.25, 'tilt': -4 if i % 2 else 4}
    if 'stamp' in o: sh['stamp'] = {'text': o['stamp'], 'at': 0.3, 'wash': False, 'color': '#ffd23d'}
    ROT = ['whoosh_soft', 'paper', 'swell']
    sh['sfx'] = o['sfx'] if 'sfx' in o else ('hit' if o.get('punch') else ('pop' if 'gif' in o or 'stamp' in o else (ROT[(i // 3) % 3] if i % 3 == 0 else None)))
    # v3 (coordinator lesson 10 Dec: change the visual every 3-5 s, never hold >8 s): split EVERY shot into chunks of <= 4.2 s.
    if 'burst' in o:
        ims = o['burst'].split(','); n = len(ims); cd = round(dur / n, 3); fr = int(round(cd * 30))
        for k, im in enumerate(ims):
            c1 = {'dur': cd if k < n - 1 else round(dur - cd * (n - 1), 3), 'env': env[k * fr:(k + 1) * fr] if k < n - 1 else env[k * fr:], 'bg': 'black', 'move': ['in', 'left', 'right', 'out', 'up'][k % 5],
                  'img': os.path.join(V, '03 Frames/art', im), 'fit': 'cover', 'margin': 1.0, 'punch': True, 'sfx': 'hit' if k % 2 == 0 else 'whoosh_soft', 'amount': 0.1}
            shots.append(c1)
        t_now += dur
        md.append(f'{i + 1}. {r["text"]}  \n   _[burst {o["burst"]}]_'); continue
    if sh['bg'].startswith('blur') and 'crop' in sh: sh['margin'] = 1.0
    n = max(1, int(np.ceil(dur / (7.0 if 'crop' in sh else 4.2)))); cd = round(dur / n, 3); fr = int(round(cd * 30))
    POS = [(0.15, 0.25), (0.85, 0.3), (0.5, 0.75), (0.2, 0.8), (0.8, 0.7)]
    for k in range(n):
        c1 = dict(sh); c1['dur'] = cd if k < n - 1 else round(dur - cd * (n - 1), 3); c1['env'] = env[k * fr:(k + 1) * fr] if k < n - 1 else env[k * fr:]
        if k > 0:
            for key in ('gif', 'stamp', 'punch'): c1.pop(key, None)
            if k > 1: c1.pop('cap', None)
            c1['sfx'] = ['whoosh_soft', 'paper', 'swell'][(i + k) % 3] if k % 2 else None
            c1['move'] = ['left', 'in', 'right', 'out', 'up'][(i + k) % 5]
            if 'crop' in sh:
                c = sh['crop']; zx = 0.78 if k % 2 else 0.86; px, py = POS[(i + k) % 5]
                c1['crop'] = [c[0] + c[2] * (1 - zx) * px, c[1] + c[3] * (1 - zx) * py, c[2] * zx, c[3] * zx]
            elif sh.get('fit') == 'auto':
                c1['crop'] = [0.12 * ((i + k) % 2), 0.08 * (k % 3), 0.88, 0.84]
        shots.append(c1)
    t_now += dur
    md.append(f'{i + 1}. {r["text"]}  \n   _[{vis}, bg {sh["bg"]}{", gif " + o["gif"] if "gif" in o else ""}{", stamp " + o["stamp"] if "stamp" in o else ""}]_')
shots.append({'dur': 5.0, 'bg': 'halftone:#e3262e', 'img': f'{BR}/01 Drafts v2/ska_logo_1024.png', 'fit': 'height', 'margin': 0.55, 'move': 'in', 'amount': 0.04})
sf.write(os.environ.get('OP_VOFULL', os.path.join(VO, 'vo_full.wav')), np.concatenate(parts), sr)
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.path.join(HERE, '' + os.environ.get('OP_SHOTS', 'shots_imu_es_v1.json') + ''), 'w'), indent=1)
words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(V, '01 Script', os.environ.get('OP_CHAP', 'IMU_chapters_ES_v1.txt')), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(V, '01 Script', os.environ.get('OP_MD', 'IMU_script_ES_v1.md')), 'w').write(
    f'# Jump Festa NARUTO, script (ES)\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 5 s end screen. Voice ' + os.environ.get('OP_VOICE','Kokoro em_santa 1.1') + '.\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 1), 'min', words, 'words')
