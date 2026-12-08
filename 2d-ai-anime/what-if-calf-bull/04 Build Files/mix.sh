set -e; cd /tmp/w/build
VOF="highpass=f=75,afftdn=nr=8:nf=-45,acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=4,equalizer=f=3500:t=q:w=1:g=2.5,aresample=48000"
ffmpeg -y -loglevel error \
 -i vo/p1.wav -i vo/p2.wav -i vo/p3.wav -i vo/p4.wav -i vo/p5.wav -i vo/p6.wav -i vo/p7.wav -i vo/p8.wav \
 -filter_complex "[0]$VOF,adelay=350:all=1[a];[1]$VOF,adelay=6700:all=1[b];[2]$VOF,adelay=15200:all=1[c];[3]$VOF,adelay=21800:all=1[d];[4]$VOF,adelay=30500:all=1[e];[5]$VOF,adelay=41900:all=1[f];[6]$VOF,adelay=51300:all=1[g];[7]$VOF,adelay=54600:all=1[h];[a][b][c][d][e][f][g][h]amix=inputs=8:normalize=0,apad=whole_dur=58.92[o]" -map "[o]" -ac 2 -t 58.92 vo_track.wav
# ambience from AI clip
ffmpeg -y -loglevel error -i aA.wav -i aC.wav -i aD.wav -i aE.wav -i aH.wav -i aI.wav \
 -filter_complex "[0]afade=t=out:st=6.2:d=0.3,adelay=0:all=1[a];[1]afade=t=in:d=0.2,afade=t=out:st=6.3:d=0.3,adelay=15000:all=1[c];[2]afade=t=in:d=0.2,afade=t=out:st=8.4:d=0.3,adelay=21600:all=1[d];[3]afade=t=in:d=0.2,afade=t=out:st=4.3:d=0.3,adelay=30300:all=1[e];[4]afade=t=in:d=0.2,adelay=44400:all=1[h];[5]afade=t=out:st=4.3:d=0.4,adelay=49100:all=1[i];[a][c][d][e][h][i]amix=inputs=6:normalize=0,apad=whole_dur=58.92[o]" -map "[o]" -ac 2 -t 58.92 amb_track.wav
# laugh for the flashback
ffmpeg -y -loglevel error -i ../aud/laugh0475.mp3 -af "atrim=0:2.9,afade=t=in:d=0.2,afade=t=out:st=2.5:d=0.4,adelay=6600:all=1,apad=whole_dur=58.92,aresample=48000" -ac 2 -t 58.92 laugh_track.wav
# music: bed, drop out before the lift, return on the hit
ffmpeg -y -loglevel error -ss 2 -i ../aud/music.mp3 -af "aresample=48000,afade=t=in:d=1.2,volume='if(lt(t,48.3),1,if(lt(t,48.9),1-(t-48.3)/0.6,if(lt(t,50.05),0,if(lt(t,53.6),1.5,0.9))))':eval=frame,afade=t=out:st=56.6:d=2.2" -ac 2 -t 58.92 music_track.wav
ffmpeg -y -loglevel error -i vo_track.wav -i amb_track.wav -i laugh_track.wav -i music_track.wav -i sfx.wav \
 -filter_complex "[0]volume=2.2,asplit[v][vk];[1]volume=0.42[a];[2]volume=0.35[l];[3]volume=0.20[m0];[m0][vk]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[m];[4]volume=0.75,aresample=48000,pan=stereo|c0=c0|c1=c0[s];[v][a][l][m][s]amix=inputs=5:normalize=0,alimiter=limit=0.9[o]" -map "[o]" -t 58.92 premix.wav
ffmpeg -y -loglevel error -i premix.wav -af "loudnorm=I=-14:TP=-1.2:LRA=9" -ar 48000 mix.wav
ffmpeg -y -loglevel error -i pic.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 out.mp4
