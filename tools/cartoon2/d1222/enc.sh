#!/bin/bash
cd /home/claude/cart/n; k=$1
python3 ev22.py $k && python3 ../mix2.py $k/timeline.json $k/events.json $k/mix.wav && \
ffmpeg -v error -y -framerate 30 -i $k/frames/f%05d.jpg -i $k/mix.wav -vf "eq=saturation=1.06:contrast=1.03,vignette=angle=PI/5,noise=alls=3:allf=t,format=yuv420p" -c:v libx264 -crf 18 -preset veryfast -profile:v high -movflags +faststart -c:a aac -b:a 192k -ar 48000 -shortest /home/claude/out/$k.mp4 && \
ffprobe -v error -show_entries format=duration,size -of csv=p=0 /home/claude/out/$k.mp4
