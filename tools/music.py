#!/usr/bin/env python3
"""Procedural, royalty-free reel soundtrack: punchy modern beat with chords, bass,
hats, a riser into the hook and whooshes on cuts.

Usage: python3 music.py out.wav --dur 15 --bpm 118 --cuts 2.8,5.1,8.0 --style warm|dark|bright
"""
import argparse, numpy as np, soundfile as sf

SR = 44100


def env(n, a=0.005, d=0.2, s=0.0, r=0.05, sus_len=None):
    a_n, d_n, r_n = int(a * SR), int(d * SR), int(r * SR)
    e = np.zeros(n)
    i = 0
    seg = np.linspace(0, 1, max(a_n, 1)); e[i:i + len(seg)] = seg[: n - i]; i += len(seg)
    if i < n:
        seg = np.linspace(1, s, max(d_n, 1)); e[i:i + len(seg)] = seg[: n - i]; i += len(seg)
    if i < n:
        e[i:] = s
        if r_n and s > 0:
            e[-r_n:] *= np.linspace(1, 0, min(r_n, n - i)) if n - i >= r_n else 1
    return e


def note_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def kick(n):
    t = np.arange(n) / SR
    f = 50 + 120 * np.exp(-t * 30)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 7) * 1.0 + 0.15 * np.random.randn(n) * np.exp(-t * 120)


def clap(n):
    t = np.arange(n) / SR
    noise = np.random.randn(n)
    e = np.exp(-t * 18)
    for off in (0.0, 0.011, 0.022):
        k = int(off * SR)
        e[k:] += 0.6 * np.exp(-(t[: n - k]) * 60)
    # crude band-pass by differencing + smoothing
    x = np.convolve(noise, np.ones(4) / 4, mode="same")
    x = x - np.convolve(x, np.ones(40) / 40, mode="same")
    return x * e * 0.9


def hat(n, open_=False):
    t = np.arange(n) / SR
    x = np.random.randn(n)
    x = x - np.convolve(x, np.ones(6) / 6, mode="same")
    return x * np.exp(-t * (18 if open_ else 70)) * 0.35


def saw(f, n, detune=0.0):
    t = np.arange(n) / SR
    out = np.zeros(n)
    for d in (-detune, 0, detune):
        ph = (t * f * (1 + d)) % 1.0
        out += 2 * ph - 1
    return out / 3


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.zeros_like(x)
    acc = 0.0
    # vectorised one-pole via lfilter-like recursion in chunks
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x)


def build(dur, bpm, cuts, style):
    n = int(dur * SR)
    mix = np.zeros((n, 2))
    beat = 60 / bpm
    step = beat / 4
    prog = {"warm": [(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)],
            "dark": [(57, 60, 64), (53, 57, 60), (50, 53, 57), (52, 56, 59)],
            "bright": [(60, 64, 67), (55, 59, 62), (57, 60, 64), (53, 57, 60)]}[style]
    bar = 4 * beat
    rng = np.random.default_rng(7)
    np.random.seed(7)

    def add(sig, t0, pan=0.0, gain=1.0):
        i = int(t0 * SR)
        if i >= n:
            return
        sig = sig[: n - i] * gain
        mix[i:i + len(sig), 0] += sig * (1 - max(pan, 0))
        mix[i:i + len(sig), 1] += sig * (1 + min(pan, 0))

    intro = 0.0  # drums start immediately: the hook needs energy at frame 1
    sidechain = np.ones(n)
    t = intro
    k = 0
    while t < dur:
        pos = k % 16
        if pos in (0, 6, 8, 11) if style != "bright" else pos in (0, 8, 10):
            add(kick(int(0.35 * SR)), t, gain=0.9)
            i = int(t * SR); L = int(0.18 * SR)
            sidechain[i:i + L] = np.minimum(sidechain[i:i + L], np.linspace(0.35, 1, len(sidechain[i:i + L])))
        if pos in (4, 12):
            add(clap(int(0.25 * SR)), t, gain=0.55)
        swing = step * 0.12 if pos % 2 else 0
        add(hat(int(0.12 * SR), open_=(pos == 14)), t + swing, pan=0.3 if pos % 2 else -0.3, gain=0.5 if pos % 4 else 0.7)
        t += step; k += 1

    # chords + bass
    t = 0.0; ci = 0
    while t < dur:
        ch = prog[ci % len(prog)]
        L = int(bar * SR)
        pad = sum(saw(note_hz(m), L, 0.004) for m in ch) / 3
        pad = lowpass(pad, 1400 if style != "dark" else 900) * env(L, 0.08, 0.6, 0.55, 0.2) * 0.22
        add(pad, t, pan=-0.15); add(pad, t + 0.012, pan=0.15)
        # pluck arpeggio on 8ths
        for j in range(8):
            m = ch[j % 3] + (12 if j % 4 == 3 else 0)
            Ls = int(step * 2 * SR)
            p = lowpass(saw(note_hz(m + 12), Ls), 2600) * env(Ls, 0.002, 0.18, 0.0) * 0.12
            add(p, t + j * step * 2, pan=0.35 if j % 2 else -0.35)
        # sub bass on root following kick
        root = ch[0] - 24
        for j in (0, 1.5, 2, 3):
            Lb = int(beat * 0.9 * SR)
            b = np.sin(2 * np.pi * note_hz(root) * np.arange(Lb) / SR) * env(Lb, 0.005, 0.5, 0.4, 0.05) * 0.45
            add(b, t + j * beat)
        t += bar; ci += 1

    mix[:, 0] *= sidechain; mix[:, 1] *= sidechain

    # whoosh on each cut + impact at 0
    for c in cuts:
        L = int(0.45 * SR)
        x = np.random.randn(L)
        sweep = np.linspace(0, 1, L) ** 2
        w = lowpass(x, 3000) * np.sin(np.pi * np.linspace(0, 1, L)) * 0.35
        add(w * (0.4 + sweep), max(0, c - 0.3), pan=0.0)
    L = int(1.2 * SR)
    imp = kick(L) * 0.8 + lowpass(np.random.randn(L), 400) * np.exp(-np.arange(L) / SR * 4) * 0.3
    add(imp, 0.0)

    # master: fade out, soft clip, normalise
    fo = int(0.8 * SR)
    mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
    mix = np.tanh(mix * 1.2)
    mix /= max(1e-9, np.abs(mix).max()) / 0.89
    return mix


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("out"); ap.add_argument("--dur", type=float, default=15); ap.add_argument("--bpm", type=float, default=118)
    ap.add_argument("--cuts", default=""); ap.add_argument("--style", default="warm")
    a = ap.parse_args()
    cuts = [float(c) for c in a.cuts.split(",") if c]
    sf.write(a.out, build(a.dur, a.bpm, cuts, a.style), SR)
    print("wrote", a.out)
