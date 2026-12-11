from PIL import Image, ImageDraw, ImageFont, ImageFilter
im = Image.open('thumb/raw_v1.png').convert('RGB'); W, H = im.size
gl = Image.new('RGBA', im.size, (0,0,0,0)); gd = ImageDraw.Draw(gl); gd.ellipse((-40, 1230, 470, 1360), fill=(255,140,30,200)); gl = gl.filter(ImageFilter.GaussianBlur(28)); im.paste(gl, (0,0), gl)
d = ImageDraw.Draw(im); F = lambda s: ImageFont.truetype('fonts/Anton.ttf', s)
def txt(t, y, size, fill, stroke=16, rot=0):
    f = F(size); w = d.textlength(t, font=f)
    while w > W - 80: size -= 6; f = F(size); w = d.textlength(t, font=f)
    lay = Image.new('RGBA', (W, size + 80), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
    ld.text(((W - w) / 2, 20), t, font=f, fill=fill, stroke_width=stroke, stroke_fill='#111')
    if rot: lay = lay.rotate(rot, resample=Image.BICUBIC, expand=False)
    im.paste(lay, (0, y), lay)
txt('£1,000,000', 170, 250, '#5cff7a', 18, 3)
txt('TO JUMP THROUGH EARTH', 480, 96, '#ffffff', 12, 3)
# red NEVER LANDED sticker
st = Image.new('RGBA', (620, 190), (0, 0, 0, 0)); sd = ImageDraw.Draw(st); sd.rounded_rectangle((6, 6, 614, 184), 30, fill='#e8202a', outline='#ffffff', width=10)
f = F(120); w = sd.textlength('NEVER LANDED', font=f); sd.text(((620 - w) / 2, 18), 'NEVER LANDED', font=f, fill='#ffffff')
st = st.rotate(-8, resample=Image.BICUBIC, expand=True); im.paste(st, (W - st.width - 30, int(H * 0.70)), st)
im.save('thumb/hl_thumb_v2.jpg', quality=92); im.resize((360, 640)).save('thumb/hl_thumb_v2_small.jpg')
