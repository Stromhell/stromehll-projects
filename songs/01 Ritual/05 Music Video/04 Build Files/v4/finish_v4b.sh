cd /tmp/mv
for O in $ORS; do N=$([ $O = L ] && echo 16x9 || echo 9x16); S=$([ $O = L ] && echo 1920:1080 || echo 1080:1920); SP=$([ $O = L ] && echo 1280:720 || echo 720:1280)
 ffmpeg -v error -y -f concat -safe 0 -i seg4/list_$O.txt -i song_tp.wav -filter_complex "[0:v]crop=iw/1.06:ih/1.06:(iw-ow)/2*(1+sin(2*PI*t/11)):(ih-oh)/2*(1+0.85*sin(2*PI*t/15+1)),scale=$S:flags=lanczos,setsar=1[v]" -map "[v]" -map 1:a -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart ritual_music-video_${N}_v4b.mp4
 ffmpeg -v error -y -i ritual_music-video_${N}_v4b.mp4 -vf scale=$SP:flags=lanczos -c:v libx264 -preset medium -crf 23 -c:a aac -b:a 160k -movflags +faststart ritual_music-video_${N}_v4b_preview720.mp4
 echo DONE $O
done
