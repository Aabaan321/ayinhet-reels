#!/bin/bash
# ./build.sh <k> [--stills a,b,c | --cuts | t0 t1]
cd /home/claude/sk/d1227; k=$1; shift
(echo -n "const TL="; cat $k/timeline.json; echo ";"; cat common.js; cat $k/scene.js) > $k/_full.js
if [ "$1" == "--stills" ]; then rm -rf $k/stills; node ../rend.mjs $k/_full.js $k/stills --stills $2;
elif [ "$1" == "--cuts" ]; then node ../cuts.mjs $k/_full.js $k/cuts.json;
else rm -rf $k/frames; node ../rend.mjs $k/_full.js $k/frames; fi
