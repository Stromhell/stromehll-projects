# make_short_nla_v8 (11 Dec, Naruto LA Shorts, gate v7): = make_short_v7 with the dynamic loudnorm replaced by +1 dB and a limiter, because dynamic loudnorm lifted the music bed in every pause (listen S1: music jumps). Source long is already mastered at -15 LUFS with music 27 dB under the voice.
# Short v7 = v6 + optional spec key "coldwav" (pre-made cold-open line, e.g. Chatterbox voice so it matches the long video; Kokoro used only when absent). Output names _v7.
# Short v6 = v5 + cold-open bed low-passed so the source narration under the hook line is not heard twice (listen check 10 Dec: S34 'explotar', S39 'Naruto y Sasuke' doubled). Short v5 = v4 + optional exact start 'ax'. Short v4 = v3 + optional exact end 'bx'. Short v3 (quality-gate fixes): Kokoro cold-open hook line over a punch frame + trimmed body (sentence-snapped) + end card, one CFR encode.
# usage: make_short_v3.py SPEC_V3.json ID OUTDIR    spec: id src a b (abs seconds) cold (Spanish line) coldat (abs s) hook title long series
import json,sys,os,subprocess,numpy as np,soundfile as sf
from PIL import Image,ImageDraw,ImageFont,ImageFilter
SPEC,ID,OUT=sys.argv[1:4]; s=[x for x in json.load(open(SPEC)) if x['id']==ID][0]
FONT='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
W,H=1080,1920; VY=560; FH=820; tmp=f'/tmp/ska/sh3/{ID}'; os.makedirs(tmp,exist_ok=True); os.makedirs(OUT,exist_ok=True)
def pcm(t0,d):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(max(0,t0)),'-t',str(d),'-i',s['src'],'-vn','-ac','1','-ar','8000','-f','s16le','-'],capture_output=True)
    return np.frombuffer(r.stdout,np.int16).astype(np.float32)
def quiet(t0,d):
    x=pcm(t0,d); w=1600; hop=160; e=[np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,max(1,len(x)-w),hop)]
    return max(0,t0)+(int(np.argmin(e))*hop+w/2)/8000
A=s['ax'] if 'ax' in s else (s['a'] if s['a']<0.5 else quiet(s['a']-0.5,1.2)); B=s['bx'] if 'bx' in s else quiet(s['b']-0.6,1.2); D=B-A  # v4: 'bx' = exact end (whisper word gap)
# cold open VO
k=None
if s.get('cold') and not s.get('coldwav'):
    from kokoro_onnx import Kokoro
    k=Kokoro('/tmp/claude-0/kok/kokoro-v1.0.onnx','/tmp/claude-0/kok/voices-v1.0.bin')
COLD=bool(s.get('cold'))
if COLD and s.get('coldwav'):
    au,sr=sf.read(s['coldwav']); au=au if au.ndim==1 else au.mean(1); sf.write(f'{tmp}/cold.wav',au,sr); C=len(au)/sr+0.25
elif COLD:
    au,sr=k.create(s['cold'],voice='em_santa',speed=1.1,lang='es'); sf.write(f'{tmp}/cold.wav',au,sr); C=len(au)/sr+0.25
else:
    sf.write(f'{tmp}/cold.wav',np.zeros(4800),24000); C=0.0
def stroke(d,xy,t,sz,fill,sw=8): d.text(xy,t,font=ImageFont.truetype(FONT,sz),fill=fill,stroke_width=sw,stroke_fill='black',anchor='mm')
def fit(t,mw,sz):
    while sz>40 and max(ImageFont.truetype(FONT,sz).getlength(l) for l in t.split('\n'))>mw: sz-=4
    return sz
logo=Image.open(LOGO).convert('RGBA')
def overlay(cover=False):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    lines=s['hook'].split('\n'); sz=fit(s['hook'],960 if not cover else 1000,118 if not cover else 150); lh=sz*1.12; cy=(360 if not cover else 400)-(len(lines)-1)*lh/2
    if cover:
        d.polygon([(30,cy-lh*0.75),(1050,cy-lh*0.95),(1050,cy+(len(lines)-1)*lh+lh*0.75),(30,cy+(len(lines)-1)*lh+lh*0.9)],fill=(227,38,46,235))
    for i,l in enumerate(lines): stroke(d,(W/2,cy+i*lh),l,sz,'white' if (i==0 or cover) else (255,214,0),9)
    im.alpha_composite(logo.resize((130,130)),(W-130-48,70))
    stroke(d,(W/2,VY+FH+70),'▶ VIDEO COMPLETO EN EL CANAL' if not cover else s['series'].upper(),52 if not cover else fit(s['series'].upper(),980,96),(255,214,0),6)
    return im
overlay().save(f'{tmp}/ov.png'); overlay(True).save(f'{tmp}/ovc.png')
LAY=(f"split[a][b];[a]scale=270:480:force_original_aspect_ratio=increase,crop=270:480,boxblur=8:2,scale={W}:{H},eq=brightness=-0.28:saturation=1.2[bg];"
     f"[b]scale=-2:{FH},crop={W}:{FH},setsar=1[fg];[bg][fg]overlay=0:{VY}")
# end card image from a mid frame
subprocess.run(['ffmpeg','-y','-v','error','-ss',f'{A+D*0.6:.2f}','-i',s['src'],'-frames:v','1','-vf',f'scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}',f'{tmp}/mid.png'],check=True)
bg=Image.open(f'{tmp}/mid.png').convert('RGB').filter(ImageFilter.GaussianBlur(28)); bg=Image.blend(bg,Image.new('RGB',(W,H),(10,8,30)),0.6).convert('RGBA')
d=ImageDraw.Draw(bg); bg.alpha_composite(logo.resize((420,420)),((W-420)//2,470))
stroke(d,(W/2,330),'¿QUIERES LA HISTORIA COMPLETA?',fit('¿QUIERES LA HISTORIA COMPLETA?',980,78),'white',7)
stroke(d,(W/2,1010),'MIRA EL VIDEO COMPLETO EN',70,'white',7); stroke(d,(W/2,1110),'STORMI KNOWS ANIME',104,(255,214,0),9)
d.rounded_rectangle((290,1220,790,1330),radius=24,fill=(227,38,46)); stroke(d,(W/2,1275),'¡SUSCRÍBETE!',72,'white',4)
bg.convert('RGB').save(f'{tmp}/end.png')
CA=s.get('coldat',s['a'])
fc=(f"[0:v]trim=0:{C:.3f},setpts=PTS-STARTPTS,{LAY},zoompan=z='max(1.0,1.12-0.004*on)':d=1:s={W}x{H}:fps=30[cv0];[cv0][3:v]overlay=0:0[cv];"
    f"[1:v]trim=0:{D:.3f},setpts=PTS-STARTPTS,{LAY}[bv0];[bv0][3:v]overlay=0:0[bv];"
    f"[4:v]loop=loop=-1:size=1:start=0,trim=0:2.5,setpts=PTS-STARTPTS,scale={W}:{H},zoompan=z='1+0.0006*on':d=1:s={W}x{H}:fps=30[ev];"
    f"[cv][bv][ev]concat=n=3:v=1:a=0,fps=30,format=yuv420p[v];"
    f"[0:a]atrim=0:{C:.3f},asetpts=PTS-STARTPTS,lowpass=f=400,lowpass=f=400,volume=0.30,aresample=48000,aformat=channel_layouts=stereo[ca0];[2:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{C:.3f}[tts];[ca0][tts]amix=inputs=2:normalize=0[ca];"
    f"[1:a]atrim=0:{D:.3f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.08,afade=t=out:st={D-0.25:.3f}:d=0.25[ba];"
    f"anullsrc=r=48000:cl=stereo,atrim=0:2.5[ea];[ca][ba][ea]concat=n=3:v=0:a=1,volume=1dB,alimiter=limit=0.8:level=disabled,aresample=48000[a]")
if not COLD:
    fc=(f"[1:v]trim=0:{D:.3f},setpts=PTS-STARTPTS,{LAY}[bv0];[bv0][3:v]overlay=0:0[bv];"
        f"[4:v]loop=loop=-1:size=1:start=0,trim=0:2.5,setpts=PTS-STARTPTS,scale={W}:{H},zoompan=z='1+0.0006*on':d=1:s={W}x{H}:fps=30[ev];"
        f"[bv][ev]concat=n=2:v=1:a=0,fps=30,format=yuv420p[v];"
        f"[1:a]atrim=0:{D:.3f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,afade=t=out:st={D-0.25:.3f}:d=0.25[ba];"
        f"anullsrc=r=48000:cl=stereo,atrim=0:2.5[ea];[ba][ea]concat=n=2:v=0:a=1,volume=1dB,alimiter=limit=0.8:level=disabled,aresample=48000[a]")
out=f'{OUT}/SKA_{ID}_v7.mp4'
subprocess.run(['ffmpeg','-y','-v','error','-ss',f'{CA:.3f}','-t',f'{max(C,0.5)+0.5:.3f}','-i',s['src'],'-ss',f'{A:.3f}','-t',f'{D+0.2:.3f}','-i',s['src'],'-i',f'{tmp}/cold.wav','-i',f'{tmp}/ov.png','-i',f'{tmp}/end.png',
 '-filter_complex',fc,'-map','[v]','-map','[a]','-c:v','libx264','-preset','fast','-crf','21','-maxrate','7M','-bufsize','14M','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',out],check=True)
# cover from the cold-open frame
subprocess.run(['ffmpeg','-y','-v','error','-ss',f'{CA+0.3:.2f}','-i',s['src'],'-i',f'{tmp}/ovc.png','-filter_complex',f"[0:v]{LAY}[x];[x][1:v]overlay=0:0",'-frames:v','1','-q:v','2',f'{OUT}/SKA_{ID}_cover_v7.jpg'],check=True)
print(ID,f'cold {C:.1f}s body {A:.2f}-{B:.2f} ({D:.1f}s) total {C+D+2.5:.1f}s',out)
