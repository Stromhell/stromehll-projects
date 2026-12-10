#!/usr/bin/env python3
"""Thumb v3 (Boruto lesson 10 Dec: ONE big face + 2-3 words, no quote marks, readable at mobile size).
Imu face (1201 p18) in purple duotone filling the left 62%, black-red right panel with '¿DIOS O DEMONIO?', logo top-right."""
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
W, H = 1280, 720; F = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO = '/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
src = Image.open('/tmp/claude-0/op/th/c1201-018.jpg' if __import__('os').path.exists('/tmp/claude-0/op/th/c1201-018.jpg') else '/tmp/claude-0/op/p1201/c1201-018.jpg').convert('RGB')
w, h = src.size; box = (0.40, 0.68, 0.78, 1.0)
face = src.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))
FW = 800; face = ImageOps.fit(face, (FW, H), centering=(0.5, 0.4))
face = ImageOps.colorize(ImageOps.autocontrast(face.convert('L'), cutoff=1), '#0d0020', '#f4ecff', mid='#7b2fe0')
c = Image.new('RGB', (W, H), '#0a0008'); c.paste(face, (0, 0))
g = Image.new('L', (W, H), 0); dg = ImageDraw.Draw(g)
for x in range(FW - 320, FW): dg.line([(x, 0), (x, H)], fill=int(255 * (x - (FW - 320)) / 320))
dg.rectangle((FW, 0, W, H), fill=255)
panel = Image.new('RGB', (W, H), '#12000a'); dp = ImageDraw.Draw(panel)
for y in range(H): dp.line([(0, y), (W, y)], fill=(int(40 + 120 * y / H), 0, int(20 + 10 * y / H)))
c = Image.composite(panel, c, g)
d = ImageDraw.Draw(c)
def txt(y, t, size, fill):
    f = ImageFont.truetype(F, size); tw = d.textlength(t, font=f); x = W - 40 - tw
    d.text((x + 6, y + 8), t, font=f, fill='black', stroke_width=12, stroke_fill='black')
    d.text((x, y), t, font=f, fill=fill, stroke_width=10, stroke_fill='black')
txt(150, '¿DIOS', 170, 'white'); txt(330, 'O', 110, '#ffd23d'); txt(430, 'DEMONIO?', 170, '#ff2a2a')
logo = Image.open(LOGO).convert('RGBA').resize((120, 120)); c.paste(logo, (W - 150, 20), logo)
c.save('IMU_thumb_ES_v3.jpg', quality=92); c.resize((160, 90), Image.LANCZOS).save('IMU_thumb_ES_v3_160.png')
