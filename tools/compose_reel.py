#!/usr/bin/env python3
"""Compose an Ayinhet reel from real footage + branded text cards.

Usage: python3 compose_reel.py spec.json out.mp4

spec = {
  "segments": [
    {"src": "film.mp4", "start": 0, "dur": 3, "mode": "full"},            # full-bleed, cover crop
    {"src": "screen.webm", "start": 6, "dur": 8, "mode": "phone",
     "crop": [432, 768, 0, 0]}                                              # site recording in a phone frame
  ],
  "cards": [
    {"t0": 0, "t1": 3, "text": "Your cafe's website should make people hungry.", "accent": "hungry", "pos": "center"},
    {"t0": 3, "t1": 6, "text": "Scroll. The coffee pours.", "pos": "top"}
  ],
  "end": {"dur": 3, "title": "Cafe websites from $499", "sub": "Comment WEBSITE", "foot": "ayinhet.com"}
}
Text stays inside the Instagram safe zone (x 90-850, y 230-1440).
"""
import json, os, subprocess, sys, tempfile, math
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, FPS = 1080, 1920, 30
SAFE_L, SAFE_R, SAFE_T, SAFE_B = 90, 850, 230, 1440
VIOLET, LILAC, PEACH, WHITE = (139, 76, 255), (196, 160, 255), (255, 186, 150), (246, 242, 255)
FD = "/usr/share/fonts/opentype/inter/"
F = lambda n, s: ImageFont.truetype(FD + n, s)
F_BIG, F_MID, F_SUB, F_FOOT = F("InterDisplay-ExtraBold.otf", 96), F("InterDisplay-Bold.otf", 74), F("Inter-SemiBold.otf", 50), F("Inter-SemiBold.otf", 38)
PHONE = (190, 440, 700, 1244)  # x, y, w, h of the screen inside the phone frame


def wrap(d, text, f, maxw):
    out, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= maxw:
            cur = t
        else:
            out.append(cur); cur = w
    if cur:
        out.append(cur)
    return out


def background():
    bg = Image.new("RGB", (W, H), (7, 4, 13))
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(g)
    d.ellipse([-300, -200, 900, 900], fill=VIOLET + (120,))
    d.ellipse([400, 1100, 1400, 2100], fill=(90, 40, 200, 110))
    g = g.filter(ImageFilter.GaussianBlur(220))
    bg.paste(g, (0, 0), g)
    return bg


def phone_frame():
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    x, y, w, h = PHONE
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(glow).rounded_rectangle([x - 26, y - 26, x + w + 26, y + h + 26], 70, fill=VIOLET + (150,))
    im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(40)))
    hole = Image.new("L", (W, H), 255)
    ImageDraw.Draw(hole).rounded_rectangle([x, y, x + w, y + h], 50, fill=0)
    im.putalpha(Image.composite(im.getchannel("A"), Image.new("L", (W, H), 0), hole))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([x - 14, y - 14, x + w + 14, y + h + 14], 62, outline=(40, 30, 60, 255), width=14)
    d.rounded_rectangle([x - 16, y - 16, x + w + 16, y + h + 16], 64, outline=LILAC + (140,), width=2)
    return im


def mask():
    m = Image.new("L", (PHONE[2], PHONE[3]), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, PHONE[2] - 1, PHONE[3] - 1], 50, fill=255)
    return m


def card_img(c):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    pos = c.get("pos", "top")
    f = F_BIG if pos == "center" else F_MID
    lines = wrap(d, c["text"], f, SAFE_R - SAFE_L)
    lh = int(f.size * 1.1)
    sub = wrap(d, c.get("sub", ""), F_SUB, SAFE_R - SAFE_L) if c.get("sub") else []
    block = lh * len(lines) + (24 + 62 * len(sub) if sub else 0)
    if pos == "center":
        y = int((SAFE_T + SAFE_B) / 2 - block / 2)
        scrim = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(scrim).rectangle([0, y - 120, W, y + block + 120], fill=(5, 2, 12, 150))
        im.alpha_composite(scrim.filter(ImageFilter.GaussianBlur(60)))
    else:
        y = SAFE_T - 10
    acc = set(w.strip(".,!?'\"$") for w in c.get("accent", "").lower().split())
    for ln in lines:
        x = SAFE_L
        words = ln.split()
        for i, w in enumerate(words):
            tok = w + (" " if i < len(words) - 1 else "")
            col = LILAC if w.lower().strip(".,!?'\"$") in acc else WHITE
            d.text((x + 3, y + 4), tok, font=f, fill=(0, 0, 0, 160))
            d.text((x, y), tok, font=f, fill=col + (255,))
            x += d.textlength(tok, font=f)
        y += lh
    if sub:
        y += 24
        for ln in sub:
            d.text((SAFE_L, y), ln, font=F_SUB, fill=PEACH + (255,))
            y += 62
    return im


def end_img(e, bg):
    im = bg.copy().convert("RGBA")
    d = ImageDraw.Draw(im)
    y = 620
    for ln in wrap(d, e["title"], F_BIG, SAFE_R - SAFE_L):
        d.text((SAFE_L, y), ln, font=F_BIG, fill=WHITE + (255,)); y += 106
    y += 50
    sub = e.get("sub", "Comment WEBSITE")
    tw = d.textlength(sub, font=F_SUB) + 80
    d.rounded_rectangle([SAFE_L, y, SAFE_L + tw, y + 96], 48, outline=LILAC + (255,), width=4, fill=(40, 20, 80, 255))
    d.text((SAFE_L + 40, y + 20), sub, font=F_SUB, fill=WHITE + (255,))
    y += 150
    if e.get("foot"):
        d.text((SAFE_L, y), e["foot"], font=F_FOOT, fill=PEACH + (255,))
    return im.convert("RGB")


def main(spec, out):
    tmp = tempfile.mkdtemp()
    bg = background()
    bg_path = os.path.join(tmp, "bg.png"); bg.save(bg_path)
    frame = phone_frame(); fr_path = os.path.join(tmp, "frame.png"); frame.save(fr_path)
    mk = mask(); mk_path = os.path.join(tmp, "mask.png"); mk.save(mk_path)
    parts = []
    for i, s in enumerate(spec["segments"]):
        p = os.path.join(tmp, f"s{i}.mp4")
        trim = f"-ss {s.get('start', 0)} -t {s['dur']}"
        speed = s.get("speed", 1.0)
        sp = f",setpts=PTS/{speed}" if speed != 1.0 else ""
        if s["mode"] == "full":
            vf = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}{sp},fps={FPS},format=yuv420p"
            cmd = f"ffmpeg -loglevel error -y {trim} -i '{s['src']}' -vf \"{vf}\" -an -c:v libx264 -preset veryfast -crf 18 {p}"
        else:
            cw, ch, cx, cy = s.get("crop", [0, 0, 0, 0])
            crop = f"crop={cw}:{ch}:{cx}:{cy}," if cw else ""
            x, y, w, h = PHONE
            fc = (f"[1:v]{crop}scale={w}:{h}:flags=lanczos{sp},fps={FPS},format=rgba[sc];"
                  f"[3:v]format=gray[mk];[sc][mk]alphamerge[r];"
                  f"[0:v][r]overlay={x}:{y}[a];[a][2:v]overlay=0:0,format=yuv420p")
            cmd = (f"ffmpeg -loglevel error -y -loop 1 -t {s['dur'] / speed} -i {bg_path} {trim} -i '{s['src']}' "
                   f"-loop 1 -i {fr_path} -loop 1 -i {mk_path} -filter_complex \"{fc}\" -t {s['dur'] / speed} "
                   f"-r {FPS} -an -c:v libx264 -preset veryfast -crf 18 {p}")
        subprocess.run(cmd, shell=True, check=True)
        parts.append(p)
    if spec.get("end"):
        ep = os.path.join(tmp, "end.png"); end_img(spec["end"], bg).save(ep)
        p = os.path.join(tmp, "end.mp4")
        subprocess.run(f"ffmpeg -loglevel error -y -loop 1 -t {spec['end']['dur']} -i {ep} -vf fps={FPS},format=yuv420p "
                       f"-c:v libx264 -preset veryfast -crf 18 {p}", shell=True, check=True)
        parts.append(p)
    lst = os.path.join(tmp, "list.txt")
    open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
    base = os.path.join(tmp, "base.mp4")
    subprocess.run(f"ffmpeg -loglevel error -y -f concat -safe 0 -i {lst} -c copy {base}", shell=True, check=True)
    dur = float(subprocess.check_output(f"ffprobe -v error -show_entries format=duration -of csv=p=0 {base}", shell=True))

    # overlay cards frame by frame
    cards = [(c["t0"], c["t1"], card_img(c)) for c in spec.get("cards", [])]
    dec = subprocess.Popen(f"ffmpeg -loglevel error -i {base} -f rawvideo -pix_fmt rgb24 -", shell=True, stdout=subprocess.PIPE)
    vid = os.path.join(tmp, "v.mp4")
    enc = subprocess.Popen(f"ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {FPS} -i - "
                           f"-c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p {vid}", shell=True, stdin=subprocess.PIPE)
    n = 0
    while True:
        raw = dec.stdout.read(W * H * 3)
        if len(raw) < W * H * 3:
            break
        t = n / FPS
        fr = Image.frombytes("RGB", (W, H), raw).convert("RGBA")
        for t0, t1, im in cards:
            if t0 <= t < t1:
                a = min(1.0, 1.0 if t0 == 0 else (t - t0) / 0.2, (t1 - t) / 0.15)
                if a >= 0.999:
                    fr.alpha_composite(im)
                else:
                    l2 = im.copy(); l2.putalpha(l2.getchannel("A").point(lambda v, a=a: int(v * a)))
                    fr.alpha_composite(l2)
        enc.stdin.write(fr.convert("RGB").tobytes())
        n += 1
    enc.stdin.close(); enc.wait(); dec.wait()

    audio = os.path.join(tmp, "a.m4a")
    subprocess.run(
        f"ffmpeg -loglevel error -y -f lavfi -i \"aevalsrc='0.22*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*0.5*t))+0.12*sin(2*PI*164.8*t)+0.10*sin(2*PI*220*t)*(0.5+0.5*sin(2*PI*1*t))+0.06*sin(2*PI*329.6*t)*(0.5+0.5*sin(2*PI*2*t))':s=44100:d={dur:.2f}\" "
        f"-af \"lowpass=f=1500,afade=t=in:d=0.4,afade=t=out:st={max(0, dur - 1):.2f}:d=1,volume=0.6\" -c:a aac -b:a 128k {audio}",
        shell=True, check=True)
    subprocess.run(f"ffmpeg -loglevel error -y -i {vid} -i {audio} -c:v copy -c:a copy -shortest -movflags +faststart '{out}'",
                   shell=True, check=True)
    print(f"done {out} {dur:.1f}s, {n} frames")


if __name__ == "__main__":
    main(json.load(open(sys.argv[1])), sys.argv[2])
