import sys
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); W, H = im.size; d = ImageDraw.Draw(im)
A = '/tmp/dr/eng/fonts/Anton.ttf'
def txt(s, y, size, fill, stroke=16):
    f = ImageFont.truetype(A, size); w = d.textlength(s, font=f); d.text(((W - w) / 2, y), s, font=f, fill=fill, stroke_width=stroke, stroke_fill='#111')
txt('DON\'T OPEN', 120, 190, '#ffffff', 16)
txt('DOOR 5', 330, 300, '#ffd23a', 22)
f = ImageFont.truetype(A, 92)
for i, s in enumerate(['1 TEASPOON =', '1 BILLION TONNES']):
    w = d.textlength(s, font=f); bx = (W - w) / 2; by = 1440 + i * 140
    d.rounded_rectangle((bx - 24, by - 6, bx + w + 24, by + 128), 26, fill='#ff3b3b' if i else '#1a6fd8', outline='#111', width=8)
    d.text((bx, by), s, font=f, fill='#ffffff', stroke_width=5, stroke_fill='#111')
logo = Image.open('/tmp/dr/eng/logo.png').convert('RGBA').resize((150, 150)); im.paste(logo, (W - 200, 40), logo)
im.save(out, quality=92)
