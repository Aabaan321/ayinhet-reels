import numpy as np, soundfile as sf, sys
from scipy.signal import butter, sosfilt
SR=48000; out=sys.argv[1]; R=np.random.default_rng(3)
def t_(d): return np.arange(int(d*SR))/SR
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f): return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f): return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
def norm(x,p=.8): return x/(np.abs(x).max()+1e-9)*p
def st(x,w=.0): return np.stack([x,x],1).astype(np.float32)
def save(n,x): sf.write(f'{out}/{n}.wav',st(x),SR)
def sweep_noise(d,f0,f1,shape):
    t=t_(d); n=R.standard_normal(len(t)); y=np.zeros_like(t); bl=2048
    for i in range(0,len(t),bl):
        k=i/len(t); f=f0*(f1/f0)**k; y[i:i+bl]=bp(n[i:i+bl+0],max(40,f*.6),min(20000,f*1.6))[:len(y[i:i+bl])]
    return y*shape(t/d)
save('whoosh',norm(sweep_noise(.45,400,4000,lambda k:np.sin(np.pi*k)**2),.6))
save('whoosh-heavy',norm(sweep_noise(.7,150,3000,lambda k:np.sin(np.pi*k)**1.5)+lp(R.standard_normal(int(.7*SR)),200)*np.sin(np.pi*t_(.7)/.7)*.5,.8))
t=t_(2.0); save('riser',norm(sweep_noise(2.0,300,9000,lambda k:k**2)+np.sin(2*np.pi*np.cumsum(200+800*(t/2)**2)/SR)*(t/2)**2*.3,.6))
t=t_(1.2); save('impact',norm(np.sin(2*np.pi*55*t)*np.exp(-t*4)+lp(R.standard_normal(len(t)),900)*np.exp(-t*12)*.6,.9))
t=t_(1.4); save('sub-drop',norm(np.sin(2*np.pi*np.cumsum(90*np.exp(-t*1.6)+30)/SR)*np.exp(-t*1.8),.9))
t=t_(.05); save('tick',norm(hp(R.standard_normal(len(t)),3000)*np.exp(-t*160),.5))
t=t_(.06); save('click',norm(np.sin(2*np.pi*2200*t)*np.exp(-t*120)+hp(R.standard_normal(len(t)),4000)*np.exp(-t*200)*.4,.5))
t=t_(1.6); save('shimmer',norm(sum(np.sin(2*np.pi*f*t+i)*np.exp(-t*(2+i*.4)) for i,f in enumerate([1568,2093,2637,3136,4186]))*(1-np.exp(-t*40)),.4))
t=t_(.18); f=np.cumsum(500+1400*np.exp(-t*30))/SR; save('pop',norm(np.sin(2*np.pi*f)*np.exp(-t*28),.7))
t=t_(.5); save('hit',norm(np.sin(2*np.pi*80*t)*np.exp(-t*10)+bp(R.standard_normal(len(t)),800,5000)*np.exp(-t*25)*.7,.9))
t=t_(.6); save('ding',norm(np.sin(2*np.pi*2637*t)*np.exp(-t*5)+np.sin(2*np.pi*3951*t)*np.exp(-t*7)*.5,.5))
t=t_(.35); save('notif',norm(np.concatenate([np.sin(2*np.pi*1318*t_(.12))*np.exp(-t_(.12)*15),np.sin(2*np.pi*1760*t_(.23))*np.exp(-t_(.23)*10)]),.5))
t=t_(.4); save('knock',norm(np.concatenate([ (lp(R.standard_normal(int(.05*SR)),600)+np.sin(2*np.pi*120*t_(.05)))*np.exp(-t_(.05)*60), np.zeros(int(.12*SR))]*3),.8))
print('ok')
