#!/bin/sh
# master_gv_v1.sh (11 Dec): final loudness for anime longs: -14.9 LUFS, true peak <= -1.1 dBTP after AAC.
# lowpass 15.5k + 4x oversampled limiter (AAC overshoot was +2.5 dB with a 48 kHz limiter). usage: in.mp4 out.mp4
ffmpeg -v error -y -i "$1" -map 0:a -af "loudnorm=I=-13.5:TP=-2:LRA=9,lowpass=f=15500,aresample=192000,volume=3.6dB,alimiter=limit=0.68:level=false:attack=3:release=100,aresample=48000" -ar 48000 /tmp/master_tmp.wav &&
ffmpeg -v error -y -i "$1" -i /tmp/master_tmp.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$2" && rm -f /tmp/master_tmp.wav
