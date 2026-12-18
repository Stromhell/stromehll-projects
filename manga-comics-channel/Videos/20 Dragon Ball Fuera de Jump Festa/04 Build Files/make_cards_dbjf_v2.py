#!/usr/bin/env python3
"""DBJF cards v2 (18 Dec 2026): edit rules v2 extras on top of make_cards_dbjf_v1.py (v1 cards unchanged):
title card (E2, shown by 6-8 s), Spanish question section cards (E6), mascot reaction stickers as short mp4 loops (E8).
usage: python3 make_cards_dbjf_v2.py OUT_ART_DIR OUT_GIF_DIR"""
import sys, os, math, subprocess, tempfile
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT, GIF = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True); os.makedirs(GIF, exist_ok=True)
F = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/'
A = lambda s: ImageFont.truetype(F + 'Anton.ttf', s)
I = lambda s: ImageFont.truetype(F + 'InterDisplay-ExtraBold.otf', s)
LOGO = '/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
ART = os.path.join(os.path.dirname(os.path.abspath(OUT)), 'art') if not OUT.endswith('art') else OUT
W, H = 1600, 900
Y, R, B, K, WH = '#ffd23d', '#e3262e', '#1d6bff', '#0d0d12', '#ffffff'

def burst_bg(c1, c2):
    im = Image.new('RGB', (W, H), c1); d = ImageDraw.Draw(im); cx, cy = W // 2, H // 2
    for k in range(36):
        a0, a1 = k * 10, k * 10 + 5
        p = [(cx, cy)] + [(cx + 1400 * math.cos(math.radians(a)), cy + 1400 * math.sin(math.radians(a))) for a in (a0, a1)]
        d.polygon(p, fill=c2)
    return im, d

def fit(d, s, font, maxw, size):
    while d.textlength(s, font=font(size)) > maxw and size > 30: size -= 4
    return font(size)

# title card: real trailer still (Goku face) under a red band
bg = Image.open(os.path.join(ART, 'clipstill_dbjf_b1.jpg')).convert('RGB').resize((W, H)).filter(ImageFilter.GaussianBlur(2))
bg = Image.blend(bg, Image.new('RGB', (W, H), K), 0.35); d = ImageDraw.Draw(bg)
d.polygon([(0, 520), (W, 440), (W, 760), (0, 840)], fill=R)
d.text((W // 2, 300), 'DRAGON BALL', font=A(190), fill=Y, anchor='mm', stroke_width=8, stroke_fill=K)
d.text((W // 2, 640), 'FUERA DE LA JUMP FESTA', font=fit(d, 'FUERA DE LA JUMP FESTA', A, 1450, 150), fill=WH, anchor='mm', stroke_width=6, stroke_fill=K)
bg.save(os.path.join(OUT, 'card_title.png'))

# question cards (one per section)
Q = [('q_jf', '¿QUÉ PASÓ EN', 'LA JUMP FESTA?', '#1d6bff', '#2a7bff'), ('q_manga', '¿POR QUÉ NO', 'HAY MANGA?', '#e3262e', '#f0353c'),
     ('q_guerra', '¿QUIÉN', 'CONTROLA A GOKU?', '#0d0d12', '#1d1d26'), ('q_viene', '¿QUÉ VIENE', 'AHORA?', '#7a3cff', '#8a4cff'),
     ('q_pasar', '¿VUELVE', 'EL MANGA?', '#e37a00', '#f08a10')]
for i, (n, a, b, c1, c2) in enumerate(Q):
    im, d = burst_bg(c1, c2)
    d.rounded_rectangle([90, 70, 330, 150], 20, fill=Y); d.text((210, 110), f'PARTE {i + 1}', font=I(44), fill=K, anchor='mm')
    d.text((W // 2, 360), a, font=fit(d, a, A, 1400, 170), fill=WH, anchor='mm', stroke_width=8, stroke_fill=K)
    d.text((W // 2, 580), b, font=fit(d, b, A, 1450, 200), fill=Y, anchor='mm', stroke_width=9, stroke_fill=K)
    lg = Image.open(LOGO).convert('RGBA').resize((190, 190)); im.paste(lg, (W - 240, 40), lg)
    im.save(os.path.join(OUT, f'card_{n}.png'))

# mascot reaction stickers: logo bounces, speech bubble pops (1.2 s loop, 15 fps)
M = [('mascot_que', '¡¿QUÉ?!', '#ffd23d'), ('mascot_ojo', '¡OJO!', '#4fd1ff'), ('mascot_uff', 'UFF...', '#ff8a3d'), ('mascot_ja', '¡JA!', '#7dff6a'), ('mascot_bye', '¡NOS VEMOS!', '#ffd23d')]
lg0 = Image.open(LOGO).convert('RGBA')
for n, s, col in M:
    d0 = tempfile.mkdtemp()
    for f in range(18):
        t = f / 18; im = Image.new('RGB', (640, 480), col); d = ImageDraw.Draw(im)
        for k in range(0, 640 + 480, 40): d.line([(k, 0), (k - 480, 480)], fill=tuple(max(0, v - 18) for v in im.getpixel((0, 0))), width=12)
        bounce = int(-26 * abs(math.sin(t * math.pi * 2))); sz = 300
        lg = lg0.resize((sz, sz)).rotate(6 * math.sin(t * math.pi * 2), resample=Image.BICUBIC); im.paste(lg, (30, 160 + bounce), lg)
        sc = min(1, f / 4) if True else 1
        fw = fit(d, s, A, 250 * sc + 1, int(110 * sc) + 10)
        d.rounded_rectangle([300, 50, 620, 230], 40, fill=WH, outline=K, width=6); d.polygon([(330, 200), (300, 280), (390, 225)], fill=WH, outline=K)
        d.text((460, 140), s, font=fit(d, s, A, 280, 110), fill=K, anchor='mm')
        im.save(os.path.join(d0, f'f{f:03d}.png'))
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-framerate', '15', '-i', os.path.join(d0, 'f%03d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', os.path.join(GIF, n + '.mp4')], check=True)
print('ok')
