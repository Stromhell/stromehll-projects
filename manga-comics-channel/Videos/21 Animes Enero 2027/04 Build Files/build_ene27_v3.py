#!/usr/bin/env python3
"""ENE27 v3 (18 Dec 2026, ANIME-EDIT-RULES-v2): + "= TITLE | SUB" lines = 1.4 s silent question card (sting, sfx hit, starts a chapter);
E4: 16:9 colour stills fill the frame (fit cover), other images get the blurred-colour bg (mangacut_v7b bg "blur"); returns section start times to sections_ene27_<ver>.json for the burst/clip overlay.
v1 notes: ENE27 v1 (18 Dec 2026): January-2027 anime guide (ES). Adapted from 19 Boruto 40 Spoilers/04 Build Files/build_bo40s_v1.py.
Script line: '- | options | narration'. Options: img=PATH (relative to 03 Frames: kv/..., art/..., stills/...), bg, punch, stamp=TEXT_WITH_UNDERSCORES,
sy=, gif=NAME (03 Frames/gifs/NAME.mp4), tag=TEXT (source chip top-left). Extra images for the 2nd/3rd chunk of a long line:
img2=, img3= (so a split line shows NEW images, not sub-crops of one: viral-gate lesson). Without imgN the chunk falls back to a gentle crop.
VO: Chatterbox per-line wavs in 05 Production/voice_es named l_<md5(text)[:10]>.wav (vo_chatterbox_ene27_v1.py).
Usage: python3 build_ene27_v1.py   env ENE_SCRIPT (default script_ene27_es_v1.txt), ENE_VER (v1) -> shots_ene27_<ver>.json,
01 Script/ENE27_chapters_ES_<ver>.txt + ENE27_script_ES_<ver>.md, 05 Production/ENE27_vo_full_<ver>.wav. Render: Tools/mangacut/mangacut_v6b.py."""
import json, os, hashlib
from PIL import Image
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
VO = os.path.join(V, '05 Production/voice_es')
VER = os.environ.get('ENE_VER', 'v1'); SCRIPT = os.environ.get('ENE_SCRIPT', 'script_ene27_es_v1.txt')
vo_name = lambda t: 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav'
GAP = 0.22; CHUNK = 4.0
rows, sec = [], None
for ln in open(os.path.join(HERE, SCRIPT)):
    ln = ln.rstrip('\n')
    if not ln or ln.startswith('#'): continue
    if ln.startswith('@'): sec = ln[1:].strip(); continue
    if ln.startswith('='):
        t, _, sub = ln[1:].partition('|'); rows.append(dict(card=t.strip(), sub=sub.strip(), sec=None)); continue
    pg, opts, text = [x.strip() for x in ln.split('|', 2)]; o = {}
    for t in opts.split():
        k, _, v = t.partition('='); o[k] = v.replace('_', ' ') if k in ('stamp', 'tag') else (v or True)
    rows.append(dict(sec=sec, o=o, text=text))
parts, shots, md, chapters, t_now, last, sr = [], [], [], [], 0.0, None, 24000
CARD = 1.4; secs = []
def aspect(p):
    with Image.open(os.path.join(V, '03 Frames', p)) as im: return im.width / im.height
def place(c):
    if 1.6 < aspect(c['img']) < 1.9:
        c.update(fit='cover', margin=1.0, amount=0.05)
        if str(c.get('bg', '')).startswith('blur'): c['bg'] = 'black'
    else: c.update(bg='blur', fit='auto', margin=0.94)
for i, r in enumerate(rows):
    if 'card' in r:
        parts.append(np.zeros(int(sr * CARD))); shots.append({'dur': CARD, 'sting': {'title': r['card'], 'sub': r['sub'], 'color': '#e3262e'}, 'sfx': 'hit'})
        secs.append({'t': round(t_now, 3), 'kind': 'card', 'name': r['card']}); t_now += CARD; continue
    au, sr = sf.read(os.path.join(VO, vo_name(r['text'])))
    if au.ndim > 1: au = au.mean(1)
    parts += [au, np.zeros(int(sr * GAP))]; dur = round(len(au) / sr + GAP, 3)
    hop = sr // 30; nfr = int(round(dur * 30)); x = np.concatenate([au, np.zeros(int(sr * GAP) + hop)])
    env = np.array([np.sqrt(np.mean(x[k * hop:(k + 1) * hop] ** 2)) for k in range(nfr)])
    env = np.clip(env / max(np.percentile(env, 95), 1e-6), 0, 1); env = [round(float(v), 2) for v in np.convolve(env, np.ones(4) / 4, mode='same')]
    if r['sec'] != last:
        chapters.append((t_now - (CARD if shots and shots[-1].get('sting') else 0), r['sec'])); last = r['sec']; secs.append({'t': round(t_now, 3), 'kind': 'section', 'name': r['sec']})
    o = r['o']; imgs = [o['img']] + [o[k] for k in ('img2', 'img3', 'img4') if k in o]
    sh = {'env': env, 'dur': dur, 'bg': o.get('bg', 'paper'), 'move': o.get('move', 'in'), 'img': imgs[0], 'fit': 'auto', 'margin': 0.94}
    if o.get('punch'): sh['punch'] = True
    if 'gif' in o: sh['gif'] = {'file': f'gifs/{o["gif"]}.mp4', 'pos': o.get('gpos', 'br'), 'scale': 0.3, 'at': 0.25, 'tilt': -4 if i % 2 else 4}
    if 'stamp' in o: sh['stamp'] = {'text': o['stamp'], 'at': 0.3, 'wash': False, 'color': '#ffd23d', **({'y': float(o['sy'])} if 'sy' in o else {})}
    if 'tag' in o: sh['tag'] = o['tag']
    sh['sfx'] = 'hit' if o.get('punch') else ('pop' if 'gif' in o or 'stamp' in o else ('whoosh_soft' if i % 3 == 0 else None))
    n = max(1, int(np.ceil(dur / CHUNK)), len(imgs)); cd = round(dur / n, 3); fr = int(round(cd * 30))
    for k in range(n):
        c1 = dict(sh); c1['dur'] = cd if k < n - 1 else round(dur - cd * (n - 1), 3); c1['env'] = env[k * fr:(k + 1) * fr] if k < n - 1 else env[k * fr:]
        if k > 0:
            for key in ('gif', 'stamp', 'punch', 'tag'): c1.pop(key, None)
            c1['sfx'] = 'whoosh_soft' if k % 2 else None
            c1['move'] = ['left', 'in', 'right', 'out', 'up'][(i + k) % 5]
            if k < len(imgs): c1['img'] = imgs[k]
            else: c1['crop'] = [0.1 * ((i + k) % 2), 0.08 * (k % 3), 0.9, 0.84]
        place(c1); shots.append(c1)
    t_now += dur
    md.append(f'{len(md) + 1}. {r["text"]}  \n   _[{", ".join(imgs)}, bg {sh["bg"]}{", stamp " + o["stamp"] if "stamp" in o else ""}]_')
shots.append({'dur': 5.0, 'bg': 'halftone:#e3262e', 'img': f'{BR}/01 Drafts v2/ska_logo_1024.png', 'fit': 'height', 'margin': 0.55, 'move': 'in', 'amount': 0.04})
sf.write(os.path.join(V, '05 Production', f'ENE27_vo_full_{VER}.wav'), np.concatenate(parts), sr)
json.dump(secs, open(os.path.join(HERE, f'sections_ene27_{VER}.json'), 'w'), indent=1)
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.path.join(HERE, f'shots_ene27_{VER}.json'), 'w'), indent=1)
rows = [r for r in rows if 'text' in r]; words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(V, '01 Script', f'ENE27_chapters_ES_{VER}.txt'), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(V, '01 Script', f'ENE27_script_ES_{VER}.md'), 'w').write(
    f'# Los 10 animes más esperados de enero 2027, script (ES) {VER}\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 5 s end screen. Voice Chatterbox ES.\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 1), 'min', words, 'words')
