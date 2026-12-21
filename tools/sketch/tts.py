#!/usr/bin/env python3
"""tts.py script.json outdir -> per-line wavs, vo.wav, timeline.json (starts, word times, per-frame mouth env per speaker)"""
import json, sys, os, re, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sp, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
S = json.load(open(sp)); K = Kokoro('/home/claude/tts/kokoro-v1.0.onnx', '/home/claude/tts/voices-v1.0.bin')
FPS, SR = 30, 24000; lead = S.get('lead', 0.12)
lines = []; t = lead; chunks = []
for L in S['lines']:
    v, spd = S['voices'][L['who']]
    say = L.get('speak', L['say']).replace('*','').replace('WEBSITE', 'website')
    a, sr = K.create(say, voice=v, speed=spd, lang='en-us'); a = np.asarray(a, np.float32)
    thr = 0.02 * np.abs(a).max(); idx = np.where(np.abs(a) > thr)[0]
    a = a[max(0, idx[0] - int(.02 * sr)): idx[-1] + int(.06 * sr)]
    d = len(a) / sr
    # word times: proportional to letters (+ pause weight for punctuation), inside voiced span
    toks = L['say'].split(); wts = [len(re.sub(r'[^\w]', '', w)) + 1.5 + (2.5 if re.search(r'[.,!?…]$', w) else 0) for w in toks]
    tot = sum(wts); acc = 0; words = []
    for w, k in zip(toks, wts):
        words.append({'w': w, 's': round(t + d * acc / tot, 3), 'e': round(t + d * (acc + k) / tot, 3)}); acc += k
    lines.append({**L, 'start': round(t, 3), 'end': round(t + d, 3), 'words': words})
    chunks.append((t, a)); t += d + L.get('gap', 0.3)
total = t + S.get('tail', 0.2)
vo = np.zeros(int(total * SR) + SR, np.float32)
for st, a in chunks: i = int(st * SR); vo[i:i + len(a)] += a
sf.write(f'{out}/vo.wav', vo, SR)
nf = int(total * FPS) + 1; env = {}
for L, (st, a) in zip(lines, chunks):
    e = env.setdefault(L['who'], [0.0] * nf)
    for f in range(int(st * FPS), int((st + len(a) / SR) * FPS) + 1):
        i0 = int((f / FPS - st) * SR); seg = a[max(0, i0 - 400): i0 + 400]
        if len(seg) and f < nf: e[f] = float(np.sqrt((seg ** 2).mean()))
for k, e in env.items():
    m = max(e) or 1; env[k] = [round(min(1, (x / m) ** 0.7 * 1.25), 3) for x in e]
json.dump({'total': round(total, 3), 'fps': FPS, 'lines': lines, 'env': env}, open(f'{out}/timeline.json', 'w'))
for L in lines: print(f"{L['id']:4} {L['who']:5} {L['start']:6.2f}-{L['end']:6.2f}  {L['say']}")
print('TOTAL', round(total, 2))
