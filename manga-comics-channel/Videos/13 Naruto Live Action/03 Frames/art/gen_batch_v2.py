#!/usr/bin/env python3
"""NLA own art v2 (10 Dec): 4 more images so the track-record section stops reusing one image; v1: Animagine XL 4.0 on CPU, model loaded once. Original characters only, no named characters or real people."""
import os, time, torch
from diffusers import StableDiffusionXLPipeline, EulerAncestralDiscreteScheduler
torch.set_num_threads(4); OUT = os.path.dirname(os.path.abspath(__file__))
M = ', monochrome, greyscale, manga, screentone, ink lineart, detailed hatching, dramatic lighting'
Q = ', masterpiece, high score, great score, absurdres, highly detailed'
NEG = 'lowres, bad anatomy, bad hands, text, error, missing finger, extra digits, fewer digits, cropped, worst quality, low quality, low score, bad score, average score, signature, watermark, username, blurry, jpeg artifacts'
JOBS = [
 ('fail_theater.png', 'audience, movie theater, crowd booing, thumbs down, throwing popcorn, disappointed faces, angry, dim light, wide shot', True, 61),
 ('black_notebook.png', 'no humans, black notebook on wooden desk, red apple, candle light, dark room, ominous, still life, close-up', True, 62),
 ('pirate_ship.png', 'no humans, pirate ship sailing on ocean, straw hat on wooden deck railing, sunset, waves, seagulls, adventure, wide shot', False, 63),
 ('fans_cheer.png', 'multiple boys, multiple girls, crowd of young fans cheering in movie theater, raised arms, happy, excited, confetti, orange light, wide shot', False, 64),
]
pipe = StableDiffusionXLPipeline.from_pretrained('cagliostrolab/animagine-xl-4.0', torch_dtype=torch.bfloat16, use_safetensors=True, low_cpu_mem_usage=True)
pipe.vae.to(torch.float32); pipe.scheduler = EulerAncestralDiscreteScheduler.from_config(pipe.scheduler.config)
for name, p, manga, seed in JOBS:
    f = os.path.join(OUT, name)
    if os.path.exists(f): continue
    t0 = time.time()
    lat = pipe(p + (M if manga else '') + Q, output_type='latent', negative_prompt=NEG, width=1216, height=832, num_inference_steps=24, guidance_scale=5.5, generator=torch.Generator().manual_seed(seed)).images
    with torch.no_grad(): x = pipe.vae.decode(lat.to(torch.float32) / pipe.vae.config.scaling_factor).sample
    pipe.image_processor.postprocess(x, output_type='pil')[0].save(f); print('saved', name, round(time.time() - t0), 's', flush=True)
print('ARTDONE')
