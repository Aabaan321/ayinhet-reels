import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); Lx = {l['id']: l for l in T['lines']}
S = lambda i: Lx[i]['start']; E = lambda i: Lx[i]['end']
sn = '/home/claude/sk/snd/'; sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
sy = lambda kind, t, g=0, dur=1: sfx.append({'synth': kind, 't': round(max(0, t), 3), 'gain': g, 'dur': dur})
cj = json.load(open(f'{k}/cuts.json')); TE = cj['te']; CUTS = [c for c in cj['cuts'] if c < TE - .05]
reach = k in ('hi', 'spot')
pad = 1.6 if reach else .5; D = T['total'] + pad
a('pop.wav', .05, -6); a('impact.wav', .05, -16)
for c in CUTS: a('whoosh.wav', c - .12, -14)
bed = [(0, TE)]
if k == 'balloon':
    a('ring.wav', .15, -18)
    t0 = S('l2') - .2
    while t0 < E('l4'): a('buzz.wav', t0, -24); t0 += .35
    a('impact.wav', S('l3') + .1, -12); a('write.wav', S('l4'), -14); a('ding.wav', E('l4'), -14); sy('scratch', E('l5') - .3, -14, .5)
    a('pop.wav', S('l6') - .2, -6); a('shimmer.wav', S('l6'), -10); a('impact.wav', S('l6') + .2, -10); sy('crickets', S('l7') - .1, -14, .6); a('boing.wav', S('l8') + .1, -12)
elif k == 'kitchen':
    a('ring.wav', .15, -18); a('ding.wav', S('l2'), -14); sy('scratch', E('l3') - .1, -16, .4); a('pop.wav', S('l4') + .5, -12); a('pop.wav', S('l4') + 1.6, -12); a('pop.wav', S('l4') + 2.6, -12)
    a('whoosh.wav', E('l4') + .2, -10); sy('tiptoe', E('l4') + .3, -14, 1.4); a('impact.wav', S('l6') + .9, -10); sy('crickets', E('l6'), -12, .6); a('ring.wav', S('l7') - .3, -18); a('boing.wav', S('l8') + .6, -12)
elif k == 'venue':
    a('ring.wav', .15, -18); a('click.wav', S('l2') - .2, -10); sy('bell', E('l2') + .2, -16, .6); a('pop.wav', S('l3'), -12); sy('tiptoe', E('l4'), -16, 1.0)
    a('shimmer.wav', E('l4') + .3, -10); a('ring.wav', S('l5') - .4, -14); a('impact.wav', S('l6') + 1.0, -8); a('boing.wav', E('l6') - .3, -12)
elif k == 'hi':
    a('ding.wav', .35, -8); a('click.wav', S('l2'), -12)
    for j in range(10): a('click.wav', S('l2') + .2 + j * .12, -18)
    a('pop.wav', E('l2') - .4, -10); M = E('l2') + .15; seg = (S('l3') - .75 - M) / 3
    for j in range(3): a('impact.wav', M + j * seg, -12)
    sy('crickets', M, -10, seg * 3); a('ding.wav', S('l3') - .6, -6); a('impact.wav', S('l3'), -10); a('pop.wav', E('l3') - .3, -10); a('ding.wav', E('l3') + .25, -6); a('impact.wav', S('l4'), -8)
    a('pop.wav', E('l4') + .15, -12); a('impact.wav', E('l4') + .85, -6); a('boing.wav', E('l4') + .9, -10)
elif k == 'spot':
    for j in range(5): sy('bell', .6 + j * (S('l2') - .7) / 5, -18, .3)
    a('ding.wav', S('l2') - .1, -8)
    for c in ('l2', 'l3', 'l4', 'l5', 'l6'): a('pop.wav', S(c) + .2, -8); sy('scratch', S(c) + .2, -18, .3)
    a('whoosh.wav', S('l7') - .2, -10); a('boing.wav', E('l7') - .2, -12)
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
