cd /tmp/mv
for O in L P; do N=$([ $O = L ] && echo 16x9 || echo 9x16); S=$([ $O = L ] && echo 1280:720 || echo 720:1280)
 : > seg4/list_$O.txt; for i in 0 1 2 3 4 5 6 7; do echo "file 'v4_${O}_$i.mp4'" >> seg4/list_$O.txt; done
 ffmpeg -v error -y -f concat -safe 0 -i seg4/list_$O.txt -i song_tp.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart ritual_music-video_${N}_v4.mp4
 ffmpeg -v error -y -i ritual_music-video_${N}_v4.mp4 -vf scale=$S:flags=lanczos -c:v libx264 -preset medium -crf 23 -c:a aac -b:a 160k -movflags +faststart ritual_music-video_${N}_v4_preview720.mp4
done; echo V4DONE
