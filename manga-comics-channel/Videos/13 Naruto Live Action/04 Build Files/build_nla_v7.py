#!/usr/bin/env python3
"""v7 (10 Dec, video QA v10): es= caption cards always sit inside the frame (margin 0.78, bg around them) so no caption runs under the logo or past the edge. Default script v11.
v6 (10 Dec, video QA v9): 0.3 s lead-in before the first word; chunk sub-crops only when the zoomed window stays >= 700x450 source px (else same crop, new camera move); es chunks margin <= 0.9 (no exposed edge). Default script v10.
v5 (10 Dec): es= chunks keep the whole caption card (zoom/pan only) so no balloon is cut in half; default script v9.
v4 (10 Dec, Boruto-40 lessons): es=KEY uses 03 Frames/es/KEY.png (Spanish caption cards over English balloons, from caps_nla_v1.json); every shot is split into chunks of <=4 s with varied framing (gif/stamp/punch on the first chunk only), so no image is held >4 s.
v3 (10 Dec): --cbx PART/N = Chatterbox Multilingual (LibriVox PD ref, 1202 bake-off winner 8/10) into voice_cbx; NLA_TRIM trims its silences. Pushpam 18:58 UTC voice rule.
v2 (10 Dec, video QA v3): PHFIX phoneme overrides (Kokoro es reads sh as s), stamp y via sy=, wide crops framed at margin 0.86 (no edge strips).
Naruto live-action news video (ES). Adapted from 12 One Piece 1202 Theory build_opt1202_v2.py.
Script line: PAGE | options | narration. PAGE = CCCC-PPP (00 Source/pages/CCCC-PPP.png) or '-' with ai=FILE (03 Frames/art).
Usage: python3 build_nla.py [--vo] [--force]   env NLA_SCRIPT, NLA_VER. Render: Tools/mangacut/mangacut_v5.py shots json, mix.py."""
import json, os, sys, hashlib
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
PAGES = os.path.join(V, '00 Source/pages'); BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
VO = os.path.join(V, '05 Production', os.environ.get('NLA_VODIR', 'voice_es')); os.makedirs(VO, exist_ok=True)
VER = os.environ.get('NLA_VER', 'v11'); SCRIPT = os.environ.get('NLA_SCRIPT', f'script_nla_es_{VER}.txt')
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
if '--cbx' in sys.argv:
    import torchaudio as ta; from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    REF = '/mnt/project-files/manga-comics-channel/00 Channel/Voice/chatterbox_es/ref_exploradores_librivox_PD.wav'
    part, n = map(int, sys.argv[sys.argv.index('--cbx') + 1].split('/'))
    m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    for i, r in enumerate(rows):
        if i % n != part: continue
        f = os.path.join(VO, 'c_' + hashlib.md5(r['text'].encode()).hexdigest()[:10] + '.wav')
        if os.path.exists(f): continue
        w = m.generate(r['text'], language_id='es', audio_prompt_path=REF, exaggeration=0.6, cfg_weight=0.4)
        ta.save(f, w, m.sr); print(i + 1, '/', len(rows), flush=True)
    sys.exit(0)
if os.environ.get('NLA_VODIR') == 'voice_cbx': vo_name = lambda t: 'c_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav'
if '--vo' in sys.argv:
    from kokoro_onnx import Kokoro
    k = Kokoro('/tmp/claude-0/kok/kokoro-v1.0.onnx', '/tmp/claude-0/kok/voices-v1.0.bin')
    for r in rows:
        f = os.path.join(VO, vo_name(r['text']))
        if os.path.exists(f) and '--force' not in sys.argv: continue
        if NEEDFIX(r['text']):
            ph = k.tokenizer.phonemize(r['text'], 'es')
            for a_, b_ in PHFIX.items(): ph = ph.replace(a_, b_)
            au, sr = k.create(ph, voice='em_santa', speed=1.1, lang='es', is_phonemes=True)
        else:
            au, sr = k.create(r['text'], voice='em_santa', speed=1.1, lang='es')
        sf.write(f, au, sr)
parts, shots, md, chapters, t_now, last = [], [], [], [], LEAD, None
for i, r in enumerate(rows):
    au, sr = sf.read(os.path.join(VO, vo_name(r['text'])))
    if au.ndim > 1: au = au.mean(1)
    if os.environ.get('NLA_TRIM'):  # Chatterbox leaves ~1-1.5 s of silence: cut to the -40 dB edges with 0.05/0.15 s pads (from build_dsic2_v3)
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
        sh['img'] = os.path.join(PAGES, r['p'] + '.png'); sh['fit'] = 'width'; sh['margin'] = 0.62; sh['move'] = 'up'; sh['amount'] = 0.0; vis = r['p']
    else:
        sh['img'] = os.path.join(PAGES, r['p'] + '.png'); sh['crop'] = [float(v) for v in o['c'].split(',')]
        c_ = sh['crop']; sh['fit'] = 'auto'; sh['margin'] = 0.86 if c_[2] / c_[3] * 2 / 3 > 1.6 else 0.96; vis = f'{r["p"]} crop {o["c"]}'
    if o.get('punch'): sh['punch'] = True
    if 'gif' in o: sh['gif'] = {'file': f'gifs/{o["gif"]}.mp4', 'pos': o.get('gpos', 'br'), 'scale': 0.3, 'at': 0.25, 'tilt': -4 if i % 2 else 4}
    if 'stamp' in o: sh['stamp'] = {'text': o['stamp'], 'at': 0.3, 'wash': False, 'color': '#ffd23d', **({'y': float(o['sy'])} if 'sy' in o else {})}
    sh['sfx'] = 'hit' if o.get('punch') else ('pop' if 'gif' in o or 'stamp' in o else ('whoosh_soft' if i % 3 == 0 else None))
    n = max(1, int(np.ceil(dur / 4.0))); cuts = [round(dur * k / n, 3) for k in range(n + 1)]
    for k in range(n):
        c_ = dict(sh); c_['dur'] = round(cuts[k + 1] - cuts[k], 3); f0, f1 = int(round(cuts[k] * 30)), int(round(cuts[k + 1] * 30)); c_['env'] = env[f0:f1]
        if k:
            for kk in ('gif', 'stamp', 'punch'): c_.pop(kk, None)
            c_['sfx'] = 'whoosh_soft' if k % 2 else None; v = (k + i) % 3
            c_['move'] = ['left', 'out', 'right', 'in', 'down'][(k + i) % 5]
            if 'page' in o:
                c_['crop'] = [0, min(0.55, k / n * 0.75), 1, 0.45]; c_['fit'] = 'auto'; c_['margin'] = 0.86; c_['amount'] = 0.08
            elif 'es' in o:
                c_['amount'] = 0.06; c_['margin'] = [0.78, 0.74, 0.76][v]
            elif min(SZ(sh['img'])[0] * sh.get('crop', [0, 0, 1, 1])[2] * 0.62 / 700, SZ(sh['img'])[1] * sh.get('crop', [0, 0, 1, 1])[3] * 0.62 / 450) < 1:
                c_['amount'] = 0.12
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
json.dump({'assets': os.path.join(V, '03 Frames'), 'watermark': f'{BR}/01 Drafts v1/ska_watermark_600.png', 'shots': shots}, open(os.path.join(HERE, f'shots_nla_es_{VER}.json'), 'w'), indent=1)
words = sum(len(r['text'].split()) for r in rows); total = sum(s['dur'] for s in shots)
fmt = lambda s: f'{int(s // 60)}:{int(s % 60):02d}'
open(os.path.join(V, '01 Script', f'NLA_chapters_ES_{VER}.txt'), 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in chapters) + '\n')
open(os.path.join(V, '01 Script', f'NLA_script_ES_{VER}.md'), 'w').write(
    f'# Naruto live-action: todo lo confirmado, script {VER} (ES)\n\n{len(rows)} lines, {words} words, {total / 60:.1f} min incl. 5 s end screen. Voice: {"Chatterbox Multilingual (LibriVox PD ref)" if os.environ.get("NLA_VODIR") == "voice_cbx" else "Kokoro em_santa 1.1"}.\n\n' + '\n'.join(md) + '\n')
print(len(rows), 'lines', len(shots), 'shots', round(total / 60, 1), 'min', words, 'words')
