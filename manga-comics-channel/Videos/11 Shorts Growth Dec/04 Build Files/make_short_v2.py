# Stormi Knows Anime vertical Short (bars layout) from a long render. usage: make_short.py SPEC.json ID OUTDIR
import json,sys,os,subprocess,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
SPEC,ID,OUT=sys.argv[1:4]
s=[x for x in json.load(open(SPEC)) if x['id']==ID][0]
FONT='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
W,H=1080,1920; VY=560; FH=820  # v2: fg zoomed to 820 tall (crops the long video's own watermark off the right edge)
def ts(t): m,sec=t.split(':'); return int(m)*60+float(sec)
def pcm(t0,d):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(max(0,t0)),'-i',s['src'],'-t',str(d),'-vn','-ac','1','-ar','8000','-f','s16le','-'],capture_output=True)
    return np.frombuffer(r.stdout,np.int16).astype(np.float32)
def quiet(t0,d):  # time of lowest 0.2 s energy window
    x=pcm(t0,d); w=1600; hop=160
    e=[np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,max(1,len(x)-w),hop)]
    return max(0,t0)+ (int(np.argmin(e))*hop+w/2)/8000
a,b=ts(s['a']),ts(s['b'])
A=a if a<0.5 else quiet(a-0.3,1.5); B=quiet(b-1.4,1.6)
D=B-A
def stroke_text(d,xy,txt,size,fill,sw=8,anchor='mm'):
    f=ImageFont.truetype(FONT,size); d.text(xy,txt,font=f,fill=fill,stroke_width=sw,stroke_fill='black',anchor=anchor)
def fit(txt,maxw,size):
    while size>40 and max(ImageFont.truetype(FONT,size).getlength(l) for l in txt.split('\n'))>maxw: size-=4
    return size
logo=Image.open(LOGO).convert('RGBA')
def overlay(cover=False):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    lines=s['hook'].split('\n'); size=fit(s['hook'],960 if not cover else 1000,118 if not cover else 150)
    n=len(lines); lh=size*1.12; cy=(360 if not cover else 400)-(n-1)*lh/2
    if cover:
        d.polygon([(30,cy-lh*0.75),(1050,cy-lh*0.95),(1050,cy+(n-1)*lh+lh*0.75),(30,cy+(n-1)*lh+lh*0.9)],fill=(227,38,46,235))
    for i,l in enumerate(lines): stroke_text(d,(W/2,cy+i*lh),l,size,'white' if (i==0 or cover) else (255,214,0),9)
    lg=logo.resize((130,130)); im.alpha_composite(lg,(W-130-48,70))
    stroke_text(d,(W/2,VY+FH+70),'▶ VIDEO COMPLETO EN EL CANAL' if not cover else s['series'].upper(),52,(255,214,0),6)
    return im
os.makedirs(OUT,exist_ok=True); tmp=f'/tmp/ska/sh/{ID}'; os.makedirs(tmp,exist_ok=True)
overlay().save(f'{tmp}/ov.png'); overlay(True).save(f'{tmp}/ovc.png')
vf=(f"[0:v]split[a][b];[a]scale=270:480:force_original_aspect_ratio=increase,crop=270:480,boxblur=8:2,scale={W}:{H},eq=brightness=-0.28:saturation=1.2[bg];"
    f"[b]scale=-2:{FH},crop={W}:{FH},setsar=1[fg];[bg][fg]overlay=0:{VY}[v1];[v1][1:v]overlay=0:0,fps=30,format=yuv420p[v]")
body=f'{tmp}/body.mp4'
subprocess.run(['ffmpeg','-y','-v','error','-ss',f'{A:.3f}','-t',f'{D:.3f}','-i',s['src'],'-i',f'{tmp}/ov.png','-filter_complex',vf,'-map','[v]','-map','0:a',
 '-af','afade=t=in:d=0.08,afade=t=out:st=%.3f:d=0.25,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000'%(D-0.25),'-c:v','libx264','-preset','fast','-crf','22','-maxrate','7M','-bufsize','14M','-c:a','aac','-b:a','160k','-ar','48000','-ac','2','-t',f'{D:.3f}',body],check=True)
# end card from the last body frame
subprocess.run(['ffmpeg','-y','-v','error','-sseof','-0.1','-i',body,'-frames:v','1',f'{tmp}/last.png'],check=True)
bg=Image.open(f'{tmp}/last.png').convert('RGB').filter(ImageFilter.GaussianBlur(28)); bg=Image.blend(bg,Image.new('RGB',(W,H),(10,8,30)),0.6).convert('RGBA')
d=ImageDraw.Draw(bg); bg.alpha_composite(logo.resize((420,420)),((W-420)//2,470))
stroke_text(d,(W/2,330),'¿QUIERES LA HISTORIA COMPLETA?',fit('¿QUIERES LA HISTORIA COMPLETA?',980,78),'white',7)
stroke_text(d,(W/2,1010),'MIRA EL VIDEO COMPLETO EN',70,'white',7)
stroke_text(d,(W/2,1110),'STORMI KNOWS ANIME',104,(255,214,0),9)
d.rounded_rectangle((290,1220,790,1330),radius=24,fill=(227,38,46)); stroke_text(d,(W/2,1275),'¡SUSCRÍBETE!',72,'white',4)
bg.convert('RGB').save(f'{tmp}/end.png')
subprocess.run(['ffmpeg','-y','-v','error','-loop','1','-t','2.5','-i',f'{tmp}/end.png','-f','lavfi','-t','2.5','-i','anullsrc=r=48000:cl=stereo',
 '-vf','zoompan=z=1+0.0006*on:d=75:s=1080x1920:fps=30,format=yuv420p','-c:v','libx264','-crf','22','-maxrate','7M','-bufsize','14M','-c:a','aac','-b:a','160k','-shortest',f'{tmp}/end.mp4'],check=True)
open(f'{tmp}/l.txt','w').write(f"file '{body}'\nfile '{tmp}/end.mp4'\n")
out=f"{OUT}/SKA_{ID}_v2.mp4"
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',f'{tmp}/l.txt','-c','copy','-movflags','+faststart',out],check=True)
# cover: mid frame of the clip with cover overlay
subprocess.run(['ffmpeg','-y','-v','error','-ss',f'{A+D*0.45:.2f}','-i',s['src'],'-i',f'{tmp}/ovc.png','-filter_complex',vf.replace('fps=30,format=yuv420p','format=rgb24'),'-map','[v]','-frames:v','1','-q:v','2',f"{OUT}/SKA_{ID}_cover_v2.jpg"],check=True)
print(ID,f'{A:.2f}-{B:.2f}',f'{D+2.5:.1f}s',out)
