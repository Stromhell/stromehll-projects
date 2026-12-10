#!/usr/bin/env python3
"""NLA own art v1: Animagine XL 4.0 on CPU, model loaded once. Original characters only, no named characters or real people."""
import os, time, torch
from diffusers import StableDiffusionXLPipeline, EulerAncestralDiscreteScheduler
torch.set_num_threads(4); OUT = os.path.dirname(os.path.abspath(__file__))
M = ', monochrome, greyscale, manga, screentone, ink lineart, detailed hatching, dramatic lighting'
Q = ', masterpiece, high score, great score, absurdres, highly detailed'
NEG = 'lowres, bad anatomy, bad hands, text, error, missing finger, extra digits, fewer digits, cropped, worst quality, low quality, low score, bad score, average score, signature, watermark, username, blurry, jpeg artifacts'
JOBS = [
 ('clapper.png', 'no humans, film set, movie clapperboard on director chair, ninja headband on chair, studio lights, camera crane, cinematic, wide shot', True, 51),
 ('cinema.png', 'audience, movie theater, from behind, crowd silhouettes, giant glowing screen, ninja jumping on screen, orange light, popcorn, wide shot', False, 52),
 ('casting.png', 'multiple boys, multiple girls, line of young actors, audition, holding number cards, ninja outfits, forehead protector, studio, nervous, wide shot', True, 53),
 ('old_leader.png', '1old man, wrinkles, short white beard, wide brim hat, white robe, smoking pipe, village rooftops background, gentle smile, upper body', True, 54),
 ('masked_ninja.png', '1man, white hair, spiky hair, mask covering mouth, forehead protector over one eye, flak jacket, holding book, leaning on tree, upper body', True, 55),
 ('handshake.png', '2men, business suits, handshake, boardroom, city skyline window, contract on table, golden light, dramatic, upper body', False, 56),
 ('angry_fan.png', '1boy, angry, shouting, fist raised, sitting at desk, computer screen, anime posters on wall, comedic, open mouth, upper body', True, 57),
 ('spring.png', 'no humans, wall calendar, red circle mark, window, cherry blossoms outside, sunlight, desk, film reel on desk, still life', True, 58),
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
