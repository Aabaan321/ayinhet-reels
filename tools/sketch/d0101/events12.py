import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); Lx = {l['id']: l for l in T['lines']}
S = lambda i: Lx[i]['start']; E = lambda i: Lx[i]['end']
sn = '/home/claude/sk/snd/'; sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
sy = lambda kind, t, g=0, dur=1: sfx.append({'synth': kind, 't': round(max(0, t), 3), 'gain': g, 'dur': dur})
cj = json.load(open(f'{k}/cuts.json')); TE = cj['te']; CUTS = [c for c in cj['cuts'] if c < TE - .05]
reach = k in ('nextyear', 'rather')
pad = 1.6 if reach else .5; D = T['total'] + pad
a('pop.wav', .05, -6); a('impact.wav', .05, -16)
for c in CUTS: a('whoosh.wav', c - .12, -14)
bed = [(0, TE)]
def fw(t0, n=4, g=-12):
    for j in range(n): a('pop.wav', t0 + j * .35, g); a('impact.wav', t0 + j * .35 + .05, g - 6); a('shimmer.wav', t0 + j * .35 + .1, g - 4)
if k == 'gym':
    a('ring.wav', .15, -18); a('ding.wav', E('l1') + .1, -16); a('write.wav', S('l2') + .3, -16)
    a('ring.wav', S('l3') - .35, -18); a('impact.wav', S('l4') + .3, -12); sy('crickets', E('l4'), -16, .4)
    a('ding.wav', S('l5'), -10); a('pop.wav', S('l5') + .1, -12); a('impact.wav', S('l6') - .1, -10); sy('chip', S('l6') + .3, -10, .6); a('boing.wav', E('l6') - .1, -12)
elif k == 'move':
    a('ring.wav', .15, -18); a('impact.wav', S('l2') + .05, -14); a('whoosh.wav', S('l3') - .2, -10)
    for j in range(14): a('click.wav', S('l3') + .3 + j * .1, -16)
    for j in range(3): a('pop.wav', S('l4') + j * .9, -10)
    a('vroom.wav', S('l5') - .4, -12); a('ding.wav', S('l5') + .1, -12); a('impact.wav', S('l6') + .1, -10); sy('crickets', E('l6') - .2, -14, .5); a('boing.wav', E('l6') - .3, -12)
elif k == 'open':
    a('pop.wav', S('l1'), -12); a('vroom.wav', E('l1') + .1, -10); sy('crickets', E('l2'), -18, .4); a('screech.wav', S('l3') - .3, -14); a('ding.wav', S('l3'), -14)
    a('impact.wav', S('l4'), -10); a('whoosh.wav', S('l5') - .2, -10); a('impact.wav', S('l5') + .9, -12); sy('crickets', E('l5'), -14, .4); a('boing.wav', S('l6') + .3, -12)
elif k == 'nextyear':
    sy('bell', .2, -16, .4); a('ding.wav', S('l2') + .2, -14); a('pop.wav', S('l2') + .8, -12); a('whoosh.wav', E('l2') + .2, -10)
    a('knock.wav', S('l3') - .45, -10); a('doorbell.wav', S('l3') - .3, -14); a('impact.wav', S('l4') + .1, -10); a('whoosh.wav', E('l4') + .05, -8); a('impact.wav', E('l4') + .25, -8); sy('crickets', S('l5'), -14, .6); a('boing.wav', E('l5') - .1, -12)
elif k == 'rather':
    a('pop.wav', .2, -10); a('shimmer.wav', .3, -14)
    for j in range(12): a('pop.wav', S('l2') - .3 + j * .12, -16)
    a('whoosh.wav', S('l3') - .2, -8); a('ding.wav', S('l3') + .3, -12)
    for j in range(16): a('click.wav', S('l4') + j * .12, -20)
    sy('crickets', E('l4') + .05, -16, .6); a('impact.wav', S('l5'), -8); a('boing.wav', E('l5') - .1, -12)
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
