#!/usr/bin/env python3
"""NLA own art v3 (11 Dec, gate v7 no repeated frames): 16 new images so no art is reused; v1: Animagine XL 4.0 on CPU, model loaded once. Original characters only, no named characters or real people."""
import os, time, torch
from diffusers import StableDiffusionXLPipeline, EulerAncestralDiscreteScheduler
torch.set_num_threads(4); OUT = os.path.dirname(os.path.abspath(__file__))
M = ', monochrome, greyscale, manga, screentone, ink lineart, detailed hatching, dramatic lighting'
Q = ', masterpiece, high score, great score, absurdres, highly detailed'
NEG = 'lowres, bad anatomy, bad hands, text, error, missing finger, extra digits, fewer digits, cropped, worst quality, low quality, low score, bad score, average score, signature, watermark, username, blurry, jpeg artifacts'
JOBS = [
 ('contract_sign.png', 'no humans, contract papers on boardroom table, two fountain pens, globe, city skyline window, golden light, close-up', True, 71),
 ('bidding_war.png', 'multiple men, business suits, auction room, raising bid paddles, tense, dramatic lighting, wide shot', True, 72),
 ('mangaka_desk.png', 'no humans, manga artist desk, ink brushes, manga pages with sketches, desk lamp, night, cozy, close-up', True, 73),
 ('director_chair.png', 'no humans, director chair with megaphone, film set at night, spotlights, fog, cinematic, wide shot', False, 74),
 ('film_reels.png', 'no humans, stack of film reels, old movie posters on wall, projector beam, dust, warm light, still life', True, 75),
 ('tokyo_night.png', 'no humans, tokyo skyline at night, red tower, city lights, rain, reflections, cinematic, wide shot', False, 76),
 ('empty_office.png', 'no humans, dusty empty office, stack of scripts on desk, cobwebs, window light, abandoned, still life', True, 77),
 ('kids_set.png', 'multiple boys, girl, children, film set, director, wall clock, padded stunt mats, studio lights, wide shot', True, 78),
 ('newspapers.png', 'no humans, stack of newspapers on cafe table, coffee cup, smartphone, morning light, close-up, still life', True, 79),
 ('red_carpet.png', '1man, from behind, black suit, red carpet, award show, camera flashes, crowd of photographers, night', False, 80),
 ('fans_split.png', 'multiple boys, multiple girls, two groups of fans arguing, half cheering, half angry, holding signs, street, comedic, wide shot', True, 81),
 ('vote_box.png', 'no humans, ballot box on table, cards with check mark and cross mark, spotlight, dramatic, close-up', True, 82),
 ('cinema_marquee.png', 'no humans, old cinema building at night, glowing marquee sign, neon lights, wet street, wide shot', False, 83),
 ('hourglass.png', 'no humans, hourglass on wooden desk, film strip, calendar pages flying, dramatic light, still life', True, 84),
 ('old_leader_kid.png', '1old man, wide brim hat, white robe, holding hand of small boy, spiky hair, village street, sunset, from behind, gentle', True, 85),
 ('news_studio.png', 'no humans, news studio desk, many tv screens, breaking news graphics, blue and red lights, wide shot', False, 86),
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
