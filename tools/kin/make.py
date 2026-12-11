#!/usr/bin/env python3
"""One-shot kinetic/2D reel: python3 make.py spec.json <scene> out.mp4 ["v=A&went=1"]
TTS durations -> render scene frames at those durations (rend.cjs) -> anim mp4 -> compose2 (VO, captions, music, end)."""
import json, os, subprocess, sys, copy
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import compose2
spec_p, scene, out = sys.argv[1:4]; extra = sys.argv[4] if len(sys.argv) > 4 else ''
K = os.path.dirname(os.path.abspath(__file__)); WORK = '/home/claude/work'; os.makedirs(WORK, exist_ok=True)
spec = json.load(open(spec_p)); name = os.path.splitext(os.path.basename(out))[0]
durs = []
for b in spec['beats']:
    s, sr = compose2.tts(b.get('speak', b['say']), spec.get('voice', 'am_michael'), spec.get('speed', 1.1))
    durs.append(round(len(s) / sr + b.get('gap', 0.12), 3))
fr = f'{WORK}/fr_{name}'
subprocess.run(['node', f'{K}/rend.cjs', scene, json.dumps(durs), fr, extra], check=True)
anim = f'{WORK}/anim_{name}.mp4'
subprocess.run(f'ffmpeg -loglevel error -y -framerate 30 -i {fr}/f%05d.jpg -c:v libx264 -preset veryfast -crf 12 -pix_fmt yuv420p {anim}', shell=True, check=True)
sp = copy.deepcopy(spec); t = 0
for b, d in zip(sp['beats'], durs):
    b['src'] = anim; b['start'] = round(t, 3); t += d
json.dump(sp, open(f'{WORK}/spec_{name}.json', 'w'), indent=1)
compose2.main(sp, out)
