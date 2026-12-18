import json
T=json.load(open('tl/timeline.json'));L={l['id']:l for l in T['lines']}
S=lambda i:L[i]['start']; En=lambda i:L[i]['end']
T_A2=S('l2')-.2; T_C=S('l5')-.55; T_E=S('l15')-.3; T_F=S('l16')-.2; T_G=S('l17')-.3; D=T['total']
sn='/home/claude/cart/snd/'
sfx=[]
a=lambda f,t,g=0: sfx.append({'file':f if f.endswith('.mp3') else sn+f,'t':round(t,3),'gain':g})
a('pop.mp3',.55,-6); a('camera-shutter.wav' if False else 'click.mp3',1.0,-8)
a('whoosh.wav',T_A2-.2,-8); a('pop.mp3',S('l3')+.1,-3); a('impact.wav',S('l3')+.1,-14); a('pop.mp3',S('l4')+.35,-6)
a('whoosh-heavy.wav',T_C-.4,-8)
# message arrivals (match re.js buildMsgs)
t0=T_C+.15
arr=[t0+i*.3 for i in range(4)]+[S('l5')-.35,S('l5')+.55,S('l5')+.8,S('l6')-.55,S('l8')+.05,En('l8')-.1,En('l9')+.1]
for x in arr: a('notification.mp3',x,-14); a('pop.mp3',x,-12)
a('impact-bass-1.mp3',S('l6')-.55,-12)
a('typing.mp3',S('l7')-.1,-10); a('click.mp3',S('l7')+.9,-6)
a('whoosh-short.mp3',S('l10')-.1,-10); a('impact-bass-2.mp3',S('l10')+.15,-14)
for i in range(7): a('pop.mp3',S('l11')-.25+i*.16,-13)
a('riser.wav',S('l12')-.1,-16); a('impact.wav',S('l12')+1.15,-12); a('sparkle.mp3',S('l12')+1.15,-8)
a('whoosh-short.mp3',S('l14')+.5,-8); a('click.mp3',S('l15')-.9,-5); a('chime.mp3',S('l15')-.7,-9)
a('whoosh.wav',T_E-.2,-10); a('pop.mp3',S('l15')+.2,-6); a('click.mp3',En('l15')-.25,-4)
a('impact-bass-2.mp3',S('l16')-.02,-13); a('impact-bass-1.mp3',S('l16')+1.0,-14)
a('riser.wav',T_G-1.0,-18); a('whoosh-cinematic.mp3',T_G-.1,-11); a('shimmer.wav',T_G,-14)
a('whoosh.wav',S('l18')-.25,-14); a('pop.mp3',En('l18')-1.4,-4); a('key-press.mp3',En('l18')-1.1,-8)
music=[{'file':sn+'bed_warm.wav','start':0,'end':S('l10')-.1,'gain':-8,'fade_out':.2},
       {'file':sn+'bed_warm.wav','start':S('l11')-.3,'end':T_F-.05,'gain':-9,'fade_in':.3,'fade_out':.05},
       {'file':sn+'bed_end.wav','start':T_G,'end':D,'gain':-10,'fade_in':.1,'fade_out':.4}]
json.dump({'sfx':sfx,'music':music,'duck':12,'vo_gain':2},open('tl/events.json','w'))
