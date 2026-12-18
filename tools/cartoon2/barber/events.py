import json
T=json.load(open('tl/timeline.json'));L={l['id']:l for l in T['lines']}
S=lambda i:L[i]['start']; En=lambda i:L[i]['end']
D2=En('l4')+.1; D3=S('l8')-.15; D3S=En('l8')+.1; T_ST=S('l13')-.25; T_BK=S('l14')-.5; T_F=S('l15')-.2; T_G=S('l16')-.3; D=T['total']
sn='/home/claude/cart/snd/'
sfx=[]
a=lambda f,t,g=0,**k: sfx.append({'file':f if f.endswith('.mp3') else sn+f,'t':round(t,3),'gain':g,**k})
syn=lambda k,t,d,g: sfx.append({'synth':k,'t':round(t,3),'dur':d,'gain':g})
syn('bell',.25,1.0,-8); syn('bell',S('l5')-.55,1.0,-8); syn('bell',S('l9')-.55,1.0,-8)
syn('snip',.1,S('l2')-.3,-18); syn('snip',D2+.6,S('l5')-.5-(D2+.6),-18); syn('snip',D3S,S('l9')-.4-D3S,-18)
a('pop.mp3',S('l1')+2.3,-6)
a('whoosh-short.mp3',D2-.05,-9); a('pop.mp3',D2+.3,-6)
a('pop.mp3',S('l7')+.3,-8)
a('riser.wav',D3-.6,-16); a('impact.wav',D3+.25,-12); a('pop.mp3',D3+.45,-7)
a('pop.mp3',S('l10')+.2,-6); a('impact-bass-1.mp3',S('l11')-.05,-12); a('whoosh-short.mp3',S('l11')+1.3,-9)
a('whoosh-heavy.wav',T_ST-.25,-11); syn('tiptoe',T_ST,T_BK-T_ST,-9); a('pop.mp3',T_ST+.4,-8)
a('whoosh-heavy.wav',T_BK-.25,-11); syn('bell',T_BK-.1,1.0,-9)
sfx.append({'synth':'scratch','t':En('l14')-.1,'dur':.5,'gain':-4}); a('impact-bass-2.mp3',En('l14')-.05,-10)
a('impact-bass-2.mp3',S('l15')+.02,-14); a('impact-bass-1.mp3',S('l15')+1.7,-14)
a('riser.wav',T_G-1.0,-18); a('whoosh-cinematic.mp3',T_G-.1,-11); a('shimmer.wav',T_G,-14)
a('whoosh.wav',S('l17')-.25,-14); a('pop.mp3',En('l17')-1.4,-6); a('key-press.mp3',En('l17')-1.1,-9)
music=[{'file':'/home/claude/cart/barber/snd/bed.wav','start':0,'end':T_ST-.05,'gain':-8,'fade_out':.25},
       {'file':sn+'bed_end.wav','start':T_G,'end':D,'gain':-10,'fade_in':.1,'fade_out':.4}]
json.dump({'sfx':sfx,'music':music,'duck':12,'vo_gain':2},open('tl/events.json','w'),indent=0)
