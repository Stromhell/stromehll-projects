#!/usr/bin/env python3
"""DBJF thumbnail v2 (18 Dec 2026, viral panel v3 fixes): serious/angry Goku (official Broly trailer still) instead of the puffed-cheek
meme face, and the empty slot now holds the official Dragon Ball Super logo (DBS anime trailer frame) crossed out in red.
usage: python3 thumb_dbjf_v2.py GOKU.jpg LOGOFRAME.jpg OUT.jpg"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
F = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/'
A = lambda s: ImageFont.truetype(F + 'Anton.ttf', s)
W, H = 1280, 720
im = Image.new('RGB', (W, H), '#14060a'); d = ImageDraw.Draw(im)
for k in range(0, W + H, 34): d.line([(k, 0), (k - H, H)], fill='#22090f', width=12)
g = Image.open(sys.argv[1]).convert('RGB'); g = g.crop((300, 0, 300 + 1080, 1080)).resize((720, 720), Image.LANCZOS)
g = ImageEnhance.Color(ImageEnhance.Contrast(g).enhance(1.15)).enhance(1.2)
m = Image.new('L', (720, 720), 255); md = ImageDraw.Draw(m)
for x in range(120): md.line([(600 + x, 0), (600 + x, 720)], fill=int(255 * (1 - x / 120)))
im.paste(g, (-40, 0), m)
lf = Image.open(sys.argv[2]).convert('RGB'); lw, lh = lf.size
logo = lf.crop((int(lw * 0.08), int(lh * 0.18), int(lw * 0.92), int(lh * 0.82))).resize((470, 300), Image.LANCZOS)
im.paste(logo, (760, 170)); d.rectangle([760, 170, 1230, 470], outline='#ffd23d', width=8)
d.line([(790, 195), (1200, 445)], '#e3262e', 28); d.line([(1200, 195), (790, 445)], '#e3262e', 28)
d.rounded_rectangle([760, 50, 1230, 130], 16, fill='#e3262e'); d.text((995, 90), 'JUMP FESTA 2027', font=A(56), fill='#fff', anchor='mm')
d.text((660, 610), '¿Y GOKU?', font=A(170), fill='#ffd23d', anchor='mm', stroke_width=11, stroke_fill='#000')
im.save(sys.argv[3], quality=92)
