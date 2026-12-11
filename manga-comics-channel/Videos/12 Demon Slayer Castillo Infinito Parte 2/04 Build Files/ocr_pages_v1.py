# OCR the English lettering on every manga page a script uses (EasyOCR, paragraph mode) -> /tmp/ds/ocr/ocr_<ver>.json {page: [[x0,y0,x1,y1,text],...]}
import easyocr, cv2, json, sys, re
S, OUT = sys.argv[1], sys.argv[2]
pages = sorted({'c%03d-%03d' % tuple(map(int, l.split('|')[0].strip().split('-'))) for l in open(S) if '|' in l and not l.startswith('#') and not l.startswith('000-000')})
r = easyocr.Reader(['en'], gpu=False, verbose=False); res = {}
for p in pages:
    im = cv2.imread(f'/tmp/ds/pages/{p}.jpg')
    res[p] = [[int(b[0][0]), int(b[0][1]), int(b[2][0]), int(b[2][1]), t] for b, t in r.readtext(im, paragraph=True)]
    print(p, len(res[p]), flush=True)
json.dump(res, open(OUT, 'w'), indent=0, ensure_ascii=False)
