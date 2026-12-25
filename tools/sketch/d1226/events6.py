import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); Lx = {l['id']: l for l in T['lines']}
S = lambda i: Lx[i]['start']; E = lambda i: Lx[i]['end']
sn = '/home/claude/sk/snd/'; sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
sy = lambda kind, t, g=0, dur=1: sfx.append({'synth': kind, 't': round(max(0, t), 3), 'gain': g, 'dur': dur})
cj = json.load(open(f'{k}/cuts.json')); TE = cj['te']; CUTS = [c for c in cj['cuts'] if c < TE - .05]
reach = k in ('aunty', 'guess')
pad = 1.6 if reach else (.45 if k == 'dog' else .5); D = T['total'] + pad
a('pop.wav', .05, -6); a('impact.wav', .05, -16)
for c in CUTS: a('whoosh.wav', c - .12, -14)
bed = [(0, TE)]
if k == 'dog':
    a('ring.wav', .15, -18); a('buzz.wav', S('l2') - .2, -16)
    t0 = S('l2')
    while t0 < E('l4'): a('buzz.wav', t0, -24); t0 += .35
    a('impact.wav', S('l3') + .1, -12); a('ding.wav', S('l4'), -14); sy('scratch', E('l5') - .3, -14, .5)
    sy('snip', S('l6') + .1, -12, .6); a('shimmer.wav', S('l6') + .75, -12); a('impact.wav', S('l6') + .75, -10); a('boing.wav', S('l9') + .6, -12)
elif k == 'samosa':
    a('ring.wav', .15, -18); sy('scratch', S('l2') - .2, -16, .4); a('impact.wav', S('l3') + .05, -12); a('ding.wav', S('l4'), -14)
    sy('scratch', E('l5') - .3, -14, .5); a('vroom.wav', S('l6') - .9, -10); a('doorbell.wav', S('l6') + .1, -16)
    t0 = S('l6') + .9
    while t0 < S('l7') - .2: a('knock.wav', t0, -18); t0 += .28
    a('impact.wav', S('l7') - .3, -9); a('boing.wav', S('l8') + .2, -12)
elif k == 'suit':
    a('doorbell.wav', .2, -16); a('impact.wav', S('l3') + .05, -12); a('ding.wav', S('l4') + .3, -14); sy('bell', E('l4') + .3, -14, 1)
    a('impact.wav', S('l5') + .1, -10); a('boing.wav', S('l6') + .3, -10); a('screech.wav', S('l7') - .1, -22); a('boing.wav', S('l8') + .1, -12)
elif k == 'aunty':
    a('doorbell.wav', .3, -14); a('shimmer.wav', S('l2'), -14); a('impact.wav', S('l4') + 1.1, -10); a('boing.wav', S('l5'), -12)
    t0 = E('l5') + .3
    for i in range(5): a('pop.wav', t0 + i * .18, -12)
    a('impact.wav', S('l7'), -10); sy('chip', S('l8') + .2, -14, .6); a('ding.wav', E('l8') + .4, -12); sy('crickets', S('l9'), -10, 1.2)
    a('shimmer.wav', E('l9') + .3, -12); a('impact.wav', S('l10') + .1, -10)
elif k == 'guess':
    a('click.wav', S('l2') - .3, -10); a('pop.wav', S('l2') + .1, -10); sy('tiptoe', E('l3') + .2, -14, 1.2); sy('bell', E('l3') + .6, -18, .6)
    for c in (S('l4') + .05, S('l4') + .85, S('l4') + 2.5): a('pop.wav', c, -8)
    a('riser.wav', S('l5') - 1.0, -16); a('impact.wav', S('l5'), -8); a('ding.wav', S('l5') + .1, -10)
    t0 = E('l5') + .3
    while t0 < TE: a('buzz.wav', t0, -20); t0 += .5
    a('pop.wav', S('l6') - .1, -8); a('boing.wav', S('l7') + .3, -12)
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
