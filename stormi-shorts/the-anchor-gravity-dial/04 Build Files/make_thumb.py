from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
src = Image.open('/tmp/bt/thumbsrc/t054.73.jpg').convert('RGB')
im = ImageEnhance.Color(src).enhance(1.35); im = ImageEnhance.Contrast(im).enhance(1.12)
W, H = im.size
vig = Image.new('L', (W, H), 0); d = ImageDraw.Draw(vig); d.ellipse((-W*0.3, H*0.12, W*1.3, H*1.0), fill=255); vig = vig.filter(ImageFilter.GaussianBlur(160))
dark = Image.new('RGB', (W, H), (8, 10, 20)); im = Image.composite(im, dark, vig)
d = ImageDraw.Draw(im); A = '/tmp/bt/fonts/Anton.ttf'
def txt(s, y, size, fill, stroke=14):
    f = ImageFont.truetype(A, size); w = d.textlength(s, font=f); d.text(((W - w) / 2, y), s, font=f, fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0))
txt('MY DIAL IS', 120, 150, (255, 255, 255))
txt('STUCK ON 10', 290, 190, (255, 60, 60), 16)
txt('TOO HEAVY', 1480, 170, (255, 207, 46))
txt('TO FLY', 1660, 170, (255, 207, 46))
logo = Image.open('/tmp/bt/logo.png').resize((150, 150)); im.paste(logo, (W - 210, 40), logo)
im.save('/tmp/bt/thumb/the-anchor_short_thumb_v1.jpg', quality=93)
im.resize((360, 640)).save('/tmp/bt/thumb/preview.jpg')
