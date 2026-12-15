cd /tmp/mv
O=$1; S=$([ $O = L ] && echo 1920:1080 || echo 1080:1920); N=$([ $O = L ] && echo 16x9 || echo 9x16); SP=$([ $O = L ] && echo 1280:720 || echo 720:1280)
: > seg5/c_$O.txt; : > seg5/a_$O.txt
for i in 0 1 2 3 4 5 6 7; do echo "file 't5_${O}_${i}_c.mp4'" >> seg5/c_$O.txt; echo "file 't5_${O}_${i}_a.mp4'" >> seg5/a_$O.txt; done
ffmpeg -v error -y -i bg5/bg_$O.mp4 -f concat -safe 0 -i seg5/c_$O.txt -f concat -safe 0 -i seg5/a_$O.txt -i song_tp.wav -filter_complex "[0:v]fade=t=in:st=0:d=0.6,fade=t=out:st=180:d=5[b];[2:v]format=gray[am];[1:v][am]alphamerge[t];[b][t]overlay=format=auto:shortest=1,crop=iw/1.06:ih/1.06:(iw-ow)/2*(1+sin(2*PI*t/11)):(ih-oh)/2*(1+0.85*sin(2*PI*t/15+1)),scale=$S:flags=lanczos,setsar=1,vignette=angle=PI/5,noise=alls=5:allf=t+u,fade=t=out:st=193:d=1.5,format=yuv420p[v]" -map "[v]" -map 3:a -c:v libx264 -preset medium -crf 19 -r 60 -c:a aac -b:a 256k -shortest -movflags +faststart ritual_music-video_${N}_v5b.mp4
ffmpeg -v error -y -i ritual_music-video_${N}_v5b.mp4 -vf scale=$SP:flags=lanczos -c:v libx264 -preset medium -crf 23 -c:a aac -b:a 160k -movflags +faststart ritual_music-video_${N}_v5b_preview720.mp4
echo COMPDONE $O
