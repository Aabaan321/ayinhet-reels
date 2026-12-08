#!/usr/bin/env python3
"""Render an Ayinhet-branded faceless text reel (1080x1920, H.264 + AAC).

Usage: python3 render_reel.py spec.json out.mp4

spec.json:
{
  "cards": [
    {"text": "STOP ADDING PAGES.", "sub": "Add one button instead.", "t": 2.4, "kind": "hook"},
    {"text": "Visitors don't read five pages.", "t": 2.2},
    {"text": "Book a free call", "label": "AFTER", "t": 2.4},
    {"text": "1. Replies in seconds", "t": 2.0}
  ],
  "cta": {"text": "Follow for one website fix a day", "t": 2.6}
}
kinds: hook (big), normal (default), label cards show a small pill above the text.
All text stays inside the Instagram safe zone (x 90-850, y 230-1440).
"""
import json, math, subprocess, sys, os, tempfile
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, FPS = 1080, 1920, 30
SAFE_L, SAFE_R, SAFE_T, SAFE_B = 90, 850, 230, 1440
BG = (7, 4, 13)
VIOLET = (139, 76, 255)
LILAC = (196, 160, 255)
PEACH = (255, 186, 150)
WHITE = (246, 242, 255)
FONT_DIR = "/usr/share/fonts/opentype/inter/"


def font(name, size):
    for n in (name, "Inter-Bold.otf"):
        p = os.path.join(FONT_DIR, n)
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


F_HOOK = font("InterDisplay-ExtraBold.otf", 118)
F_MAIN = font("InterDisplay-Bold.otf", 92)
F_SUB = font("Inter-Medium.otf", 50)
F_LABEL = font("Inter-Bold.otf", 34)
F_HANDLE = font("Inter-SemiBold.otf", 34)


def wrap(draw, text, f, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=f) <= maxw:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def glow(size, color, radius, alpha):
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    c = size // 2
    d.ellipse([c - radius, c - radius, c + radius, c + radius], fill=color + (alpha,))
    return im.filter(ImageFilter.GaussianBlur(radius * 0.55))


def ring(size):
    """Glowing violet glass ring, nodding to the Ayinhet logo."""
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    c, r = size // 2, int(size * 0.33)
    for w, col, a in ((46, VIOLET, 90), (18, LILAC, 150), (5, WHITE, 200)):
        d.ellipse([c - r, c - r, c + r, c + r], outline=col + (a,), width=w)
    blurred = im.filter(ImageFilter.GaussianBlur(14))
    blurred.alpha_composite(im.filter(ImageFilter.GaussianBlur(2)))
    # peach highlight arc
    hl = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(hl).arc([c - r, c - r, c + r, c + r], 200, 250, fill=PEACH + (220,), width=10)
    blurred.alpha_composite(hl.filter(ImageFilter.GaussianBlur(5)))
    return blurred


def card_layer(card):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    kind = card.get("kind", "normal")
    f = F_HOOK if kind == "hook" else F_MAIN
    maxw = SAFE_R - SAFE_L
    lines = wrap(d, card["text"], f, maxw)
    while len(lines) > 4 and f.size > 60:
        f = font("InterDisplay-Bold.otf", f.size - 8)
        lines = wrap(d, card["text"], f, maxw)
    lh = int(f.size * 1.12)
    sub_lines = wrap(d, card.get("sub", ""), F_SUB, maxw) if card.get("sub") else []
    sh = int(F_SUB.size * 1.3)
    label_h = 74 if card.get("label") else 0
    block = label_h + lh * len(lines) + (30 + sh * len(sub_lines) if sub_lines else 0)
    y = int((SAFE_T + SAFE_B) / 2 - block / 2) - 40
    x = SAFE_L
    if card.get("label"):
        lab = card["label"].upper()
        lw = d.textlength(lab, font=F_LABEL) + 44
        col = PEACH if lab in ("AFTER", "DO THIS", "YES") else LILAC
        d.rounded_rectangle([x, y, x + lw, y + 54], radius=27, outline=col + (255,), width=3)
        d.text((x + 22, y + 8), lab, font=F_LABEL, fill=col + (255,))
        y += label_h
    accent = card.get("accent", "").lower()
    for ln in lines:
        cx = x
        for i, word in enumerate(ln.split()):
            token = word + (" " if i < len(ln.split()) - 1 else "")
            clean = word.lower().strip('.,!?":')
            colr = LILAC if accent and clean in accent.split() else WHITE
            d.text((cx, y), token, font=f, fill=colr + (255,))
            cx += d.textlength(token, font=f)
        y += lh
    if sub_lines:
        y += 30
        for ln in sub_lines:
            d.text((x, y), ln, font=F_SUB, fill=PEACH + (255,))
            y += sh
    return im


def ease(t):
    t = max(0.0, min(1.0, t))
    return 1 - (1 - t) ** 3


def render(spec, out):
    cards = list(spec["cards"])
    if spec.get("cta"):
        c = dict(spec["cta"])
        c.setdefault("sub", "@ayinhet")
        c.setdefault("kind", "normal")
        cards.append(c)
    layers = [card_layer(c) for c in cards]
    starts, t = [], 0.0
    for c in cards:
        starts.append(t)
        t += float(c.get("t", 2.2))
    total = t + 0.4
    nframes = int(total * FPS)

    g1 = glow(1400, VIOLET, 420, 150)
    g2 = glow(1100, (90, 40, 200), 330, 120)
    g3 = glow(700, PEACH, 160, 45)
    rg = ring(900)
    handle = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(handle).text((SAFE_L, SAFE_B - 50), "AYINHET  ·  ayinhet.com", font=F_HANDLE, fill=LILAC + (150,))

    tmp = tempfile.mkdtemp()
    audio = os.path.join(tmp, "pad.m4a")
    dur = f"{total:.2f}"
    subprocess.run([
        "ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i",
        f"aevalsrc='0.20*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*0.25*t))+0.12*sin(2*PI*164.8*t)+0.10*sin(2*PI*220*t)*(0.5+0.5*sin(2*PI*0.5*t))+0.05*sin(2*PI*329.6*t)':s=44100:d={dur}",
        "-af", f"lowpass=f=1200,afade=t=in:d=0.8,afade=t=out:st={max(0.0, total - 1.2):.2f}:d=1.2,volume=0.55",
        "-c:a", "aac", "-b:a", "128k", audio], check=True)

    video = os.path.join(tmp, "v.mp4")
    p = subprocess.Popen([
        "ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
        "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast",
        "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", video], stdin=subprocess.PIPE)
    base = Image.new("RGBA", (W, H), BG + (255,))
    for n in range(nframes):
        tt = n / FPS
        fr = base.copy()
        fr.alpha_composite(g1, (int(-300 + 120 * math.sin(tt * 0.35)), int(-200 + 160 * math.cos(tt * 0.28))))
        fr.alpha_composite(g2, (int(380 + 90 * math.cos(tt * 0.4)), int(1050 + 120 * math.sin(tt * 0.31))))
        fr.alpha_composite(g3, (int(620 + 60 * math.sin(tt * 0.5)), int(260 + 40 * math.cos(tt * 0.45))))
        r = rg.rotate(tt * 12, resample=Image.BILINEAR)
        fr.alpha_composite(r, (int(420 + 20 * math.sin(tt * 0.6)), int(-180 + 25 * math.cos(tt * 0.5))))
        # progress bar
        d = ImageDraw.Draw(fr)
        prog = min(1.0, tt / total)
        d.rounded_rectangle([SAFE_L, SAFE_T - 40, SAFE_R, SAFE_T - 34], radius=3, fill=(255, 255, 255, 40))
        d.rounded_rectangle([SAFE_L, SAFE_T - 40, SAFE_L + int((SAFE_R - SAFE_L) * prog), SAFE_T - 34], radius=3, fill=LILAC + (230,))
        fr.alpha_composite(handle)
        for i, lay in enumerate(layers):
            s = starts[i]
            e = starts[i + 1] if i + 1 < len(starts) else total + 1
            if tt < s or tt >= e:
                continue
            a_in = 1.0 if i == 0 and tt < 0.05 else ease((tt - s) / 0.28)
            a_out = 1.0 if i == len(layers) - 1 else ease((e - tt) / 0.18)
            a = min(a_in, a_out)
            dy = int((1 - a_in) * 50)
            if a >= 0.999:
                fr.alpha_composite(lay, (0, dy))
            else:
                l2 = lay.copy()
                l2.putalpha(l2.getchannel("A").point(lambda v, a=a: int(v * a)))
                fr.alpha_composite(l2, (0, dy))
        p.stdin.write(fr.convert("RGB").tobytes())
    p.stdin.close()
    p.wait()
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", video, "-i", audio, "-c:v", "copy",
                    "-c:a", "copy", "-shortest", "-movflags", "+faststart", out], check=True)
    return total


if __name__ == "__main__":
    spec = json.load(open(sys.argv[1]))
    secs = render(spec, sys.argv[2])
    print(f"rendered {sys.argv[2]} ({secs:.1f}s)")
