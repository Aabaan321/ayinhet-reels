k=$1; out=$2
ffmpeg -v error -y -framerate 30 -i d1221/$k/frames/f%05d.jpg -i d1221/$k/mix.wav -vf "eq=saturation=1.06:contrast=1.03,vignette=angle=PI/5,noise=alls=3:allf=t,format=yuv420p" -c:v libx264 -preset veryfast -crf 18 -c:a aac -b:a 192k -movflags +faststart -shortest $out
