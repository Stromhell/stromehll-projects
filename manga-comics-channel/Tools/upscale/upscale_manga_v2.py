"""v2 (16 Dec 2026): Real-ESRGAN x4plus_anime_6B (made for anime/manga line art) on CPU via spandrel, tiled; v1 EDSR was barely
better than bicubic and slow. Pages whose short side is already >= --min px are copied unchanged; others go x4 then are resized
down so the short side is about --min*1.2 (keeps files small). Rule: Pushpam 16 Dec, high-resolution manga in every anime video.
needs: pip install --index-url https://download.pytorch.org/whl/cpu torch ; pip install spandrel pillow
usage: python3 upscale_manga_v2.py IN_DIR_OR_FILE OUT_DIR [--min 1400]"""
import sys, os, glob, torch, numpy as np
from PIL import Image
from spandrel import ModelLoader
H = os.path.dirname(os.path.abspath(__file__))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
src, out = args[0], args[1]; os.makedirs(out, exist_ok=True)
MIN = int(sys.argv[sys.argv.index("--min") + 1]) if "--min" in sys.argv else 1400
torch.set_num_threads(os.cpu_count() or 4)
m = ModelLoader().load_from_file(os.path.join(H, "RealESRGAN_x4plus_anime_6B.pth")).eval()
T, P = 256, 16
def up(im):
    x = torch.from_numpy(np.asarray(im, dtype=np.float32) / 255).permute(2, 0, 1)[None]
    _, _, h, w = x.shape; o = torch.zeros(1, 3, h * 4, w * 4)
    with torch.inference_mode():
        for y in range(0, h, T):
            for xx in range(0, w, T):
                y0, x0, y1, x1 = max(0, y - P), max(0, xx - P), min(h, y + T + P), min(w, xx + T + P)
                r = m(x[:, :, y0:y1, x0:x1])
                o[:, :, y*4:min(h, y+T)*4, xx*4:min(w, xx+T)*4] = r[:, :, (y-y0)*4:(y-y0+min(h, y+T)-y)*4, (xx-x0)*4:(xx-x0+min(w, xx+T)-xx)*4]
    return Image.fromarray((o[0].permute(1, 2, 0).clamp(0, 1).numpy() * 255).round().astype(np.uint8))
files = [src] if os.path.isfile(src) else sorted(sum((glob.glob(os.path.join(src, e)) for e in ("*.png", "*.jpg", "*.jpeg", "*.webp")), []))
for f in files:
    im = Image.open(f).convert("RGB"); w, h = im.size; name = os.path.splitext(os.path.basename(f))[0]
    if min(w, h) >= MIN: im.save(os.path.join(out, name + ".png")); print(name, f"{w}x{h} kept"); continue
    big = up(im); s = MIN * 1.2 / min(big.size)
    if s < 1: big = big.resize((round(big.size[0] * s), round(big.size[1] * s)), Image.LANCZOS)
    big.save(os.path.join(out, name + "_up.png")); print(name, f"{w}x{h} ->", f"{big.size[0]}x{big.size[1]}")
