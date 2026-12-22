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
bed = [(0, TE)]
if k == 'gym':
    a('buzz.wav', .15, -14); a('ding.wav', S('l2') - .25, -14); a('buzz.wav', S('l3') - .2, -14); a('impact.wav', S('l3') + .15, -12)
    a('boing.wav', S('l5') - .4, -14); a('impact.wav', CUTS[5] + .05, -8); a('screech.wav', S('l9'), -14); a('impact.wav', S('l9') + .05, -10); a('ding.wav', E('l10') - .3, -14)
    bed = [(0, CUTS[5] - .05), (CUTS[6], TE)]
elif k == 'dinner':
    a('ring.wav', .15, -18); sy('chip', CUTS[0] + .05, -14, CUTS[1] - CUTS[0] - .1); a('impact.wav', CUTS[1] + .1, -10)
    a('ring.wav', S('l4') - .6, -16); a('impact.wav', S('l6') + 1.2, -10); a('boing.wav', S('l8') + .3, -12)
    bed = [(0, CUTS[0]), (CUTS[1] + .3, TE)]
elif k == 'barber':
    a('doorbell.wav', .2, -12)
    for l in ['l2', 'l4', 'l6']: a('write.wav', S(l) + .1, -10)
    a('ding.wav', CUTS[5] + .05, -10); sy('crickets', E('l7') + .02, -10, .6)
    for l in ['l8', 'l9', 'l10']: a('pop.wav', S(l) - .02, -10)
    a('boing.wav', S('l11') + .4, -12); a('impact.wav', S('l12') + .1, -12)
    bed = [(0, CUTS[5]), (S('l8'), TE)]
elif k == 'boutique':
    a('buzz.wav', .15, -14); a('ding.wav', S('l2') - .2, -14); a('ding.wav', S('l3') + .3, -16); a('ding.wav', S('l4') - .2, -14)
    a('vroom.wav', CUTS[3] - .3, -14); a('doorbell.wav', CUTS[3] + .4, -12); a('impact.wav', S('l6') + 1.1, -10); a('impact.wav', S('l7') + .1, -10); a('boing.wav', S('l8') + .3, -12)
    bed = [(0, TE)]
elif k == 'tailor':
    for c in CUTS[1:6:2]: pass
    a('doorbell.wav', .15, -14); a('impact.wav', S('l4') + .1, -12); a('impact.wav', S('l6') + .1, -10); a('shimmer.wav', S('l7') - .2, -14)
    a('impact.wav', S('l8') + 1.4, -10); a('boing.wav', S('l9') + .2, -12)
    bed = [(0, CUTS[5]), (CUTS[6], TE)]
music = [{'file': sn + 'bed_play.wav', 'start': s, 'end': e, 'gain': -12 if i == 0 else -13, 'fade_in': .03 if i == 0 else .2, 'fade_out': .12} for i, (s, e) in enumerate(bed)]
a('whoosh.wav', TE - .15, -8); a('riser.wav', TE - 1.1, -20); a('shimmer.wav', TE + .2, -14); a('pop.wav', S('e2'), -5); a('ding.wav', S('e2') + .05, -12)
for j in range(1, 4): a('whoosh.wav', TE + .2 + j * 2.3 - .12, -12)
music.append({'file': sn + 'bed_end.wav', 'start': TE - .1, 'end': D, 'gain': -12, 'fade_in': .15, 'fade_out': .5})
json.dump({'sfx': sfx, 'music': music, 'duck': 9}, open(f'{k}/events.json', 'w'))
T['total'] = D; json.dump(T, open(f'{k}/timeline_mix.json', 'w')); print(k, 'events', len(sfx))
