import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); Lx = {l['id']: l for l in T['lines']}
S = lambda i: Lx[i]['start']; E = lambda i: Lx[i]['end']
sn = '/home/claude/sk/snd/'; sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
sy = lambda kind, t, g=0, dur=1: sfx.append({'synth': kind, 't': round(max(0, t), 3), 'gain': g, 'dur': dur})
cj = json.load(open(f'{k}/cuts.json')); TE = cj['te']; CUTS = [c for c in cj['cuts'] if c < TE - .05]
reach = k in ('haggle', 'table')
pad = 1.6 if reach else .5; D = T['total'] + pad
a('pop.wav', .05, -6); a('impact.wav', .05, -16)
for c in CUTS: a('whoosh.wav', c - .12, -14)
bed = [(0, TE)]
if k == 'print':
    a('ring.wav', .15, -18); a('buzz.wav', S('l2') - .2, -16)
    t0 = S('l2')
    while t0 < E('l4'): a('buzz.wav', t0, -24); t0 += .35
    a('impact.wav', S('l3') + .1, -12); a('write.wav', S('l4'), -14); a('ding.wav', E('l4'), -14); sy('scratch', E('l5') - .3, -14, .5)
    a('doorbell.wav', S('l6') - .3, -16); a('impact.wav', S('l7') - .25, -8); a('shimmer.wav', S('l7') - .25, -14); a('boing.wav', S('l9') + 1.1, -12)
elif k == 'repair':
    a('doorbell.wav', .2, -16); a('ding.wav', S('l2'), -14); sy('tiptoe', E('l2') + .3, -16, 1.6)
    sy('chip', S('l4') - .4, -12, 1.4); a('doorbell.wav', E('l4') + .35, -16); a('impact.wav', S('l6') + .9, -10)
    sy('scratch', E('l7') + .1, -14, .4); a('impact.wav', S('l8') - .05, -8); a('boing.wav', E('l8') + .1, -12)
elif k == 'tutor':
    a('ring.wav', .15, -18); a('click.wav', S('l2') - .2, -10); sy('bell', E('l2') + .3, -16, .6); a('pop.wav', S('l3'), -12)
    a('write.wav', S('l4'), -16); sy('bell', E('l4') + .3, -16, .6); a('impact.wav', S('l4b') + .2, -12); sy('scratch', E('l4c') + .1, -16, .4)
    a('shimmer.wav', S('l5'), -12); a('impact.wav', S('l6') - .1, -10); a('ding.wav', S('l6') + .2, -12); a('boing.wav', S('l7') + .4, -12)
elif k == 'haggle':
    a('doorbell.wav', .3, -14)
    for c in ('l3', 'l5', 'l7', 'l9'): a('pop.wav', S(c) + .05, -8); a('ding.wav', S(c) + .1, -14)
    a('impact.wav', S('l6') + .3, -12); sy('crickets', E('l10') - .4, -10, 1.0); a('doorbell.wav', S('l11') - .5, -14); a('impact.wav', S('l11') + .9, -8); a('boing.wav', S('l11') + 1.0, -10)
elif k == 'table':
    a('doorbell.wav', .3, -14); a('write.wav', S('l3'), -16); sy('scratch', E('l4'), -16, .4); a('impact.wav', S('l5') + 1.0, -12)
    sy('crickets', S('l5') + 1.0, -8, 1.6); a('whoosh.wav', S('l5') + 1.1, -14); sy('tiptoe', E('l5') + .5, -18, 1.2)
    a('shimmer.wav', S('l6'), -12); a('ding.wav', S('l7'), -12); a('impact.wav', S('l8') + .8, -8); a('boing.wav', S('l8') + .9, -12)
music = [{'file': sn + f'bed_{k}.wav', 'start': s, 'end': e, 'gain': -12, 'fade_in': .03, 'fade_out': .12} for (s, e) in bed]
a('whoosh.wav', TE - .15, -8); a('riser.wav', TE - 1.1, -20); a('shimmer.wav', TE + .2, -14)
if reach:
    a('pop.wav', TE + .4, -8)
    for j in range(8): a('click.wav', TE + .95 + j * .13, -14)
    a('ding.wav', TE + 2.15, -10)
else:
    a('pop.wav', S('e2'), -5); a('ding.wav', S('e2') + .05, -12)
    for j in range(1, 3): a('whoosh.wav', TE + .2 + j * 2.3 - .12, -12)
music.append({'file': sn + 'bed_end.wav', 'start': TE - .1, 'end': D, 'gain': -12, 'fade_in': .15, 'fade_out': .5})
json.dump({'sfx': sfx, 'music': music, 'duck': 9}, open(f'{k}/events.json', 'w'))
T['total'] = D; json.dump(T, open(f'{k}/timeline_mix.json', 'w')); print(k, 'events', len(sfx), 'TE', TE, 'D', round(D, 2))
