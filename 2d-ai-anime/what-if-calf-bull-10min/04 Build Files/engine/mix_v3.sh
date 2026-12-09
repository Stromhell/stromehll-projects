set -e; cd /tmp/p10/mix
VOF="highpass=f=75,afftdn=nr=8:nf=-45,acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=4,equalizer=f=3500:t=q:w=1:g=2.5,aecho=0.85:0.75:28|61:0.16|0.09"
ffmpeg -y -loglevel error -f lavfi -i "anoisesrc=color=pink:amplitude=0.004:sample_rate=48000" -i vo_raw.wav -i amb.wav -i music.wav -i sfx.wav -filter_complex \
"[0]lowpass=f=4000[rt];[1]$VOF[vd];[vd][rt]amix=inputs=2:normalize=0:duration=first,volume=2.4,asplit=3[v][vk][vk2];[2]volume=0.55[a0];[a0][vk2]sidechaincompress=threshold=0.03:ratio=3:attack=20:release=400[a];[3]volume=1.0[m0];[m0][vk]sidechaincompress=threshold=0.025:ratio=6:attack=20:release=450[m];[4]volume=0.6[s];[v][a][m][s]amix=inputs=4:normalize=0,alimiter=limit=0.9[o]" -map "[o]" -ac 2 premix.wav
ffmpeg -y -loglevel error -i premix.wav -af "loudnorm=I=-14:TP=-1.2:LRA=11" -ar 48000 mix_v3.wav
ffmpeg -v error -i mix_v3.wav -af ebur128=peak=true -f null - 2>&1 | tail -12
