cd /tmp/mv
for N in 16x9 9x16; do S=$([ $N = 16x9 ] && echo 1920:1080 || echo 1080:1920)
ffmpeg -v error -y -i ritual_music-video_${N}_v2.mp4 -i song_tp.wav -filter_complex "[0:v]crop=iw/1.045:ih/1.045:(iw-ow)/2*(1+sin(2*PI*t/13)):(ih-oh)/2*(1+0.85*sin(2*PI*t/17+1)),scale=$S:flags=lanczos,setsar=1[v]" -map "[v]" -map 1:a -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart ritual_music-video_${N}_v3.mp4 &
done; wait; echo V3DONE
