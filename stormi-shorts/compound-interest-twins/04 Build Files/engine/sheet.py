import sys, glob
from PIL import Image, ImageDraw
fs = sorted(glob.glob(sys.argv[1] + '/t*.jpg')); n = int(sys.argv[3]) if len(sys.argv) > 3 else 8
w, h = 225, 400
for k in range(0, len(fs), n * 2):
    part = fs[k:k + n * 2]; o = Image.new('RGB', (w * n, h * ((len(part) + n - 1) // n)))
    for i, f in enumerate(part):
        im = Image.open(f).resize((w, h)); ImageDraw.Draw(im).text((4, 4), f.split('/')[-1][1:7], fill='yellow'); o.paste(im, ((i % n) * w, (i // n) * h))
    o.save(f'{sys.argv[2]}{k // (n * 2)}.jpg')
