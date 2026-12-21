#!/bin/bash
# ./build.sh <k> [--stills a,b,c | t0 t1 outdir]
k=$1; shift
(echo -n "const TL="; cat $k/timeline.json; echo ";"; cat $k/scene.js) > $k/_full.js
if [ "$1" == "--stills" ]; then node rend.mjs $k/_full.js $k/stills --stills $2; else node rend.mjs $k/_full.js ${3:-$k/frames} ${1:-0} ${2:-}; fi
