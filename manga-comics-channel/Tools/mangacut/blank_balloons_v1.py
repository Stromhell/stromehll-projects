"""Blank English balloon text on manga pages (white-fill OCR word boxes that sit on white). Spanish lives in caption cards.
Usage: python3 blank_balloons_v1.py IN.jpg OUT.jpg"""
import sys, subprocess, csv, io, cv2, numpy as np
src, dst = sys.argv[1:3]
img = cv2.imread(src); g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
up = cv2.resize(g, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)
cv2.imwrite('/tmp/_ocr.png', up)
tsv = subprocess.run(['tesseract', '/tmp/_ocr.png', '-', '--psm', '11', 'tsv'], capture_output=True, text=True).stdout
n = 0
for r in csv.DictReader(io.StringIO(tsv), delimiter='\t', quoting=csv.QUOTE_NONE):
    t = (r.get('text') or '').strip()
    if not t or float(r['conf']) < 40 or sum(c.isalpha() for c in t) < 2: continue
    x, y, w, h = [int(int(r[k]) / 2) for k in ('left', 'top', 'width', 'height')]
    if h > 60 or w > 400: continue
    p = max(3, h // 3); x0, y0, x1, y1 = max(0, x - p), max(0, y - p), min(g.shape[1], x + w + p), min(g.shape[0], y + h + p)
    ring = np.concatenate([g[y0:y1, x0:x0 + 2].ravel(), g[y0:y1, x1 - 2:x1].ravel(), g[y0:y0 + 2, x0:x1].ravel(), g[y1 - 2:y1, x0:x1].ravel()])
    if (ring > 200).mean() < 0.7: continue  # only text on white balloon
    cv2.rectangle(img, (x0, y0), (x1, y1), (255, 255, 255), -1); n += 1
cv2.imwrite(dst, img, [cv2.IMWRITE_JPEG_QUALITY, 92]); print(dst, n, 'boxes')
