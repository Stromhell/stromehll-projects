#!/bin/bash
# usage: mix_v3.sh VOCAL INSTRUMENTAL OUT
V="$1"; M="$2"; O="$3"
CH="between(t,41.2,69.2)+between(t,98.2,127.2)"
FC="between(t,190.8,217.8)"
BR="between(t,127.2,147)"
AUT="if(${FC},1.30,if(${CH},1.15,if(${BR},0.95,0.82)))"
DBL="if(${FC}+${CH},1,0)"
ffmpeg -loglevel error -y -i "$M" -i "$V" -filter_complex "
[1:a]aresample=44100,afade=t=in:d=0.08,highpass=f=90,equalizer=f=280:t=q:w=1.0:g=-2.5,deesser=i=0.5:m=0.5:f=0.5,acompressor=threshold=-21dB:ratio=2.5:attack=10:release=150:makeup=2,aexciter=amount=1.5:drive=4:blend=0:freq=6000,equalizer=f=3200:t=q:w=1.1:g=2,equalizer=f=10000:t=h:w=0.7:g=1.5,volume='${AUT}':eval=frame,asplit=5[lead][d1][d2][oct][fx];
[d1]rubberband=pitch=1.006:formant=preserved,adelay=18,volume='0.30*${DBL}':eval=frame,pan=stereo|c0=c0|c1=0.35*c0[d1s];
[d2]rubberband=pitch=0.994:formant=preserved,adelay=27,volume='0.30*${DBL}':eval=frame,pan=stereo|c0=0.35*c0|c1=c0[d2s];
[oct]rubberband=pitch=0.5:formant=preserved,lowpass=f=3000,volume='0.16*${DBL}':eval=frame,pan=stereo|c0=c0|c1=c0[octs];
[fx]asplit=2[rv][dl];
[rv]highpass=f=200,lowpass=f=7000,aecho=0.9:0.8:43|61|89|127|173:0.30|0.26|0.22|0.17|0.12,aecho=0.85:0.7:211|263|331:0.15|0.11|0.08,volume=0.55,pan=stereo|c0=c0|c1=0.6*c0,aecho=0.9:0.9:23:0.5[rvs];
[dl]highpass=f=300,lowpass=f=5000,volume=0.22,pan=stereo|c0=c0|c1=0*c0,aecho=0.9:0.9:441|882:0.45|0.2[dls];
[lead]pan=stereo|c0=c0|c1=c0[leads];
[leads][d1s][d2s][octs][rvs][dls]amix=inputs=6:normalize=0[voc];
[0:a]aresample=44100,volume=0.78[mus];
[mus][voc]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -b:a 256k /tmp/song/_mix_tmp.mp3 && ffmpeg -loglevel error -y -i /tmp/song/_mix_tmp.mp3 -af loudnorm=I=-14:TP=-1.0:LRA=11 -ar 44100 -b:a 256k "$O"
