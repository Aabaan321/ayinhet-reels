#!/bin/bash
# sheet.sh <dir> <out.jpg> : tile stills sorted by time
d=$1; o=$2; ls $d/*.jpg | sort -t_ -k2 -g > /tmp/_l.txt
ffmpeg -v error -y $(sed 's/^/-i /' /tmp/_l.txt | tr '\n' ' ') -filter_complex "$(n=$(wc -l < /tmp/_l.txt); for i in $(seq 0 $((n-1))); do echo -n "[$i]scale=270:480[s$i];"; done; for i in $(seq 0 $((n-1))); do echo -n "[s$i]"; done; echo "xstack=inputs=$n:layout=$(n=$(wc -l < /tmp/_l.txt); c=5; for i in $(seq 0 $((n-1))); do echo -n "$((i%c*270))_$((i/c*480))|"; done | sed 's/|$//')")" $o
