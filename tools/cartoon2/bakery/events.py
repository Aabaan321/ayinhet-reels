import json
T=json.load(open('tl/timeline.json'));L={l['id']:l for l in T['lines']}
S=lambda i:L[i]['start']; En=lambda i:L[i]['end']; D=T['total']
T_B=S('l2')-.3; T_C=En('l3')+.3; T_D=S('l5')-.3; T_E=En('l6')+.3; T_F=S('l8')-.25; T_G=S('l9')-.3; T_H=En('l10')+.3; T_I=S('l13')-.2; T_J=S('l14')-.3
sn='/home/claude/cart/bakery/snd/'; sfx=[]
a=lambda f,t,g=0: sfx.append({'file':f if f.endswith('.mp3') else sn+f,'t':round(t,3),'gain':g})
r=lambda t,g=-12: sfx.append({'synth':'ring','t':round(t,3),'dur':.9,'gain':g})
a('pop.mp3',S('l1')+2.55,-4)
for tb in (T_B,T_D,T_G): r(tb-.5); a('whoosh.wav',tb-.2,-12); a('pop.mp3',tb+.15,-9)
for w in ('l3','l6','l10'): a('typing.mp3',S(w)-.8 if w!='l3' else S('l2')+1.0,-14); a('ping.mp3',S(w)+.1,-10)
for tc in (T_C,T_E): a('whoosh-short.mp3',tc-.15,-10); a('chime.mp3',tc+.05,-9)
a('error.mp3',S('l4')+.15,-12); a('pop.mp3',S('l7')+.1,-8); a('pop.mp3',S('l4')+.15,-8)
a('whoosh-heavy.wav',T_F-.45,-14); a('sub-drop.wav',S('l8')+1.0,-16); a('sparkle.mp3',S('l8')+1.1,-12)
a('whoosh-short.mp3',T_H-.15,-10)
sfx.append({'synth':'scratch','t':S('l11')-.12,'dur':.5,'gain':-5}); a('pop.mp3',S('l11')+.05,-8); sfx.append({'synth':'crickets','t':En('l11')-.05,'dur':.9,'gain':-14})
a('impact-bass-2.mp3',S('l13')+.0,-14); a('impact-bass-1.mp3',S('l13')+1.25,-14)
a('riser.wav',T_J-1.0,-18); a('whoosh-cinematic.mp3',T_J-.1,-11); a('shimmer.wav',T_J,-14)
a('whoosh.wav',S('l15')-.25,-14); a('pop.mp3',En('l15')-1.6,-6); a('key-press.mp3',En('l15')-1.3,-10)
music=[{'file':sn+'bed.wav','start':0,'end':S('l11')-.15,'gain':-9,'fade_out':.05},
       {'file':sn+'bed.wav','start':S('l12')+.1,'end':T_J-.05,'gain':-14,'fade_in':.4,'fade_out':.2},
       {'file':sn+'bed_end.wav','start':T_J,'end':D,'gain':-10,'fade_in':.1,'fade_out':.4}]
json.dump({'sfx':sfx,'music':music,'duck':12,'vo_gain':2},open('tl/events.json','w'))
