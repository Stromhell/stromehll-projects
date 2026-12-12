#!/usr/bin/env python3
"""Batch Animagine XL 4.0 (CPU) for JFN own art; loads the model once. Usage: gen_art_jfn_v1.py OUTDIR"""
import sys, os, time, torch
from diffusers import StableDiffusionXLPipeline, EulerAncestralDiscreteScheduler
JOBS = [
 ('stage', 'no humans, huge anime convention stage, giant led screen, orange spotlights, crowd silhouettes, confetti, night, cinematic', 11, False),
 ('shadow', '1boy, ninja, hooded cloak, silhouette, glowing eyes, standing on rooftop, full moon, dark shadows rising, wind, cinematic, from below', 12, False),
 ('mangaka', '1boy, adult, manga artist, drawing at desk, pen in hand, ink bottles, manuscript pages, lamp light, from behind, studio at night', 13, True),
 ('cards', 'no humans, trading cards on table, holographic card, glowing orange swirl, dramatic lighting, close-up', 14, False),
 ('phone', '1boy, teenage, holding smartphone, playing mobile game, glowing screen light on face, excited, orange jacket, bedroom at night', 15, False),
 ('fans', 'multiple boys, multiple girls, anime fans, cheering, shocked faces, convention crowd, raising arms, orange lights, wide shot', 16, False),
 ('calendar', 'no humans, wall calendar, red circle marker, orange glow, desk, dramatic lighting, close-up', 17, False),
 ('mic', 'no humans, three microphones on stage, spotlight, orange and blue stage lights, smoke, bokeh', 18, False),
]
out = sys.argv[1]; os.makedirs(out, exist_ok=True); torch.set_num_threads(4)
pipe = StableDiffusionXLPipeline.from_pretrained('cagliostrolab/animagine-xl-4.0', torch_dtype=torch.bfloat16, use_safetensors=True, low_cpu_mem_usage=True)
pipe.vae.to(torch.float32); pipe.scheduler = EulerAncestralDiscreteScheduler.from_config(pipe.scheduler.config)
neg = 'lowres, bad anatomy, bad hands, text, error, missing finger, extra digits, fewer digits, cropped, worst quality, low quality, low score, bad score, average score, signature, watermark, username, blurry, jpeg artifacts'
for name, p, seed, manga in JOBS:
    f = f'{out}/{name}.png'
    if os.path.exists(f): continue
    t = time.time()
    style = ', monochrome, greyscale, manga, screentone, ink lineart, detailed hatching, dramatic lighting' if manga else ''
    lat = pipe(p + style + ', masterpiece, high score, great score, absurdres, highly detailed', negative_prompt=neg, width=1216, height=832,
               num_inference_steps=24, guidance_scale=5.5, output_type='latent', generator=torch.Generator().manual_seed(seed)).images
    with torch.no_grad():
        x = pipe.vae.decode(lat.to(torch.float32) / pipe.vae.config.scaling_factor).sample
    pipe.image_processor.postprocess(x, output_type='pil')[0].save(f); print('saved', f, round(time.time() - t), 's', flush=True)
