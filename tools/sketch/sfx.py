import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=48000; R=np.random.default_rng(3); D='/home/claude/sk/snd/'
t_=lambda d: np.arange(int(d*SR))/SR
def w(n,y): y=y/ (np.abs(y).max()+1e-9)*.9; sf.write(D+n, np.stack([y,y],1).astype(np.float32), SR)
def bp(y,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),y)
t=t_(.12); w('pop.wav', np.sin(2*np.pi*(600+900*np.exp(-t*40))*t)*np.exp(-t*35))
t=t_(.05); w('click.wav', R.standard_normal(len(t))*np.exp(-t*300)+np.sin(2*np.pi*3000*t)*np.exp(-t*200))
t=t_(.45); n=R.standard_normal(len(t)); y=np.zeros_like(t)
for i in range(0,len(t),480): f=300+3000*(i/len(t)); y[i:i+480]=bp(n[i:i+480],max(50,f*.6),min(23000,f*1.4))
w('whoosh.wav', y*np.sin(np.pi*t/.45)**2)
t=t_(.9); w('impact.wav', np.sin(2*np.pi*(55+80*np.exp(-t*12))*t)*np.exp(-t*4.5)+bp(R.standard_normal(len(t)),80,2000)*np.exp(-t*18)*.6)
t=t_(1.2); w('riser.wav', bp(R.standard_normal(len(t)),300,6000)*(t/1.2)**2+np.sin(2*np.pi*(200+600*(t/1.2)**2)*t)*(t/1.2)**2*.4)
t=t_(1.0); y=np.zeros_like(t)
for f,s0 in [(1568,0),(2093,.12)]: s=int(s0*SR); tt=t[s:]-t[s]; y[s:]+=(np.sin(2*np.pi*f*tt)+.3*np.sin(2*np.pi*f*2.7*tt))*np.exp(-tt*5)
w('ding.wav', y)
t=t_(1.1); f=900+300*np.sin(2*np.pi*7*t); ph=np.cumsum(2*np.pi*f/SR); w('screech.wav', (np.sin(ph)*.5+bp(R.standard_normal(len(t)),1500,5000)*.8)*np.minimum(1,t*20)*np.exp(-t*1.6))
t=t_(1.6); rpm=60+120*np.minimum(1,t/1.0); ph=np.cumsum(2*np.pi*rpm/SR); y=np.sign(np.sin(ph))*.4+np.sin(ph*2)*.3+bp(R.standard_normal(len(t)),60,800)*.4
w('vroom.wav', sosfilt(butter(2,900,'low',fs=SR,output='sos'),y)*np.minimum(1,t*8)*np.exp(-np.maximum(0,t-1.1)*6))
t=t_(1.3); y=np.zeros_like(t)
for f,s0 in [(659,0),(523,.45)]: s=int(s0*SR); tt=t[s:]-t[s]; y[s:]+=(np.sin(2*np.pi*f*tt)+.5*np.sin(2*np.pi*f*2*tt)+.2*np.sin(2*np.pi*f*3*tt))*np.exp(-tt*2.5)
w('doorbell.wav', y)
t=t_(.9); y=np.zeros_like(t)
for s0 in [0,.22,.44]: s=int(s0*SR); tt=t[s:]-t[s]; y[s:]+=np.sin(2*np.pi*(180+200*np.exp(-tt*50))*tt)*np.exp(-tt*30)+bp(R.standard_normal(len(tt)),200,1500)*np.exp(-tt*60)*.5
w('knock.wav', y)
t=t_(2.0); y=np.zeros_like(t)
for k in range(2):
  for j in range(10): s=int((k*1.0+j*.05)*SR); e=s+int(.045*SR); tt=t[s:e]-t[s]; y[s:e]+=np.sin(2*np.pi*(1300 if j%2 else 1650)*tt)
w('ring.wav', y*.8)
t=t_(.35); w('buzz.wav', np.sign(np.sin(2*np.pi*170*t))*np.exp(-t*4)*(np.sin(2*np.pi*12*t)>0))
t=t_(.7); y=np.zeros_like(t)
for f in [523,659,784,1046]: y+=np.sin(2*np.pi*f*t)*np.exp(-t*3)*(t>([523,659,784,1046].index(f)*.06))
w('shimmer.wav', y)
t=t_(.6); w('boing.wav', np.sin(np.cumsum(2*np.pi*(200+120*np.sin(2*np.pi*9*t)*np.exp(-t*4))/SR))*np.exp(-t*5))
t=t_(.25); w('write.wav', bp(R.standard_normal(len(t)),2500,7000)*(np.sin(2*np.pi*14*t)>0)*np.exp(-t*2))
print('ok')
