set -e; cd /tmp/p10/mix
VOF="highpass=f=75,equalizer=f=3200:t=q:w=1:g=1.5"
ffmpeg -y -loglevel error -i vo_raw.wav -i amb.wav -i music.wav -i sfx.wav -filter_complex \
"[0]$VOF,volume=2.6,asplit=3[v][vk][vk2];[1]volume=0.55[a0];[a0][vk2]sidechaincompress=threshold=0.03:ratio=3:attack=20:release=400[a];[2]volume=1.0[m0];[m0][vk]sidechaincompress=threshold=0.025:ratio=6:attack=20:release=450[m];[3]volume=0.6[s];[v][a][m][s]amix=inputs=4:normalize=0,alimiter=limit=0.9[o]" -map "[o]" -ac 2 premix.wav
ffmpeg -y -loglevel error -i premix.wav -af "loudnorm=I=-14:TP=-1.2:LRA=11" -ar 48000 mix_v5.wav
ffmpeg -v error -i mix_v5.wav -af ebur128=peak=true -f null - 2>&1 | tail -12
