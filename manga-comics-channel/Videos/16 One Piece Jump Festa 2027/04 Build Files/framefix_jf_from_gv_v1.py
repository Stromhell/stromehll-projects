# framefix_gv_v1.py (11 Dec): qa_auto "edge exposed" fix: wide full-width page bands (h<=0.6) fill the frame (fit cover),
# and every page crop is inset 2.5% from page edges so the scan border never shows. usage: in.json out.json
import json, sys
d = json.load(open(sys.argv[1])); n = 0
for s in d['shots']:
    c = s.get('crop')
    if not s.get('img') or not c: continue
    x, y, w, h = c; e = 0.025
    if x < e: w -= e - x; x = e
    if y < e: h -= e - y; y = e
    if x + w > 1 - e: w = 1 - e - x
    if y + h > 1 - e: h = 1 - e - y
    s['crop'] = [round(x, 4), round(y, 4), round(w, 4), round(h, 4)]
    if c[2] >= 0.95 and c[3] <= 0.6: s['fit'] = 'cover'; s['margin'] = 1.0; n += 1
json.dump(d, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1); print('cover', n, 'shots')
