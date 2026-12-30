import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); Lx = {l['id']: l for l in T['lines']}
S = lambda i: Lx[i]['start']; E = lambda i: Lx[i]['end']
sn = '/home/claude/sk/snd/'; sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
sy = lambda kind, t, g=0, dur=1: sfx.append({'synth': kind, 't': round(max(0, t), 3), 'gain': g, 'dur': dur})
cj = json.load(open(f'{k}/cuts.json')); TE = cj['te']; CUTS = [c for c in cj['cuts'] if c < TE - .05]
reach = k in ('midnight', 'rate')
pad = 1.6 if reach else .5; D = T['total'] + pad
a('pop.wav', .05, -6); a('impact.wav', .05, -16)
for c in CUTS: a('whoosh.wav', c - .12, -14)
bed = [(0, TE)]
def fw(t0, n=4, g=-12):
    for j in range(n): a('pop.wav', t0 + j * .35, g); a('impact.wav', t0 + j * .35 + .05, g - 6); a('shimmer.wav', t0 + j * .35 + .1, g - 4)
if k == 'table':
    a('ring.wav', .15, -18)
    t0 = S('l2') - .3
    while t0 < E('l4'): a('buzz.wav', t0, -26); t0 += .4
    a('impact.wav', S('l3'), -12); a('write.wav', S('l4') + .3, -14); a('ding.wav', E('l4'), -14)
    a('doorbell.wav', E('l4') + .35, -14); a('whoosh.wav', S('l5') + .4, -8); a('impact.wav', S('l6'), -10); sy('crickets', E('l6'), -14, .5)
    sy('tiptoe', E('l7') - .3, -16, 1.0); sy('bell', S('l8') - .9, -12, .3); sy('bell', S('l8') - .6, -12, .3); sy('bell', S('l8') - .3, -12, .3); fw(S('l8'), 5); a('boing.wav', E('l8') + .2, -12)
elif k == 'hotel':
    a('ring.wav', .15, -18); a('ding.wav', S('l2'), -14); a('pop.wav', S('l3'), -12); a('click.wav', E('l4') - .1, -12)
    a('whoosh.wav', E('l4') + .7, -8); a('impact.wav', E('l4') + 1.0, -8); sy('crickets', S('l5') - .2, -12, .8); a('ring.wav', S('l6') - .4, -16); sy('tiptoe', S('l6') + .2, -16, 1.0)
    fw(S('l7') - .2, 2, -10); a('boing.wav', S('l7') + 1.3, -12)
elif k == 'wash':
    a('click.wav', .2, -12); a('ding.wav', E('l1'), -16)
    t0 = S('l2') - .2
    while t0 < E('l5'): a('buzz.wav', t0, -22); t0 += .3
    a('impact.wav', S('l4'), -10); a('write.wav', S('l5'), -14); a('ding.wav', E('l5') + .1, -12)
    fw(E('l5') + .4, 2, -16); a('vroom.wav', E('l5') + .5, -10); a('screech.wav', E('l5') + 1.2, -14); a('whoosh.wav', E('l5') + 1.6, -6); a('impact.wav', E('l5') + 1.65, -8); sy('chip', E('l5') + 1.8, -12, .4); a('boing.wav', E('l6') - .2, -12)
elif k == 'midnight':
    tC = E('l1') + .05; tN = S('l3') - .1; st = (tN - tC) / 10
    for j in range(10): a('ding.wav', tC + j * st + .05, -10); sy('bell', tC + j * st, -18, .2)
    for j in range(12): a('click.wav', S('l2') + j * .17, -18)
    fw(tN, 6, -8); sy('crickets', S('l4') - .2, -12, 1.2); a('impact.wav', S('l5') + .1, -10); a('boing.wav', E('l5') - .2, -12)
elif k == 'rate':
    sy('bell', .3, -16, .4); a('pop.wav', S('l3'), -12); a('whoosh.wav', E('l3') + .25, -10); a('impact.wav', S('l4') + .1, -12)
    a('impact.wav', S('l5'), -10); a('ding.wav', S('l6') + .6, -10); sy('crickets', E('l6'), -14, .4); a('pop.wav', S('l7'), -12); a('impact.wav', S('l8') + .1, -10); fw(S('l8') + .9, 2, -16); a('boing.wav', E('l8') - .1, -12)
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
