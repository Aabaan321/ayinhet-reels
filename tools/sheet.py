import sys,subprocess,numpy as np
from PIL import Image,ImageDraw
f=sys.argv[1];out=sys.argv[2]
L=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
ts=[round(t,2) for t in np.arange(0.03,L-3,1.5)]+[round(L-3+i*0.5,2) for i in range(6)]
ims=[];bad=[]
for t in ts:
    r=subprocess.run(['ffmpeg','-loglevel','error','-ss',str(t),'-i',f,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-s','270x480','-'],capture_output=True).stdout
    if len(r)<270*480*3: continue
    im=Image.frombytes('RGB',(270,480),r[:270*480*3]);m=np.asarray(im).mean()
    if m<8: bad.append(t)
    d=ImageDraw.Draw(im);d.text((4,4),f'{t:.1f}s',fill=(0,255,0));ims.append(im)
cols=8;rows=(len(ims)+cols-1)//cols;sh=Image.new('RGB',(270*cols,480*rows))
for i,im in enumerate(ims):sh.paste(im,((i%cols)*270,(i//cols)*480))
sh.save(out,quality=80);print(f,'len',round(L,1),'black frames at',bad)
# audio check
a=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
print([l.split('] ')[1] for l in a.splitlines() if 'mean_volume' in l or 'max_volume' in l])
