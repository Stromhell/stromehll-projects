set -e
cd /tmp/w/build
AI=../ai.mp4
# still for "stone" shot
ffmpeg -y -loglevel error -ss 22.8 -i $AI -frames:v 1 stone_src.png
ffmpeg -y -loglevel error -loop 1 -framerate 25 -t 2.6 -i stone_src.png -vf "scale=3840:2160,zoompan=z='2.0+0.12*on/65':x='360*2+0*on':y='430*2-on*0.6':d=1:s=1920x1080:fps=25,format=yuv420p" -frames:v 65 -c:v libx264 -bf 0 -crf 14 segG.mp4
seg(){ # name start end outdur
  ffmpeg -y -loglevel error -ss $2 -to $3 -i $AI -an -vf "setpts=PTS*($4/($3-$2)),fps=25,format=yuv420p" -frames:v $5 -c:v libx264 -bf 0 -crf 14 $1.mp4; }
ffmpeg -y -loglevel error -ss 0 -to 6.48 -i $AI -an -vf "fps=25,scale=w='2*trunc(960*(1.32-0.32*clip((t-2.0)/1.3,0,1)))':h='2*trunc(540*(1.32-0.32*clip((t-2.0)/1.3,0,1)))':eval=frame,crop=1920:1080:x='iw-1920':y='ih-1080',format=yuv420p" -frames:v 162 -c:v libx264 -bf 0 -crf 14 segA.mp4
seg segC 7.84 13.92 6.6 165
seg segD 13.96 18.12 8.72 218
seg segE 18.16 22.72 4.6 115
seg segH 22.76 25.3 4.72 118
seg segI 25.3 30 4.68 117
blk(){ ffmpeg -y -loglevel error -f lavfi -i color=c=black:s=1920x1080:r=25 -frames:v $2 -pix_fmt yuv420p -c:v libx264 -bf 0 -crf 14 $1.mp4; }
blk segB 213; blk segF 172; blk segJ 128
printf "file segA.mp4\nfile segB.mp4\nfile segC.mp4\nfile segD.mp4\nfile segE.mp4\nfile segF.mp4\nfile segG.mp4\nfile segH.mp4\nfile segI.mp4\nfile segJ.mp4\n" > list.txt
ffmpeg -y -loglevel error -f concat -i list.txt -c copy base.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 base.mp4
# picture: base + overlay sequence
ffmpeg -y -loglevel error -i base.mp4 -framerate 25 -i ov/f%05d.png -filter_complex "[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]" -map "[v]" -c:v libx264 -crf 16 -preset medium -r 25 pic.mp4
# AI native audio, time-warped like the picture
aseg(){ ffmpeg -y -loglevel error -ss $2 -to $3 -i $AI -vn -af "$4,aresample=48000" -ac 2 $1.wav; }
aseg aA 0 6.5 "anull"
aseg aC 7.84 13.92 "atempo=0.9212"
aseg aD 13.96 18.12 "atempo=0.6915,atempo=0.6915"
aseg aE 18.16 22.72 "atempo=0.9913"
aseg aH 22.76 25.3 "atempo=0.7352,atempo=0.7352"
aseg aI 25.3 30 "anull"
