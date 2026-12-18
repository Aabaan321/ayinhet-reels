import json
T=json.load(open('r1/timeline.json'));L={l['id']:l for l in T['lines']}
S=lambda i:L[i]['start']; En=lambda i:L[i]['end']
T_B=S('l4')-.3; T_C=S('l6')-.45; T_D=S('l11')-.25; T_F=S('l18')-.2; T_G=S('l19')-.3; D=T['total']
sn='/home/claude/cart/snd/'
sfx=[]
a=lambda f,t,g=0,**k: sfx.append({'file':f if f.endswith('.mp3') else sn+f,'t':round(t,3),'gain':g,**k})
a('pop.wav',.06,-4); a('pop.mp3',S('l1')+1.25,-3); a('pop.mp3',S('l3')+1.0,-2); a('impact.wav',S('l3')+1.0,-12)
a('whoosh.wav',T_B-.2,-6); a('pop.mp3',S('l4')+.25,-5); a('typing.mp3',S('l5')-.1,-8); a('click.mp3',En('l5')+.3,-4)
a('whoosh-heavy.wav',T_C-.4,-5)
t=T_C+.1
while t<S('l7')-.3: a('tick.wav',t,-10); t+=.5
a('impact-bass-1.mp3',S('l7')-.25,-10); sfx.append({'synth':'chip','t':S('l7')-.2,'dur':S('l9')-.1-(S('l7')-.2),'gain':-9})
a('click.mp3',S('l8')+.2,-4); a('error.mp3',S('l9')-.15,-10); a('whoosh-short.mp3',S('l9')-.1,-5)
a('click.mp3',S('l10')+.3,-4); a('notification.mp3',S('l10')+.5,-6); a('pop.mp3',S('l10'),-6)
a('whoosh-heavy.wav',T_D-.3,-9); a('sub-drop.wav',S('l11')-.35,-12); sfx.append({'synth':'crickets','t':T_D+.1,'dur':S('l14')-.3-T_D,'gain':-12})
a('sparkle.mp3',S('l14')+.3,-6); a('pop.mp3',S('l15')+.1,-5); a('whoosh-short.mp3',S('l17')+.05,-8); a('chime.mp3',S('l17')+.4,-10)
sfx.append({'synth':'scratch','t':En('l17')-.05,'dur':.5,'gain':-3})
a('impact-bass-2.mp3',S('l18')-.02,-13); a('impact-bass-1.mp3',S('l18')+1.0,-14)
a('riser.wav',T_G-1.0,-18); a('whoosh-cinematic.mp3',T_G-.1,-11); a('shimmer.wav',T_G,-14)
a('whoosh.wav',S('l20')-.25,-14); a('pop.mp3',En('l20')-1.4,-4); a('key-press.mp3',En('l20')-1.1,-8)
music=[{'file':sn+'bed_warm.wav','start':0,'end':T_D-.05,'gain':-7,'fade_out':.25},
       {'file':sn+'bed_warm.wav','start':S('l12')-.2,'end':En('l17')-.05,'gain':-11,'fade_in':.6,'fade_out':.03},
       {'file':sn+'bed_end.wav','start':T_G,'end':D,'gain':-10,'fade_in':.1,'fade_out':.4}]
json.dump({'sfx':sfx,'music':music,'duck':12,'vo_gain':2},open('r1/events.json','w'),indent=0)
