import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); W, H = im.size
d = ImageDraw.Draw(im)
A = '/tmp/sd/fonts/Anton.ttf'; I = '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
def txt(s, y, size, fill, stroke=16, font=A):
    f = ImageFont.truetype(font, size); w = d.textlength(s, font=f)
    d.text(((W - w) / 2, y), s, font=f, fill=fill, stroke_width=stroke, stroke_fill='#111')
txt('1.7 mm', 150, 300, '#ffd23a', 20)

# HELP badge near the kid
f = ImageFont.truetype(A, 120); s = 'TRAPPED!'; w = d.textlength(s, font=f)
bx, by = 560, 1020
d.rounded_rectangle((bx - 20, by - 10, bx + w + 20, by + 150), 30, fill='#ff3b3b', outline='#111', width=8)
d.text((bx, by), s, font=f, fill='#ffffff', stroke_width=6, stroke_fill='#111')
logo = Image.open('/tmp/sd/logo.png').convert('RGBA').resize((150, 150)); im.paste(logo, (W - 210, 40), logo)
im.save(out, quality=92)
