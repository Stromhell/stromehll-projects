#!/usr/bin/env python3
"""JFN hook burst v1 (19 Dec 2026): 8 x 0.55 s (Storm Connections trailer, Boruto PV, own art) + title card NARUTO SHADOW RISING / ¡12 AÑOS DESPUÉS! (thumb promise by 4.4 s). From BO40P2 hook burst v1 (18 Dec 2026, ANIME-EDIT-RULES-v2 E2): 0-7.2 s = 10 fast colour shots (0.55 s: official PV / Storm Connections
trailer moments + own art) with a hit/whoosh on each, then a title card "BORUTO 40 / ¿SARADA MUERE?" (1.7 s) over the split-face art.
Writes OUT.mp4 (1920x1080, 30 fps, stereo 48k) with its own audio (SFX + riser + music intro under it).
Usage: python3 hookburst_bo40p2_v1.py PV.mp4 STORM.mp4 MUSIC.mp3 OUT.mp4"""
import sys, os, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
pv, storm, music, out = sys.argv[1:5]
H = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(H); ART = os.path.join(V, '03 Frames/art')
SFX = '/mnt/project-files/2d-dynamic/shared/sfx'; F = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO = '/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
W, Hh, FPS, D = 1920, 1080, 30, 0.55
CROP = 'crop=iw*0.7406:ih*0.7407:(iw-iw*0.7406)/2:0,'  # same sub/credit crop as anime_clips_v2 (PV only)
SHOTS = [('storm', 24.6), ('storm', 37.6), ('art', 'n14_shadow2.png'), ('storm', 57.6), ('pv', 49.2), ('art', 'n10_hat.png'), ('storm', 72.6), ('storm', 92.6)]
tmp = '/tmp/claude-0/jfn/hb'; os.makedirs(tmp, exist_ok=True)
frames = []
def clipframes(src, t, crop):
    d = f'{tmp}/f_{os.path.basename(src)}_{t}'; os.makedirs(d, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', src, '-t', str(D), '-vf', f'{crop}scale={W}:{Hh},fps={FPS}', f'{d}/%03d.jpg'], check=True)
    fs = sorted(os.listdir(d)); return [Image.open(os.path.join(d, f)).convert('RGB') for f in fs][:round(D * FPS)]
for k, (kind, v) in enumerate(SHOTS):
    n = round(D * FPS)
    if kind == 'art':
        im = Image.open(os.path.join(ART, v)).convert('RGB'); s = max(W / im.width, Hh / im.height)
        im = im.resize((int(im.width * s) + 2, int(im.height * s) + 2), Image.LANCZOS)
        fr = []
        for i in range(n):
            z = 1.0 + 0.10 * i / n; w2, h2 = int(W / z), int(Hh / z); x, y = (im.width - w2) // 2, (im.height - h2) // 2
            fr.append(im.crop((x, y, x + w2, y + h2)).resize((W, Hh), Image.BILINEAR))
    else:
        fr = clipframes(pv if kind == 'pv' else storm, v, CROP if kind == 'pv' else '')
        while len(fr) < n: fr.append(fr[-1])
    fr[0] = Image.blend(fr[0], Image.new('RGB', (W, Hh), 'white'), 0.55)  # flash on each cut
    frames += fr
# title card 1.7 s
bg = Image.open(os.path.join(ART, 'n3_rivals.png')).convert('RGB'); s = max(W / bg.width, Hh / bg.height); bg = bg.resize((int(bg.width * s) + 2, int(bg.height * s) + 2), Image.LANCZOS).crop((0, 0, W, Hh))
bg = ImageEnhance.Brightness(bg).enhance(0.45)
f1, f2 = ImageFont.truetype(F, 130), ImageFont.truetype(F, 180)
lg = Image.open(LOGO).convert('RGBA').resize((150, 150))
nT = round(1.8 * FPS)
for i in range(nT):
    p = min(1, i / 8); z = 1.0 + 0.05 * i / nT; w2, h2 = int(W / z), int(Hh / z)
    fr = bg.crop(((W - w2) // 2, (Hh - h2) // 2, (W - w2) // 2 + w2, (Hh - h2) // 2 + h2)).resize((W, Hh), Image.BILINEAR)
    d = ImageDraw.Draw(fr)
    t1, t2 = 'NARUTO SHADOW RISING', '¡12 AÑOS DESPUÉS!'
    sc = 1.25 - 0.25 * p
    for t, f, y, col in [(t1, f1, 300, 'white'), (t2, f2, 500, '#ffd23d')]:
        ff = ImageFont.truetype(F, int(f.size * sc)); tw = d.textlength(t, font=ff)
        d.text(((W - tw) / 2, y - (sc - 1) * 100), t, font=ff, fill=col, stroke_width=10, stroke_fill='black')
    fr.paste(lg, (W - 190, 40), lg)
    frames.append(fr)
total = len(frames) / FPS
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{Hh}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', f'{tmp}/burst_v.mp4'], stdin=subprocess.PIPE)
for f in frames: p.stdin.write(f.tobytes())
p.stdin.close(); p.wait()
# audio: hit/whoosh per cut, riser into title, stamp on title, music intro quiet underneath
ins, fc = [], []
for k in range(len(SHOTS)):
    ins += ['-i', f'{SFX}/{"hit" if k % 2 == 0 else "whoosh"}.wav']; fc.append(f'[{k}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=0.35,adelay={int(k * D * 1000)}|{int(k * D * 1000)}[a{k}]')
n0 = len(SHOTS)
ins += ['-i', f'{SFX}/riser.wav', '-i', f'{SFX}/stamp.wav', '-i', music]
fc.append(f'[{n0}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=0.25,atrim=0:{len(SHOTS) * D},afade=t=out:st={len(SHOTS) * D - 0.4}:d=0.4[r]')
fc.append(f'[{n0 + 1}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=0.5,adelay={int(len(SHOTS) * D * 1000)}|{int(len(SHOTS) * D * 1000)}[s]')
fc.append(f'[{n0 + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:{total},volume=0.12,afade=t=out:st={total - 0.5}:d=0.5[m]')
fc.append(''.join(f'[a{k}]' for k in range(n0)) + f'[r][s][m]amix=inputs={n0 + 3}:normalize=0,alimiter=limit=0.85,atrim=0:{total}[aout]')
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-i', f'{tmp}/burst_v.mp4', '-filter_complex', ';'.join(fc), '-map', f'{n0 + 3}:v', '-map', '[aout]',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', out], check=True)
print(out, round(total, 2), 's')
