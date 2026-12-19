"""Attention simulation for storyboard frames (TigerGraph Script 7).
A PREDICTION, not eye tracking: bottom-up saliency (OpenCV fine-grained + spectral residual, with centre bias)
is compared with what each frame is MEANT to show (hero layer, headline and on-screen-text pills, boxes read from the page itself).
Six measured parts, each 0-10, weights fixed before any frame was scored. Pass mark 8.5.
  focus    30%  share of predicted attention that lands on the hero + headline
  first    15%  do the first three predicted fixations land on the hero / headline (6 + 2 + 2)
  calm     15%  how quiet the surround is next to the focus (attention density outside vs inside)
  read     20%  smallest sharp text on screen (24 px = 10, 14 px = 0) and headline contrast (7:1 = 10)
  simple   10%  words on screen (20 or fewer = 10, 70 = 0)
  depth    10%  separate depth planes in the 3D stage (1 = 3, 2 = 6, 3 = 8, 4+ = 10)
usage: python3 attn_sim_v1.py frames_v1  -> frames_v1/attention/*.jpg heatmaps + attention_scores.json"""
import cv2, numpy as np, json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(H, sys.argv[1] if len(sys.argv) > 1 else "frames_v1")
W = dict(focus=.30, first=.15, calm=.15, read=.20, simple=.10, depth=.10)
B = json.load(open(os.path.join(D, "boxes.json"))); os.makedirs(os.path.join(D, "attention"), exist_ok=True)
fg = cv2.saliency.StaticSaliencyFineGrained_create(); sr = cv2.saliency.StaticSaliencySpectralResidual_create()
yy, xx = np.mgrid[0:540, 0:960]; CB = np.exp(-(((xx - 480) / 520.0) ** 2 + ((yy - 255) / 330.0) ** 2))
def sal(img):
    s = cv2.resize(img, (960, 540), interpolation=cv2.INTER_AREA)
    a = fg.computeSaliency(s)[1].astype(np.float32); b = sr.computeSaliency(s)[1].astype(np.float32)
    b = cv2.GaussianBlur(b, (0, 0), 9); a /= a.max() + 1e-6; b /= b.max() + 1e-6
    m = (0.55 * a + 0.45 * b) * (0.55 + 0.45 * CB); m = cv2.GaussianBlur(m, (0, 0), 14)
    return m / (m.sum() + 1e-9)
def lum(c):
    c = c / 255.0; c = np.where(c <= .03928, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    return .2126 * c[..., 2] + .7152 * c[..., 1] + .0722 * c[..., 0]
cl = lambda v: float(max(0, min(10, v)))
out = {}
for fid in sorted(B):
    img = cv2.imread(os.path.join(D, fid + ".png")); m = sal(img); b = B[fid]
    mask = np.zeros((540, 960), np.uint8)
    for x0, y0, x1, y1 in b["focal"]:
        cv2.rectangle(mask, (max(0, x0 // 2 - 10), max(0, y0 // 2 - 10)), (min(959, x1 // 2 + 10), min(539, y1 // 2 + 10)), 1, -1)
    area = mask.mean(); share = float(m[mask == 1].sum())
    focus = cl(10 * share / .62)
    mm = m.copy(); pk = []
    for _ in range(3):
        y, x = np.unravel_index(mm.argmax(), mm.shape); pk.append((int(x), int(y), int(mask[y, x]))); cv2.circle(mm, (int(x), int(y)), 110, 0, -1)
    first = 6 * pk[0][2] + 2 * pk[1][2] + 2 * pk[2][2]
    din = share / max(area, 1e-6); dout = (1 - share) / max(1 - area, 1e-6); calm = cl(10 * (1 - (dout / din) / .75))
    tx = [t for t in b["texts"] if t["o"] >= .5 and not t["blur"]]
    mn = min([t["px"] for t in tx], default=24); size = cl((mn - 14) / 10 * 10)
    cr = []
    for x0, y0, x1, y1 in b["hl"]:
        L = lum(img[max(0, y0):y1, max(0, x0):x1].astype(np.float32))
        if L.size: hi, lo = np.percentile(L, 97), np.percentile(L, 30); cr.append((hi + .05) / (lo + .05))
    con = cl(4 + (min(cr) - 3) / 4 * 6) if cr else 10
    read = .6 * size + .4 * con
    words = sum(t["words"] for t in tx); simple = cl(10 - (words - 20) / 5)
    depth = {0: 3, 1: 3, 2: 6, 3: 8}.get(b["planes"], 10)
    p = dict(focus=focus, first=float(first), calm=calm, read=read, simple=simple, depth=float(depth))
    tot = sum(W[k] * p[k] for k in W)
    out[fid] = dict(score=round(tot, 2), parts={k: round(v, 1) for k, v in p.items()}, share=round(share, 3), focal_area=round(float(area), 3),
                    min_text_px=float(mn), words=words, planes=b["planes"], contrast=round(float(min(cr)), 1) if cr else None, peaks=pk)
    hm = cv2.applyColorMap(np.uint8(255 * (m / m.max()) ** .8), cv2.COLORMAP_JET); base = cv2.resize(img, (960, 540))
    ov = cv2.addWeighted(base, .5, hm, .5, 0)
    for i, (x, y, ok) in enumerate(pk):
        cv2.circle(ov, (x, y), 22, (255, 255, 255), 3); cv2.putText(ov, str(i + 1), (x - 8, y + 9), cv2.FONT_HERSHEY_SIMPLEX, .8, (255, 255, 255), 2)
    cv2.imwrite(os.path.join(D, "attention", fid + ".jpg"), ov, [cv2.IMWRITE_JPEG_QUALITY, 82])
    print(fid, f"{tot:5.2f}", "PASS" if tot >= 8.5 else "----", {k: round(v, 1) for k, v in p.items()}, f"share {share:.2f} area {area:.2f} minpx {mn} words {words} planes {b['planes']}")
json.dump(out, open(os.path.join(D, "attention_scores.json"), "w"), indent=1)
v = [o["score"] for o in out.values()]; print("min", min(v), "mean", round(sum(v) / len(v), 2), "pass", sum(x >= 8.5 for x in v), "/", len(v))
