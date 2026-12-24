import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); Lx = {l['id']: l for l in T['lines']}
S = lambda i: Lx[i]['start']; E = lambda i: Lx[i]['end']
sn = '/home/claude/sk/snd/'; sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
sy = lambda kind, t, g=0, dur=1: sfx.append({'synth': kind, 't': round(max(0, t), 3), 'gain': g, 'dur': dur})
cj = json.load(open(f'{k}/cuts.json')); TE = cj['te']; CUTS = [c for c in cj['cuts'] if c < TE - .05]
pad = {'cake': .45, 'clean': .7, 'scent': .7, 'noel': 1.4, 'rate': 1.6}[k]; D = T['total'] + pad
a('pop.wav', .05, -6); a('impact.wav', .05, -16)
for c in CUTS: a('whoosh.wav', c - .12, -14)
reach = k in ('noel', 'rate')
bedf = {'cake': 'bed_cake.wav', 'clean': 'bed_clean.wav', 'scent': 'bed_scent.wav', 'noel': 'bed_noel.wav', 'rate': 'bed_rate.wav'}[k]
bed = [(0, TE)]
if k == 'cake':
    a('ring.wav', .15, -18); sy('scratch', S('l2') - .3, -14, .5); a('buzz.wav', S('l2'), -20); a('impact.wav', S('l5') + .05, -10)
    t0 = S('l6') + .1
    while t0 < CUTS[5] - .2: a('write.wav', t0, -14); t0 += .5
    sy('bell', CUTS[5] + .1, -12, 1); a('impact.wav', S('l8') + 1.0, -12); a('boing.wav', S('l9') + .3, -12)
elif k == 'clean':
    a('ring.wav', .15, -18); a('boing.wav', S('l4') + .2, -14); a('ding.wav', S('l5') - .2, -14); a('shimmer.wav', S('l6') - .1, -12)
    a('whoosh.wav', S('l7') - .5, -10); a('shimmer.wav', S('l7') - .2, -14); a('impact.wav', S('l8') + .1, -9)
elif k == 'scent':
    a('ring.wav', .15, -18); a('shimmer.wav', S('l2') + .1, -14); a('impact.wav', S('l4') + 1.2, -12); a('doorbell.wav', CUTS[4] + .05, -12)
    sy('scratch', CUTS[4] + .35, -12, .5); a('boing.wav', S('l6') + 1.2, -12); a('impact.wav', S('l7') + .1, -9); a('screech.wav', S('l7') + .5, -18)
elif k == 'noel':
    sy('bell', .1, -12, 1); a('buzz.wav', S('l3') - .3, -14); a('click.wav', S('l4') + .9, -6); a('shimmer.wav', S('l4') + .95, -14)
    t0 = CUTS[3] + .1
    for i in range(6): a('buzz.wav', t0 + i * .35, -16)
    a('buzz.wav', S('l6') - .2, -14); a('impact.wav', S('l7') + .8, -10); sy('bell', CUTS[7] + .05, -12, 1); a('boing.wav', S('l9') + .5, -12)
elif k == 'rate':
    a('doorbell.wav', .2, -14); a('impact.wav', S('l3') + .05, -14); a('boing.wav', S('l5') + .1, -14); a('impact.wav', S('l9') + .1, -10)
    t0 = S('l10')
    while t0 < S('l10') + 1.2: a('click.wav', t0, -16); t0 += .12
    sy('crickets', S('l10') + 1.0, -10, .8)
music = [{'file': sn + bedf, 'start': s, 'end': e, 'gain': -12, 'fade_in': .03, 'fade_out': .12} for (s, e) in bed]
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
