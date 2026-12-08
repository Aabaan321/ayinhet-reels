#!/usr/bin/env python3
"""Royalty-free reel soundtrack, generated from scratch (v2).

A punchy, modern ad-style track: layered kick (sub + click), snare/clap with body
and room, swung hats with rolls, 808 bass with slides and saturation, a hooky
pluck melody with ping-pong delay, warm detuned pads with a slow filter sweep,
a riser + impact into every cut and a drum fill before it, stereo width,
plate-style reverb and a gentle glue/limiter master.

Usage: python3 music.py out.wav --dur 15 --bpm 120 --cuts 2.8,5.1 --style warm|dark|bright
"""
import argparse
import numpy as np
import soundfile as sf
from scipy.signal import lfilter, fftconvolve, butter, sosfilt

SR = 44100
RNG = np.random.default_rng(11)


def t_(n):
    return np.arange(n) / SR


def adsr(n, a=0.004, d=0.15, s=0.0, r=0.04):
    e = np.zeros(n)
    A, Dd, R = int(a * SR), int(d * SR), int(r * SR)
    A = max(A, 1)
    e[:A] = np.linspace(0, 1, A)[: n]
    if n > A:
        k = min(Dd, n - A)
        e[A:A + k] = np.linspace(1, s, max(k, 1))[:k]
        if n > A + k:
            e[A + k:] = s
    if R and s > 0 and n > R:
        e[-R:] *= np.linspace(1, 0, R)
    return e


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, fc, order=2):
    return sosfilt(butter(order, min(fc, SR / 2 - 100) / (SR / 2), "low", output="sos"), x)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc / (SR / 2), "high", output="sos"), x)


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo / (SR / 2), hi / (SR / 2)], "band", output="sos"), x)


def saw(freq, n, detune=0.0, voices=3, phase=None):
    t = t_(n)
    out = np.zeros(n)
    for v in range(voices):
        d = (v - (voices - 1) / 2) * detune
        f = freq * (1 + d)
        ph = (t * f + (RNG.random() if phase is None else phase)) % 1.0
        out += 2 * ph - 1
    return out / voices


# ---------------- drums
def kick(n=int(0.45 * SR)):
    t = t_(n)
    f = 42 + 140 * np.exp(-t * 38)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    click = hp(RNG.standard_normal(n), 2500) * np.exp(-t * 300) * 0.5
    return np.tanh((body + click) * 1.6) * 0.95


def snare(n=int(0.35 * SR)):
    t = t_(n)
    tone = np.sin(2 * np.pi * 185 * t) * np.exp(-t * 22) * 0.5
    noise = bp(RNG.standard_normal(n), 1200, 6500) * np.exp(-t * 14)
    clap = np.zeros(n)
    for off in (0.0, 0.009, 0.019):
        k = int(off * SR)
        clap[k:] += bp(RNG.standard_normal(n - k), 900, 4000) * np.exp(-t[: n - k] * 55) * 0.6
    return (tone + noise * 0.8 + clap) * 0.75


def hat(n=int(0.09 * SR), open_=False, vel=1.0):
    t = t_(n if not open_ else int(0.35 * SR))
    x = hp(RNG.standard_normal(len(t)), 7500, 4)
    return x * np.exp(-t * (14 if open_ else 85)) * 0.16 * vel


def crash(n=int(1.8 * SR)):
    t = t_(n)
    return lp(hp(RNG.standard_normal(n), 3000), 9000) * np.exp(-t * 2.6) * 0.12


# ---------------- tonal
def pluck(m, n):
    s = saw(hz(m), n, 0.004, 2) * 0.6 + np.sin(2 * np.pi * hz(m) * t_(n)) * 0.4
    env = adsr(n, 0.002, 0.22, 0.0)
    # filter envelope: open then close
    bright = lp(s, 5200) * env
    dark = lp(s, 900) * env
    k = np.exp(-t_(n) * 9)
    return bright * k + dark * (1 - k)


def pad(chord, n, cutoff):
    s = sum(saw(hz(m), n, 0.006, 3) for m in chord) / len(chord)
    s += sum(saw(hz(m + 12), n, 0.004, 2) for m in chord) / len(chord) * 0.35
    return lp(s, cutoff) * adsr(n, 0.25, 0.4, 0.75, 0.3)


def bass808(m, n, glide_to=None):
    t = t_(n)
    f0 = hz(m)
    if glide_to is not None:
        f = f0 + (hz(glide_to) - f0) * np.clip((t - t[-1] * 0.6) / (t[-1] * 0.35 + 1e-6), 0, 1)
    else:
        f = np.full(n, f0)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR)
    s = np.tanh(s * 2.2) * 0.7 + np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4
    return s * adsr(n, 0.004, 0.6, 0.55, 0.06)


def riser(n):
    t = t_(n)
    x = RNG.standard_normal(n)
    out = np.zeros(n)
    # sweep a bandpass upward in blocks
    blk = 2048
    for i in range(0, n, blk):
        frac = i / n
        lo = 300 + 5000 * frac ** 2
        out[i:i + blk] = bp(x[i:i + blk], lo, lo * 2.2)
    return out * (t / t[-1]) ** 2 * 0.35


def impact(n=int(1.4 * SR)):
    t = t_(n)
    sub = np.sin(2 * np.pi * (38 + 60 * np.exp(-t * 20)) * t) * np.exp(-t * 3.2)
    boom = lp(RNG.standard_normal(n), 250) * np.exp(-t * 5) * 0.6
    return np.tanh((sub + boom) * 1.4) * 0.8


def reverb_ir(seconds=1.6, damp=3.2):
    n = int(seconds * SR)
    t = t_(n)
    ir = RNG.standard_normal((n, 2)) * np.exp(-t * damp)[:, None]
    ir[:, 0] = lp(ir[:, 0], 6000); ir[:, 1] = lp(ir[:, 1], 6000)
    ir[: int(0.012 * SR)] = 0
    return ir / np.abs(ir).sum(axis=0).max() * 40


PROG = {
    "warm":   {"chords": [(57, 60, 64, 67), (53, 57, 60, 64), (48, 52, 55, 59), (55, 59, 62, 66)], "scale": [69, 72, 74, 76, 79, 81], "cut": 2400},
    "dark":   {"chords": [(57, 60, 64), (53, 57, 60), (50, 53, 57), (52, 56, 59)], "scale": [69, 71, 72, 76, 77, 81], "cut": 1500},
    "bright": {"chords": [(60, 64, 67, 71), (57, 60, 64, 67), (53, 57, 60, 64), (55, 59, 62, 65)], "scale": [72, 74, 76, 79, 81, 84], "cut": 3200},
}
HOOK = [0, 2, 3, 2, 4, 3, 2, 1]  # scale-degree motif, 8ths


def build(dur, bpm=120, cuts=(), style="warm"):
    cfg = PROG.get(style, PROG["warm"])
    n = int(dur * SR) + SR
    dry = np.zeros((n, 2))
    send = np.zeros((n, 2))  # reverb bus
    side = np.ones(n)
    beat = 60 / bpm
    step = beat / 4
    bar = beat * 4

    def put(buf, sig, t0, pan=0.0, g=1.0):
        i = int(t0 * SR)
        if i >= n or i < 0:
            return
        s = sig[: n - i] * g
        L, R = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        buf[i:i + len(s), 0] += s * L * 1.414
        buf[i:i + len(s), 1] += s * R * 1.414

    cut_steps = set()
    for c in cuts:
        cut_steps.add(int(round(c / step)))

    # drums
    k = 0
    t = 0.0
    while t < dur:
        pos = k % 16
        nearcut = any(0 < cs - k <= 4 for cs in cut_steps)
        if pos in (0, 7, 10) or (style == "bright" and pos == 8):
            put(dry, kick(), t, 0, 0.75)
            i = int(t * SR); L = int(0.2 * SR)
            seg = side[i:i + L]
            side[i:i + L] = np.minimum(seg, np.linspace(0.25, 1, len(seg)) ** 0.7)
        if pos in (4, 12):
            s = snare(); put(dry, s, t, 0, 0.8); put(send, s, t, 0, 0.35)
        if nearcut:  # snare/hat roll into the cut
            put(dry, snare()[: int(0.12 * SR)], t + step / 2, 0.1, 0.35)
        vel = 1.0 if pos % 4 == 0 else (0.55 if pos % 2 else 0.8)
        swing = step * 0.14 if pos % 2 else 0
        put(dry, hat(vel=vel, open_=(pos == 14)), t + swing, 0.35 if pos % 2 else -0.35, 1.0)
        if pos in (3, 11) and RNG.random() < 0.5:  # little 32nd roll
            put(dry, hat(vel=0.5), t + step / 2 + swing, 0.3, 1.0)
        t += step; k += 1

    # harmony + bass + hook
    t = 0.0; ci = 0
    while t < dur:
        ch = cfg["chords"][ci % 4]
        L = int(bar * SR)
        sweep = cfg["cut"] * (0.6 + 0.4 * np.sin(ci * 0.9))
        p = pad(ch, L, sweep) * 0.34
        put(dry, p, t, -0.8); put(dry, p, t + 0.017, 0.8); put(send, p, t, 0, 0.5)
        # 808 pattern: root on 1, & of 2, 3 (glide to next chord root at bar end)
        root = ch[0] - 24
        nxt = cfg["chords"][(ci + 1) % 4][0] - 24
        for j, (st, ln) in enumerate([(0, 1.4), (1.5, 0.5), (2, 1.0), (3, 0.95)]):
            g = nxt if j == 3 and nxt != root else None
            put(dry, bass808(root, int(ln * beat * SR), g), t + st * beat, 0, 0.38)
        # hook melody on 8ths, call/response every other bar
        sc = cfg["scale"]
        if ci % 2 == 0 or ci >= 2:
            for j, deg in enumerate(HOOK):
                if ci % 2 == 1 and j >= 4:
                    deg = HOOK[7 - j]
                m = sc[deg % len(sc)]
                ln = int(beat * 0.5 * SR)
                pl = pluck(m, ln) * 0.36
                at = t + j * beat * 0.5
                put(dry, pl, at, 0.55 if j % 2 else -0.55)
                put(send, pl, at, 0, 0.6)
                # ping-pong delay (dotted 8th)
                put(dry, pl * 0.35, at + beat * 0.75, 0.7)
                put(dry, pl * 0.18, at + beat * 1.5, -0.7)
        t += bar; ci += 1

    # risers, impacts, crashes at cuts
    for c in cuts:
        rl = min(1.2, c)
        if rl > 0.3:
            put(dry, riser(int(rl * SR)), c - rl, 0, 0.45)
        put(dry, impact(), c, 0, 0.45)
        put(send, crash(), c, 0, 0.5); put(dry, crash(), c, 0.1, 0.5)
    put(dry, impact(), 0.0, 0, 0.7)
    put(dry, crash(), 0.0, 0, 0.6)

    # sidechain the tonal bed (not the drums: applied to whole mix lightly) + reverb
    ir = reverb_ir()
    wet = np.stack([fftconvolve(send[:, 0], ir[:, 0])[:n], fftconvolve(send[:, 1], ir[:, 1])[:n]], axis=1)
    mix = dry * (0.55 + 0.45 * side[:, None]) + wet * 0.35
    # master: low cut, glue, limiter-ish
    mix[:, 0] = hp(mix[:, 0], 28); mix[:, 1] = hp(mix[:, 1], 28)
    mix = np.tanh(mix * 1.15) / np.tanh(1.15)
    mix = mix[: int(dur * SR)]
    fo = int(min(1.0, dur / 4) * SR)
    mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
    mix /= max(1e-9, np.abs(mix).max()) / 0.9
    return mix


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("out"); ap.add_argument("--dur", type=float, default=15); ap.add_argument("--bpm", type=float, default=120)
    ap.add_argument("--cuts", default=""); ap.add_argument("--style", default="warm")
    a = ap.parse_args()
    sf.write(a.out, build(a.dur, a.bpm, [float(c) for c in a.cuts.split(",") if c], a.style), SR)
    print("wrote", a.out)
