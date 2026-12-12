#!/bin/bash
# usage: mix_v4.sh CONV_VOCAL STEMDIR OUT BLEND(0-1 AI vocal under)  ; sections from v3 transcript
V="$1"; D="$2"; O="$3"; B="${4:-0}"
CH="between(t,41.2,69.2)+between(t,98.2,127.2)"; FC="between(t,190.8,217.8)"; BR="between(t,127.2,147)"; VS="between(t,14.4,41.2)+between(t,69.2,98.2)+between(t,147,190.8)"
VAUT="if(${FC},1.55,if(${CH},1.35,if(${BR},0.9,0.8)))"
DRM="if(${FC},1.12,if(${CH},1.0,if(${BR},0.15,if(${VS},0.6,0.4))))"
OTH="if(${FC},1.12,if(${CH},1.0,if(${BR},0.85,0.8)))"
BAS="if(${FC},1.1,if(${CH},1.0,if(${BR},0.5,0.85)))"
DBL="if(${FC}+${CH},1,0)"
ffmpeg -loglevel error -y -i "$D/drums.wav" -i "$D/bass.wav" -i "$D/other.wav" -i "$V" -i "$D/vocals.wav" -filter_complex "
[3:a]aresample=44100,pan=mono|c0=c0[cv];[4:a]aresample=44100,pan=mono|c0=0.5*c0+0.5*c1,volume=${B}[av];
[cv][av]amix=inputs=2:normalize=0,afade=t=in:d=0.08,highpass=f=100,equalizer=f=320:t=q:w=1.2:g=-4,equalizer=f=180:t=q:w=1:g=-1.5,deesser=i=0.8:m=0.7:f=0.6,acompressor=threshold=-22dB:ratio=3:attack=6:release=140:makeup=2.5,lowpass=f=13500,equalizer=f=4200:t=q:w=1.2:g=3,equalizer=f=10000:t=h:w=0.7:g=2.5,aexciter=amount=1:drive=3:blend=0:freq=7000,volume='${VAUT}':eval=frame,asplit=5[lead][d1][d2][oct][fx];
[d1]rubberband=pitch=1.006:formant=preserved,adelay=18,volume='0.32*${DBL}':eval=frame,equalizer=f=4000:t=q:w=1.5:g=-5,pan=stereo|c0=c0|c1=0*c0[d1s];
[d2]rubberband=pitch=0.994:formant=preserved,adelay=27,volume='0.32*${DBL}':eval=frame,equalizer=f=4000:t=q:w=1.5:g=-5,pan=stereo|c0=0*c0|c1=c0[d2s];
[oct]rubberband=pitch=0.5:formant=preserved,lowpass=f=2500,volume='0.12*${DBL}':eval=frame,pan=stereo|c0=c0|c1=c0[octs];
[fx]asplit=2[rv][dl];
[rv]highpass=f=250,lowpass=f=6500,aecho=0.9:0.8:43|61|89|127|173:0.28|0.24|0.2|0.15|0.1,aecho=0.85:0.7:211|263|331:0.14|0.1|0.07,volume=0.5,pan=stereo|c0=c0|c1=0.55*c0,aecho=0.9:0.9:23:0.5[rvs];
[dl]highpass=f=300,lowpass=f=5000,volume=0.2,pan=stereo|c0=c0|c1=0*c0,aecho=0.9:0.9:441|882:0.45|0.2[dls];
[lead]pan=stereo|c0=c0|c1=c0[leads];
[0:a]aresample=44100,volume='${DRM}':eval=frame[dr];[1:a]aresample=44100,volume='${BAS}':eval=frame[bs];[2:a]aresample=44100,equalizer=f=280:t=q:w=0.8:g=-4.5,volume='${OTH}':eval=frame[ot];
[dr][bs][ot]amix=inputs=3:normalize=0,volume=0.8[mus];
[leads][d1s][d2s][octs][rvs][dls][mus]amix=inputs=7:normalize=0,acompressor=threshold=-14dB:ratio=1.8:attack=20:release=200,alimiter=limit=0.95[o]" -map "[o]" -b:a 256k /tmp/song/_m4.mp3 && ffmpeg -loglevel error -y -i /tmp/song/_m4.mp3 -af loudnorm=I=-14:TP=-1.0:LRA=11 -ar 44100 -b:a 256k "$O"
