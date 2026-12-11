import sys
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); W, H = im.size; d = ImageDraw.Draw(im)
A = '/tmp/sp/b/fonts/Anton.ttf'
def txt(s, y, size, fill, stroke=18):
    f = ImageFont.truetype(A, size); w = d.textlength(s, font=f)
    if w > W - 80: f = ImageFont.truetype(A, int(size * (W - 80) / w)); w = d.textlength(s, font=f)
    d.text(((W - w) / 2, y), s, font=f, fill=fill, stroke_width=stroke, stroke_fill='#111')
txt('EARTH SPUN', 110, 190, '#ffffff', 16)
txt('17x FASTER', 300, 280, '#ffd23a', 22)
f = ImageFont.truetype(A, 110); s = '1.4 HR DAY'; w = d.textlength(s, font=f); bx, by = W - w - 70, 640
d.rounded_rectangle((bx - 24, by - 6, bx + w + 24, by + 150), 30, fill='#ff3b3b', outline='#111', width=8)
d.text((bx, by), s, font=f, fill='#ffffff', stroke_width=6, stroke_fill='#111')
logo = Image.open('/tmp/sp/b/logo.png').convert('RGBA').resize((130, 130)); im.paste(logo, (W - 170, 1720), logo)
im.save(out, quality=92)
