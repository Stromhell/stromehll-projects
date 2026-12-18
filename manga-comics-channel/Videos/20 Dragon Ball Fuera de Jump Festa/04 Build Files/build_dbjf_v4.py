#!/usr/bin/env python3
"""DBJF v4 (18 Dec 2026): info cards never split (viral panel v3: cards "returned" after clip inserts). DBJF v3 (18 Dec 2026): info-card chunks no longer sub-cropped (text was cut). DBJF v2 (18 Dec 2026): ANIME-EDIT-RULES-v2 keys: burst=a,b,.. (E2 hook burst: 0.5 s trailer stills, SFX hit each, from art/clipstill_dbjf_X.jpg) +
title=card.png (last 1.6 s of the line, E2 title card), mont=a,b,.. (E3 re-hook montage, line split over stills), pre=card.png (E6: 1.8 s silent question card before the line,
VO gets matching silence). Older: DBJF v1 (18 Dec 2026, copy of build_bo40s_v1.py; header text + md title only). Env: OP_PAGEROOT (pages p{ch}/c{ch:03d}-{p:03d}.jpg), OP_VODIR, OP_VOFULL, OP_SCRIPT, OP_SHOTS, OP_CHAP, OP_MD, OP_VOICE. Older notes: BO40S v1 (copy of build_op1202s_v1.py). v4: OP_PAGEROOT (balloon-cleaned pages). v3: every shot split into <=4.2 s chunks with new sub-crops/moves. v2: OP_VODIR (per-line VO dir, e.g. Chatterbox) + OP_VOFULL (full VO path). One Piece Imu (ES), copied from Boruto build_ch39.py build: script_op1200_es.txt -> per-line Kokoro VO (em_santa 1.1, es) + shots json + script md + chapters.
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
    if 'pre' in r['o']:
        parts.append(np.zeros(int(sr * 1.8))); t_now += 1.8
        shots.append({'dur': 1.8, 'bg': 'black', 'img': os.path.join(V, '03 Frames/art', r['o']['pre']), 'fit': 'cover', 'move': 'in', 'amount': 0.06, 'punch': True, 'sfx': 'whoosh_soft'})
    parts += [au, np.zeros(int(sr * GAP))]; dur = round(len(au) / sr + GAP, 3)
    hop = sr // 30; nfr = int(round(dur * 30)); x = np.concatenate([au, np.zeros(int(sr * GAP) + hop)])
    env = np.array([np.sqrt(np.mean(x[k * hop:(k + 1) * hop] ** 2)) for k in range(nfr)])
    env = np.clip(env / max(np.percentile(env, 95), 1e-6), 0, 1); env = [round(float(v), 2) for v in np.convolve(env, np.ones(4) / 4, mode='same')]
    if r['sec'] != last: chapters.append((t_now, r['sec'])); last = r['sec']
    o = r['o']; sh = {'env': env, 'dur': dur, 'bg': o.get('bg', 'paper'), 'move': o.get('move', 'in')}
    ch = int(o['ch']); pgname = f'c{ch:03d}-{r["p"]:03d}'; PDIR = os.environ.get('OP_PAGEROOT', '/tmp/claude-0/op') + f'/p{ch}'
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
    STILL = lambda k: {'bg': 'black', 'img': os.path.join(V, '03 Frames/art', f'clipstill_dbjf_{k}.jpg'), 'fit': 'cover', 'amount': 0.1}
    if 'mont' in o:
        ks = o['mont'].split(','); cd = round(dur / len(ks), 3); fr = int(round(cd * 30))
        for k, key in enumerate(ks):
            c1 = dict(STILL(key), dur=cd if k < len(ks) - 1 else round(dur - cd * (len(ks) - 1), 3), env=env[k * fr:(k + 1) * fr], move=['in', 'left', 'out', 'right'][k % 4], sfx='whoosh_soft' if k % 2 == 0 else 'hit')
            if k == 0 and 'stamp' in sh: c1['stamp'] = sh['stamp']
            shots.append(c1)
        t_now += dur; md.append(f'{i + 1}. {r["text"]}  \n   _[re-hook montage {o["mont"]}]_'); continue
    pre_t = 0.0
    if 'burst' in o:
        for k, key in enumerate(o['burst'].split(',')):
            shots.append(dict(STILL(key), dur=0.5, env=env[k * 15:(k + 1) * 15], move=['in', 'out'][k % 2], punch=True, sfx='hit')); pre_t += 0.5
    tail = 1.6 if 'title' in o else 0.0
    if pre_t or tail:
        f0, f1 = int(round(pre_t * 30)), int(round((dur - tail) * 30)); full_env = env
        env = full_env[f0:f1]; dur = round(dur - pre_t - tail, 3); sh['env'] = env; sh['dur'] = dur
    # v3 (coordinator lesson 10 Dec: change the visual every 3-5 s, never hold >8 s): split EVERY shot into chunks of <= 4.2 s.
    # v4: info cards are ONE continuous moving shot (clips cover their tails), so a card never comes back after a clip
    n = 1 if 'ai' in o else max(1, int(np.ceil(dur / 4.2))); cd = round(dur / n, 3); fr = int(round(cd * 30))
    POS = [(0.15, 0.25), (0.85, 0.3), (0.5, 0.75), (0.2, 0.8), (0.8, 0.7)]
    for k in range(n):
        c1 = dict(sh); c1['dur'] = cd if k < n - 1 else round(dur - cd * (n - 1), 3); c1['env'] = env[k * fr:(k + 1) * fr] if k < n - 1 else env[k * fr:]
        if k > 0:
            for key in ('gif', 'stamp', 'punch'): c1.pop(key, None)
            c1['sfx'] = 'whoosh_soft' if k % 2 else None
            c1['move'] = ['left', 'in', 'right', 'out', 'up'][(i + k) % 5]
            if 'crop' in sh:
                c = sh['crop']; zx = 0.62 if k % 2 else 0.78; px, py = POS[(i + k) % 5]
                c1['crop'] = [c[0] + c[2] * (1 - zx) * px, c[1] + c[3] * (1 - zx) * py, c[2] * zx, c[3] * zx]
            # v3: info cards keep the whole card on later chunks (v2 sub-crops cut card text); only the move changes
        shots.append(c1)
    if tail:
        shots.append({'dur': tail, 'bg': 'black', 'img': os.path.join(V, '03 Frames/art', o['title']), 'fit': 'cover', 'move': 'in', 'amount': 0.05, 'punch': True, 'sfx': 'hit', 'env': full_env[f1:]})
    dur = dur + pre_t + tail; t_now += dur
    md.append(f'{i + 1}. {r["text"]}  \n   _[{vis}, bg {sh["bg"]}{", gif " + o["gif"] if "gif" in o else ""}{", stamp " + o["stamp"] if "stamp" in o else ""}]_')
shots.append({'dur': 5.0, 'bg': 'halftone:#e3262e', 'img': f'{BR}/01 Drafts v2/ska_logo_1024.png', 'fit': 'height', 'margin': 0.55, 'move': 'in', 'amount': 0.04, 'stamp': {'text': '¡NOS VEMOS!', 'at': 0.15, 'wash': False, 'color': '#ffd23d'}})
sf.write(os.environ.get('OP_VOFULL', os.path.join(VO, 'vo_full.wav')), np.concatenate(parts), sr)
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.path.join(HERE, '' + os.environ.get('OP_SHOTS', 'shots_imu_es_v1.json') + ''), 'w'), indent=1)
words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(V, '01 Script', os.environ.get('OP_CHAP', 'IMU_chapters_ES_v1.txt')), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(V, '01 Script', os.environ.get('OP_MD', 'IMU_script_ES_v1.md')), 'w').write(
    f'# Dragon Ball fuera de la Jump Festa, script (ES)\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 5 s end screen. Voice ' + os.environ.get('OP_VOICE','Kokoro em_santa 1.1') + '.\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 1), 'min', words, 'words')
