#!/usr/bin/env python3
"""DBJF cards v3 (18 Dec 2026, viral panel v3 fixes): card_added (no 'swap' arrow: DBS left the gallery list, Metaphor was ADDED in the
same update) + card_title_v2 ("EL MANGA, FUERA DE LA JUMP FESTA": only the manga/gallery entries left, not all of Dragon Ball).
v1/v2 cards untouched. usage: python3 make_cards_dbjf_v3.py OUT_ART_DIR"""
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT = sys.argv[1]
F = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/'
A = lambda s: ImageFont.truetype(F + 'Anton.ttf', s)
I = lambda s: ImageFont.truetype(F + 'InterDisplay-ExtraBold.otf', s)
W, H = 1600, 900
Y, R, K, WH = '#ffd23d', '#e3262e', '#0d0d12', '#ffffff'
im = Image.new('RGB', (W, H), '#120b1e'); d = ImageDraw.Draw(im)
for x in range(-H, W, 46): d.line([(x, 0), (x + H, H)], fill='#1c1428', width=14)
d.rectangle([0, 0, W, 16], fill=R); d.rectangle([0, H - 16, W, H], fill=R)
d.text((W // 2, 70), 'JUMP ORIGINAL ART WORLD', font=A(86), fill=Y, anchor='ma')
d.text((420, 230), 'YA NO ESTÁ', font=A(54), fill=R, anchor='ma'); d.text((1180, 230), 'NUEVO', font=A(54), fill=Y, anchor='ma')
for box, fill, s, f, tf in (((110, 320, 730, 560), '#2a2a33', 'DRAGON BALL SUPER', A(68), '#8a8a95'), ((870, 320, 1490, 560), Y, 'METAPHOR: REFANTAZIO', A(62), K)):
    d.rounded_rectangle(box, 22, fill=fill); d.text(((box[0] + box[2]) // 2, (box[1] + box[3]) // 2), s, font=f, fill=tf, anchor='mm')
d.line([(130, 440), (710, 440)], R, 14); d.text((800, 440), '+', font=A(120), fill=WH, anchor='mm')
d.text((1180, 600), 'manga de un videojuego de Atlus', font=I(36), fill=WH, anchor='ma')
d.text((W // 2, 790), 'Misma actualización de la lista · 2 de noviembre de 2026', font=I(30), fill='#9aa0b4', anchor='ma')
im.save(os.path.join(OUT, 'card_added.png'))
bg = Image.open(os.path.join(OUT, 'clipstill_dbjf_b1.jpg')).convert('RGB').resize((W, H)).filter(ImageFilter.GaussianBlur(2))
bg = Image.blend(bg, Image.new('RGB', (W, H), K), 0.35); d = ImageDraw.Draw(bg)
d.polygon([(0, 500), (W, 420), (W, 780), (0, 860)], fill=R)
d.text((W // 2, 280), 'DRAGON BALL', font=A(190), fill=Y, anchor='mm', stroke_width=8, stroke_fill=K)
d.text((W // 2, 560), 'EL MANGA, FUERA', font=A(120), fill=WH, anchor='mm', stroke_width=6, stroke_fill=K)
d.text((W // 2, 700), 'DE LA JUMP FESTA', font=A(120), fill=WH, anchor='mm', stroke_width=6, stroke_fill=K)
bg.save(os.path.join(OUT, 'card_title_v2.png'))
print('ok')
