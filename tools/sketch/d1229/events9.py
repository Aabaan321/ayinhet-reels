import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); Lx = {l['id']: l for l in T['lines']}
S = lambda i: Lx[i]['start']; E = lambda i: Lx[i]['end']
sn = '/home/claude/sk/snd/'; sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
sy = lambda kind, t, g=0, dur=1: sfx.append({'synth': kind, 't': round(max(0, t), 3), 'gain': g, 'dur': dur})
cj = json.load(open(f'{k}/cuts.json')); TE = cj['te']; CUTS = [c for c in cj['cuts'] if c < TE - .05]
reach = k in ('tomorrow', 'cafe')
pad = 1.6 if reach else .5; D = T['total'] + pad
a('pop.wav', .05, -6); a('impact.wav', .05, -16)
for c in CUTS: a('whoosh.wav', c - .12, -14)
bed = [(0, TE)]
if k == 'paint':
    a('ring.wav', .15, -18)
    t0 = S('l2') - .2
    while t0 < E('l4'): a('buzz.wav', t0, -22); t0 += .35
    a('impact.wav', S('l3') + .1, -12); a('write.wav', S('l4'), -14); a('ding.wav', E('l4'), -14); sy('scratch', E('l5') - .3, -14, .5)
    a('whoosh.wav', E('l5') + .4, -10); a('shimmer.wav', S('l6'), -12); a('impact.wav', S('l7') - .1, -8); a('boing.wav', S('l8'), -12); a('pop.wav', S('l8') + .3, -10)
elif k == 'ring':
    a('ring.wav', .15, -18)
    t0 = S('l2') - .2
    while t0 < E('l4'): a('buzz.wav', t0, -24); t0 += .35
    a('impact.wav', S('l3') + .1, -12); a('write.wav', S('l4'), -14); a('ding.wav', E('l4'), -14); sy('scratch', E('l5') - .3, -14, .5)
    a('shimmer.wav', S('l6') + .3, -12); a('impact.wav', S('l7') - .15, -6); sy('scratch', S('l7'), -12, .4); a('boing.wav', S('l8') + .2, -12); a('impact.wav', S('l9') + .1, -10)
elif k == 'travel':
    a('ring.wav', .15, -18); a('click.wav', S('l2') - .2, -10); a('write.wav', S('l2') + .4, -18); sy('bell', E('l2') + .3, -16, .6)
    a('pop.wav', S('l3'), -12); sy('tiptoe', E('l4') - .2, -16, 1.0); a('shimmer.wav', E('l4') + .3, -10); a('whoosh.wav', E('l4') + .25, -10)
    a('pop.wav', S('l6'), -8); a('impact.wav', S('l7') - .1, -8); sy('scratch', S('l7'), -12, .4); a('boing.wav', S('l8') + 1.0, -12)
elif k == 'tomorrow':
    a('doorbell.wav', .3, -14); a('pop.wav', S('l3') + .05, -8); a('ding.wav', S('l3') + .1, -14); a('doorbell.wav', E('l5') - .3, -16)
    M = E('l5') + .1; seg = (S('l6') - .1 - M) / 3
    for j in range(3): a('impact.wav', M + j * seg, -12); a('whoosh.wav', M + j * seg - .1, -14)
    sy('crickets', M, -10, seg * 3); a('doorbell.wav', S('l6') - .4, -14); a('ding.wav', S('l7') + .1, -14); a('impact.wav', E('l8') + .1, -6); a('boing.wav', E('l8') + .2, -10)
elif k == 'cafe':
    a('doorbell.wav', .3, -14); a('pop.wav', S('l3') - .1, -10); a('impact.wav', S('l3') + .9, -12); sy('scratch', S('l4'), -16, .4)
    a('impact.wav', S('l6') + .1, -10); a('pop.wav', S('l8') + .2, -10); sy('crickets', E('l8') - .2, -12, .6); a('shimmer.wav', S('l9') + .1, -10); a('ding.wav', S('l9') + 1.2, -12)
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
