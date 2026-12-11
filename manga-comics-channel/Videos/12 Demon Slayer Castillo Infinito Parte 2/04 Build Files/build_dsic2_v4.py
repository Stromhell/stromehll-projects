#!/usr/bin/env python3
"""Demon Slayer Castillo Infinito Parte 2 (ES), from One Piece build_op1201.py. Script lines: CCC-PPP | opts | text.
Per-line Kokoro VO (em_santa 1.1, es) named by text hash -> shots json + script md + chapters. Render: Tools/mangacut/mangacut_v5.py, mix: mix.py.
Usage: DS_SCRIPT=script_dsic2_es_vN.txt DS_VER=vN python3 build_dsic2.py [--vo] [--sheet]"""
import json, math, os, sys, hashlib
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
PAGES = os.environ.get('DS_PAGES', '/tmp/ds/pages')
SCRIPT = os.environ.get('DS_SCRIPT', 'script_dsic2_es_v1.txt'); VER = os.environ.get('DS_VER', 'v1')
BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
VO = os.environ.get('DS_VODIR', os.path.join(V, '05 Production/voice_es')); os.makedirs(VO, exist_ok=True)  # v3: DS_VODIR (local disk), --cbx = Chatterbox
RESPELL = {'Gyomei': 'Guiomei', 'Genya': 'Guenia', 'Ufotable': 'Iufoteibol', 'Jump Festa': 'Yamp Festa', 'Jump Super Stage': 'Yamp Súper Steich',
           'Crunchyroll': 'Cranchirol', 'Yoriichi': 'Yoriíchi', 'tsundere': 'tsundére', 'Kotoha': 'Kotojá', 'cliffhanger': 'cliffjánguer', 'Kaigaku': 'Kaigáku'}
def say(t):
    for a, b in RESPELL.items(): t = t.replace(a, b)
    return t
vo_name = lambda t: 'l_' + hashlib.md5(say(t).encode()).hexdigest()[:10] + '.wav'
GAP = 0.22
rows, sec = [], None
for ln in open(os.path.join(HERE, SCRIPT)):
    ln = ln.rstrip('\n')
    if not ln or ln.startswith('#'): continue
    if ln.startswith('@'): sec = ln[1:].strip(); continue
    pg, opts, text = [x.strip() for x in ln.split('|', 2)]; o = {}
    for t in opts.split():
        k, _, v = t.partition('='); o[k] = v.replace('_', ' ') if k in ('stamp', 'cap') else (v or True)
    c, p = pg.split('-'); rows.append(dict(sec=sec, c=int(c), p=int(p), o=o, text=text))
if '--sheet' in sys.argv:  # crop check sheet
    from PIL import Image, ImageDraw
    tw, th = 320, 180; cols = 8; S = Image.new('RGB', (cols * tw, ((len(rows) + cols - 1) // cols) * (th + 16)), 'white'); d = ImageDraw.Draw(S)
    for i, r in enumerate(rows):
        im = Image.open(os.path.join(V, '03 Frames/art', r['o']['img']) if 'img' in r['o'] else f'{PAGES}/c{r["c"]:03d}-{r["p"]:03d}.jpg').convert('RGB'); W, H = im.size
        cr = [float(v) for v in r['o'].get('c', '0,0,1,1').split(',')]
        im = im.crop((int(cr[0] * W), int(cr[1] * H), int((cr[0] + cr[2]) * W), int((cr[1] + cr[3]) * H))); im.thumbnail((tw, th))
        x, y = (i % cols) * tw, (i // cols) * (th + 16); S.paste(im, (x, y + 16)); d.text((x + 2, y + 2), f'{i + 1} {r["c"]}-{r["p"]:03d} {r["text"][:38]}', fill='red')
    S.save(f'/tmp/ds/sheets/crops_{VER}.jpg', quality=80); print('sheet'); sys.exit()
if '--cbx' in sys.argv:  # Chatterbox Multilingual, public-domain LibriVox ref, defaults (1202 bake-off: 8/10 natural); --cbx PART/N splits work
    import torchaudio as ta; from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    REF = '/mnt/project-files/manga-comics-channel/00 Channel/Voice/chatterbox_es/ref_exploradores_librivox_PD.wav'
    part, n = map(int, sys.argv[sys.argv.index('--cbx') + 1].split('/'))
    m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    for i, r in enumerate(rows):
        if i % n != part: continue
        f = os.path.join(VO, vo_name(r['text']))
        if os.path.exists(f): continue
        w = m.generate(say(r['text']), language_id='es', audio_prompt_path=REF, exaggeration=0.6, cfg_weight=0.4)
        ta.save(f, w, m.sr); print(i + 1, '/', len(rows), flush=True)
    sys.exit(0)
if '--vo' in sys.argv:
    from kokoro_onnx import Kokoro
    k = Kokoro('/tmp/claude-0/kok/kokoro-v1.0.onnx', '/tmp/claude-0/kok/voices-v1.0.bin')
    for r in rows:
        f = os.path.join(VO, vo_name(r['text']))
        if os.path.exists(f): continue
        au, sr = k.create(say(r['text']), voice='em_santa', speed=1.1, lang='es'); sf.write(f, au, sr)
parts, shots, md, chapters, t_now, last = [], [], [], [], 0.0, None
for i, r in enumerate(rows):
    au, sr = sf.read(os.path.join(VO, vo_name(r['text'])))
    if au.ndim > 1: au = au.mean(1)
    if os.environ.get('DS_TRIM'):  # Chatterbox leaves ~1-1.5 s of silence: cut to the -40 dB edges with 0.05/0.15 s pads
        h = int(sr * 0.02); db = 20 * np.log10(np.array([np.sqrt(np.mean(au[k:k + h] ** 2)) for k in range(0, len(au) - h, h)]) + 1e-9); on = np.where(db > -40)[0]
        if len(on): au = au[max(0, on[0] * h - int(sr * 0.05)): min(len(au), (on[-1] + 1) * h + int(sr * 0.15))]
        fo = int(sr * 0.03); au = au.copy(); au[-fo:] *= np.linspace(1, 0, fo)
    parts += [au, np.zeros(int(sr * GAP))]; dur = round(len(au) / sr + GAP, 3)
    hop = sr // 30; nfr = int(round(dur * 30)); x = np.concatenate([au, np.zeros(int(sr * GAP) + hop)])
    env = np.array([np.sqrt(np.mean(x[k * hop:(k + 1) * hop] ** 2)) for k in range(nfr)])
    env = np.clip(env / max(np.percentile(env, 95), 1e-6), 0, 1); env = [round(float(v), 2) for v in np.convolve(env, np.ones(4) / 4, mode='same')]
    if r['sec'] != last: chapters.append((t_now, r['sec'])); last = r['sec']
    o = r['o']; sh = {'env': env, 'dur': dur, 'bg': o.get('bg', 'paper'), 'move': o.get('move', 'in')}
    pgname = f'c{r["c"]:03d}-{r["p"]:03d}'; vis = pgname
    if 'img' in o:
        sh['img'] = os.path.join(V, '03 Frames/art', o['img']); sh['fit'] = 'auto'; sh['margin'] = 0.9; pgname = 'art:' + o['img']; vis = pgname
    elif 'page' in o:
        sh['img'] = os.path.join(PAGES, pgname + '.jpg'); sh['fit'] = 'width'; sh['margin'] = 0.62; sh['move'] = 'up'; sh['amount'] = 0.0; vis = pgname
    else:
        sh['img'] = os.path.join(PAGES, pgname + '.jpg'); sh['crop'] = [float(v) for v in o.get('c', '0,0,1,1').split(',')]
        sh['fit'] = 'auto'; sh['margin'] = 0.96; vis = f'{pgname} crop {o.get("c")}'
    if o.get('punch'): sh['punch'] = True
    if 'gif' in o: sh['gif'] = {'file': f'gifs/{o["gif"]}.mp4', 'pos': o.get('gpos', 'br'), 'scale': 0.3, 'at': 0.25, 'tilt': -4 if i % 2 else 4}
    if 'stamp' in o: sh['stamp'] = {'text': o['stamp'], 'at': 0.3, 'wash': False, 'color': '#ffd23d'}
    sh['sfx'] = 'hit' if o.get('punch') else ('pop' if 'gif' in o or 'stamp' in o else ('whoosh_soft' if i % 3 == 0 else None))
    if 'cap' in o: sh['cap'] = o['cap']
    if 'silence' in o: sh['silence'] = True
    if 'img' not in o: sh['tag'] = f'MANGA · CAP. {r["c"]}'
    # v4 (viral-gate lessons): no image held longer than ~4.5 s. Split into n pieces: full crop, then zoomed sub-crops
    # (art/page shots: same image, new camera move). Stamp on piece 1, GIF on piece 2.
    n = max(1, math.ceil(dur / 4.5)); fr0 = 0; acc = 0.0
    for k in range(n):
        p_ = dict(sh); d_ = round(dur / n, 3) if k < n - 1 else round(dur - acc, 3); acc += d_; p_['dur'] = d_
        nf = int(round(d_ * 30)); p_['env'] = env[fr0:fr0 + nf]; fr0 += nf
        if k > 0:
            p_.pop('stamp', None); p_.pop('punch', None); p_['sfx'] = 'whoosh_soft'
            if 'crop' in sh:
                c = sh['crop']; zx = 0.62; side = (k + i) % 2
                p_['crop'] = [c[0] + c[2] * (1 - zx) * (0.1 if side else 0.9), c[1] + c[3] * (1 - zx) * (0.2 if k == 1 else 0.8), c[2] * zx, c[3] * zx]
            p_['move'] = ['left', 'right', 'out', 'up'][(k + i) % 4] if 'crop' in sh else ['left', 'right', 'out'][(k + i) % 3]
        if k == 0 and n > 1 and 'cap' in sh and 'stamp' in sh: p_.pop('cap')  # stamp alone on piece 1 (low, off the face), caption from piece 2
        if n > 1 and 'gif' in sh:
            if k == 1: p_['gif'] = sh['gif']
            else: p_.pop('gif', None)
        shots.append(p_)
    t_now += dur
    md.append(f'{i + 1}. {r["text"]}  \n   _[{vis}, bg {sh["bg"]}{", gif " + o["gif"] if "gif" in o else ""}{", stamp " + o["stamp"] if "stamp" in o else ""}]_')
shots.append({'dur': 5.0, 'bg': 'halftone:#e3262e', 'img': f'{BR}/01 Drafts v2/ska_logo_1024.png', 'fit': 'height', 'margin': 0.55, 'move': 'in', 'amount': 0.04})
sf.write(os.path.join(VO, f'vo_full_{VER}.wav'), np.concatenate(parts), sr)
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.path.join(HERE, f'shots_dsic2_es_{VER}.json'), 'w'), indent=1)
words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(V, '01 Script', f'DSIC2_chapters_ES_{VER}.txt'), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(V, '01 Script', f'DSIC2_script_ES_{VER}.md'), 'w').write(
    f'# Demon Slayer Castillo Infinito Parte 2: lo que viene. Stormi Knows Anime script {VER} (ES)\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 5 s end screen. Voice: Chatterbox Multilingual (LibriVox PD ref) when built with DS_VODIR=/tmp/ds/vo_cbx.\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 1), 'min', words, 'words')
