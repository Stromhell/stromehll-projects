#!/usr/bin/env python3
"""burst_overlay_v1 (18 Dec 2026, ANIME-EDIT-RULES-v2 E2/E3): lay fast HARD-CUT anime bursts (hook burst, re-hook, mini re-hooks)
over a finished mangacut render. VO/music untouched (video only); runtime unchanged. Optional title card at the end of a burst.
Each shot: trailer crop of the top 74% (cuts burned subs, same as anime_clips_v2), 1920x1080, channel watermark on top.
Writes OUT.timeline.json = base timeline + SFX hits on every burst cut (mix_v8 reads it), so run mix after this.
Usage: python3 burst_overlay_v1.py BASE.mp4 OUT.mp4 SPEC.json
SPEC = {"bursts": [{"at": 0.0, "shots": [["SRC.mp4", IN, DUR], ...], "card": {"title": "TOP 10 ANIME", "sub": "ENERO 2027", "dur": 1.2}}]}
Keep shots 0.4-0.7 s; pick moments inside one scene (no cut inside), never reuse a moment shown elsewhere."""
import sys, json, os, subprocess, tempfile
from PIL import Image, ImageDraw, ImageFont
BR = '/mnt/project-files/manga-comics-channel/00 Channel/Branding'
WM = f'{BR}/01 Drafts v1/ska_watermark_600.png'
FONT = '/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
CROP = 'crop=iw*0.7406:ih*0.7407:(iw-iw*0.7406)/2:0,scale=1920:1080,setsar=1,fps=30'
base, out, spec = sys.argv[1:4]; S = json.load(open(spec)); tmp = tempfile.mkdtemp(prefix='burst_')
def run(c): subprocess.run(c, check=True)
def card(title, sub, dur, path):
    d = tempfile.mkdtemp(dir=tmp); n = int(round(dur * 30))
    for i in range(n):
        p = i / max(1, n - 1); im = Image.new('RGB', (1920, 1080), '#e3262e'); dr = ImageDraw.Draw(im)
        for k in range(0, 2400, 90): dr.line([(k - 600 + p * 120, 0), (k - 1080 + p * 120, 1080)], fill='#c51c24', width=34)
        sc = 1.18 - 0.18 * min(1, p / 0.18)
        f = ImageFont.truetype(FONT, int(250 * sc))
        while dr.textlength(title, font=f) > 1760: f = ImageFont.truetype(FONT, f.size - 8)
        w = dr.textlength(title, font=f); dr.text((960 - w / 2, 300 - (f.size - 250) / 2), title, font=f, fill='white', stroke_width=12, stroke_fill='black')
        if sub:
            f2 = ImageFont.truetype(FONT, 150); w2 = dr.textlength(sub, font=f2)
            dr.rectangle([960 - w2 / 2 - 40, 640, 960 + w2 / 2 + 40, 840], fill='#ffd23d', outline='black', width=8)
            dr.text((960 - w2 / 2, 648), sub, font=f2, fill='black')
        im.save(f'{d}/f{i:04d}.jpg', quality=92)
    run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{d}/f%04d.jpg', '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '16', path])
tl = json.load(open(os.path.splitext(base)[0] + '.timeline.json')); segs = []
for b, B in enumerate(S['bursts']):
    parts = []
    for j, (src, a, d) in enumerate(B['shots']):
        p = f'{tmp}/b{b}_{j}.mp4'
        run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(d), '-i', src, '-i', WM, '-filter_complex',
             f'[0:v]{CROP}[v];[1:v]scale=230:-1[w];[v][w]overlay=W-w-60:50,trim=0:{d},setpts=PTS-STARTPTS', '-an', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', p])
        parts.append(p); tl.append({'start': round(B['at'] + sum(x[2] for x in B['shots'][:j]), 3), 'dur': d, 'sfx': 'hit' if j % 2 == 0 else 'whoosh'})
    if B.get('card'):
        p = f'{tmp}/b{b}_card.mp4'; c = B['card']; card(c['title'], c.get('sub', ''), c.get('dur', 1.2), p); parts.append(p)
        tl.append({'start': round(B['at'] + sum(x[2] for x in B['shots']), 3), 'dur': c.get('dur', 1.2), 'sfx': 'stamp'})
    lst = f'{tmp}/b{b}.txt'; open(lst, 'w').write(''.join(f"file '{x}'\n" for x in parts))
    seg = f'{tmp}/seg{b}.mp4'; run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', seg])
    L = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', seg], capture_output=True, text=True).stdout)
    segs.append((B['at'], L, seg))
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', base]; fc = []; last = '0:v'
for k, (at, L, seg) in enumerate(segs):
    cmd += ['-i', seg]; fc.append(f'[{k + 1}:v]setpts=PTS-STARTPTS+{at}/TB[s{k}]')
    fc.append(f"[{last}][s{k}]overlay=enable='between(t,{at},{at + L - 0.001})':eof_action=pass[o{k}]"); last = f'o{k}'
cmd += ['-filter_complex', ';'.join(fc), '-map', f'[{last}]', '-map', '0:a?', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'copy', out]
run(cmd)
json.dump(sorted(tl, key=lambda x: x['start']), open(os.path.splitext(out)[0] + '.timeline.json', 'w'), indent=0)
print('bursts', len(segs), 'shots', sum(len(B['shots']) for B in S['bursts']), '->', out)
