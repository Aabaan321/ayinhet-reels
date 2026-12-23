import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); Lx = {l['id']: l for l in T['lines']}
S = lambda i: Lx[i]['start']; E = lambda i: Lx[i]['end']; D = T['total'] + .7
sn = '/home/claude/sk/snd/'; sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
sy = lambda kind, t, g=0, dur=1: sfx.append({'synth': kind, 't': round(max(0, t), 3), 'gain': g, 'dur': dur})
cj = json.load(open(f'{k}/cuts.json')); TE = cj['te']; CUTS = [c for c in cj['cuts'] if c < TE - .05]
a('pop.wav', .05, -6); a('impact.wav', .05, -16)
for c in CUTS: a('whoosh.wav', c - .12, -14)
reach = k in ('midnight', 'excuse')
bedf = {'photo': 'bed_play.wav', 'xmas': 'bed_xmas.wav', 'car': 'bed_drive.wav', 'midnight': 'bed_dark.wav', 'excuse': 'bed_quiz.wav'}[k]
bed = [(0, TE)]
if k == 'photo':
    a('buzz.wav', .15, -14); a('ding.wav', S('l3') - .2, -16); a('ding.wav', S('l5') - .2, -16); a('impact.wav', S('l7') + .1, -10)
    a('doorbell.wav', CUTS[6] + .05, -12); a('boing.wav', S('l8') + .6, -14); a('impact.wav', S('l9') - .1, -9); a('click.wav', CUTS[7] + .1, -8)
    bed = [(0, CUTS[5]), (CUTS[6], TE)]
elif k == 'xmas':
    sy('bell', .1, -12, 1); a('ring.wav', .2, -18); a('vroom.wav', CUTS[1] + .05, -12); a('screech.wav', CUTS[2] - .3, -14); a('doorbell.wav', CUTS[2] + .1, -12)
    a('impact.wav', S('l5') + .3, -10); sy('bell', CUTS[4] + .1, -10, 1.2); a('shimmer.wav', S('l6') + 1.1, -14); a('boing.wav', S('l7') + .3, -12)
    bed = [(0, CUTS[3] + .1), (CUTS[4], TE)]
elif k == 'car':
    a('ring.wav', .15, -18); a('impact.wav', S('l5') + .05, -12); a('ding.wav', S('l7') - .2, -12); a('impact.wav', S('l8') + .8, -10); a('boing.wav', S('l8') + 1.4, -14)
    bed = [(0, CUTS[5]), (CUTS[6], TE)]
elif k == 'midnight':
    sy('crickets', .1, -12, 2.6); a('buzz.wav', S('l3') - .25, -12); a('impact.wav', S('l4') + .1, -12); a('buzz.wav', S('l6') - .2, -12); a('pop.wav', S('l7') - .1, -10)
    a('buzz.wav', S('l9') - .25, -12); t0 = S('l10')
    while t0 < E('l10'): a('click.wav', t0, -16); t0 += .11
    a('impact.wav', S('l11') - .02, -8); a('boing.wav', S('l11') + .3, -12)
    for l in ('l2', 'l5', 'l8'): a('pop.wav', S(l) - .1, -8)
    bed = [(0, S('l11') - .05)]
elif k == 'excuse':
    for l in ('l2', 'l4', 'l6'): a('pop.wav', S(l) - .1, -6)
    a('impact.wav', S('l3') + .1, -12); t0 = S('l5') - .4
    while t0 < E('l5'): a('click.wav', t0, -16); t0 += .15
    sy('crickets', S('l7') + .9, -10, .6); a('impact.wav', S('l8') - .25, -10); a('boing.wav', S('l8') + .5, -12)
    bed = [(0, TE)]
music = [{'file': sn + bedf, 'start': s, 'end': e, 'gain': -12 if i == 0 else -13, 'fade_in': .03 if i == 0 else .2, 'fade_out': .12} for i, (s, e) in enumerate(bed)]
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
