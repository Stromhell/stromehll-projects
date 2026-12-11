#!/usr/bin/env python3
"""God Valley thumb v2 (face crops fixed): Roger (left, fire duotone) vs Garp (right, ice duotone) from c1165-007 top panel, big 'GOD VALLEY' + red chip 'PELÍCULA 2027', logo top-right. 2 faces + 2 short lines (packaging guide)."""
from PIL import Image, ImageDraw, ImageFont, ImageOps
W, H = 1280, 720; F = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO = '/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
src = Image.open('/tmp/claude-0/op/p1165/c1165-007.jpg').convert('RGB'); w, h = src.size
def face(box, lo, mid, hi, size):
    f = src.crop((int(box[0]*w), int(box[1]*h), int(box[2]*w), int(box[3]*h)))
    f = ImageOps.fit(f, size, centering=(0.5, 0.45))
    return ImageOps.colorize(ImageOps.autocontrast(f.convert('L'), cutoff=1), lo, hi, mid=mid)
L = face((0.0, 0.0, 0.44, 0.29), '#1a0400', '#ff6a00', '#fff3d6', (660, H))
R = face((0.54, 0.0, 1.0, 0.29), '#00081a', '#1e7bff', '#e8f3ff', (660, H))
c = Image.new('RGB', (W, H)); c.paste(L, (0, 0)); c.paste(R, (W - 660, 0))
d = ImageDraw.Draw(c); d.polygon([(610, 0), (690, 0), (670, H), (590, H)], fill='black')
def txt(y, t, size, fill, cx=W//2):
    f = ImageFont.truetype(F, size); tw = d.textlength(t, font=f); x = cx - tw/2
    d.text((x + 6, y + 8), t, font=f, fill='black', stroke_width=14, stroke_fill='black')
    d.text((x, y), t, font=f, fill=fill, stroke_width=11, stroke_fill='black')
f = ImageFont.truetype(F, 64); t = 'PELÍCULA 2027'; tw = d.textlength(t, font=f)
d.rectangle((W/2 - tw/2 - 24, 26, W/2 + tw/2 + 24, 120), fill='#e3262e', outline='black', width=6); d.text((W/2 - tw/2, 32), t, font=f, fill='white')
txt(470, 'GOD VALLEY', 190, '#ffd23d')
logo = Image.open(LOGO).convert('RGBA').resize((110, 110)); c.paste(logo, (W - 135, 18), logo)
c.save('GV_thumb_ES_v2.jpg', quality=92); c.resize((160, 90), Image.LANCZOS).save('GV_thumb_ES_v2_160.png')
