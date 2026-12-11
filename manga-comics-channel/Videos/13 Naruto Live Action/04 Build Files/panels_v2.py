#!/usr/bin/env python3
"""v2: + quality filter (ink 12-80 %, pixel aspect 0.55-3.2, >= 280x220 px) so blank or balloon-only panels are skipped.
Find manga panels on a page (gate v7: every shot a new panel). Ink mask -> close -> external contours -> boxes.
Usage: panels_v2.py OUT.json PAGE.png...   writes {page: [[x,y,w,h] normalised, ...]} (reading order: top->bottom, right->left)."""
import sys, json, cv2, numpy as np, os
out = {}
for p in sys.argv[2:]:
    g = cv2.imread(p, 0); H, W = g.shape
    ink = (g < 200).astype(np.uint8)
    ink = cv2.morphologyEx(ink, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    cs, _ = cv2.findContours(ink, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    bx = []
    for c in cs:
        x, y, w, h = cv2.boundingRect(c)
        if w * h < 0.04 * W * H or w * h > 0.92 * W * H or w < 0.18 * W or h < 0.1 * H: continue
        sub = g[y:y + h, x:x + w]; ink_f = float((sub < 128).mean())
        if not (0.12 <= ink_f <= 0.8 and 0.55 <= w / h <= 3.2 and w >= 280 and h >= 220): continue
        bx.append([x / W, y / H, w / W, h / H])
    # drop boxes inside others
    keep = [b for b in bx if not any(o is not b and o[0] <= b[0] + .01 and o[1] <= b[1] + .01 and o[0] + o[2] >= b[0] + b[2] - .01 and o[1] + o[3] >= b[1] + b[3] - .01 for o in bx)]
    keep.sort(key=lambda b: (round(b[1] / 0.08), -b[0]))
    out[os.path.basename(p)[:-4]] = [[round(v, 4) for v in b] for b in keep]
json.dump(out, open(sys.argv[1], 'w'), indent=0)
print(len(out), 'pages', sum(len(v) for v in out.values()), 'panels')
