#!/usr/bin/env python3
"""Problem -> why it hurts -> fix (steps) -> reason to comment. Same premium stage as stage.py,
but the reel is a story in scenes, each with its own label, headline and caption held long enough to read.

usage: python3 tools/story.py spec.json out.mp4

spec = {
  "device": "laptop", "eyebrow": "Concept site · Dubai residences",
  "scenes": [
    {"frames": "/dir", "start": 0, "n": 90, "rate": 1.0, "hold_last": 0,
     "label": "The problem", "head": "Line one|Line two", "accent": 2, "cap": "One plain sentence.",
     "dim": 0.0, "desat": 0.0}
  ]
}
- rate < 1 slows the footage (frames repeat). hold_last adds N seconds of the scene's last frame.
- A scene with "frames" == "same" continues from where the previous scene stopped in the same folder.
- Text fades in 0.25 s at each scene start. Footage crossfades 0.35 s when the source folder changes.
Rule of thumb: >= 2.8 s per scene, caption <= 16 words, headline <= 7 words a line.
"""
import json, math, os, sys, glob, subprocess, shutil, tempfile, textwrap
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageEnhance
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import stage
from stage import W, H, FPS, VOID, NIGHT, DEEP, LAV, PEACH, PEARL, MIST, font, radial, gradient_text, solid_text, tracked, ease_out, Device, HERE


def wrap_lines(text, fnt, maxw):
    words = text.split(); lines = []; cur = ''
    d = ImageDraw.Draw(Image.new('L', (10, 10)))
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=fnt) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines


def main():
    spec = json.load(open(sys.argv[1])); out = sys.argv[2]
    dev = Device(spec.get('device', 'laptop'))
    # ---------- frame timeline ----------
    timeline = []  # (path, scene_idx, src)
    pos = {}
    last_src = None
    scene_t0 = []
    for si, sc in enumerate(spec['scenes']):
        src = sc['frames'] if sc['frames'] != 'same' else last_src
        files = sorted(glob.glob(os.path.join(src, 'f*.jpg')))
        st = sc.get('start', pos.get(src, 0)) if sc['frames'] != 'same' else pos.get(src, 0)
        n = sc.get('n', len(files) - st)
        seg = files[st:st + n]
        pos[src] = st + n
        rate = sc.get('rate', 1.0)
        scene_t0.append(len(timeline))
        m = int(round(len(seg) / rate))
        for k in range(m):
            timeline.append((seg[min(len(seg) - 1, int(k * rate))], si, src))
        for k in range(int(sc.get('hold_last', 0) * FPS)):
            timeline.append((seg[-1], si, src))
        last_src = src
    N = len(timeline); dur = N / FPS

    # ---------- static stage (same as stage.py) ----------
    bg = Image.new('RGBA', (W, H), VOID + (255,))
    g = Image.new('RGBA', (W, H)); gd = ImageDraw.Draw(g)
    for y in range(H):
        t = y / H; v = math.sin(t * math.pi) ** 1.5
        gd.line([(0, y), (W, y)], fill=NIGHT + (int(80 * v),))
    bg = Image.alpha_composite(bg, g)
    bg = Image.alpha_composite(bg, radial((W, H), (W // 2, dev.cy - 40), 700, DEEP, 0.42))
    bg = Image.alpha_composite(bg, radial((W, H), (W * 0.82, dev.cy - 520), 420, (180, 92, 255), 0.10))
    bg = Image.alpha_composite(bg, radial((W, H), (W * 0.12, dev.cy + 520), 380, PEACH, 0.08))
    fl = Image.new('RGBA', (W, H)); fd = ImageDraw.Draw(fl)
    floor_y = (dev.base_xy[1] + 30) if dev.base else (dev.sy + dev.sh + dev.bez + 10)
    for y in range(floor_y, H):
        t = (y - floor_y) / (H - floor_y)
        fd.line([(0, y), (W, y)], fill=(4, 2, 14, int(120 + 100 * t)))
    bg = Image.alpha_composite(bg, fl)
    grain = None
    gp = os.path.join(HERE, '..', 'assets', 'grain.png')
    if os.path.exists(gp):
        gi = Image.open(gp).convert('L'); grain = Image.new('L', (W + 256, H + 256))
        for yy in range(0, grain.height, gi.height):
            for xx in range(0, grain.width, gi.width): grain.paste(gi, (xx, yy))
    vig = Image.new('L', (W // 4, H // 4), 0)
    ImageDraw.Draw(vig).ellipse([-W // 8, -H // 14, W // 4 + W // 8, H // 4 + H // 14], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(60)).resize((W, H), Image.BICUBIC)
    vig_dark = Image.new('RGBA', (W, H), (2, 1, 8, 255)); vig_dark.putalpha(ImageChops.invert(vig).point(lambda v: int(v * 0.85)))

    # ---------- type per scene ----------
    eb = tracked(spec['eyebrow'].upper(), font('Geist-500.ttf', 26), MIST, 6) if spec.get('eyebrow') else None
    lab_f = font('Geist-600.ttf', 30); head_f = font('Sora-700.ttf', spec.get('head_size', 74)); cap_f = font('Geist-500.ttf', 44)
    scene_type = []
    for sc in spec['scenes']:
        lab = tracked(sc['label'].upper(), lab_f, PEACH, 5) if sc.get('label') else None
        heads = []
        for i, ln in enumerate(sc['head'].split('|')):
            heads.append(gradient_text(ln, head_f, LAV, PEACH) if i + 1 == sc.get('accent', 2) else solid_text(ln, head_f, PEARL))
        caps = [solid_text(l, cap_f, PEARL) for l in wrap_lines(sc.get('cap', ''), cap_f, 940)] if sc.get('cap') else []
        scene_type.append((lab, heads, caps))
    logo = None
    lp = os.path.join(HERE, '..', 'assets', 'ayinhet-logo.png')
    if os.path.exists(lp):
        lg = Image.open(lp).convert('RGB')
        al = ImageChops.lighter(ImageChops.lighter(lg.getchannel('R'), lg.getchannel('G')), lg.getchannel('B')).point(lambda v: min(255, int(v * 1.6)))
        lg = lg.convert('RGBA'); lg.putalpha(al); logo = lg.resize((58, 58), Image.LANCZOS)
    foot = solid_text(spec.get('foot', 'Live demo built by Ayinhet'), font('Geist-500.ttf', 30), MIST)

    def screen_img(path, sc):
        fr = Image.open(path).convert('RGB')
        if sc.get('desat'): fr = ImageEnhance.Color(fr).enhance(1 - sc['desat'])
        if sc.get('dim'): fr = ImageEnhance.Brightness(fr).enhance(1 - sc['dim'])
        return dev.fit(fr)

    tmp = tempfile.mkdtemp(prefix='story_')
    XF = int(0.35 * FPS)
    for i, (path, si, src) in enumerate(timeline):
        t = i / FPS; sc = spec['scenes'][si]
        scr = screen_img(path, sc)
        # crossfade when the source folder changes
        if i > 0:
            j0 = i
            while j0 > 0 and timeline[j0 - 1][2] == src: j0 -= 1
            if j0 > 0 and i - j0 < XF:
                pp, psi, _ = timeline[j0 - 1]
                prev = screen_img(pp, spec['scenes'][psi])
                scr = Image.blend(prev, scr, (i - j0 + 1) / (XF + 1))
        im = bg.copy()
        sm = scr.resize((scr.width // 10, scr.height // 10)).filter(ImageFilter.GaussianBlur(6))
        spill = sm.resize((int(dev.sw * 1.5), int(dev.sh * 1.4)), Image.BICUBIC).convert('RGBA')
        sml = Image.new('L', (spill.width // 6, spill.height // 6), 0)
        ImageDraw.Draw(sml).ellipse([sml.width * .12, sml.height * .12, sml.width * .88, sml.height * .88], fill=255)
        spill.putalpha(sml.filter(ImageFilter.GaussianBlur(14)).resize(spill.size, Image.BICUBIC).point(lambda v: int(v * 0.42)))
        im.alpha_composite(spill, (dev.cx - spill.width // 2, dev.cy - spill.height // 2))
        if dev.kind == 'laptop':
            ref = scr.transpose(Image.FLIP_TOP_BOTTOM).resize((dev.sw, dev.sh // 3)).filter(ImageFilter.GaussianBlur(10)).convert('RGBA')
            rm = Image.new('L', ref.size, 0); rd = ImageDraw.Draw(rm)
            for y in range(ref.height): rd.line([(0, y), (ref.width, y)], fill=int(70 * (1 - y / ref.height) ** 2))
            ref.putalpha(rm); im.alpha_composite(ref, (dev.sx, dev.base_xy[1] + 34))
        sh = Image.new('L', (W // 4, H // 4), 0)
        ImageDraw.Draw(sh).rounded_rectangle([dev.sx // 4 - 6, dev.sy // 4 + 4, (dev.sx + dev.sw) // 4 + 6, (dev.sy + dev.sh) // 4 + 14], 12, fill=200)
        shl = Image.new('RGBA', (W, H), (0, 0, 0, 255)); shl.putalpha(sh.filter(ImageFilter.GaussianBlur(10)).resize((W, H), Image.BICUBIC))
        im = Image.alpha_composite(im, shl)
        im.alpha_composite(dev.lid, dev.lid_xy)
        if dev.base: im.alpha_composite(dev.base, dev.base_xy)
        sc_im = scr.convert('RGBA'); sc_im.putalpha(dev.smask); im.alpha_composite(sc_im, (dev.sx, dev.sy))
        if dev.island: im.alpha_composite(dev.island, (dev.sx, dev.sy))
        z = 1.0 + 0.05 * (t / max(dur, 1e-3))
        zw, zh = int(W * z), int(H * z)
        big = im.resize((zw, zh), Image.BICUBIC)
        ox = (zw - W) // 2; oy = max(0, min(zh - H, int((zh - H) * (dev.cy / H))))
        im = big.crop((ox, oy, ox + W, oy + H))
        im = Image.alpha_composite(im, vig_dark)

        # text for this scene
        ts = (i - scene_t0[si]) / FPS
        k = ease_out(ts / 0.25) if si > 0 else 1.0
        def put(img, x, y, a=1.0):
            c = img.copy(); c.putalpha(c.getchannel('A').point(lambda v: int(v * a * k))); im.alpha_composite(c, (x, y + int((1 - k) * 14)))
        lab, heads, caps = scene_type[si]
        y = 228
        if eb:
            e2 = eb.copy(); im.alpha_composite(e2, ((W - eb.width) // 2, y))
        y += 56
        if lab: put(lab, (W - lab.width) // 2, y); y += lab.height + 22
        for hi in heads: put(hi, (W - hi.width) // 2, y); y += hi.height - 6
        if caps:
            cy0 = dev.base_xy[1] + 110 if dev.base else dev.sy + dev.sh + 70
            lh = caps[0].height + 10
            boxh = lh * len(caps) + 44; boxw = max(c.width for c in caps) + 80
            box = Image.new('RGBA', (boxw, boxh), (0, 0, 0, 0))
            ImageDraw.Draw(box).rounded_rectangle([0, 0, boxw - 1, boxh - 1], 28, fill=(12, 6, 34, 200), outline=(107, 60, 255, 120), width=2)
            put(box, (W - boxw) // 2, cy0)
            for n_, c in enumerate(caps): put(c, (W - c.width) // 2, cy0 + 22 + n_ * lh)
        fy = H - 150
        if logo:
            total = logo.width + 16 + foot.width; x0 = (W - total) // 2
            im.alpha_composite(logo, (x0, fy + (foot.height - logo.height) // 2 - 4)); im.alpha_composite(foot, (x0 + logo.width + 16, fy))
        if grain is not None:
            gx, gy = (i * 37) % 256, (i * 91) % 256
            gl = Image.new('RGBA', (W, H), (255, 255, 255, 0)); gl.putalpha(grain.crop((gx, gy, gx + W, gy + H)).point(lambda v: int(v * 0.07)))
            im = Image.alpha_composite(im, gl)
        im.convert('RGB').save(os.path.join(tmp, f'o{i:05d}.jpg'), quality=94)

    # audio: warm pad that rises a little through the reel, soft tick at each new scene
    ticks = [t0 / FPS for t0 in scene_t0[1:]]
    pad = ("(0.050*sin(2*PI*110*t)+0.035*sin(2*PI*164.8*t)+0.030*sin(2*PI*220*t)+0.022*sin(2*PI*329.6*t)"
           "+0.012*sin(2*PI*440*t+sin(2*PI*0.25*t)))")
    swell = f"*(0.8+0.4*t/{dur:.2f})"
    fade = f"*min(1,t/0.4)*min(1,({dur:.2f}-t)/0.6)"
    tick = ''.join(f"+0.16*exp(-pow((t-{c:.2f})*90,2))*sin(2*PI*2200*t)+0.12*exp(-max(0,t-{c:.2f})*28)*gt(t,{c:.2f})*sin(2*PI*(170+260*exp(-max(0,t-{c:.2f})*25))*t)" for c in ticks)
    expr = f"{pad}{swell}{fade}{tick}"
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(tmp, 'o%05d.jpg'),
           '-f', 'lavfi', '-i', f"aevalsrc='{expr}':s=48000:d={dur:.3f}",
           '-filter_complex', "[1:a]lowpass=f=5200,aecho=0.6:0.5:180:0.25,volume=2.0,alimiter=limit=0.9:level=false[a]",
           '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-maxrate', '12M', '-bufsize', '24M', '-pix_fmt', 'yuv420p',
           '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '192k', '-shortest', out]
    subprocess.run(cmd, check=True)
    shutil.rmtree(tmp)
    print('wrote', out, f'{dur:.2f}s', 'scene starts:', [round(s / FPS, 2) for s in scene_t0])


if __name__ == '__main__':
    main()
