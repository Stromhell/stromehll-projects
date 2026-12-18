import easyocr, glob, json, sys
r = easyocr.Reader(['en'], gpu=False, verbose=False)
out = {}
for f in sorted(glob.glob('/tmp/db/pr/p*/*.jpg')):
    res = r.readtext(f, canvas_size=1800)
    out[f] = [[[int(v) for v in pt] for pt in b] for b, t, c in res if any(k in t.upper().replace(' ', '') for k in ('FACEBOOK', 'LELOUCH', 'WWW', '.COM', 'ZERO'))]
    print(f.split('/')[-1], out[f], flush=True)
json.dump(out, open('/tmp/db/wm/wm.json', 'w'))
