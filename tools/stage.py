#!/usr/bin/env python3
"""Premium device reel compositor (Ayinhet brand).

Puts captured site frames (tools/cap2.mjs output) inside a laptop or phone
on a dark violet stage with screen light spill, a floor reflection, grain,
a slow camera push-in and Sora/Geist type. Output: 1080x1920 30fps mp4.

usage:
  python3 tools/stage.py frames_dir out.mp4 --device laptop|phone \
      --hook "This isn't a video.|It's a website." --accent 2 \
      --eyebrow "CONCEPT SITE · CAR BRAND" --foot "Live demo built by Ayinhet" \
      [--start 0] [--frames 270] [--clicks 2.4,3.8] [--loopfade 0.35]

--hook   lines split by |, --accent N = which line (1-based) gets the
         lavender->peach gradient. --clicks = seconds where a soft UI tick
         is mixed into the ambient bed.
"""
import argparse, glob, math, os, subprocess, shutil, tempfile
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, '..', 'assets', 'fonts')
W, H, FPS = 1080, 1920, 30
VOID = (7, 3, 24); NIGHT = (17, 10, 46); VIOLET = (107, 60, 255); DEEP = (68, 25, 217)
LAV = (194, 176, 255); PEACH = (255, 167, 131); PEARL = (246, 242, 255); MIST = (168, 160, 204)


def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


def radial(size, center, radius, color, alpha):
    """soft radial glow layer (RGBA)"""
    w, h = size
    small = Image.new('L', (w // 8, h // 8), 0)
    d = ImageDraw.Draw(small)
    cx, cy, r = center[0] / 8, center[1] / 8, radius / 8
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
    small = small.filter(ImageFilter.GaussianBlur(r * 0.55))
    m = small.resize((w, h), Image.BICUBIC).point(lambda v: int(v * alpha))
    lay = Image.new('RGBA', (w, h), color + (0,))
    lay.putalpha(m)
    return lay


def gradient_text(text, fnt, c1, c2):
    bbox = fnt.getbbox(text)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    mask = Image.new('L', (tw + 8, th + 16), 0)
    ImageDraw.Draw(mask).text((-bbox[0] + 4, -bbox[1] + 8), text, font=fnt, fill=255)
    grad = Image.new('RGBA', mask.size)
    gd = ImageDraw.Draw(grad)
    for x in range(mask.size[0]):
        t = x / max(1, mask.size[0] - 1)
        gd.line([(x, 0), (x, mask.size[1])], fill=tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3)) + (255,))
    grad.putalpha(mask)
    return grad


def solid_text(text, fnt, color):
    bbox = fnt.getbbox(text)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    im = Image.new('RGBA', (tw + 8, th + 16), color + (0,))
    ImageDraw.Draw(im).text((-bbox[0] + 4, -bbox[1] + 8), text, font=fnt, fill=color + (255,))
    return im


def tracked(text, fnt, color, track):
    """caps eyebrow with letter spacing"""
    ws = [fnt.getbbox(c)[2] - fnt.getbbox(c)[0] if c != ' ' else fnt.getbbox('n')[2] for c in text]
    tw = sum(ws) + track * (len(text) - 1)
    asc, desc = fnt.getmetrics()
    im = Image.new('RGBA', (tw + 4, asc + desc + 4), color + (0,))
    d = ImageDraw.Draw(im); x = 2
    for c, w in zip(text, ws):
        d.text((x - fnt.getbbox(c)[0] if c != ' ' else x, 2), c, font=fnt, fill=color + (255,)); x += w + track
    return im


def ease_out(t):
    t = max(0.0, min(1.0, t)); return 1 - (1 - t) ** 3


class Device:
    def __init__(self, kind):
        self.kind = kind
        if kind == 'laptop':
            self.sw, self.sh = 1000, 625             # screen 16:10
            self.bez = 16
            self.cx, self.cy = W // 2, 1010
        else:
            self.sw, self.sh = 590, 1049              # 9:16 screen
            self.bez = 18
            self.cx, self.cy = W // 2, 1110
        self.sx = self.cx - self.sw // 2; self.sy = self.cy - self.sh // 2
        self.build_static()

    def build_static(self):
        k = self.kind; b = self.bez
        if k == 'laptop':
            lid = Image.new('RGBA', (self.sw + 2 * b, self.sh + 2 * b + 6), (0, 0, 0, 0))
            d = ImageDraw.Draw(lid)
            d.rounded_rectangle([0, 0, lid.width - 1, lid.height - 1], 26, fill=(14, 12, 22, 255), outline=(58, 54, 80, 255), width=2)
            d.ellipse([lid.width // 2 - 4, 7, lid.width // 2 + 4, 15], fill=(30, 28, 44, 255))
            self.lid = lid; self.lid_xy = (self.sx - b, self.sy - b)
            bw, bh = min(W - 6, self.sw + 2 * b + 120), 30
            base = Image.new('RGBA', (bw, bh), (0, 0, 0, 0)); bd = ImageDraw.Draw(base)
            for y in range(bh):
                t = y / bh
                col = tuple(int(a + (c - a) * t) for a, c in zip((92, 88, 120), (24, 21, 40)))
                bd.line([(int(10 * (1 - t) * 0), y), (bw - 1, y)], fill=col + (255,))
            mask = Image.new('L', (bw, bh), 0)
            ImageDraw.Draw(mask).rounded_rectangle([0, -bh, bw - 1, bh - 1], 22, fill=255)
            base.putalpha(mask)
            bd = ImageDraw.Draw(base)
            bd.rounded_rectangle([bw // 2 - 90, 0, bw // 2 + 90, 9], 6, fill=(40, 36, 60, 255))
            bd.line([(18, 1), (bw - 18, 1)], fill=(170, 160, 210, 255), width=2)
            self.base = base; self.base_xy = (self.cx - bw // 2, self.sy + self.sh + b + 4)
            self.radius = 6
        else:
            body = Image.new('RGBA', (self.sw + 2 * b, self.sh + 2 * b), (0, 0, 0, 0))
            d = ImageDraw.Draw(body)
            d.rounded_rectangle([0, 0, body.width - 1, body.height - 1], 78, fill=(12, 10, 20, 255), outline=(74, 68, 104, 255), width=3)
            d.rounded_rectangle([5, 5, body.width - 6, body.height - 6], 74, outline=(28, 26, 40, 255), width=2)
            self.lid = body; self.lid_xy = (self.sx - b, self.sy - b)
            self.base = None; self.radius = 60
        m = Image.new('L', (self.sw, self.sh), 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, self.sw - 1, self.sh - 1], self.radius, fill=255)
        self.smask = m
        if k == 'phone':   # dynamic island
            isl = Image.new('RGBA', (self.sw, self.sh), (0, 0, 0, 0))
            ImageDraw.Draw(isl).rounded_rectangle([self.sw // 2 - 70, 16, self.sw // 2 + 70, 52], 18, fill=(0, 0, 0, 255))
            self.island = isl
        else:
            self.island = None

    def fit(self, fr):
        if self.kind == 'laptop':
            return fr.resize((self.sw, self.sh), Image.LANCZOS)
        # phone: fit width, crop height from top
        s = self.sw / fr.width
        im = fr.resize((self.sw, int(fr.height * s)), Image.LANCZOS)
        if im.height < self.sh:
            bg = Image.new('RGB', (self.sw, self.sh), (0, 0, 0)); bg.paste(im, (0, 0)); return bg
        return im.crop((0, 0, self.sw, self.sh))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('frames'); ap.add_argument('out')
    ap.add_argument('--device', default='laptop')
    ap.add_argument('--hook', required=True); ap.add_argument('--accent', type=int, default=2)
    ap.add_argument('--eyebrow', default=''); ap.add_argument('--foot', default='Live demo built by Ayinhet')
    ap.add_argument('--start', type=int, default=0); ap.add_argument('--frames-n', type=int, default=0)
    ap.add_argument('--clicks', default=''); ap.add_argument('--loopfade', type=float, default=0.35)
    ap.add_argument('--hook-size', type=int, default=84)
    ap.add_argument('--sub', default='')
    a = ap.parse_args()

    files = sorted(glob.glob(os.path.join(a.frames, 'f*.jpg')))[a.start:]
    if a.frames_n: files = files[:a.frames_n]
    n = len(files); dur = n / FPS
    dev = Device(a.device)

    # ---------- static background ----------
    bg = Image.new('RGBA', (W, H), VOID + (255,))
    g = Image.new('RGBA', (W, H)); gd = ImageDraw.Draw(g)
    for y in range(H):   # vertical night gradient
        t = y / H; v = math.sin(t * math.pi) ** 1.5
        gd.line([(0, y), (W, y)], fill=NIGHT + (int(80 * v),))
    bg = Image.alpha_composite(bg, g)
    bg = Image.alpha_composite(bg, radial((W, H), (W // 2, dev.cy - 40), 700, DEEP, 0.42))
    bg = Image.alpha_composite(bg, radial((W, H), (W * 0.82, dev.cy - 520), 420, (180, 92, 255), 0.10))
    bg = Image.alpha_composite(bg, radial((W, H), (W * 0.12, dev.cy + 520), 380, PEACH, 0.08))
    # floor line / horizon
    fl = Image.new('RGBA', (W, H)); fd = ImageDraw.Draw(fl)
    floor_y = (dev.base_xy[1] + 30) if dev.base else (dev.sy + dev.sh + dev.bez + 10)
    for y in range(floor_y, H):
        t = (y - floor_y) / (H - floor_y)
        fd.line([(0, y), (W, y)], fill=(4, 2, 14, int(120 + 100 * t)))
    bg = Image.alpha_composite(bg, fl)
    # grain
    grain_p = os.path.join(HERE, '..', 'assets', 'grain.png')
    grain = None
    if os.path.exists(grain_p):
        gi = Image.open(grain_p).convert('L')
        tile = Image.new('L', (W + 256, H + 256))
        for yy in range(0, tile.height, gi.height):
            for xx in range(0, tile.width, gi.width): tile.paste(gi, (xx, yy))
        grain = tile
    # vignette
    vig = Image.new('L', (W // 4, H // 4), 0)
    ImageDraw.Draw(vig).ellipse([-W // 8, -H // 14, W // 4 + W // 8, H // 4 + H // 14], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(60)).resize((W, H), Image.BICUBIC)
    vig_dark = Image.new('RGBA', (W, H), (2, 1, 8, 255)); vig_dark.putalpha(ImageChops.invert(vig).point(lambda v: int(v * 0.85)))

    # ---------- type ----------
    lines = a.hook.split('|')
    fh = font('Sora-700.ttf', a.hook_size)
    hook_imgs = []
    for i, ln in enumerate(lines):
        hook_imgs.append(gradient_text(ln, fh, LAV, PEACH) if i + 1 == a.accent else solid_text(ln, fh, PEARL))
    eb = tracked(a.eyebrow.upper(), font('Geist-500.ttf', 26), MIST, 6) if a.eyebrow else None
    logo_p = os.path.join(HERE, '..', 'assets', 'ayinhet-logo.png')
    logo = None
    if os.path.exists(logo_p):
        lg = Image.open(logo_p).convert('RGB')
        al = ImageChops.lighter(ImageChops.lighter(lg.getchannel('R'), lg.getchannel('G')), lg.getchannel('B')).point(lambda v: min(255, int(v * 1.6)))
        lg = lg.convert('RGBA'); lg.putalpha(al)
        logo = lg.resize((58, 58), Image.LANCZOS)
    foot = solid_text(a.foot, font('Geist-500.ttf', 30), MIST)
    sub = solid_text(a.sub, font('Geist-400.ttf', 38), (214, 206, 240)) if a.sub else None

    tmp = tempfile.mkdtemp(prefix='stage_')
    top = 230 if a.device == 'phone' else 290
    for i, f in enumerate(files):
        t = i / FPS
        fr = Image.open(f).convert('RGB')
        scr = dev.fit(fr)
        im = bg.copy()
        # screen light spill
        sm = scr.resize((scr.width // 10, scr.height // 10)).filter(ImageFilter.GaussianBlur(6))
        spill = sm.resize((int(dev.sw * 1.5), int(dev.sh * 1.4)), Image.BICUBIC).convert('RGBA')
        spill.putalpha(Image.new('L', spill.size, 0))
        sml = Image.new('L', (spill.width // 6, spill.height // 6), 0)
        ImageDraw.Draw(sml).ellipse([sml.width * .12, sml.height * .12, sml.width * .88, sml.height * .88], fill=255)
        spill.putalpha(sml.filter(ImageFilter.GaussianBlur(14)).resize(spill.size, Image.BICUBIC).point(lambda v: int(v * 0.42)))
        im.alpha_composite(spill, (dev.cx - spill.width // 2, dev.cy - spill.height // 2))
        # floor reflection
        if dev.kind == 'laptop':
            ref = scr.transpose(Image.FLIP_TOP_BOTTOM).resize((dev.sw, dev.sh // 3)).filter(ImageFilter.GaussianBlur(10)).convert('RGBA')
            rm = Image.new('L', ref.size, 0); rd = ImageDraw.Draw(rm)
            for y in range(ref.height): rd.line([(0, y), (ref.width, y)], fill=int(70 * (1 - y / ref.height) ** 2))
            ref.putalpha(rm)
            im.alpha_composite(ref, (dev.sx, dev.base_xy[1] + 34))
        else:
            ref = scr.transpose(Image.FLIP_TOP_BOTTOM).resize((dev.sw, dev.sh // 4)).filter(ImageFilter.GaussianBlur(12)).convert('RGBA')
            rm = Image.new('L', ref.size, 0); rd = ImageDraw.Draw(rm)
            for y in range(ref.height): rd.line([(0, y), (ref.width, y)], fill=int(55 * (1 - y / ref.height) ** 2))
            ref.putalpha(rm)
            im.alpha_composite(ref, (dev.sx, dev.sy + dev.sh + dev.bez + 14))
        # device
        sh = Image.new('L', (W // 4, H // 4), 0)
        ImageDraw.Draw(sh).rounded_rectangle([dev.sx // 4 - 6, dev.sy // 4 + 4, (dev.sx + dev.sw) // 4 + 6, (dev.sy + dev.sh) // 4 + 14], 12, fill=200)
        shl = Image.new('RGBA', (W, H), (0, 0, 0, 255)); shl.putalpha(sh.filter(ImageFilter.GaussianBlur(10)).resize((W, H), Image.BICUBIC))
        im = Image.alpha_composite(im, shl)
        im.alpha_composite(dev.lid, dev.lid_xy)
        if dev.base: im.alpha_composite(dev.base, dev.base_xy)
        sc = scr.convert('RGBA'); sc.putalpha(dev.smask)
        im.alpha_composite(sc, (dev.sx, dev.sy))
        if dev.island: im.alpha_composite(dev.island, (dev.sx, dev.sy))
        # glass sheen
        sheen = Image.new('RGBA', (dev.sw, dev.sh), (255, 255, 255, 0)); shd = ImageDraw.Draw(sheen)
        shd.polygon([(0, 0), (dev.sw * .42, 0), (dev.sw * .18, dev.sh), (0, dev.sh)], fill=(255, 255, 255, 9))
        sm2 = Image.new('L', sheen.size, 0); sm2.paste(dev.smask); sheen.putalpha(ImageChops.multiply(sheen.getchannel('A'), sm2))
        im.alpha_composite(sheen, (dev.sx, dev.sy))

        # camera push-in (scene only, type stays locked)
        z = 1.0 + 0.06 * (t / max(dur, 1e-3)); dy = -14 * (t / max(dur, 1e-3))
        if z > 1.0005:
            zw, zh = int(W * z), int(H * z)
            big = im.resize((zw, zh), Image.BICUBIC)
            ox = (zw - W) // 2; oy = int((zh - H) * (dev.cy / H)) - int(dy)
            oy = max(0, min(zh - H, oy))
            im = big.crop((ox, oy, ox + W, oy + H))
        im = Image.alpha_composite(im, vig_dark)

        # type (visible from frame 0; tiny settle)
        k = 1.0  # type fully on from frame 0 (no settle: keeps the loop seam clean)
        y = top
        if eb:
            e2 = eb.copy(); e2.putalpha(e2.getchannel('A').point(lambda v: int(v * (0.55 + 0.45 * k))))
            im.alpha_composite(e2, ((W - eb.width) // 2, y)); y += eb.height + 26
        for j, hi in enumerate(hook_imgs):
            kk = 1.0
            off = int((1 - kk) * 18)
            h2 = hi.copy(); h2.putalpha(h2.getchannel('A').point(lambda v: int(v * (0.7 + 0.3 * kk))))
            im.alpha_composite(h2, ((W - hi.width) // 2, y + off)); y += hi.height - 6
        if sub:
            sy0 = (dev.base_xy[1] + 150) if dev.base else (dev.sy + dev.sh + dev.bez + 60)
            ks = ease_out((t - 0.5) / 0.5)
            s2 = sub.copy(); s2.putalpha(s2.getchannel('A').point(lambda v: int(v * ks)))
            im.alpha_composite(s2, ((W - sub.width) // 2, sy0 + int((1 - ks) * 12)))
        fy = H - 170
        if logo:
            total = logo.width + 16 + foot.width
            x0 = (W - total) // 2
            im.alpha_composite(logo, (x0, fy + (foot.height - logo.height) // 2 - 4))
            im.alpha_composite(foot, (x0 + logo.width + 16, fy))
        else:
            im.alpha_composite(foot, ((W - foot.width) // 2, fy))
        # grain
        if grain is not None:
            ox, oy = (i * 37) % 256, (i * 91) % 256
            gcrop = grain.crop((ox, oy, ox + W, oy + H))
            gl = Image.new('RGBA', (W, H), (255, 255, 255, 0)); gl.putalpha(gcrop.point(lambda v: int(v * 0.07)))
            im = Image.alpha_composite(im, gl)
        # loop fade: last frames ease toward first frame
        im.convert('RGB').save(os.path.join(tmp, f'o{i:05d}.jpg'), quality=94)

    # loop crossfade tail -> head
    lf = int(a.loopfade * FPS)
    if lf > 1 and n > 3 * lf:
        first = Image.open(os.path.join(tmp, 'o00000.jpg'))
        for j in range(lf):
            idx = n - lf + j; al = (j + 1) / (lf + 1)
            p = os.path.join(tmp, f'o{idx:05d}.jpg')
            Image.blend(Image.open(p), first, al * 0.85).save(p, quality=94)

    # ambient bed + ticks
    clicks = [float(c) for c in a.clicks.split(',') if c.strip()]
    pad = ("0.050*sin(2*PI*110*t)+0.035*sin(2*PI*164.8*t)+0.030*sin(2*PI*220*t)+0.022*sin(2*PI*329.6*t)"
           "+0.012*sin(2*PI*440*t+sin(2*PI*0.25*t))")
    fade = f"*min(1,t/0.25)*min(1,({dur:.2f}-t)/0.25)"
    tick = ''.join(f"+0.22*exp(-pow((t-{c:.2f})*90,2))*sin(2*PI*2400*t)+0.18*exp(-max(0,t-{c:.2f})*30)*gt(t,{c:.2f})*sin(2*PI*(160+300*exp(-max(0,t-{c:.2f})*25))*t)" for c in clicks)
    whoosh = "+0.05*exp(-t*5)*(random(0)*2-1)"
    expr = f"({pad}){fade}{tick}{whoosh}"
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(tmp, 'o%05d.jpg'),
           '-f', 'lavfi', '-i', f"aevalsrc='{expr}':s=48000:d={dur:.3f}",
           '-filter_complex', "[1:a]lowpass=f=5200,aecho=0.6:0.5:180:0.25,volume=2.0,alimiter=limit=0.9:level=false[a]",
           '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-maxrate', '14M', '-bufsize', '28M', '-pix_fmt', 'yuv420p',
           '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '192k', '-shortest', a.out]
    subprocess.run(cmd, check=True)
    shutil.rmtree(tmp)
    print('wrote', a.out, f'{dur:.2f}s')


if __name__ == '__main__':
    main()
