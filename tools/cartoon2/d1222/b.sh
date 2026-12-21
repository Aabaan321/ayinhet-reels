#!/bin/bash
# b.sh name [--stills t,t] | [t0 t1]
cd /home/claude/cart/n; k=$1; shift
DN=$(python3 -c "import os,json;print(json.dumps({d:len(os.listdir('/home/claude/cap/'+d)) for d in os.listdir('/home/claude/cap')}))")
(echo -n "const TL="; cat $k/timeline.json; echo ";"; echo "const DEMO_N=$DN;"; cat common.js; cat $k/scene.js) > $k/full.js
if [ "$1" = "--stills" ]; then rm -rf $k/stills; node ../rend.mjs $k/full.js $k/stills --stills $2; else node ../rend.mjs $k/full.js $k/frames $@; fi
