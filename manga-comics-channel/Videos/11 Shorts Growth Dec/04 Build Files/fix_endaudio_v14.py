# v14 = v13 + end-card hold grows so the full CTA line plays (16 Dec, Boruto 40 Shorts: 4.0 s Chatterbox CTA was cut at 2.8 s).
# v13 = v12 with kokoro_onnx imported only when no CTA_WAV is given (16 Dec, Boruto 40 Shorts: fresh box had no Kokoro).
import os
# v12 = v11 + env CARD_AT (exact end-card start, s); body plays fully to it.
# v11 = v10 + env CTA_WAV: a pre-made CTA line (e.g. Chatterbox "Mira el video completo en el canal.") so the end voice matches the body voice; Kokoro only when unset.
# v10 = v9 with the spoken CTA 'Mira el video completo en el canal.' (gate v5: Shorts drive to the long). v9 = v8 but the end-card bed is a soft synth pad (A minor) instead of looped source audio, which still leaked narration words (listen 10 Dec S34). Optional 3rd arg: boom SFX time (s). v8 = v7 + 0.7 s held last frame (tpad) and a 0.9 s final fade, so the end is not heard as an abrupt cut (listen 10 Dec). v7 = v6 but the end-card bed is low-passed (400 Hz) and quieter, so looped narration under the card is not intelligible (whisper heard 'generación' repeat on S39, 10 Dec). v6 = v5 but the body is NOT trimmed early: v5 cut the last 0.25 s and faded 0.7 s, clipping the final word (whisper check 8 Dec). Body now plays to the card with a 0.12 s fade. v5 = v4 + peak fix (v4 measured ~0 dBTP after AAC). v4 (8 Dec 2026, LISTEN check): the v3 end card was 2.5 s of silence after a 0.25 s fade (heard as an abrupt cut).
# Fix: 0.7 s fade on the body tail, the body's own music continues quietly under the end card and fades,
# and a spoken Kokoro CTA (em_santa, es) over the end card. Video stream copied untouched.
# usage: fix_endaudio_v4.py IN.mp4 OUT.mp4
import sys,subprocess,soundfile as sf,numpy as np
IN,OUT=sys.argv[1],sys.argv[2]
BOOM=float(sys.argv[3]) if len(sys.argv)>3 else None
HOLD=0.7
d=float(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=duration','-of','csv=p=0',IN]))  # video length (audio is ~0.45 s longer)
# end card start = last hard scene cut in the final 4 s (v3 card starts ~2.1 s before the video end)
o=subprocess.run(['ffmpeg','-ss',f'{d-4:.3f}','-i',IN,'-vf',"select='gt(scene,0.3)',showinfo",'-an','-f','null','-'],capture_output=True,text=True).stderr
import re; cuts=[float(x) for x in re.findall(r'pts_time:([0-9.]+)',o)]
E=d-4+cuts[-1] if cuts else d-2.1
if os.environ.get('CARD_AT'): E=float(os.environ['CARD_AT'])  # v12: exact card start (scene detect hit a cut 0.5 s early on S42, clipping the last word)
if os.environ.get('CTA_WAV'):
    a,sr=sf.read(os.environ['CTA_WAV']); a=a if a.ndim==1 else a.mean(1)
else:
    from kokoro_onnx import Kokoro  # v13: lazy, only when CTA_WAV is unset
    k=Kokoro('/tmp/claude-0/kok/kokoro-v1.0.onnx','/tmp/claude-0/kok/voices-v1.0.bin')
    a,sr=k.create('Mira el video completo en el canal.',voice='em_santa',speed=1.15,lang='es')
HOLD=max(HOLD,len(a)/sr+0.7-(d-E))  # v14: hold the end card long enough for the whole CTA line (v13 cut a 4 s Chatterbox CTA)
tmp=OUT+'.cta.wav'; sf.write(tmp,a,sr)
# music tail: loop the 1.5 s before the fade (quiet, fading) under the card
fc=(f"[0:v]tpad=stop_mode=clone:stop_duration={HOLD}[v];[0:a]atrim=0:{E:.3f},asetpts=PTS-STARTPTS,afade=t=out:st={E-0.12:.3f}:d=0.12[body];"
    f"aevalsrc='0.05*sin(2*PI*220*t)+0.04*sin(2*PI*261.63*t)+0.04*sin(2*PI*329.63*t)+0.03*sin(2*PI*110*t)':s=48000:d={d-E+HOLD:.3f},aformat=channel_layouts=stereo,afade=t=in:d=0.4,afade=t=out:st={max(0.5,d-E+HOLD-1.1):.3f}:d=1.1[tail];"
    f"[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=100|100,volume=1.0,apad,atrim=0:{d-E+HOLD:.3f}[cta];"
    f"[tail][cta]amix=inputs=2:normalize=0[endmix];[body][endmix]concat=n=2:v=0:a=1[mixa];"+(f"[2:a]adelay={int(BOOM*1000)}|{int(BOOM*1000)},volume=0.35[bm];[mixa][bm]amix=inputs=2:normalize=0:duration=first," if BOOM else "[mixa]anull,")+f"afade=t=out:st={d+HOLD-0.9:.3f}:d=0.9,volume=0dB,alimiter=limit=0.72:level=disabled,atrim=0:{d+HOLD:.3f},aresample=48000[a]")
subprocess.run(['ffmpeg','-y','-v','error','-i',IN,'-i',tmp,*(['-i','/tmp/ska/r6/boom.wav'] if BOOM else []),'-filter_complex',fc,'-map','[v]','-map','[a]','-c:v','libx264','-preset','fast','-crf','20','-r','30','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',OUT],check=True)
print(OUT, f'{d:.2f}s, card at {E:.2f}, CTA {len(a)/sr:.2f}s')
