#!/bin/bash
# ./final.sh <k> -> out/<k>.mp4
cd /home/claude/sk/d0101; k=$1; mkdir -p out
python3 events12.py $k && python3 ../mix.py $k/timeline_mix.json $k/events.json $k/mix.wav && \
ffmpeg -v error -y -framerate 30 -i $k/frames/f%05d.jpg -i $k/mix.wav -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out/$k.mp4 && echo "$k $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$k.mp4)"
