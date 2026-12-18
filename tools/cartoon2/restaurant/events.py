import json
T=json.load(open('tl/timeline.json'));L={l['id']:l for l in T['lines']}
S=lambda i:L[i]['start']; En=lambda i:L[i]['end']
T_B=S('l2')-.25; T_C=S('l4')-.3; T_D=S('l6')-.25; T_E=S('l9')-.3; T_F=S('l12')-.4; T_G=S('l13')-.15; T_H=S('l14')-.3; D=T['total']
sn='/home/claude/cart/snd/'
sfx=[]
a=lambda f,t,g=0,**k: sfx.append({'file':f if f.endswith('.mp3') else sn+f,'t':round(t,3),'gain':g,**k})
a('pop.mp3',.25,-8); a('pop.mp3',S('l1')+2.7,-5)
a('notification.mp3',T_B-.15,-10); a('whoosh.wav',T_B-.2,-12); a('typing.mp3',S('l2')+.2,-14); a('pop.mp3',S('l3')+1.0,-7)
a('sub-drop.wav',T_C,-14); a('shimmer.wav',T_C+.1,-16)
t=T_C+.95
while t<T_D-.2: a('tick.wav',t,-14); t+=.5
sfx.append({'synth':'crickets','t':S('l5')+.4,'dur':T_D-S('l5')-.6,'gain':-7})
a('sub-drop.wav',T_D,-18); a('notification.mp3',En('l6')+.05,-14)
a('pop.mp3',S('l6')+1.3,-8); a('click.mp3',S('l7')-.3,-12); a('whoosh-short.mp3',En('l8')+.15,-12); a('pop.mp3',En('l8')+.8,-8)
a('notification.mp3',T_E-.15,-12); a('notification.mp3',S('l9')+1.45,-14)
a('pop.mp3',S('l10')+.9,-8)
sfx.append({'synth':'scratch','t':En('l11')+.05,'dur':.5,'gain':-8})
a('whoosh-heavy.wav',T_F-.25,-14); a('pop.mp3',S('l12')+.9,-6)
a('impact-bass-2.mp3',S('l13')-.02,-14); a('impact-bass-1.mp3',S('l13')+1.15,-14)
a('riser.wav',T_H-1.0,-18); a('whoosh-cinematic.mp3',T_H-.1,-11); a('shimmer.wav',T_H,-14)
a('whoosh.wav',S('l15')-.25,-14); a('pop.mp3',En('l15')-1.6,-6); a('key-press.mp3',En('l15')-1.3,-10)
music=[{'file':sn+'bed_rs.wav','start':0,'end':T_C,'gain':-8,'fade_out':.3},
       {'file':sn+'bed_rs.wav','start':S('l6')+.6,'end':T_F-.05,'gain':-11,'fade_in':.5,'fade_out':.05},
       {'file':sn+'bed_rs2.wav','start':T_F,'end':T_G,'gain':-11,'fade_in':.05,'fade_out':.1},
       {'file':sn+'bed_end.wav','start':T_H,'end':D,'gain':-10,'fade_in':.1,'fade_out':.4}]
json.dump({'sfx':sfx,'music':music,'duck':12,'vo_gain':2},open('tl/events.json','w'),indent=0)
