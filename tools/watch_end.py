"""Burn a 'Watch till the end' pill at the top of a 1080x1920 reel.
usage: python3 tools/watch_end.py IN.mp4 OUT.mp4 [center_y=250] [font_size=60]
Cartoon reels: use center_y=92 size=50 (their own top text starts near y=160).
Re-encodes video at high quality (x264 crf 16, slow), copies audio."""
import subprocess, sys, tempfile, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

VIOLET, LILAC, WHITE = (139, 76, 255), (196, 160, 255), (255, 255, 255)
FONT = "/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf"

def pill(cy, size=60, w=1080, h=1920):
    f = ImageFont.truetype(FONT, size)
    k = size / 60
    parts = [("WATCH TILL ", WHITE), ("THE END", LILAC)]
    tw = sum(f.getlength(t) for t, _ in parts)
    asc, desc = f.getmetrics()
    pw, ph = int(tw + 110 * k), int(asc + desc + 44 * k)
    x0, y0 = (w - pw) // 2, cy - ph // 2
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(glow).rounded_rectangle((x0 - 6, y0 - 6, x0 + pw + 6, y0 + ph + 6), ph // 2 + 6, fill=VIOLET + (150,))
    img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(14)))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((x0, y0, x0 + pw, y0 + ph), ph // 2, fill=(12, 8, 22, 225), outline=VIOLET + (255,), width=4)
    x, ty = x0 + int(55 * k), y0 + int(22 * k)
    for t, col in parts:
        d.text((x, ty), t, font=f, fill=col + (255,))
        x += f.getlength(t)
    return img

def main():
    src, out = sys.argv[1], sys.argv[2]
    cy = int(sys.argv[3]) if len(sys.argv) > 3 else 250
    size = int(sys.argv[4]) if len(sys.argv) > 4 else 60
    with tempfile.TemporaryDirectory() as td:
        p = os.path.join(td, "pill.png")
        pill(cy, size).save(p)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-loop", "1", "-i", p,
            "-filter_complex", "[1:v]format=rgba[o];[0:v][o]overlay=0:0:shortest=1:format=auto,format=yuv420p[v]",
            "-map", "[v]", "-map", "0:a?", "-c:v", "libx264", "-preset", "slow", "-crf", "16",
            "-profile:v", "high", "-movflags", "+faststart", "-c:a", "copy", out], check=True)

if __name__ == "__main__":
    main()
