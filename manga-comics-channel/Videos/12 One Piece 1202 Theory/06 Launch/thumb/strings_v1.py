# add glowing puppet strings from Imu's side (top right) down to Shuri (left) on a thumb
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops
src, out = sys.argv[1], sys.argv[2]
c = Image.open(src).convert('RGB'); W, H = c.size
s = Image.new('RGB', (W, H), 'black'); d = ImageDraw.Draw(s)
ends = [(250, 170), (360, 140), (450, 230), (300, 420), (470, 380)]
for i, (x, y) in enumerate(ends):
    d.line([(760 + i * 70, 0), (x, y)], fill='#ffe9ff', width=3)
    d.ellipse((x - 6, y - 6, x + 6, y + 6), fill='#ffffff')
glow = s.filter(ImageFilter.GaussianBlur(6))
c = ImageChops.screen(c, glow); c = ImageChops.screen(c, s)
c.save(out, quality=92); c.resize((160, 90), Image.LANCZOS).save(out.replace('.jpg', '_160.png'))
