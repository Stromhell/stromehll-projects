#!/usr/bin/env python3
"""DBJF animated slates v1 (18 Dec 2026, ANIME-EDIT-RULES-v3 E10, Pushpam 21:35 UTC "the graphic slates you are creating are animated").
Re-runs our own card makers (make_cards_dbjf_v1/v2/v3.py) with PIL draw calls captured, so every card is rebuilt element by element.
Each card shot in the shots json becomes an mp4 of EXACTLY its duration: scale punch in (0.85->1.05->1.0), elements pop in one by one
(scale overshoot + fade), small shake on the first impact, slow drift/zoom while on screen (never frozen), zoom + flash exit.
Writes SHOTS_OUT with each card shot carrying gif={"file":mp4,"pos":"full","stream":true} (mascot gif kept as gif2) and an
"sfx_events" list (card whoosh in, impact, pops, exit whoosh) for sfx_extra. Renderer: mangacut_v8.py.
usage: python3 animate_slates_dbjf_v1.py SHOTS_IN SHOTS_OUT ANIM_DIR PAGES_DIR"""
import sys, os, json, math, runpy, subprocess, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageChops
SIN, SOUT, AD, PAGES = sys.argv[1:5]; os.makedirs(AD, exist_ok=True)
HERE = os.path.dirname(os.path.abspath(__file__)); SIZE = (1600, 900)
SNAPS, CAP = {}, {}
BG_FUNCS = {'base', 'burst_bg'}

def in_bg():
    f = sys._getframe(2)
    while f is not None:
        if f.f_code.co_name in BG_FUNCS: return True
        f = f.f_back
    return False

_draw = ImageDraw.Draw
def Draw(im, mode=None):
    d = _draw(im, mode); d._trk = im; return d
ImageDraw.Draw = Draw
def wrap(name):
    orig = getattr(ImageDraw.ImageDraw, name)
    def w(self, *a, **k):
        im = getattr(self, '_trk', None)
        if im is None or im.size != SIZE or in_bg() or (name == 'line' and k.get('width', a[2] if len(a) > 2 else 0) >= 12):
            return orig(self, *a, **k)
        SNAPS.setdefault(id(im), [im.copy()]); r = orig(self, *a, **k); SNAPS[id(im)].append(im.copy()); return r
    setattr(ImageDraw.ImageDraw, name, w)
for n in ('text', 'rounded_rectangle', 'rectangle', 'line', 'polygon', 'ellipse'): wrap(n)
_paste = Image.Image.paste
def paste(self, *a, **k):
    if self.size != SIZE or in_bg(): return _paste(self, *a, **k)
    SNAPS.setdefault(id(self), [self.copy()]); r = _paste(self, *a, **k); SNAPS[id(self)].append(self.copy()); return r
Image.Image.paste = paste
_save = Image.Image.save
def save(self, fp, *a, **k):
    if isinstance(fp, str) and id(self) in SNAPS: CAP[os.path.basename(fp)] = SNAPS.pop(id(self)) + [self.copy()]
    return _save(self, fp, *a, **k)
Image.Image.save = save

tmp = tempfile.mkdtemp()
for script, argv in (('make_cards_dbjf_v1.py', [PAGES, tmp]), ('make_cards_dbjf_v2.py', [os.path.join(HERE, '../03 Frames/art'), tmp]), ('make_cards_dbjf_v3.py', [tmp])):
    if script == 'make_cards_dbjf_v2.py':  # v2 reads the trailer still from its OUT dir: give it a temp copy of art so nothing real is overwritten
        art = os.path.join(tmp, 'art'); os.makedirs(art, exist_ok=True)
        os.system(f'cp "{os.path.join(HERE, "../03 Frames/art")}"/clipstill_dbjf_b1.jpg "{art}/"'); argv = [art, tmp]
    if script == 'make_cards_dbjf_v3.py':
        os.system(f'cp "{os.path.join(HERE, "../03 Frames/art")}"/clipstill_dbjf_b1.jpg "{tmp}/"')
    sys.argv = [script] + argv; runpy.run_path(os.path.join(HERE, script), run_name='__main__')
Image.Image.save = _save; Image.Image.paste = _paste; ImageDraw.Draw = _draw
print('captured', len(CAP), 'cards:', ', '.join(f'{k}={len(v)}' for k, v in sorted(CAP.items())))

def bbox(a, b):
    d = ImageChops.difference(a.convert('RGB'), b.convert('RGB')).convert('L').point(lambda v: 255 if v > 12 else 0).getbbox()
    return d

def ease_out(u): return 1 - (1 - u) ** 3

def render(name, dur, out, fps=30):
    S = [s.convert('RGB') for s in CAP[name]]
    M = 10 if dur > 3 else 5
    idx = sorted(set(int(round(x)) for x in np.linspace(1, len(S) - 1, min(M, len(S) - 1)))) if len(S) > 1 else []
    steps = [S[0]] + [S[i] for i in idx]
    B = min(1.5, 0.45 * dur); n = len(steps) - 1
    t_on = [0.12 + B * j / max(1, n) for j in range(n)]
    regs = [bbox(steps[j], steps[j + 1]) for j in range(n)]
    W, H = SIZE; nf = max(1, int(round(dur * fps)))
    ev = [{'t': 0.0, 'sfx': 'whoosh_soft'}]
    if n: ev.append({'t': round(t_on[0] + 0.05, 2), 'sfx': 'hit'})
    for j in range(1, n, max(1, n // 3)):
        if t_on[j] - ev[-1]['t'] >= 0.25: ev.append({'t': round(t_on[j] + 0.05, 2), 'sfx': 'pop'})
    if dur > 2.5: ev.append({'t': round(dur - 0.3, 2), 'sfx': 'whoosh_soft'})
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-',
                           '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    for f in range(nf):
        t = f / fps
        done = [j for j in range(n) if t >= t_on[j] + 0.2]; k = (max(done) + 1) if done else 0
        fr = steps[k].copy()
        for j in range(n):
            if t_on[j] <= t < t_on[j] + 0.2 and regs[j]:
                u = (t - t_on[j]) / 0.2; x0, y0, x1, y1 = regs[j]
                if j > k: continue
                fr = steps[j].copy(); patch = steps[j + 1].crop(regs[j])
                sc = 0.7 + 0.3 * ease_out(u) + 0.12 * math.sin(math.pi * u)
                pw, ph = max(1, int(patch.width * sc)), max(1, int(patch.height * sc))
                p2 = patch.resize((pw, ph)); m = Image.new('L', p2.size, int(255 * min(1, u * 1.6)))
                fr.paste(p2, ((x0 + x1) // 2 - pw // 2, (y0 + y1) // 2 - ph // 2), m)
        # whole-card motion: punch in, drift, impact shake, exit zoom+flash
        if t < 0.27: s = 0.85 + 0.2 * math.sin(min(1, t / 0.27) * math.pi / 2) if t < 0.18 else 1.05 - 0.05 * (t - 0.18) / 0.09
        else: s = 1.0 + 0.04 * (t - 0.27) / max(0.1, dur - 0.27)
        ex = max(0.0, (t - (dur - 0.25)) / 0.25) if dur > 1 else 0
        s += 0.12 * ex
        dx = 14 * math.sin(t * 0.7); dy = 8 * math.cos(t * 0.5)
        if n and t_on[0] <= t < t_on[0] + 0.15: dx += 9 * math.sin(t * 90); dy += 6 * math.cos(t * 80)
        if s >= 1.0:
            cw, chh = W / s, H / s; cx, cy = W / 2 + dx, H / 2 + dy
            img = fr.crop((int(cx - cw / 2), int(cy - chh / 2), int(cx + cw / 2), int(cy + chh / 2))).resize((W, H), Image.BILINEAR)
        else:
            img = Image.new('RGB', (W, H), (10, 10, 14)); sm = fr.resize((int(W * s), int(H * s)), Image.BILINEAR); img.paste(sm, ((W - sm.width) // 2, (H - sm.height) // 2))
        if ex > 0: img = Image.blend(img, Image.new('RGB', (W, H), (255, 255, 255)), 0.6 * ex)
        if t < 0.08: img = Image.blend(img, Image.new('RGB', (W, H), (255, 255, 255)), 0.5 * (1 - t / 0.08))
        ff.stdin.write(img.tobytes())
    ff.stdin.close(); ff.wait()
    return ev

spec = json.load(open(SIN)); n_done = 0
for i, sh in enumerate(spec['shots']):
    name = os.path.basename(sh.get('img', ''))
    if name not in CAP: continue
    out = os.path.join(AD, f'slate_{i:03d}_{name[:-4]}.mp4')
    ev = render(name, sh['dur'], out)
    if sh.get('gif'): sh['gif2'] = sh['gif']
    sh['gif'] = {'file': out, 'pos': 'full', 'stream': True}; sh['sfx_events'] = ev; sh['nomotion'] = True; sh.pop('stamp', None); n_done += 1
json.dump(spec, open(SOUT, 'w'), indent=1)
print('animated', n_done, 'slates ->', SOUT)
