# Spanish lettering: white-out the OCR'd English dialogue boxes and set the Spanish line in the same balloon area.
# usage: letter_pages_v1.py OCR.json TRANSLATIONS.json OUTDIR   (pages from /tmp/ds/pages; untouched pages are copied)
import json, sys, os, shutil
from PIL import Image, ImageDraw, ImageFont
O, TR, OUT = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])), sys.argv[3]; os.makedirs(OUT, exist_ok=True)
FONT = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/InterDisplay-ExtraBold.otf'
def wrap(d, t, f, w):
    lines, cur = [], ''
    for wd in t.split():
        if cur and d.textlength(cur + ' ' + wd, font=f) > w: lines.append(cur); cur = wd
        else: cur = (cur + ' ' + wd).strip()
    return lines + [cur]
for p in O:
    src = f'/tmp/ds/pages/{p}.jpg'
    if p not in TR: shutil.copy(src, f'{OUT}/{p}.jpg'); continue
    im = Image.open(src).convert('RGB'); d = ImageDraw.Draw(im)
    for idx, es in TR[p]:
        bs = [O[p][i] for i in idx]
        x0, y0, x1, y1 = min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs)
        d.rectangle((x0 - 3, y0 - 3, x1 + 3, y1 + 3), fill='white')
        W, H = (x1 - x0) * 1.08, (y1 - y0) * 1.04
        for sz in range(40, 9, -1):
            f = ImageFont.truetype(FONT, sz); L = wrap(d, es, f, W); lh = sz * 1.12
            if len(L) * lh <= H and max(d.textlength(l, font=f) for l in L) <= W: break
        cy = (y0 + y1) / 2 - len(L) * lh / 2 + lh / 2
        for k, l in enumerate(L): d.text(((x0 + x1) / 2, cy + k * lh), l, font=f, fill='black', anchor='mm')
    im.save(f'{OUT}/{p}.jpg', quality=93)
print('lettered', len(TR), 'pages')
