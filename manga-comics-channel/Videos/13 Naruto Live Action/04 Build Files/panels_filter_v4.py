#!/usr/bin/env python3
"""v4: any confident English word (>= 3 letters, conf > 55) rejects the panel; cache _v4.
v3: empty test = big white blobs (each > 6 % of the panel) cover > 50 % (plain near-white share rejected 90 %: manga is mostly white). Cache panels_filter_cache_v4.jsonl.
v2: results cached per panel in panels_filter_cache.jsonl (the 30-min job limit killed v1 before it wrote anything).
Filter panels_nla_v1.json -> panels_nla_v3.json (gate v7 QA of the first contact sheet): drop panels that are mostly empty (blanked balloons / white, >48 % near-white) or still carry English (tesseract finds >= 2 real words, conf > 60)."""
import json, cv2, subprocess, csv, io, os, sys
from multiprocessing import Pool
BL = '/tmp/claude-0/nla/00 Source/pages_blank'
P = json.load(open('panels_nla_v1.json'))
def chk(job):
    p, b = job; g = cv2.imread(f'{BL}/{p}.png', 0); H, W = g.shape
    x, y, w, h = int(b[0] * W), int(b[1] * H), int(b[2] * W), int(b[3] * H); sub = g[y:y + h, x:x + w]
    import numpy as np
    wh = (sub > 235).astype(np.uint8); n_, l_, st, _ = cv2.connectedComponentsWithStats(wh, 4)
    if sum(a for a in st[1:, 4] if a > 0.06 * w * h) / (w * h) > 0.5: return None
    f = f'/tmp/_pf_{os.getpid()}.png'; cv2.imwrite(f, cv2.resize(sub, None, fx=2, fy=2))
    t = subprocess.run(['tesseract', f, '-', '--psm', '11', 'tsv'], capture_output=True, text=True).stdout
    n = 0
    for r in csv.DictReader(io.StringIO(t), delimiter='\t', quoting=csv.QUOTE_NONE):
        s = (r.get('text') or '').strip()
        if s and float(r.get('conf') or -1) > 55 and sum(c.isalpha() for c in s) >= 3 and s.isalpha(): n += 1
    return (p, b) if n < 1 else None
jobs = [(p, b) for p, v in P.items() for b in v]
C = 'panels_filter_cache_v4.jsonl'; done = {}
if os.path.exists(C):
    for l in open(C): r = json.loads(l); done[(r[0], tuple(r[1]))] = r[2]
todo = [j for j in jobs if (j[0], tuple(j[1])) not in done]
with Pool(3) as pool, open(C, 'a') as fc:
    for j, r in zip(todo, pool.imap(chk, todo)):
        done[(j[0], tuple(j[1]))] = bool(r); fc.write(json.dumps([j[0], j[1], bool(r)]) + '\n'); fc.flush()
res = [j if done[(j[0], tuple(j[1]))] else None for j in jobs]
out = {}
for r in res:
    if r: out.setdefault(r[0], []).append(r[1])
json.dump(out, open('panels_nla_v3.json', 'w'), indent=0); print(len(jobs), '->', sum(len(v) for v in out.values()))
