# fixshots_gv_v1.py (11 Dec): judge fixes on shots v9: shot 124 repeated a ch1163-005 panel (dedupe bug: replacements
# were not checked against the target page's earlier crops), shot 104 = chapter logo page, shot 135 = near-white band.
# Each gets an unused page of its chapter whose half band has the most ink. usage: in.json out.json
import json, sys, os, glob, re, numpy as np
from PIL import Image
d = json.load(open(sys.argv[1])); sh = d['shots']
used = {os.path.basename(s['img']) for s in sh if s.get('img')}
def ink(f, top):
    g = np.asarray(Image.open(f).convert('L'), dtype=float); h = g.shape[0]
    b = g[int(h*0.03):int(h*0.5)] if top else g[int(h*0.5):int(h*0.97)]
    return (b < 128).mean()
for i, chs in [(124, ['1163','1164','1162']), (104, ['1166','1165']), (135, ['1161','1160','1162'])]:
    best = None
    for f in [f for ch in chs for f in sorted(glob.glob(f'/tmp/claude-0/opc/p{ch}/*.jpg'))]:
        if best is not None and f'p{chs[0]}' not in f and best[1].find(f'p{chs[0]}') >= 0: break
        b = os.path.basename(f); pg = int(re.search(r'-(\d+)\.jpg', b).group(1))
        if b in used or pg < 2: continue
        for top in (True, False):
            k = ink(f, top)
            if best is None or k > best[0]: best = (k, f, top)
    k, f, top = best; used.add(os.path.basename(f))
    print(i, os.path.basename(sh[i]['img']), '->', os.path.basename(f), 'top' if top else 'bottom', round(k, 2))
    sh[i]['img'] = f; sh[i]['crop'] = [0.025, 0.025, 0.95, 0.475] if top else [0.025, 0.5, 0.95, 0.475]
json.dump(d, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
