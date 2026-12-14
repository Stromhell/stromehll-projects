# upscale plates to 1.2x canvas, make depth-based mid/near alpha layers
import sys,glob,os,torch,numpy as np
from PIL import Image,ImageFilter
from transformers import pipeline
torch.set_num_threads(4)
dp=pipeline("depth-estimation",model="depth-anything/Depth-Anything-V2-Small-hf",device="cpu")
out="/tmp/mv/build/plates";os.makedirs(out,exist_ok=True)
names=sys.argv[1:] or [os.path.basename(p)[:-4] for p in sorted(glob.glob("/tmp/mv/plates/*_[LP].png"))]
for n in names:
    src=Image.open(f"/tmp/mv/plates/{n}.png").convert("RGB")
    L=n.endswith("_L");W,H=(1920,1080) if L else (1080,1920)
    tw,th=int(W*1.2),int(H*1.2)
    up=src.resize((tw,th),Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2,percent=60,threshold=2))
    up.save(f"{out}/{n}.jpg",quality=92)
    d=np.array(dp(src)["depth"].resize((tw,th),Image.BILINEAR)).astype(np.float32)
    d=(d-d.min())/(d.max()-d.min()+1e-6)  # 1 = near
    for lay,th0 in (("mid",.45),("near",.72)):
        m=np.clip((d-th0)/.12,0,1)
        mi=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))
        rgba=up.copy();rgba.putalpha(mi)
        rgba.save(f"{out}/{n}_{lay}.png")
    print(n,flush=True)
