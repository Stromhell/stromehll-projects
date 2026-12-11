# mix_gv_v5 (11 Dec): v4 + no riser/hit in the first 0.5 s and music fades in over 0.4 s (qa_auto: sound on frame 0). v4: v3 + music lifts to 0.16 under the silent end card (listen: dead air), gentle compressor before loudnorm (v3 landed at -16.7 LUFS). v3: v2 + SFX -6 dB (listen: impacts spiked over voice, roar HIGH) + two-pass linear loudnorm to -14 LUFS / -2 dBTP. v2: gate v7 music rule: bed 0.04 (v1 0.32 was as loud as the voice); bed ~-45 LUFS vs VO -26.7 = ~18 dB under
#!/usr/bin/env python3
"""God Valley mix v1 (video gate: no impact SFX at the climaxes): = Tools/mangacut/mix.py + per-SFX volumes (hit/thud louder)
+ a 'thud' impact and a 'riser' 1.2 s before every shot whose stamp is a climax beat (KEY). usage: mix_gv_v1.py video.mp4 shots.json out.mp4 --vo vo.wav --music bed.wav"""
import argparse, json, os, subprocess
ap = argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('shots'); ap.add_argument('out')
ap.add_argument('--vo', required=True); ap.add_argument('--music', required=True); ap.add_argument('--musvol', type=float, default=0.04)
ap.add_argument('--sfx-dir', default='/mnt/project-files/2d-dynamic/shared/sfx'); a = ap.parse_args()
tl = json.load(open(os.path.splitext(a.video)[0] + '.timeline.json')); sh = json.load(open(a.shots))['shots']
KEY = {'ESTO LO BORRARON', '6 CONTRA IMU', 'DOMI REVERSI', 'MÁTAME', 'ACE', '¡EXPLOSIÓN!', 'GRACIAS', '¡SHANKS!', 'DEMONIOS', 'IMU', 'REY DEL MUNDO', 'NUNCA EXISTIÓ'}
VOL = {'hit': 0.4, 'thud': 0.4, 'riser': 0.22, 'pop': 0.2, 'whoosh_soft': 0.16, 'whoosh': 0.18}
ev = []
for s, x in zip(tl, sh):
    if s.get('sfx') and s['start'] > 0.5: ev.append((s['start'], s['sfx']))
    if x.get('stamp', {}).get('text') in KEY:
        ev += [(s['start'], 'thud')] + ([(s['start'] - 1.2, 'riser')] if s['start'] - 1.2 > 0.5 else [])
ev = [e for e in ev if e[0] > 0.5]
dur = tl[-1]['start'] + tl[-1]['dur']
inputs = ['-i', a.video, '-i', a.vo, '-stream_loop', '-1', '-i', a.music]
fc = [f"[1:a]aresample=48000,apad,atrim=0:{dur},asplit=2[vo][sc]", f"[2:a]aresample=48000,atrim=0:{dur},volume='if(gt(t,{dur - 6}),0.16,{a.musvol})':eval=frame,afade=t=in:st=0:d=0.4[mus]",
      "[mus][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[bed]"]
mixins = ['[vo]', '[bed]']; n = 3
for t, name in ev:
    f = os.path.join(a.sfx_dir, name + '.wav')
    if not os.path.exists(f): continue
    inputs += ['-i', f]; ms = int(t * 1000)
    fc.append(f"[{n}:a]aresample=48000,volume={VOL.get(name, 0.2)},adelay={ms}|{ms}[s{n}]"); mixins.append(f'[s{n}]'); n += 1
fc.append(''.join(mixins) + f"amix=inputs={len(mixins)}:normalize=0,atrim=0:{dur},acompressor=threshold=-20dB:ratio=3:attack=5:release=150:makeup=4dB[a]")
tmp = a.out + '.premix.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', ';'.join(fc), '-map', '[a]', '-ar', '48000', tmp], check=True)
r = subprocess.run(['ffmpeg', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-2:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
ln = f"loudnorm=I=-14:TP=-2:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', a.video, '-i', tmp, '-filter_complex', f"[1:a]{ln},aresample=48000,alimiter=limit=0.79:level=false:attack=2:release=60,afade=t=out:st={dur - 3.5}:d=3.5[a]",
                '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-shortest', a.out], check=True)
os.remove(tmp)
print('mixed', a.out, len(ev), 'sfx')
