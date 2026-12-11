"""Re-letter manga pages in Spanish: blank each translated English balloon (fill its white interior, keep outline) and set
the Spanish text centred inside with Comic Neue Bold. Pages without entries are copied as is.
v4: keys 'page:#x,y,w,h' white-fill that box and set the text there (balloons OCR misses).
v3: fallback for merged balloons = size 14 in a 1.5x radius column.
v2: every text line must sit inside the balloon mask (shrink until it does).
Usage: python3 letter_es_v4.py SRC_ROOT DST_ROOT balloons.json es.json FONT"""
import sys, os, json, shutil, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
src, dst, bj, ej, font = sys.argv[1:6]
B = json.load(open(bj)); E = json.load(open(ej))
for d in os.listdir(src):
    os.makedirs(os.path.join(dst, d), exist_ok=True)
    for f in os.listdir(os.path.join(src, d)):
        if f.endswith('.jpg') and not os.path.exists(os.path.join(dst, d, f)): shutil.copy(os.path.join(src, d, f), os.path.join(dst, d, f))
def wrap(dr, t, fnt, maxw):
    lines, cur = [], ''
    for w in t.split():
        s = (cur + ' ' + w).strip()
        if dr.textlength(s, font=fnt) <= maxw or not cur: cur = s
        else: lines.append(cur); cur = w
    return lines + [cur]
pages = {}
for k in E: pages.setdefault(k.split(':')[0], []).append(k.split(':')[1])
for pg, ids in pages.items():
    p = os.path.join(src, 'p' + pg[1:5], pg); img = cv2.imread(p); g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    wh = cv2.morphologyEx((g > 190).astype(np.uint8), cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
    nl, lab, st, _ = cv2.connectedComponentsWithStats(wh, 8)
    boxes = []
    for i in ids:
        if i.startswith('#'):
            x, y, w, h = [int(v) for v in i[1:].split(',')]; img[y:y + h, x:x + w] = 255
            inner = np.zeros(g.shape, np.uint8); inner[y + 2:y + h - 2, x + 2:x + w - 2] = 255
            boxes.append((E[f'{pg}:{i}'], x + w / 2, y + h / 2, w * 0.95, h * 0.95, inner, min(w, h) / 2)); continue
        i = int(i); m = (lab == i).astype(np.uint8) * 255
        cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        fill = np.zeros_like(m); cv2.drawContours(fill, cs, -1, 255, -1); fill = cv2.erode(fill, np.ones((3, 3), np.uint8))
        img[fill > 0] = 255
        dt = cv2.distanceTransform((fill > 0).astype(np.uint8), cv2.DIST_L2, 5)
        cy, cx = np.unravel_index(dt.argmax(), dt.shape)
        ys, xs = np.where(fill > 0)
        row = xs[np.abs(ys - cy) < 3]; col = ys[np.abs(xs - cx) < 3]
        w = (row.max() - row.min()) * 0.86; h = (col.max() - col.min()) * 0.80
        inner = cv2.erode(fill, np.ones((7, 7), np.uint8)); boxes.append((E[f'{pg}:{i}'], cx, cy, w, h, inner, dt.max()))
    im = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)); dr = ImageDraw.Draw(im)
    def inside(inner, ls, fnt, lh, cx, cy):
        y = cy - len(ls) * lh / 2
        for l in ls:
            tw = dr.textlength(l, font=fnt)
            for px in (cx - tw / 2, cx, cx + tw / 2):
                for py in (y + 2, y + lh - 2):
                    if not (0 <= int(py) < inner.shape[0] and 0 <= int(px) < inner.shape[1]) or not inner[int(py), int(px)]: return False
            y += lh
        return True
    for t, cx, cy, w, h, inner, R in boxes:
        t = t.upper()
        for s in range(30, 13, -1):
            fnt = ImageFont.truetype(font, s); lh = s * 1.05; ok = False
            for ww in (w, w * 0.8, w * 0.65):
                ls = wrap(dr, t, fnt, ww)
                if len(ls) * lh <= h and inside(inner, ls, fnt, lh, cx, cy): ok = True; break
            if ok: break
        if not ok: fnt = ImageFont.truetype(font, 14); lh = 14.7; ls = wrap(dr, t, fnt, 1.5 * R)
        y = cy - len(ls) * lh / 2
        for l in ls:
            dr.text((cx - dr.textlength(l, font=fnt) / 2, y), l, font=fnt, fill=(0, 0, 0)); y += lh
    im.save(os.path.join(dst, 'p' + pg[1:5], pg), quality=93); print(pg, len(boxes), flush=True)
