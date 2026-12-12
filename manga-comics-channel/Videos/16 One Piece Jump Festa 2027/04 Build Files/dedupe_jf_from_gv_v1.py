# dedupe_gv_v1.py (11 Dec 2026): Pushpam rule "same frame must not repeat, create new".
# A page shot is a repeat if its page was already shown twice, or its crop overlaps >40%
# with an earlier crop of the same page. Repeats get an unused page of the same chapter
# (nearest page number), alternating top/bottom half bands. Usage: in.json out.json pageroot
import json, sys, os, re, glob
I, O, ROOT = sys.argv[1:4]
d = json.load(open(I)); sh = d['shots'] if isinstance(d, dict) else d
def ov(a, b):
    ax, ay, aw, ah = a; bx, by, bw, bh = b
    w = max(0, min(ax+aw, bx+bw)-max(ax, bx)); h = max(0, min(ay+ah, by+bh)-max(ay, by))
    return w*h/min(aw*ah, bw*bh)
allp = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'p*', '*.jpg'))):
    m = re.search(r'c(\d+)-(\d+)\.jpg$', f); allp.setdefault(m.group(1), []).append((int(m.group(2)), f))
seen = {}; used = set(); n = 0; flip = 0
for s in sh:
    if s.get('img'): used.add(os.path.basename(s['img']))
for i, s in enumerate(sh):
    im = s.get('img'); c = s.get('crop')
    if not im or not c: continue
    b = os.path.basename(im); prev = seen.setdefault(b, [])
    if len(prev) >= 2 or any(ov(c, p) > 0.4 for p in prev):
        m = re.search(r'c(\d+)-(\d+)\.jpg$', b); ch, pg = m.group(1), int(m.group(2))
        cands = sorted([x for x in allp[ch] if os.path.basename(x[1]) not in used and x[0] > 1], key=lambda x: abs(x[0]-pg))
        if not cands: prev.append(c); continue
        nf = cands[0][1]; used.add(os.path.basename(nf))
        s['img'] = os.path.join(os.path.dirname(im), os.path.basename(nf)) if os.path.dirname(im).endswith('p'+ch) else nf
        s['crop'] = [0.0, 0.0, 1.0, 0.5] if flip % 2 == 0 else [0.0, 0.5, 1.0, 0.5]; flip += 1
        seen.setdefault(os.path.basename(nf), []).append(s['crop']); n += 1
        print(f'{i}: {b} -> {os.path.basename(nf)}')
    else:
        prev.append(c)
json.dump(d, open(O, 'w'), ensure_ascii=False, indent=1)
print('replaced', n, 'of', len(sh))
