import sys,glob
from PIL import Image, ImageDraw
d=sys.argv[1]; fs=sorted(glob.glob(d+'/s_*.jpg'),key=lambda s:float(s.split('_')[-1][:-4]))
cols=int(sys.argv[3]) if len(sys.argv)>3 else 5; w,h=270,480
rows=(len(fs)+cols-1)//cols; S=Image.new('RGB',(w*cols,h*rows),'black'); D=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    S.paste(Image.open(f).resize((w,h)),((i%cols)*w,(i//cols)*h)); D.text(((i%cols)*w+6,(i//cols)*h+6),f.split('_')[-1][:-4],fill='yellow')
S.save(sys.argv[2],quality=90)
