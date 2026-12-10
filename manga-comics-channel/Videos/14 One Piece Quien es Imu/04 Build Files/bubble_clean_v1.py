#!/usr/bin/env python3
"""Blank English lettering in speech balloons (white balloons enclosed by a dark outline, holding many small dark glyphs), so a
Spanish video shows no English text; Spanish caption stamps carry the quotes. usage: bubble_clean_v1.py IN.jpg OUT.jpg"""
import sys, cv2, numpy as np
im = cv2.imread(sys.argv[1]); g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); H, W = g.shape
wh = (g > 200).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(wh, 8)
dark = (g < 110).astype(np.uint8)
out = im.copy(); cnt = 0
for i in range(1, n):
    x, y, w, h, a = st[i]
    if a < W * H * 0.0015 or a > W * H * 0.12 or w > W * 0.6: continue
    m = (lab[y:y + h, x:x + w] == i).astype(np.uint8)
    hole = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))   # balloon incl. glyph holes
    inside = (hole > 0) & (m == 0)
    d = dark[y:y + h, x:x + w] & inside
    k, _, s2, _ = cv2.connectedComponentsWithStats(d.astype(np.uint8), 8)
    gh = H / 1800.0
    glyphs = [s for s in s2[1:] if 12 * gh < s[3] < 45 * gh and s[2] < 60 * gh]
    if len(glyphs) < 4 or inside.sum() / hole.sum() > 0.35: continue
    hs = np.array([s[3] for s in glyphs]); 
    if hs.std() / hs.mean() > 0.45: continue
    if sum(s[4] for s in glyphs) < 0.6 * d.sum(): continue   # dark stuff must be mostly glyphs, not art
    fill = cv2.erode(hole, np.ones((5, 5), np.uint8)) > 0
    out[y:y + h, x:x + w][fill] = 255; cnt += 1
cv2.imwrite(sys.argv[2], out, [cv2.IMWRITE_JPEG_QUALITY, 92]); print(cnt, 'balloons cleaned')
