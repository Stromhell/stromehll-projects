# python3 sheet.py DIR ids... -> /tmp/rs_N.jpg : frame + heatmap side by side
from PIL import Image
import sys, os
d = sys.argv[1]; ids = sys.argv[2:]
for k in range(0, len(ids), 4):
    g = ids[k:k+4]; sh = Image.new('RGB', (1920, 540 * len(g)))
    for i, f in enumerate(g):
        sh.paste(Image.open(f'{d}/{f}.png').convert('RGB').resize((960, 540)), (0, i * 540))
        sh.paste(Image.open(f'{d}/attention/{f}.jpg'), (960, i * 540))
    sh.save(f'/tmp/rs_{k//4}.jpg', quality=82)
