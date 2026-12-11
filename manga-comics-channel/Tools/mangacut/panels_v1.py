"""Detect manga panels on a page by recursive XY-cut along white (or black) gutters. Returns normalized [x,y,w,h] crops."""
import cv2, numpy as np
def _cut(m, x0, y0, x1, y1, depth, out, minf):
    sub = m[y0:y1, x0:x1]
    if depth > 6 or sub.size == 0: return
    for axis in (0, 1):  # 0: horizontal gutters (rows), 1: vertical gutters (cols)
        prof = sub.mean(axis=1 - axis)  # fraction of gutter pixels along the line
        gut = prof > 0.97
        L = len(gut); runs = []; i = 0
        while i < L:
            if gut[i]:
                j = i
                while j < L and gut[j]: j += 1
                if i > 3 and j < L - 3 and j - i >= 3: runs.append((i, j))
                i = j
            else: i += 1
        if runs:
            cuts = [0] + [(a + b) // 2 for a, b in runs] + [L]
            parts = [(cuts[k], cuts[k + 1]) for k in range(len(cuts) - 1)]
            for a, b in parts:
                if axis == 0: _cut(m, x0, y0 + a, x1, y0 + b, depth + 1, out, minf)
                else: _cut(m, x0 + a, y0, x0 + b, y1, depth + 1, out, minf)
            return
    out.append((x0, y0, x1, y1))
def panels(path, minf=0.04):
    g = cv2.imread(path, 0); H, W = g.shape
    m = (g > 235).astype(np.float32)
    out = []; _cut(m, 0, 0, W, H, 0, out, minf)
    res = []
    for x0, y0, x1, y1 in out:
        s = g[y0:y1, x0:x1]
        if (x1 - x0) * (y1 - y0) < minf * W * H or (s > 235).mean() > 0.9: continue
        res.append([x0 / W, y0 / H, (x1 - x0) / W, (y1 - y0) / H])
    return res
if __name__ == '__main__':
    import sys, json
    for p in sys.argv[1:]: r = panels(p); print(p, len(r), json.dumps([[round(v, 3) for v in c] for c in r]))
