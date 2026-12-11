"""Find English speech balloons on manga pages and their text (for Spanish typesetting).
Usage: python3 balloon_ocr_v2.py (3x upscale + threshold, catches bold-italic balloons) OUT.json PAGE.jpg [PAGE.jpg ...] -> {page: [{bbox, text}]}"""
import sys, os, json, subprocess, csv, io, cv2, numpy as np
out = sys.argv[1]; res = json.load(open(out)) if os.path.exists(out) else {}
for src in sys.argv[2:]:
    k = os.path.basename(src)
    if k in res: continue
    g = cv2.imread(src, 0); H, W = g.shape
    cv2.imwrite('/tmp/_ocr.png', (cv2.resize(g, None, fx=3, fy=3, interpolation=cv2.INTER_CUBIC) > 150).astype("uint8") * 255)
    tsv = subprocess.run(['tesseract', '/tmp/_ocr.png', '-', '--psm', '11', 'tsv'], capture_output=True, text=True).stdout
    wh = cv2.morphologyEx((g > 190).astype(np.uint8), cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
    nl, lab, st, _ = cv2.connectedComponentsWithStats(wh, 8)
    bal = {}
    for r in csv.DictReader(io.StringIO(tsv), delimiter='\t', quoting=csv.QUOTE_NONE):
        t = (r.get('text') or '').strip()
        if not t or float(r['conf']) < 30 or sum(c.isalpha() for c in t) < 1: continue
        x, y, w, h = [int(int(r[q]) / 3) for q in ('left', 'top', 'width', 'height')]
        if h > 70: continue
        ring = lab[max(0, y - 4):min(H, y + h + 4), max(0, x - 4):min(W, x + w + 4)]
        ids, cnt = np.unique(ring[ring > 0], return_counts=True)
        if not len(ids): continue
        c = int(ids[cnt.argmax()]); bx, by, bw, bh, a = st[c]
        if bw * bh > 0.12 * H * W or bw > 0.6 * W or bh > 0.5 * H: continue
        bal.setdefault(c, {'bbox': [int(bx), int(by), int(bw), int(bh)], 'words': []})['words'].append((y, x, t))
    lst = []
    for c, b in bal.items():
        ws = sorted(b['words'], key=lambda v: (v[0] // 12, v[1]))
        lst.append({'id': c, 'bbox': b['bbox'], 'text': ' '.join(v[2] for v in ws)})
    res[k] = sorted(lst, key=lambda b: (b['bbox'][1] // 200, -b['bbox'][0]))
    json.dump(res, open(out, 'w'), indent=0, ensure_ascii=False); print(k, len(lst), flush=True)
