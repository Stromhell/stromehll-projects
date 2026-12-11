import sys
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); W, H = im.size; d = ImageDraw.Draw(im)
A = '/tmp/fr/b/fonts/Anton.ttf'
def txt(s, y, size, fill, stroke=18):
    f = ImageFont.truetype(A, size); w = d.textlength(s, font=f)
    if w > W - 80: f = ImageFont.truetype(A, int(size * (W - 80) / w)); w = d.textlength(s, font=f)
    d.text(((W - w) / 2, y), s, font=f, fill=fill, stroke_width=stroke, stroke_fill='#111')
txt('0% FRICTION', 150, 260, '#7fe0ff', 22)
txt("I CAN'T WALK", 440, 150, '#ffffff', 16)
f = ImageFont.truetype(A, 120); s = '2:00'; w = d.textlength(s, font=f); bx, by = 70, 1560
d.rounded_rectangle((bx - 24, by - 6, bx + w + 24, by + 160), 30, fill='#ff3b3b', outline='#111', width=8)
d.text((bx, by), s, font=f, fill='#ffffff', stroke_width=6, stroke_fill='#111')
logo = Image.open('/tmp/fr/b/logo.png').convert('RGBA').resize((150, 150)); im.paste(logo, (W - 200, 1700), logo)
im.save(out, quality=92)
