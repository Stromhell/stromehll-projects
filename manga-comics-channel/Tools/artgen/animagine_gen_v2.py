#!/usr/bin/env python3
"""v2 (16 Dec 2026, lessons-hub U11): BATCH mode + dependency check.
- Loads the SDXL model ONCE for N prompts and skips outputs that already exist (v1 reloaded ~1 min per image).
- If torch/diffusers are missing (fresh container), pip-installs CPU torch + diffusers + transformers + accelerate first.
Free, local, highly detailed manga/anime art (Animagine XL 4.0, CPU). Nothing leaves the machine.
Usage (single):  python3 animagine_gen_v2.py OUT.png "tag prompt" [--w 1216 --h 832 --steps 28 --cfg 5.5 --seed 1 --manga]
Usage (batch):   python3 animagine_gen_v2.py --batch JOBS.json
  JOBS.json = [{"out": "/path/a.png", "prompt": "tags", "w": 1216, "h": 832, "steps": 24, "seed": 3, "manga": false}, ...]
Original characters only: do not name real copyrighted characters in prompts for our own art.
Never run at the same time as Chatterbox or whisper on a 15 GB box (OOM, lesson H85)."""
import argparse, json, os, subprocess, sys, time
try:
    import torch, diffusers  # noqa: F401
except ImportError:
    subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'torch', '--index-url', 'https://download.pytorch.org/whl/cpu'], check=True)
    subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'diffusers', 'transformers', 'accelerate', 'safetensors'], check=True)
    import torch
from diffusers import StableDiffusionXLPipeline, EulerAncestralDiscreteScheduler
ap = argparse.ArgumentParser(); ap.add_argument('out', nargs='?'); ap.add_argument('prompt', nargs='?')
ap.add_argument('--batch'); ap.add_argument('--w', type=int, default=1216); ap.add_argument('--h', type=int, default=832)
ap.add_argument('--steps', type=int, default=28); ap.add_argument('--cfg', type=float, default=5.5)
ap.add_argument('--seed', type=int, default=1); ap.add_argument('--manga', action='store_true')
a = ap.parse_args()
jobs = json.load(open(a.batch)) if a.batch else [dict(out=a.out, prompt=a.prompt, w=a.w, h=a.h, steps=a.steps, cfg=a.cfg, seed=a.seed, manga=a.manga)]
jobs = [j for j in jobs if not os.path.exists(j['out'])]
if not jobs: print('nothing to do'); sys.exit()
torch.set_num_threads(os.cpu_count() or 4)
t0 = time.time()
pipe = StableDiffusionXLPipeline.from_pretrained('cagliostrolab/animagine-xl-4.0', torch_dtype=torch.bfloat16, use_safetensors=True, low_cpu_mem_usage=True)
pipe.vae.to(torch.float32)
pipe.scheduler = EulerAncestralDiscreteScheduler.from_config(pipe.scheduler.config)
print('loaded', round(time.time() - t0), 's', flush=True)
neg = ('lowres, bad anatomy, bad hands, text, error, missing finger, extra digits, fewer digits, cropped, worst quality, '
       'low quality, low score, bad score, average score, signature, watermark, username, blurry, jpeg artifacts')
for j in jobs:
    t1 = time.time()
    style = ', monochrome, greyscale, manga, screentone, ink lineart, detailed hatching, dramatic lighting' if j.get('manga') else ''
    prompt = j['prompt'] + style + ', masterpiece, high score, great score, absurdres, highly detailed'
    lat = pipe(prompt, output_type='latent', negative_prompt=neg, width=j.get('w', 1216), height=j.get('h', 832),
               num_inference_steps=j.get('steps', 28), guidance_scale=j.get('cfg', 5.5),
               generator=torch.Generator().manual_seed(j.get('seed', 1))).images
    with torch.no_grad():
        x = pipe.vae.decode(lat.to(torch.float32) / pipe.vae.config.scaling_factor).sample
    img = pipe.image_processor.postprocess(x, output_type='pil')[0]
    os.makedirs(os.path.dirname(os.path.abspath(j['out'])), exist_ok=True)
    img.save(j['out']); print('saved', j['out'], round(time.time() - t1), 's', flush=True)
