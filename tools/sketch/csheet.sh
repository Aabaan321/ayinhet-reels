#!/bin/bash
# csheet.sh in.mp4 out.jpg : frames every 1.5s + last 3s (0.75s apart), 6 per row
f=$1; o=$2; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); tmp=$(mktemp -d)
i=0; for t in $(python3 -c "d=$d;ts=[x*1.5 for x in range(int((d-3)/1.5)+1)]+[d-3+x*.75 for x in range(4)];ts[-1]=d-.05;print(' '.join('%.2f'%x for x in ts))"); do ffmpeg -v error -ss $t -i $f -frames:v 1 -vf scale=216:384,drawtext=text=$t:x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black $tmp/$(printf %03d $i).jpg; i=$((i+1)); done
ffmpeg -v error -y -pattern_type glob -i "$tmp/*.jpg" -vf tile=6x$(( (i+5)/6 )) $o; rm -rf $tmp
