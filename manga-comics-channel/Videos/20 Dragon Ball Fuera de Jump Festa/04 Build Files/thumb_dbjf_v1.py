#!/usr/bin/env python3
"""DBJF thumbnail v1 (18 Dec 2026, in-house): shocked Goku (official DBS Broly trailer frame 6.0 s) + empty dashed poster slot + "¿Y GOKU?".
usage: python3 thumb_dbjf_v1.py FRAME.jpg OUT.jpg"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
F = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/'
A = lambda s: ImageFont.truetype(F + 'Anton.ttf', s)
W, H = 1280, 720
im = Image.new('RGB', (W, H), '#14060a'); d = ImageDraw.Draw(im)
for k in range(0, W + H, 34): d.line([(k, 0), (k - H, H)], fill='#22090f', width=12)
g = Image.open(sys.argv[1]).convert('RGB').crop((560, 0, 1400, 840)).resize((720, 720), Image.LANCZOS)
g = ImageEnhance.Color(ImageEnhance.Contrast(g).enhance(1.12)).enhance(1.25)
m = Image.new('L', (720, 720), 255); md = ImageDraw.Draw(m)
for x in range(120): md.line([(720 - 120 + x, 0), (720 - 120 + x, 720)], fill=int(255 * (1 - x / 120)))
im.paste(g, (-40, 0), m)
# empty poster slot
x0, y0, x1, y1 = 760, 150, 1230, 560
for x in range(x0, x1, 44): d.line([(x, y0), (min(x + 24, x1), y0)], '#ffd23d', 9); d.line([(x, y1), (min(x + 24, x1), y1)], '#ffd23d', 9)
for y in range(y0, y1, 44): d.line([(x0, y), (x0, min(y + 24, y1))], '#ffd23d', 9); d.line([(x1, y), (x1, min(y + 24, y1))], '#ffd23d', 9)
d.text(((x0 + x1) // 2, (y0 + y1) // 2 - 10), '?', font=A(300), fill='#ffd23d', anchor='mm', stroke_width=8, stroke_fill='#000')
d.rounded_rectangle([760, 40, 1230, 120], 16, fill='#e3262e'); d.text((995, 80), 'JUMP FESTA 2027', font=A(56), fill='#fff', anchor='mm')
d.text((640 + 20, 640), '¿Y GOKU?', font=A(150), fill='#ffd23d', anchor='mm', stroke_width=10, stroke_fill='#000')
im.save(sys.argv[2], quality=92)
