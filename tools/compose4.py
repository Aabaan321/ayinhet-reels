#!/usr/bin/env python3
"""compose4: compose3 + word-reveal captions with a violet pill on the spoken word, animated hook
headline with a strike on the accent word, per-beat voice speed, zoom-blur ease-in on every cut,
soft whoosh on every cut, UI taps, key clicks on the end card, music muffled until the reveal.

compose3: compose2 with the premium look (Sora sentence-case captions on a soft shade, no boxes or
strokes, per-beat "grey" grade for problem shots, vignette + grain, no white flashes).

Voiceover-driven Ayinhet reel: full-bleed footage, AI voiceover (Kokoro), procedural
soundtrack ducked under the voice, word-by-word burned-in captions, punch-in zooms and
whooshes on every cut.

Usage: python3 compose2.py spec.json out.mp4
spec = {
  "voice": "am_michael", "speed": 1.08, "style": "warm", "bpm": 118,
  "beats": [
    {"say": "Your cafe's website should make people hungry.", "src": "film.mp4", "start": 0.5,
     "rate": 1.0, "head": "Make people hungry", "accent": ["hungry"]},
    ...
  ],
  "end": {"say": "Comment WEBSITE and we'll send you prices.", "title": "Cafe websites from $499",
          "sub": "Comment WEBSITE", "foot": "ayinhet.com"}
}
"""
import json, math, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFilter, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import music  # noqa: E402

W, H, FPS, SR = 1080, 1920, 30, 24000
SAFE_L, SAFE_R, SAFE_T, SAFE_B = 90, 850, 230, 1440
VIOLET, LILAC, PEACH, WHITE = (139, 76, 255), (196, 160, 255), (255, 186, 150), (255, 255, 255)
FD = "/usr/share/fonts/opentype/inter/"
F = lambda n, s: ImageFont.truetype(FD + n, s)
SF = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "fonts")
S = lambda w, s: ImageFont.truetype(os.path.join(SF, f"Sora-{w}.ttf"), s)
F_CAP = S(700, 70)
F_HEAD, F_BIG, F_SUB, F_FOOT = S(800, 70), S(800, 92), S(600, 48), S(600, 36)
LAV = (194, 176, 255)
TTS_MODEL = "/home/claude/tts/kokoro-v1.0.onnx"
TTS_VOICES = "/home/claude/tts/voices-v1.0.bin"


def tts(text, voice, speed):
    from kokoro_onnx import Kokoro
    global _K
    try:
        _K
    except NameError:
        _K = Kokoro(TTS_MODEL, TTS_VOICES)
    say = text.replace("$499", "four ninety-nine").replace("WEBSITE", "website")
    s, sr = _K.create(say, voice=voice, speed=speed, lang="en-us")
    s = np.asarray(s, dtype=np.float32)
    thr = 0.02 * np.abs(s).max()
    idx = np.where(np.abs(s) > thr)[0]
    s = s[max(0, idx[0] - int(0.03 * sr)): idx[-1] + int(0.08 * sr)] if len(idx) else s
    return s, sr


def word_times(text, dur):
    words = text.split()
    w = np.array([max(2, len(re.sub(r"[^A-Za-z0-9$]", "", x))) + 1.5 for x in words], float)
    if re.search(r"\d", text):
        w = np.array([x * (2.2 if re.search(r"\d", wd) else 1) for x, wd in zip(w, words)])
    edges = np.concatenate([[0], np.cumsum(w) / w.sum() * dur])
    return [(words[i], edges[i], edges[i + 1]) for i in range(len(words))]


def chunks(wt, maxw=3):
    out, cur = [], []
    for item in wt:
        cur.append(item)
        if len(cur) >= maxw or item[0][-1] in ".,!?":
            out.append(cur); cur = []
    if cur:
        out.append(cur)
    return out


def draw_text_stroke(d, xy, txt, f, fill, stroke=8):
    d.text(xy, txt, font=f, fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0, 255))


def caption_img(group, active_i, accent, y=1290):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    words = [g[0] for g in group]
    f = F_CAP
    while d.textlength(" ".join(words), font=f) > (W - 2 * 120) and f.size > 50:
        f = S(700, f.size - 4)
    total = d.textlength(" ".join(words), font=f)
    x0 = W / 2 - total / 2
    xs, x = [], x0
    for i, wd in enumerate(words):
        xs.append(x); x += d.textlength(wd + " ", font=f)
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    for i in range(active_i + 1):
        sd.text((xs[i], y + 5), words[i], font=f, fill=(0, 0, 0, 210))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(10)))
    d = ImageDraw.Draw(im)
    for i in range(active_i + 1):
        wd = words[i]
        clean = re.sub(r"[^a-z0-9$]", "", wd.lower())
        if i == active_i:
            tw = d.textlength(wd, font=f)
            d.rounded_rectangle([xs[i] - 16, y - 6, xs[i] + tw + 16, y + f.size * 1.2], 22, fill=(107, 60, 255, 235))
            d.text((xs[i], y), wd, font=f, fill=WHITE + (255,))
        else:
            d.text((xs[i], y), wd, font=f, fill=(PEACH if clean in accent else WHITE) + (255,))
    return im


def head_anim(text, accent, k):
    """Hook headline: words rise in one by one, then a peach strike draws through the accent word."""
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    lines = text.split("|")
    y = SAFE_T + 20
    items, wi = [], 0
    for ln in lines:
        x = W / 2 - d.textlength(ln, font=F_HEAD) / 2
        for w in ln.split():
            items.append((x, y, w, wi)); x += d.textlength(w + " ", font=F_HEAD); wi += 1
        y += 88
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    vis = []
    for x, y, w, i in items:
        a = max(0.0, min(1.0, (k - 0.07 * i) / 0.16))
        if a > 0:
            dy = int((1 - ease_back(a)) * 30)
            vis.append((x, y + dy, w, a)); sd.text((x, y + dy + 5), w, font=F_HEAD, fill=(0, 0, 0, int(220 * a)))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    d = ImageDraw.Draw(im)
    for x, y, w, a in vis:
        clean = re.sub(r"[^a-z0-9$]", "", w.lower())
        d.text((x, y), w, font=F_HEAD, fill=(PEACH if clean in accent else WHITE) + (int(255 * a),))
        if clean in accent:
            p = max(0.0, min(1.0, (k - 1.0) / 0.25))
            if p > 0:
                tw = d.textlength(w, font=F_HEAD)
                d.rounded_rectangle([x - 8, y + 40, x - 8 + (tw + 16) * p, y + 50], 5, fill=(255, 90, 110, 255))
    return im


RED, GREEN = (255, 70, 100), (40, 220, 150)


def tag_img(tag):
    """BEFORE / AFTER pill (red / green) top-left, with a soft dark band behind it."""
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    band = Image.new("RGBA", (W, 520), (0, 0, 0, 0))
    bd = ImageDraw.Draw(band)
    for y in range(520):
        bd.line([(0, y), (W, y)], fill=(0, 0, 0, int(150 * (1 - y / 520) ** 1.4)))
    im.alpha_composite(band, (0, 120))
    d = ImageDraw.Draw(im)
    f = S(800, 64)
    col = GREEN if tag.upper().startswith("AFTER") else RED
    tw = d.textlength(tag.upper(), font=f)
    d.rounded_rectangle([SAFE_L - 6, 236, SAFE_L + tw + 54, 236 + 96], 48, fill=col + (255,))
    d.text((SAFE_L + 24, 246), tag.upper(), font=f, fill=(255, 255, 255, 255) if col == RED else (6, 30, 20, 255))
    return im


def head_img(text, accent, y0=None):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    lines = text.split("|")
    y = SAFE_T + 30 if y0 is None else y0
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    d = ImageDraw.Draw(im)
    pos = []
    for ln in lines:
        x = W / 2 - d.textlength(ln, font=F_HEAD) / 2
        pos.append((x, y, ln)); sd.text((x, y + 5), ln, font=F_HEAD, fill=(0, 0, 0, 220)); y += 86
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    d = ImageDraw.Draw(im)
    for x, y, ln in pos:
        for w in ln.split():
            tok = w + " "
            clean = re.sub(r"[^a-z0-9$]", "", w.lower())
            d.text((x, y), tok, font=F_HEAD, fill=(PEACH if clean in accent else WHITE) + (255,))
            x += d.textlength(tok, font=F_HEAD)
    return im


def end_frame(e):
    bg = Image.new("RGB", (W, H), (7, 4, 13))
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(g)
    gd.ellipse([-300, -200, 900, 900], fill=VIOLET + (130,)); gd.ellipse([400, 1100, 1400, 2100], fill=(90, 40, 200, 120))
    g = g.filter(ImageFilter.GaussianBlur(220)); bg.paste(g, (0, 0), g)
    im = bg.convert("RGBA"); d = ImageDraw.Draw(im)
    y = 560
    words, lines, cur = e["title"].split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=F_BIG) <= SAFE_R - SAFE_L:
            cur = t
        else:
            lines.append(cur); cur = w
    lines.append(cur)
    for ln in lines:
        d.text((SAFE_L, y), ln, font=F_BIG, fill=WHITE + (255,)); y += 108
    y += 50
    sub = e.get("sub", "Comment WEBSITE")
    tw = d.textlength(sub, font=F_SUB) + 80
    d.rounded_rectangle([SAFE_L, y, SAFE_L + tw, y + 100], 50, fill=VIOLET + (255,))
    d.text((SAFE_L + 40, y + 22), sub, font=F_SUB, fill=WHITE + (255,))
    y += 160
    if e.get("foot"):
        d.text((SAFE_L, y), e["foot"], font=F_FOOT, fill=PEACH + (255,))
    return im


def ease_back(x):
    x = max(0.0, min(1.0, x)); c1 = 1.70158; c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2


def end_anim(e, k):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # 1) offer headline pops in word by word
    words = e["title"].split()
    f = F_BIG
    lines, cur = [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= SAFE_R - SAFE_L:
            cur = t
        else:
            lines.append(cur); cur = w
    lines.append(cur)
    y = 360; wi = 0
    for ln in lines:
        x = SAFE_L
        for w in ln.split():
            a = max(0.0, min(1.0, (k - 0.06 * wi) / 0.18))
            if a > 0:
                dy = int((1 - ease_back(a)) * 40)
                d.text((x, y + dy), w + " ", font=f, fill=WHITE + (int(255 * a),), )
            x += d.textlength(w + " ", font=f); wi += 1
        y += 108
    # 2a) follow mode: profile chip + Follow button that gets tapped
    if e.get("mode") == "follow":
        a = ease_back(max(0.0, min(1.0, (k - 0.35) / 0.35)))
        by = int(1000 + (1 - a) * 220)
        if a > 0:
            al = int(255 * min(1, a))
            d.rounded_rectangle([SAFE_L, by, SAFE_R + 60, by + 150], 40, fill=(18, 10, 34, int(235 * min(1, a))), outline=LILAC + (al,), width=3)
            d.ellipse([SAFE_L + 30, by + 30, SAFE_L + 120, by + 120], fill=VIOLET + (al,))
            d.text((SAFE_L + 52, by + 44), "A", font=F("InterDisplay-ExtraBold.otf", 56), fill=WHITE + (al,))
            d.text((SAFE_L + 145, by + 38), "ayinhet", font=F("InterDisplay-ExtraBold.otf", 46), fill=WHITE + (al,))
            d.text((SAFE_L + 145, by + 92), e.get("chip", "Part 2 tomorrow"), font=F_FOOT, fill=PEACH + (al,))
            tapped = k > 1.05
            press = 0.92 if 0.95 < k < 1.05 else 1.0
            bw, bh = int(250 * press), int(84 * press)
            bx1 = SAFE_R + 30 - bw; by1 = by + 75 - bh // 2
            d.rounded_rectangle([bx1, by1, bx1 + bw, by1 + bh], 20,
                                fill=((60, 44, 90) if tapped else VIOLET) + (al,))
            lab = "Following" if tapped else "Follow"
            fnt = F("InterDisplay-ExtraBold.otf", 40)
            d.text((bx1 + (bw - d.textlength(lab, font=fnt)) / 2, by1 + 18), lab, font=fnt, fill=WHITE + (al,))
            if 0.9 < k < 1.5:  # tap ripple
                rr_ = int((k - 0.9) * 260); ra = int(200 * (1 - (k - 0.9) / 0.6))
                cx, cy = bx1 + bw // 2, by1 + bh // 2
                d.ellipse([cx - rr_, cy - rr_, cx + rr_, cy + rr_], outline=LILAC + (max(0, ra),), width=6)
        fa = max(0.0, min(1.0, (k - 0.9) / 0.3))
        if fa > 0:
            d.text((SAFE_L, 1220), e.get("foot", "ayinhet.com"), font=F_FOOT, fill=PEACH + (int(255 * fa),))
        return im
    # 2) comment box slides up, the keyword types in, send button pulses
    KW = e.get("typed", "WEBSITE")
    a = ease_back(max(0.0, min(1.0, (k - 0.35) / 0.35)))
    by = int(1010 + (1 - a) * 220)
    if a > 0:
        d.rounded_rectangle([SAFE_L, by, SAFE_R + 60, by + 130], 65, fill=(18, 10, 34, int(235 * min(1, a))), outline=LILAC + (255,), width=4)
        d.text((SAFE_L + 44, by + 34), "Add a comment…" if k < 0.75 else "", font=F_SUB, fill=(200, 190, 225, 200))
        typed = KW[: max(0, int((k - 0.75) / 0.07))]
        if typed:
            d.text((SAFE_L + 44, by + 30), typed, font=S(800, 64), fill=WHITE + (255,))
        if int(k * 3) % 2 == 0 and k > 0.7:
            tw = d.textlength(typed, font=S(800, 64)) if typed else 0
            d.rectangle([SAFE_L + 50 + tw, by + 38, SAFE_L + 56 + tw, by + 98], fill=LILAC + (255,))
        pulse = 1 + 0.08 * math.sin(k * 9) if typed == KW else 1
        r = int(46 * pulse); cx, cy = SAFE_R + 4, by + 65
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=VIOLET + (255,))
        d.polygon([(cx - 16, cy - 20), (cx + 22, cy), (cx - 16, cy + 20), (cx - 8, cy)], fill=WHITE + (255,))
    # 3) footer
    fa = max(0.0, min(1.0, (k - 0.9) / 0.3))
    if fa > 0:
        d.text((SAFE_L, 1220), e.get("foot", "ayinhet.com"), font=F_FOOT, fill=PEACH + (int(255 * fa),))
    return im


def main(spec, out):
    tmp = tempfile.mkdtemp()
    voice, speed = spec.get("voice", "am_michael"), spec.get("speed", 1.08)
    beats = list(spec["beats"])
    end = spec.get("end")
    # 1) voice per beat -> durations
    clips, t = [], 0.0
    for b in beats + ([end] if end else []):
        s, sr = tts(b.get("speak", b["say"]), voice, b.get("speed", speed))
        gap = b.get("gap", 0.12)
        dur = len(s) / sr + gap
        clips.append((s, sr, t, dur))
        b["_t0"], b["_dur"] = t, dur
        t += dur
    if end:
        end["_dur"] += 0.6
        t += 0.6
    total = t
    vo = np.zeros(int(total * SR) + SR, np.float32)
    for s, sr, t0, _ in clips:
        i = int(t0 * SR); vo[i:i + len(s)] += s
    vo = vo[: int(total * SR)]
    sf.write(os.path.join(tmp, "vo.wav"), vo, SR)

    # 2) footage segments, full-bleed cover crop
    parts = []
    srcpos = {}
    for b in beats:
        st = b.get("start", "cont")
        if st == "cont":
            st = srcpos.get(b["src"], 0.0)
        b["start"] = st
        if "end" in b:
            b["rate"] = max(0.6, min(2.2, (b["end"] - st) / b["_dur"]))
        srcpos[b["src"]] = st + b["_dur"] * b.get("rate", 1.0)
    # never run past the end of a source (avoids black frames)
    for src, pos in srcpos.items():
        if src.lower().endswith((".png", ".jpg", ".jpeg", ".webp")):
            continue
        L = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src],
                                 capture_output=True, text=True).stdout.strip() or 0)
        if L and pos > L - 0.05:
            k = (L - 0.05) / pos
            for b in beats:
                if b["src"] == src:
                    b["start"] *= k; b["rate"] = b.get("rate", 1.0) * k
    for i, b in enumerate(beats):
        p = os.path.join(tmp, f"s{i}.mp4")
        rate = b.get("rate", 1.0)
        src_len = b["_dur"] * rate
        if b["src"].lower().endswith((".png", ".jpg", ".jpeg", ".webp")):
            inp = f"-loop 1 -t {b['_dur']:.3f} -i '{b['src']}'"; sp = ""
        else:
            inp = f"-ss {b.get('start', 0)} -t {src_len:.3f} -i '{b['src']}'"; sp = f",setpts=PTS/{rate}" if rate != 1 else ""
        gr = ",hue=s=0.05,eq=brightness=-0.2:contrast=0.82,colorbalance=bs=0.06:bm=0.04" if b.get("grey") else ",eq=saturation=1.12:contrast=1.06:gamma=0.97,colorbalance=rh=0.03:bs=0.02"
        vf = f"scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H}{sp}{gr},tpad=stop_mode=clone:stop_duration=2,fps={FPS},format=yuv420p"
        subprocess.run(f"ffmpeg -loglevel error -y {inp} -vf \"{vf}\" -t {b['_dur']:.3f} -an -c:v libx264 -preset veryfast -crf 14 {p}",
                       shell=True, check=True)
        parts.append(p)
    if end:
        lastp = parts[-1]
        p = os.path.join(tmp, "end.mp4")
        subprocess.run(f"ffmpeg -loglevel error -y -sseof -0.05 -i {lastp} -frames:v 1 {tmp}/last.png", shell=True, check=True)
        from PIL import ImageFilter, ImageStat
        bg = Image.open(f"{tmp}/last.png").convert("RGB").filter(ImageFilter.GaussianBlur(9))
        lum = ImageStat.Stat(bg.convert("L")).mean[0] / 255
        k = min(0.85, 0.20 / max(lum, 0.01))          # same darkness whatever the footage
        bg = Image.eval(bg, lambda v: int(v * k))
        tint = Image.new("RGB", bg.size, (34, 14, 70))
        bg = Image.blend(bg, tint, 0.28)
        bg.save(f"{tmp}/endbg.png")
        subprocess.run(f"ffmpeg -loglevel error -y -loop 1 -t {end['_dur']:.3f} -i {tmp}/endbg.png "
                       f"-vf \"scale=1200:-1,zoompan=z='1+0.0015*on':d=1:s={W}x{H}:fps={FPS},format=yuv420p\" "
                       f"-t {end['_dur']:.3f} -c:v libx264 -preset veryfast -crf 14 {p}", shell=True, check=True)
        parts.append(p)
    lst = os.path.join(tmp, "list.txt"); open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
    base = os.path.join(tmp, "base.mp4")
    subprocess.run(f"ffmpeg -loglevel error -y -f concat -safe 0 -i {lst} -c copy {base}", shell=True, check=True)

    # 3) captions + zoom, frame by frame
    cap_events = []
    for b in beats:
        acc = set(a.lower() for a in b.get("accent", []))
        for grp in chunks(word_times(b["say"], b["_dur"] - b.get("gap", 0.12))):
            g0, g1 = grp[0][1], grp[-1][2]
            for j, (wd, w0, w1) in enumerate(grp):
                cap_events.append((b["_t0"] + w0, b["_t0"] + (w1 if j < len(grp) - 1 else max(w1, g1 + 0.05)), grp, j, acc, b.get("cap_y", 1290)))
    cap_cache = {}
    heads = [(b["_t0"], b["_t0"] + b["_dur"], tag_img(b["tag"])) for b in beats if b.get("tag")]
    heads += [(b["_t0"], b["_t0"] + b["_dur"], head_img(b["head"], set(a.lower() for a in b.get("accent", [])), 360 if b.get("tag") else None)) for b in beats if b.get("head")]
    flashes = [b["_t0"] for b in beats if b.get("flash")]
    starts = [b["_t0"] for b in beats] + ([end["_t0"]] if end else [])
    # premium look overlays: vignette + soft shade behind captions and headline, fine grain
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    vig = np.clip(((xx - W / 2) / (W * 0.62)) ** 2 + ((yy - H / 2) / (H * 0.62)) ** 2, 0, 1) ** 1.6 * 120
    bot = np.clip((yy - 1080) / 700, 0, 1) ** 1.3 * 150
    top = np.clip((620 - yy) / 520, 0, 1) ** 1.5 * 110
    a = np.clip(vig + bot + top, 0, 200).astype(np.uint8)
    LOOK = Image.fromarray(np.dstack([np.full((H, W), 6, np.uint8), np.full((H, W), 3, np.uint8), np.full((H, W), 14, np.uint8), a]), "RGBA")
    rng_g = np.random.default_rng(3)
    GRAIN = [Image.fromarray(np.dstack([np.full((H // 2, W // 2), v, np.uint8) for v in (255, 255, 255)] + [(rng_g.random((H // 2, W // 2)) * 14).astype(np.uint8)]), "RGBA").resize((W, H), Image.NEAREST) for _ in range(4)]
    dec = subprocess.Popen(f"ffmpeg -loglevel error -i {base} -f rawvideo -pix_fmt rgb24 -", shell=True, stdout=subprocess.PIPE)
    vid = os.path.join(tmp, "v.mp4")
    enc = subprocess.Popen(f"ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset slow -crf 15 -maxrate 14M -bufsize 28M -profile:v high -level 4.2 -g 60 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 {vid}",
                           shell=True, stdin=subprocess.PIPE)
    n = 0
    while True:
        raw = dec.stdout.read(W * H * 3)
        if len(raw) < W * H * 3:
            break
        tt = n / FPS
        fr = Image.frombytes("RGB", (W, H), raw)
        seg_start = max([s for s in starts if s <= tt] or [0])
        in_end = end and tt >= end["_t0"]
        if not in_end:
            # punch-in: quick 4% pop at the cut, then a slow push
            k = tt - seg_start
            e_ = max(0.0, 1 - k / 0.35) ** 3
            z = 1.0 + 0.09 * e_ + 0.014 * k
            if seg_start in flashes:
                z += 0.12 * max(0.0, 1 - k / 0.4) ** 3
            if z > 1.001:
                cw, ch = int(W / z), int(H / z)
                fr = fr.crop(((W - cw) // 2, (H - ch) // 2, (W - cw) // 2 + cw, (H - ch) // 2 + ch)).resize((W, H), Image.BILINEAR)
            if seg_start > 0 and e_ > 0.05:
                fr = fr.filter(ImageFilter.GaussianBlur(9 * e_))
        fr = fr.convert("RGBA")
        if not in_end:
            fr.alpha_composite(LOOK)
            for b_ in beats:
                if b_.get("head") and b_["_t0"] <= tt < b_["_t0"] + b_["_dur"]:
                    fr.alpha_composite(head_anim(b_["head"], set(a.lower() for a in b_.get("accent", [])), tt - b_["_t0"]))
            for c0, c1, grp, j, acc, cy in cap_events:
                if c0 <= tt < c1:
                    key = (id(grp), j)
                    if key not in cap_cache:
                        cap_cache[key] = caption_img(grp, j, acc, cy)
                    fr.alpha_composite(cap_cache[key])
                    break
        if in_end:
            fr.alpha_composite(end_anim(end, tt - end["_t0"]))
        fr.alpha_composite(GRAIN[n % 4])
        for fl in flashes:
            dk = tt - fl
            if -0.07 <= dk < 0.22:
                a = 1.0 if dk < 0.035 else max(0.0, 1 - (dk - 0.035) / 0.185)
                if dk < 0:
                    a = 0.55 + (dk + 0.07) / 0.07 * 0.45
                pass
        enc.stdin.write(fr.convert("RGB").tobytes())
        n += 1
    enc.stdin.close(); enc.wait(); dec.wait()

    # 4) soundtrack ducked under the voice
    mpath = os.path.join(tmp, "music.wav")
    import soundfile as _sf
    mus = music.build(total + 0.2, spec.get("bpm", 118), [s for s in starts[1:]], spec.get("style", "warm"))
    if flashes:
        from scipy.signal import butter as _bt, sosfilt as _sos
        turn = int(flashes[0] * music.SR)
        lp = _sos(_bt(4, 700 / (music.SR / 2), "low", output="sos"), mus, axis=0) * 0.8
        xf = int(0.12 * music.SR)
        ramp = np.clip((np.arange(len(mus)) - (turn - xf)) / xf, 0, 1)[:, None] if mus.ndim == 2 else np.clip((np.arange(len(mus)) - (turn - xf)) / xf, 0, 1)
        mus = lp * (1 - ramp) + mus * ramp
        dip = np.ones(len(mus)); a0 = max(0, turn - int(0.3 * music.SR))
        dip[a0:turn] = np.linspace(1, 0.15, turn - a0)
        mus = mus * (dip[:, None] if mus.ndim == 2 else dip)
    _sf.write(mpath, mus, music.SR)
    sfx = np.zeros(int((total + 0.3) * music.SR), np.float32)
    rng = np.random.default_rng(7)
    for fl in flashes:
        n = int(0.45 * music.SR); i0 = max(0, int((fl - 0.4) * music.SR))
        tt_ = np.linspace(0, 1, n)
        noise = rng.standard_normal(n).astype(np.float32)
        # rising band-passed noise (whoosh) into the cut, then a low boom
        from scipy.signal import butter, sosfilt
        w = np.zeros(n, np.float32)
        for j in range(6):
            a, b = int(j * n / 6), int((j + 1) * n / 6)
            fc = 300 + 5000 * (j / 5) ** 2
            seg = sosfilt(butter(2, [fc * 0.6 / (music.SR / 2), min(0.95, fc * 1.6 / (music.SR / 2))], "band", output="sos"), noise)
            w[a:b] = seg[a:b]
        w *= (tt_ ** 2.2) * 0.9
        sfx[i0:i0 + n] += w[: len(sfx) - i0]
        k0 = int(fl * music.SR); m = int(0.5 * music.SR); tb = np.arange(m) / music.SR
        boom = np.sin(2 * np.pi * (55 + 90 * np.exp(-tb * 30)) * tb) * np.exp(-tb * 7) * 0.9
        crack = rng.standard_normal(m) * np.exp(-tb * 60) * 0.5
        sfx[k0:k0 + m] += (boom + crack)[: len(sfx) - k0].astype(np.float32)
    def _whoosh(t, g):
        from scipy.signal import butter, sosfilt
        n_ = int(0.38 * music.SR); i_ = max(0, int((t - 0.3) * music.SR))
        nz = rng.standard_normal(n_).astype(np.float32); w_ = np.zeros(n_, np.float32)
        for j in range(6):
            a, b2 = int(j * n_ / 6), int((j + 1) * n_ / 6); fc = 400 + 4000 * (j / 5) ** 2
            w_[a:b2] = sosfilt(butter(2, [fc * 0.6 / (music.SR / 2), min(0.95, fc * 1.6 / (music.SR / 2))], "band", output="sos"), nz)[a:b2]
        env = np.concatenate([np.linspace(0, 1, int(n_ * 0.8)) ** 2, np.linspace(1, 0, n_ - int(n_ * 0.8))])
        sfx[i_:i_ + n_] += (w_ * env * g)[: max(0, len(sfx) - i_)]
    def _tap(t, g=0.5):
        i_ = int(t * music.SR); m_ = int(0.05 * music.SR); tb_ = np.arange(m_) / music.SR
        c_ = (np.sin(2 * np.pi * 2200 * tb_) * 0.6 + rng.standard_normal(m_) * 0.4) * np.exp(-tb_ * 160)
        sfx[i_:i_ + m_] += (c_ * g).astype(np.float32)[: max(0, len(sfx) - i_)]
    if spec.get("open_hit", True):
        m_ = int(0.6 * music.SR); tb_ = np.arange(m_) / music.SR
        sfx[:m_] += (np.sin(2 * np.pi * (50 + 80 * np.exp(-tb_ * 25)) * tb_) * np.exp(-tb_ * 6) * 0.7).astype(np.float32)
    for st_ in starts[1:]:
        if st_ not in flashes:
            _whoosh(st_, 0.32)
    for b_ in beats:
        for tp in b_.get("taps", []):
            _tap(b_["_t0"] + tp, 0.55)
    if end:
        _whoosh(end["_t0"], 0.5)
        kw_ = end.get("typed", "WEBSITE")
        for i_ in range(len(kw_)):
            _tap(end["_t0"] + 0.75 + 0.07 * (i_ + 1), 0.3)
        _tap(end["_t0"] + 0.75 + 0.07 * len(kw_) + 0.35, 0.6)
    spath = os.path.join(tmp, "sfx.wav")
    _sf.write(spath, np.clip(sfx, -1, 1), music.SR)
    audio = os.path.join(tmp, "mix.m4a")
    fc = ("[1:a]aresample=44100,volume=1.9,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,asplit=2[v][vsc];"
          "[0:a]volume=0.55[m];[m][vsc]sidechaincompress=threshold=0.02:ratio=8:attack=10:release=250[md];"
          "[2:a]volume=0.8[sx];[md][v][sx]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-14:TP=-1.2:LRA=9,aresample=44100[out]")
    subprocess.run(f"ffmpeg -loglevel error -y -i {mpath} -i {os.path.join(tmp, 'vo.wav')} -i {spath} -filter_complex \"{fc}\" -map \"[out]\" -t {total:.3f} -c:a aac -b:a 256k -ar 48000 {audio}",
                   shell=True, check=True)
    subprocess.run(f"ffmpeg -loglevel error -y -i {vid} -i {audio} -c:v copy -c:a copy -shortest -movflags +faststart '{out}'", shell=True, check=True)
    print(f"done {out} {total:.1f}s")


if __name__ == "__main__":
    main(json.load(open(sys.argv[1])), sys.argv[2])
