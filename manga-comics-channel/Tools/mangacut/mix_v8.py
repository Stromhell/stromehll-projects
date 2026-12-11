#!/usr/bin/env python3
"""v8 (11 Dec 2026, gate v7 music rule, Pushpam "bg music not too loud"): music bed default volume 0.04 (was 0.13, ~10 dB lower) via --music-vol; --bed-out FILE also writes the ducked music-only stem so the voice/music gap can be measured (target >= 18 dB).
v7 (11 Dec 2026, Sarada Mangekyo listen QA): SFX half as loud (hit 0.11, others 0.14; listen flagged punch spikes over VO), whole mix fades out over the last 2.5 s.
Mix VO + music bed (ducked under VO) + SFX hits from a mangacut timeline, mux onto the video.
Usage: python3 mix.py video.mp4 out.mp4 --vo vo.wav --music bed.wav [--vo-offset 0] [--sfx-dir DIR]
SFX names in the timeline (whoosh, pop, hit, riser, stamp...) map to DIR/<name>.wav.
Levels: VO -16 LUFS-ish, music ~-14 dB under VO with sidechain ducking, SFX -8 dB."""
import argparse, json, os, subprocess
ap = argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('out')
ap.add_argument('--vo', required=True); ap.add_argument('--music', required=True)
ap.add_argument('--music-vol', type=float, default=0.04); ap.add_argument('--bed-out')
ap.add_argument('--vo-offset', type=float, default=0.0)
ap.add_argument('--sfx-dir', default='/mnt/project-files/2d-dynamic/shared/sfx')
a = ap.parse_args()
tl = json.load(open(os.path.splitext(a.video)[0] + '.timeline.json'))
dur = tl[-1]['start'] + tl[-1]['dur']
inputs = ['-i', a.video, '-i', a.vo, '-stream_loop', '-1', '-i', a.music]
fc = [f"[1:a]aresample=48000,afftdn=nf=-30,adelay={int(a.vo_offset*1000)}|{int(a.vo_offset*1000)},apad,atrim=0:{dur},volume=1.0,asplit=2[vo][sc]",
      f"[2:a]aresample=48000,atrim=0:{dur},volume={a.music_vol},equalizer=f=1800:t=q:w=1.2:g=-5,equalizer=f=250:t=q:w=1:g=-3,afade=t=out:st={dur-6.5}:d=6.5[mus]",
      "[mus][sc]sidechaincompress=threshold=0.015:ratio=10:attack=20:release=350,asplit=2[bed][bedx]"]
mixins = ['[vo]', '[bed]']; n = 3
for s in tl:
    if not s.get('sfx'): continue
    f = os.path.join(a.sfx_dir, s['sfx'] + '.wav')
    if not os.path.exists(f): continue
    inputs += ['-i', f]; ms = int(s['start'] * 1000)
    fc.append(f"[{n}:a]aresample=48000,volume={0.11 if s['sfx']=='hit' else 0.14},adelay={ms}|{ms}[s{n}]"); mixins.append(f'[s{n}]'); n += 1
fc.append(''.join(mixins) + f"amix=inputs={len(mixins)}:normalize=0,atrim=0:{dur},loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={dur-2.5}:d=2.5,aresample=48000[a]")
if not a.bed_out: fc.append('[bedx]anullsink')
extra = ['-map', '[bedx]', '-c:a', 'pcm_s16le', a.bed_out] if a.bed_out else []
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', ';'.join(fc), '-map', '0:v', '-map', '[a]',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', a.out, *extra], check=True)
print('mixed', a.out)
