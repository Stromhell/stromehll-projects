set -e; cd /tmp/lt
ffmpeg -v error -y -i out/reel_v1_silent.mp4 -i out/segA_v2.mp4 -i out/segB_v2.mp4 -filter_complex "[0:v]trim=start_frame=0:end_frame=657,setpts=PTS-STARTPTS[a];[0:v]trim=start_frame=1360:end_frame=1464,setpts=PTS-STARTPTS[b];[a][1:v][b][2:v]concat=n=4:v=1[v]" -map "[v]" -c:v libx264 -crf 17 -preset medium -pix_fmt yuv420p -r 30 out/reel_v2_silent.mp4
ffmpeg -v error -y -i out/reel_v2_silent.mp4 -i sound/mix_v3.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out/compound-twins_reel_v2.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 out/compound-twins_reel_v2.mp4
