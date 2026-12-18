#!/usr/bin/env python3
"""DBJF info cards v1 (18 Dec 2026): own news cards (1600x900 PNG) for the Dragon Ball / Jump Festa long, used as ai= shots.
Only facts from 00 Source/RESEARCH-NOTES_v1.md. Goku art = crop of the official DBS vol 1 cover (PAGES dir).
usage: python3 make_cards_dbjf_v1.py PAGES_DIR OUT_DIR"""
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
PAGES, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
F = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/'
A = lambda s: ImageFont.truetype(F + 'Anton.ttf', s)
I = lambda s: ImageFont.truetype(F + 'InterDisplay-ExtraBold.otf', s)
W, H = 1600, 900
Y, R, B, K, WH, P = '#ffd23d', '#e3262e', '#1d6bff', '#0d0d12', '#ffffff', '#7a3cff'

def base(col=K, stripe=Y):
    im = Image.new('RGB', (W, H), col); d = ImageDraw.Draw(im)
    for x in range(-H, W, 46): d.line([(x, 0), (x + H, H)], fill=tuple(min(255, c + 10) for c in im.getpixel((0, 0))), width=14)
    d.rectangle([0, 0, W, 16], fill=stripe); d.rectangle([0, H - 16, W, H], fill=stripe)
    return im, d

def text(d, xy, s, f, fill=WH, anchor='la', stroke=0, sc=K):
    d.text(xy, s, font=f, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=sc)

def pill(d, box, fill, s, f, tf=K):
    d.rounded_rectangle(box, 22, fill=fill); x0, y0, x1, y1 = box
    text(d, ((x0 + x1) // 2, (y0 + y1) // 2), s, f, tf, 'mm')

def goku(size, gray=False):
    c = Image.open(os.path.join(PAGES, 'raw1/001.png')).convert('RGB').crop((320, 395, 770, 845)).resize((size, size), Image.LANCZOS)
    return c.convert('L').convert('RGB') if gray else c

def dashed(d, box, col, w=8, dash=28):
    x0, y0, x1, y1 = box
    for x in range(x0, x1, dash * 2): d.line([(x, y0), (min(x + dash, x1), y0)], col, w); d.line([(x, y1), (min(x + dash, x1), y1)], col, w)
    for y in range(y0, y1, dash * 2): d.line([(x0, y), (x0, min(y + dash, y1))], col, w); d.line([(x1, y), (x1, min(y + dash, y1))], col, w)

# 1 poster: the slot where Goku used to be
im, d = base(); text(d, (80, 70), 'JUMP FESTA 2027', A(120), Y); text(d, (84, 210), '19 y 20 de diciembre · Makuhari Messe', I(40))
g = goku(520).filter(ImageFilter.GaussianBlur(1)); m = Image.new('L', g.size, 70); im.paste(g, (960, 230), m)
dashed(d, (960, 230, 1480, 750), Y); text(d, (1220, 490), '?', A(330), Y, 'mm', 6)
text(d, (84, 360), 'Póster oficial:', I(54)); text(d, (84, 440), 'GOKU NO ESTÁ', A(150), R, stroke=4, sc=WH)
text(d, (84, 640), 'por primera vez en años', I(48), Y); text(d, (84, 790), 'Fuente: Screen Rant, OtakuKart (nov. 2026)', I(28), '#9aa0b4')
im.save(f'{OUT}/card_poster.png')

# 2 swap
im, d = base('#120b1e', R); text(d, (W // 2, 80), 'JUMP ORIGINAL ART WORLD', A(90), Y, 'ma')
pill(d, (90, 300, 720, 560), '#2a2a33', 'DRAGON BALL SUPER', A(70), '#8a8a95'); d.line([(110, 430), (700, 430)], R, 14)
text(d, (800, 430), '→', A(160), Y, 'mm'); pill(d, (880, 300, 1510, 560), Y, 'METAPHOR: REFANTAZIO', A(64))
text(d, (W // 2, 660), 'el manga de un videojuego de Atlus', I(46), WH, 'ma'); text(d, (W // 2, 790), 'Lista actualizada el 2 de noviembre de 2026', I(30), '#9aa0b4', 'ma')
im.save(f'{OUT}/card_swap.png')

# 3 nov 2
im, d = base('#0b1530', B); text(d, (W // 2, 120), '2 NOV 2026', A(220), Y, 'ma', 6)
text(d, (W // 2, 420), 'La web oficial de la Jump Festa 2027', I(56), WH, 'ma'); text(d, (W // 2, 500), 'actualiza su lista de obras', I(56), WH, 'ma')
pill(d, (500, 640, 1100, 740), R, 'ACTUALIZACIÓN', A(60), WH); im.save(f'{OUT}/card_nov2.png')

# 4 three titles out
im, d = base(); text(d, (W // 2, 70), 'SALEN DE LA GALERÍA', A(110), R, 'ma', 4, WH)
for i, t in enumerate(['DRAGON BALL SUPER', 'DRAGON BALL SD', 'DRAGON BALL SUPER DIVERS']):
    y = 290 + i * 170; pill(d, (260, y, 1340, y + 130), '#2a2a33', t, A(72), WH); text(d, (1420, y + 65), 'X', A(120), R, 'mm')
im.save(f'{OUT}/card_three.png')

# 5 timeline
im, d = base('#f3efe4', K); d = ImageDraw.Draw(im); d.line([(140, 470), (1460, 470)], K, 10)
pts = [(240, '1 MAR 2024', 'Muere Akira Toriyama', K), (620, '20 MAR 2024', 'Capítulo 103: fin de Super Hero', R), (1000, 'FEB 2025', 'Cap. 104: especial Saiyaman X', B), (1380, 'DIC 2026', 'Fuera de la Jump Festa', R)]
for x, a, b, c in pts:
    d.ellipse([x - 26, 444, x + 26, 496], fill=c); text(d, (x, 380), a, A(58), c, 'mb')
    for k, ln in enumerate(b.split(': ')): text(d, (x, 540 + k * 52), ln, I(34), K, 'ma')
text(d, (W // 2, 70), 'CASI TRES AÑOS SIN LA HISTORIA PRINCIPAL', A(76), K, 'ma'); im.save(f'{OUT}/card_timeline.png')

# 6 rights split
im, d = base('#160808', R); text(d, (W // 2, 60), 'LA GUERRA POR GOKU', A(130), Y, 'ma', 5)
pill(d, (90, 300, 760, 640), WH, '', A(10)); text(d, (425, 380), 'SHUEISHA', A(96), K, 'ma'); text(d, (425, 520), 'manga y libros', I(48), K, 'ma')
pill(d, (840, 300, 1510, 640), Y, '', A(10)); text(d, (1175, 360), 'CAPSULE CORP.', A(84), K, 'ma'); text(d, (1175, 460), 'TOKYO', A(84), K, 'ma'); text(d, (1175, 570), 'anime y juegos (según reportes)', I(32), K, 'ma')
text(d, (W // 2, 760), 'Negociación sin cerrar desde la muerte de Toriyama', I(40), WH, 'ma'); im.save(f'{OUT}/card_rights.png')

# 7 Iyoku
im, d = base('#0b1530', Y); text(d, (90, 90), 'AKIO IYOKU', A(150), Y, stroke=4)
text(d, (96, 290), 'Ex jefe de Dragon Ball en Shueisha', I(52)); text(d, (96, 380), 'Deja la editorial en 2023 y funda:', I(52))
pill(d, (90, 520, 1510, 720), WH, 'CAPSULE CORPORATION TOKYO', A(100)); text(d, (W // 2, 790), 'el mismo nombre que la empresa de Bulma', I(36), '#c9cfe6', 'ma')
im.save(f'{OUT}/card_iyoku.png')

# 8 Shueisha plan
im, d = base('#1b0d0d', Y); text(d, (W // 2, 70), 'EL PLAN, SEGÚN VARIOS MEDIOS', A(90), Y, 'ma')
for i, (a, b, c) in enumerate([('SHUEISHA', 'se queda con el MANGA', WH), ('CAPSULE CORP. TOKYO', 'movería ANIME y JUEGOS', Y)]):
    y = 270 + i * 230; pill(d, (120, y, 1480, y + 180), c, '', A(10)); text(d, (170, y + 90), a, A(78), K, 'lm'); text(d, (1440, y + 90), b, I(48), K, 'rm')
text(d, (W // 2, 790), 'Fuentes: Bunshun Online, ComicBook, Anime News Network', I(30), '#9aa0b4', 'ma'); im.save(f'{OUT}/card_shueisha.png')

# 9 Bird Studio
im, d = base('#f3efe4', B); text(d, (90, 80), 'BIRD STUDIO', A(150), B); text(d, (96, 250), 'el estudio de Akira Toriyama', I(50), K)
for i, s in enumerate(['1 ago 2026: sede a Tokio', 'Directiva: 2 familiares de Toriyama', 'y también Akio Iyoku']):
    pill(d, (90, 370 + i * 140, 1300, 480 + i * 140), [Y, WH, R][i], s, I(52), K if i < 2 else WH)
text(d, (1500, 830), 'Fuente: Screen Rant, 13 nov 2026', I(28), '#55596a', 'rs'); im.save(f'{OUT}/card_bird.png')

# 10 theory
im, d = base('#120b1e', P); text(d, (W // 2, 120), 'TEORÍA DE FANS', A(150), P, 'ma', 5, WH)
text(d, (W // 2, 380), '¿El manga sale de la V Jump', I(66), WH, 'ma'); text(d, (W // 2, 470), 'y vuelve con el equipo de Iyoku?', I(66), WH, 'ma')
pill(d, (480, 620, 1120, 740), R, 'NO CONFIRMADO', A(72), WH); im.save(f'{OUT}/card_teoria.png')

# 11 Beerus remake
im, d = base('#1d0b2e', Y); text(d, (90, 70), 'DRAGON BALL SUPER:', A(110), Y); text(d, (90, 200), 'BEERUS', A(190), WH, stroke=5, sc=P)
for i, s in enumerate(['Estreno: 11 de octubre de 2026 · Fuji TV', 'Rehace Batalla de los Dioses, Resurrección F y Universo 6', 'Animación y música nuevas · director Tadayoshi Yamamuro']):
    text(d, (96, 470 + i * 95), '• ' + s, I(44))
im.save(f'{OUT}/card_beerus.png')

# 12 Galactic Patrol
im, d = base('#05081a', B); text(d, (W // 2, 80), 'ANUNCIADO EN EL GENKIDAMATSURI · 25 ENE 2026', I(40), '#9fb6ff', 'ma')
text(d, (W // 2, 170), 'DRAGON BALL SUPER', A(120), Y, 'ma'); text(d, (W // 2, 320), 'LA PATRULLA GALÁCTICA', A(130), WH, 'ma', 4, B)
pill(d, (330, 560, 1270, 670), '#2a2a33', 'Arco de Moro · fecha: sin anunciar', I(48), WH); im.save(f'{OUT}/card_patrol.png')

# 13 three paths
im, d = base(); text(d, (W // 2, 60), 'TRES CAMINOS', A(140), Y, 'ma')
for i, (n, s, c) in enumerate([('1', 'Evento en enero con fecha de la Patrulla Galáctica', Y), ('2', 'Primero el anime, el manga cuando se firmen los derechos', WH), ('3', 'El manga cambia de revista con el equipo de Iyoku', R)]):
    y = 260 + i * 190; d.ellipse([100, y, 240, y + 140], fill=c); text(d, (170, y + 70), n, A(100), K, 'mm'); text(d, (290, y + 70), s, I(46), WH, 'lm')
im.save(f'{OUT}/card_caminos.png')

# 14 question
im, d = base('#1b1300', Y); text(d, (W // 2, 90), '¿VUELVE EL MANGA EN 2027?', A(120), Y, 'ma', 4)
for i, (s, c) in enumerate([('SÍ', '#2ecc71'), ('NO', R), ('CAMBIA DE REVISTA', B)]):
    x0 = 110 + i * 470; pill(d, (x0, 400, x0 + 430, 560), c, s, A(68 if len(s) < 6 else 46), WH)
text(d, (W // 2, 700), 'Te leo en los comentarios', I(56), WH, 'ma'); im.save(f'{OUT}/card_pregunta.png')
print('cards done')
