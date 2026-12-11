#!/usr/bin/env python3
"""Hard-hook re-cut for a finished reel (see VIEWS.md).
python3 tools/hook.py in.mp4 out.mp4 "LINE ONE|LINE TWO" "small sub line" [--y 300] [--dur 2.6]

What it does to the first seconds, without touching the VO/timing of the rest:
- frame 1 already shows a big yellow block with a bold claim (no fade-in, no blank frame), popping in with a slight overshoot
- the whole picture starts zoomed in 14% and punches out to normal over 0.5s (motion in frame 1)
- a short low "impact" hit is mixed under the first 0.4s of audio
- the block leaves at --dur seconds (default 2.6) with a quick slide-up
Text: keep it to 2-3 short lines, a claim or a challenge that is true to the reel. No invented numbers or results.
"""
import sys, os, subprocess, tempfile, argparse, math
from PIL import Image, ImageDraw, ImageFont

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('out'); ap.add_argument('lines'); ap.add_argument('sub', nargs='?', default='')
ap.add_argument('--y', type=int, default=240); ap.add_argument('--dur', type=float, default=2.6)
ap.add_argument('--color', default='FFD93D')
ap.add_argument('--bg-top', type=int, default=0, help='top of the dark backdrop that hides the original headline')
a = ap.parse_args()
W, H, FPS = 1080, 1920, 30
FD = '/usr/share/fonts/opentype/inter/'
BLACK = FD + ('InterDisplay-Black.otf' if os.path.exists(FD + 'InterDisplay-Black.otf') else 'InterDisplay-ExtraBold.otf')
SEMI = FD + 'Inter-Bold.otf'
lines = [l.strip() for l in a.lines.split('|') if l.strip()]
yel = tuple(int(a.color[i:i + 2], 16) for i in (0, 2, 4))
MAXW = 820

def fit(lines):
    s = 132
    while s > 56:
        f = ImageFont.truetype(BLACK, s)
        if all(f.getlength(l) <= MAXW for l in lines): return f
        s -= 4
    return ImageFont.truetype(BLACK, 56)

def block():
    f = fit(lines); lh = int(f.size * 1.08); pad = 44
    tw = max(f.getlength(l) for l in lines)
    bw, bh = int(tw + pad * 2), int(lh * len(lines) + pad * 1.6)
    im = Image.new('RGBA', (bw, bh), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, bw - 1, bh - 1], radius=34, fill=yel + (255,))
    y = pad * 0.75
    for l in lines:
        d.text(((bw - f.getlength(l)) / 2, y), l, font=f, fill=(12, 12, 16, 255)); y += lh
    im = im.rotate(-2.2, resample=Image.BICUBIC, expand=True)
    sub = None
    if a.sub:
        fs = ImageFont.truetype(SEMI, 46); sw = int(fs.getlength(a.sub) + 60)
        sub = Image.new('RGBA', (sw, 84), (0, 0, 0, 0)); ds = ImageDraw.Draw(sub)
        ds.rounded_rectangle([0, 0, sw - 1, 83], radius=42, fill=(12, 12, 16, 235))
        ds.text((30, 14), a.sub, font=fs, fill=(255, 255, 255, 255))
    return im, sub

B, S = block()
tmp = tempfile.mkdtemp(prefix='hook_')
N = int(a.dur * FPS) + 6
for i in range(N):
    t = i / FPS
    fr = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    # pop: 1.08 -> 0.96 -> 1.0 in the first 0.25s, tiny breathing after
    if t < 0.12: sc = 1.08 - (0.12 * t / 0.12)
    elif t < 0.25: sc = 0.96 + 0.04 * (t - 0.12) / 0.13
    else: sc = 1.0 + 0.015 * math.sin((t - 0.25) * 6)
    dy = 0
    if t > a.dur: dy = -int(((t - a.dur) / 0.2) ** 2 * 900)  # slide up and out
    # dark backdrop from --bg-top to just under the block/sub, so the reel's own headline doesn't peek out behind the hook
    bot = a.y + B.height + (26 + S.height if S is not None else 0) + 40
    fade = 1.0 if t <= a.dur else max(0.0, 1 - (t - a.dur) / 0.2)
    bg = Image.new('RGBA', (W, bot + 140 - a.bg_top), (0, 0, 0, 0)); db = ImageDraw.Draw(bg)
    for yy in range(bg.height):
        al = 245 if yy < bot - a.bg_top else int(245 * (1 - (yy - (bot - a.bg_top)) / 140))
        db.line([(0, yy), (W, yy)], fill=(17, 11, 38, int(al * fade)))
    fr.alpha_composite(bg, (0, a.bg_top))
    bi = B.resize((int(B.width * sc), int(B.height * sc)), Image.BICUBIC)
    fr.alpha_composite(bi, ((W - bi.width) // 2, a.y + (B.height - bi.height) // 2 + dy))
    if S is not None and t > 0.18:
        sa = min(1, (t - 0.18) / 0.12)
        s2 = S.copy(); s2.putalpha(s2.getchannel('A').point(lambda v: int(v * sa)))
        fr.alpha_composite(s2, ((W - S.width) // 2, a.y + B.height + 26 + dy))
    fr.save(f'{tmp}/h{i:04d}.png')

dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.src], capture_output=True, text=True).stdout)
end = a.dur + 0.2
vf = (f"[0:v]scale=w='trunc(1080*(1+0.14*pow(max(0,1-t/0.5),2))/2)*2':h=-2:eval=frame,crop=1080:1920,setsar=1,fps=30[v0];"
      f"[1:v]format=rgba[hk];[v0][hk]overlay=0:0:eof_action=pass:enable='lt(t,{end:.2f})'[v]")
# impact hit: falling sine + short noise click, 0.4s, mixed under the original audio
af = ("[2:a]volume=1.0[hit];[0:a]volume=1.0[orig];[orig][hit]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95:level=false[a]")
hit = "aevalsrc='0.32*sin(2*PI*(55+90*exp(-t*14))*t)*exp(-t*7)+0.10*(random(0)*2-1)*exp(-t*60)':s=48000:d=0.45"
cmd = ['ffmpeg', '-loglevel', 'error', '-y', '-i', a.src, '-framerate', '30', '-i', f'{tmp}/h%04d.png',
       '-f', 'lavfi', '-i', hit, '-filter_complex', vf + ';' + af, '-map', '[v]', '-map', '[a]',
       '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
       '-movflags', '+faststart', '-t', f'{dur:.3f}', a.out]
subprocess.run(cmd, check=True)
subprocess.run(['rm', '-rf', tmp])
print('ok', a.out, round(dur, 2))
