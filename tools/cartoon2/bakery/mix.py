#!/usr/bin/env python3
"""mix.py timeline.json events.json out.wav  — VO + music segments + sfx, ducking, loudness to -14 LUFS"""
import json, sys, subprocess, numpy as np, soundfile as sf, pyloudnorm as pyln
SR = 48000
TLp, EVp, out = sys.argv[1:4]
TL = json.load(open(TLp)); EV = json.load(open(EVp)); D = TL['total']; N = int(D * SR) + SR
SFX = '/root/.video-studio/sfx/'

def load(p):
    if p.endswith('.mp3'):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    a, sr = sf.read(p, dtype='float32')
    if a.ndim == 1: a = np.stack([a, a], 1)
    if sr != SR:
        x = np.arange(len(a)) / sr; xn = np.arange(int(len(a) * SR / sr)) / SR
        a = np.stack([np.interp(xn, x, a[:, c]) for c in range(2)], 1).astype(np.float32)
    return a
def put(buf, a, t, g_db=0.0):
    i = int(t * SR); a = a * 10 ** (g_db / 20)
    if i >= len(buf): return
    n = min(len(a), len(buf) - i); buf[i:i + n] += a[:n]
def synth(kind, dur=1.0):
    t = np.arange(int(dur * SR)) / SR
    if kind == 'chip':   # cheesy square-wave ringtone melody
        notes = [72, 76, 79, 84, 79, 76, 72, 74, 77, 81, 77, 74] * 6
        seg = .16; y = np.zeros_like(t)
        for i, n in enumerate(notes):
            s = int(i * seg * SR); e = min(len(t), s + int(seg * .9 * SR))
            if s >= len(t): break
            f = 440 * 2 ** ((n - 69) / 12); tt = t[s:e] - t[s]
            y[s:e] += np.sign(np.sin(2 * np.pi * f * tt)) * .22 * np.exp(-tt * 3) + np.sign(np.sin(2 * np.pi * f / 2 * tt)) * .08
        return np.stack([y, y], 1)
    if kind == 'scratch':
        f = 900 * np.exp(-t * 6) + 120; ph = np.cumsum(2 * np.pi * f / SR)
        y = (np.sin(ph) * .5 + np.random.randn(len(t)) * .35) * np.exp(-t * 5) * (t < .45)
        return np.stack([y, y], 1)
    if kind == 'crickets':
        y = np.zeros_like(t)
        for k in np.arange(0, dur, .55):
            for j in range(3):
                s = int((k + j * .05) * SR); e = s + int(.035 * SR)
                if e < len(t): tt = t[s:e] - t[s]; y[s:e] += np.sin(2 * np.pi * 4300 * tt) * np.sin(np.pi * tt / .035) * .12
        return np.stack([y, y * .8], 1)
    if kind == 'ring':   # classic phone ring: 2 bursts
        y = np.zeros_like(t)
        for st in (0, .45):
            m = (t >= st) & (t < st + .35); tt = t[m] - st
            y[m] = (np.sin(2 * np.pi * 440 * tt) + np.sin(2 * np.pi * 480 * tt)) * .18 * (1 + .5 * np.sign(np.sin(2 * np.pi * 20 * tt)))
        return np.stack([y, y], 1)
    if kind == 'gasp':
        y = np.random.randn(len(t)) * np.exp(-((t - .12) / .08) ** 2) * .25
        return np.stack([y, y], 1)
    raise ValueError(kind)

vo = load(TLp.replace('timeline.json', 'vo.wav'))
mus = np.zeros((N, 2), np.float32); fx = np.zeros((N, 2), np.float32)
for m in EV['music']:   # {file, start, end, gain, fade_in, fade_out}
    a = load(m['file']); n = int((m['end'] - m['start']) * SR); a = a[:n]
    env = np.ones(len(a), np.float32); fi = int(m.get('fade_in', .05) * SR); fo = int(m.get('fade_out', .05) * SR)
    env[:fi] = np.linspace(0, 1, fi); env[len(env) - fo:] = np.linspace(1, 0, fo) if fo else env[len(env) - fo:]
    put(mus, a * env[:, None], m['start'], m.get('gain', 0))
for e in EV['sfx']:
    a = synth(e['synth'], e.get('dur', 1)) if 'synth' in e else load(e['file'] if e['file'].startswith('/') else SFX + e['file'] if e['file'].endswith('.mp3') else e['file'])
    put(fx, a, e['t'], e.get('gain', 0))
# duck music under VO
vmono = np.abs(vo[:, 0]); win = int(.05 * SR)
vv = np.convolve(vmono, np.ones(win) / win, 'same'); vv = np.pad(vv, (0, max(0, N - len(vv))))[:N]
duck = np.where(vv > .01, 10 ** (-EV.get('duck', 8) / 20), 1.0).astype(np.float32)
duck = np.convolve(duck, np.ones(int(.12 * SR)) / int(.12 * SR), 'same').astype(np.float32)
mix = np.zeros((N, 2), np.float32); put(mix, vo, 0, EV.get('vo_gain', 0)); mix += mus * duck[:, None] + fx
mix = mix[:int(D * SR)]
meter = pyln.Meter(SR); L = meter.integrated_loudness(mix); mix = pyln.normalize.loudness(mix, L, -14.0)
pk = np.abs(mix).max(); mix = mix / pk * .89 if pk > .89 else mix
sf.write(out, mix, SR); print('mixed', out, round(L, 1), '->', -14)
