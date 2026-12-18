import json, os, cv2, numpy as np
d = json.load(open('/tmp/db/wm/wm.json'))
for f, boxes in d.items():
    o = f.replace('/tmp/db/pr/', '/tmp/db/prc/'); os.makedirs(os.path.dirname(o), exist_ok=True)
    im = cv2.imread(f)
    if boxes:
        m = np.zeros(im.shape[:2], np.uint8)
        for b in boxes: cv2.fillPoly(m, [np.array(b, np.int32)], 255)
        rot = [b for b in boxes if abs(b[0][1] - b[1][1]) >= 10]
        if len(rot) >= 2: cv2.fillPoly(m, [cv2.convexHull(np.array(sum(rot, []), np.int32))], 255)
        m = cv2.dilate(m, np.ones((5, 5), np.uint8))
        for b in boxes:
            xs = [p[0] for p in b]; ys = [p[1] for p in b]; x0, x1, y0, y1 = max(0, min(xs) - 8), max(xs) + 8, max(0, min(ys) - 8), max(ys) + 8
            below = im[y0:y1, x0:x1]
            if abs(b[0][1] - b[1][1]) < 10 and below.size and (below.min(axis=2) > 215).mean() > 0.3: im[y0:y1, x0:x1] = 255; m[y0:y1, x0:x1] = 0
        if m.any(): im = cv2.inpaint(im, m, 7, cv2.INPAINT_TELEA)
    cv2.imwrite(o, im, [cv2.IMWRITE_JPEG_QUALITY, 93])
print('ok')
