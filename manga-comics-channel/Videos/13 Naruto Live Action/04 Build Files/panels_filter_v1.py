#!/usr/bin/env python3
"""Filter panels_nla_v1.json -> panels_nla_v2.json (gate v7 QA of the first contact sheet): drop panels that are mostly empty (blanked balloons / white, >48 % near-white) or still carry English (tesseract finds >= 2 real words, conf > 60)."""
import json, cv2, subprocess, csv, io, os, sys
from multiprocessing import Pool
BL = '/tmp/claude-0/nla/00 Source/pages_blank'
P = json.load(open('panels_nla_v1.json'))
def chk(job):
    p, b = job; g = cv2.imread(f'{BL}/{p}.png', 0); H, W = g.shape
    x, y, w, h = int(b[0] * W), int(b[1] * H), int(b[2] * W), int(b[3] * H); sub = g[y:y + h, x:x + w]
    if (sub > 235).mean() > 0.48: return None
    f = f'/tmp/_pf_{os.getpid()}.png'; cv2.imwrite(f, cv2.resize(sub, None, fx=2, fy=2))
    t = subprocess.run(['tesseract', f, '-', '--psm', '11', 'tsv'], capture_output=True, text=True).stdout
    n = 0
    for r in csv.DictReader(io.StringIO(t), delimiter='\t', quoting=csv.QUOTE_NONE):
        s = (r.get('text') or '').strip()
        if s and float(r.get('conf') or -1) > 60 and sum(c.isalpha() for c in s) >= 3 and s.isalpha(): n += 1
    return (p, b) if n < 2 else None
jobs = [(p, b) for p, v in P.items() for b in v]
with Pool(3) as pool: res = pool.map(chk, jobs)
out = {}
for r in res:
    if r: out.setdefault(r[0], []).append(r[1])
json.dump(out, open('panels_nla_v2.json', 'w'), indent=0); print(len(jobs), '->', sum(len(v) for v in out.values()))
