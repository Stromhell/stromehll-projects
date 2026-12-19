#!/usr/bin/env python3
"""JFN art v2: Animagine XL 4.0 CPU batch from a jobs json [[name, prompt, seed, manga], ...]; model loaded once, existing files skipped.
Usage: gen_art_jfn_v2.py JOBS.json OUTDIR"""
import sys, os, json, time, torch
from diffusers import StableDiffusionXLPipeline, EulerAncestralDiscreteScheduler
jobs = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True); torch.set_num_threads(4)
pipe = StableDiffusionXLPipeline.from_pretrained('cagliostrolab/animagine-xl-4.0', torch_dtype=torch.bfloat16, use_safetensors=True, low_cpu_mem_usage=True)
pipe.vae.to(torch.float32); pipe.scheduler = EulerAncestralDiscreteScheduler.from_config(pipe.scheduler.config)
neg = 'lowres, bad anatomy, bad hands, text, error, missing finger, extra digits, fewer digits, cropped, worst quality, low quality, low score, bad score, average score, signature, watermark, username, blurry, jpeg artifacts'
for name, p, seed, manga in jobs:
    f = f'{out}/{name}.png'
    if os.path.exists(f): continue
    t = time.time(); style = ', monochrome, greyscale, manga, screentone, ink lineart, detailed hatching, dramatic lighting' if manga else ''
    lat = pipe(p + style + ', masterpiece, high score, great score, absurdres, highly detailed', negative_prompt=neg, width=1216, height=832,
               num_inference_steps=22, guidance_scale=5.5, output_type='latent', generator=torch.Generator().manual_seed(seed)).images
    with torch.no_grad(): x = pipe.vae.decode(lat.to(torch.float32) / pipe.vae.config.scaling_factor).sample
    pipe.image_processor.postprocess(x, output_type='pil')[0].save(f); print('saved', f, round(time.time() - t), 's', flush=True)
