import sys, os
from PIL import Image
src, out, picks = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
os.makedirs(out, exist_ok=True)
for f in os.listdir(out): os.remove(os.path.join(out, f))
ims = [Image.open(os.path.join(src, p)).convert('RGB') for p in picks]
W, H = ims[0].size; seg = [26, 25, 25][:len(ims)]; n = 0
def zoom(im, k):
    z = 1 + 0.07 * k; w, h = int(W / z), int(H / z); x = (W - w) // 2; y = (H - h) // 2
    return im.crop((x, y, x + w, y + h)).resize((W, H), Image.LANCZOS)
for si, im in enumerate(ims):
    for j in range(seg[si]):
        fr = zoom(im, j / seg[si])
        if si + 1 < len(ims) and j >= seg[si] - 5: fr = Image.blend(fr, zoom(ims[si + 1], 0), (j - (seg[si] - 5) + 1) / 6)
        fr.save(f'{out}/f{n:05d}.jpg', quality=92); n += 1
print(n)
