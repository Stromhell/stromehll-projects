"""Blank English balloon text on manga pages: OCR finds words, the white balloon around them is found and its inside filled white
(outline kept). Big white regions (page background) are skipped. Spanish lives in caption cards.
Usage: python3 blank_balloons_v2.py IN.jpg OUT.jpg"""
import sys, subprocess, csv, io, cv2, numpy as np
src, dst = sys.argv[1:3]
img = cv2.imread(src); g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY); H, W = g.shape
up = cv2.resize(g, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC); cv2.imwrite('/tmp/_ocr.png', up)
tsv = subprocess.run(['tesseract', '/tmp/_ocr.png', '-', '--psm', '11', 'tsv'], capture_output=True, text=True).stdout
wh = (g > 190).astype(np.uint8)
wh = cv2.morphologyEx(wh, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
nl, lab, st, _ = cv2.connectedComponentsWithStats(wh, 8)
done = set(); n = 0
for r in csv.DictReader(io.StringIO(tsv), delimiter='\t', quoting=csv.QUOTE_NONE):
    t = (r.get('text') or '').strip()
    if not t or float(r['conf']) < 30 or sum(c.isalpha() for c in t) < 2: continue
    x, y, w, h = [int(int(r[k]) / 2) for k in ('left', 'top', 'width', 'height')]
    if h > 70: continue
    ring = lab[max(0, y - 4):min(H, y + h + 4), max(0, x - 4):min(W, x + w + 4)]
    ids, cnt = np.unique(ring[ring > 0], return_counts=True)
    if not len(ids): continue
    c = int(ids[cnt.argmax()])
    if c in done: continue
    bx, by, bw, bh, area = st[c]
    if bw * bh > 0.12 * H * W or bw > 0.6 * W or bh > 0.5 * H: continue  # background, not a balloon
    m = (lab == c).astype(np.uint8) * 255
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    fill = np.zeros_like(m); cv2.drawContours(fill, cs, -1, 255, -1)
    fill = cv2.erode(fill, np.ones((3, 3), np.uint8))
    img[fill > 0] = 255; done.add(c); n += 1
cv2.imwrite(dst, img, [cv2.IMWRITE_JPEG_QUALITY, 92]); print(dst, n, 'balloons')
