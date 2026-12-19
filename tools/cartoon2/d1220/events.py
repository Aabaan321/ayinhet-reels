import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); L = {l['id']: l for l in T['lines']}
S = lambda i: L[i]['start']; En = lambda i: L[i]['end']; D = T['total']
sn = '/home/claude/cart/snd/'
sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
syn = lambda kind, t, d, g: sfx.append({'synth': kind, 't': round(t, 3), 'dur': round(d, 3), 'gain': g})
def ending(T0, box):
    a('riser.wav', T0 - 1.0, -18); a('whoosh-heavy.wav', T0 - .15, -10); a('shimmer.wav', T0, -14)
    a('pop.wav', box, -6); a('click.wav', box + .35, -8); a('click.wav', box + .55, -9)
if k == 'salon':
    TB, TC, TD, TE, TF, TG = S('l3') - .25, S('l5') - .3, S('l6') - .25, S('l7') + 2.35, En('l8') + .25, S('l9') + 1.05
    a('pop.wav', .2, -4); a('impact.wav', .25, -14)
    syn('chip', .25, En('l2') - .1, -12); syn('chip', TB + .1, En('l4') + .05 - TB, -12); syn('chip', TC, TD - TC, -14)
    a('pop.wav', En('l2') + .15, -6); a('pop.wav', En('l4') + .15, -6); a('whoosh.wav', TB - .2, -10)
    a('whoosh-heavy.wav', TC - .2, -9); a('impact.wav', TC + .3, -12); a('whoosh.wav', TD - .2, -10); a('pop.wav', S('l7') - .3, -6)
    a('whoosh-heavy.wav', TE - .25, -8); a('sub-drop.wav', TE, -10); a('pop.wav', TE + .6, -5); a('impact.wav', S('l8'), -10)
    a('hit.wav', TF + .05, -10); a('hit.wav', TF + .5, -12); ending(TG, En('l10') - 1.7)
    music = [{'file': sn + 'bed_play.wav', 'start': 0, 'end': TC - .05, 'gain': -9, 'fade_out': .2},
             {'file': sn + 'bed_play.wav', 'start': TD, 'end': TF, 'gain': -11, 'fade_in': .3, 'fade_out': .1}, {'file': sn + 'bed_end.wav', 'start': TG, 'end': D, 'gain': -10, 'fade_in': .1, 'fade_out': .4}]
elif k == 'hotel':
    TB, TD, TF, TG = S('l4') - .3, S('l6') - .2, En('l7') + .3, S('l8') + 1.25; OP = S('l5') - .45
    a('pop.wav', .2, -4); a('impact.wav', .25, -14); a('pop.wav', S('l1') + 1.1, -6); a('pop.wav', S('l3') + .6, -6)
    a('whoosh.wav', TB - .2, -10); t = TB + .2
    while t < OP - .05: a('tick.wav', t, -8); t += .18
    a('whoosh-heavy.wav', OP - .05, -8); a('impact.wav', OP + .05, -9); syn('crickets', OP + .4, S('l6') - OP - .5, -12)
    a('whoosh.wav', TD - .2, -10); a('pop.wav', S('l7') + .3, -6); a('shimmer.wav', S('l7') + .1, -12)
    a('hit.wav', TF + .05, -10); a('hit.wav', TF + .5, -12); ending(TG, En('l9') - 1.7)
    music = [{'file': sn + 'bed_lux.wav', 'start': 0, 'end': OP, 'gain': -9, 'fade_out': .1},
             {'file': sn + 'bed_play.wav', 'start': TD, 'end': TF, 'gain': -11, 'fade_in': .2, 'fade_out': .1}, {'file': sn + 'bed_end.wav', 'start': TG, 'end': D, 'gain': -10, 'fade_in': .1, 'fade_out': .4}]
elif k == 'sofa':
    TB, TC, TD, TF, TG = S('l3') - .3, S('l6') - .25, S('l8') - .2, En('l8') + .3, S('l9') + 1.3
    a('pop.wav', .2, -4); a('impact.wav', .25, -14); a('pop.wav', .3, -8); a('click.wav', En('l2') + .05, -6)
    a('whoosh.wav', TB - .2, -10); syn('crickets', TB + .3, S('l5') - TB - .5, -12); a('pop.wav', S('l4') - .1, -7)
    a('whoosh.wav', S('l5') - .2, -10); a('click.wav', S('l5') + .8, -5); a('pop.wav', S('l5') + 1.1, -5)
    a('whoosh-heavy.wav', TC - .2, -9); a('pop.wav', TC + .1, -7); a('pop.wav', S('l7') + .6, -5)
    a('whoosh.wav', TD - .2, -10); a('impact.wav', S('l8') + .9, -11); a('pop.wav', S('l8') + .9, -6)
    a('hit.wav', TF + .05, -10); a('hit.wav', TF + .5, -12); ending(TG, En('l10') - 1.7)
    music = [{'file': sn + 'bed_warm.wav', 'start': 0, 'end': TB, 'gain': -9, 'fade_out': .2},
             {'file': sn + 'bed_play.wav', 'start': TC, 'end': TF, 'gain': -11, 'fade_in': .2, 'fade_out': .1}, {'file': sn + 'bed_end.wav', 'start': TG, 'end': D, 'gain': -10, 'fade_in': .1, 'fade_out': .4}]
elif k == 'rafi1':
    TB, TC, TD, TA, TBo, TE = S('l3') - .3, S('l6') - .3, S('l7') - .2, S('l8') - .15, S('l9') - .15, S('l10') - .2
    a('pop.wav', .05, -4); a('impact.wav', .15, -13); syn('crickets', .3, TB - .5, -13); a('pop.wav', S('l2') + 1.5, -6)
    a('whoosh.wav', TB - .2, -10); a('pop.wav', S('l3') + .9, -7); a('click.wav', S('l5') + .2, -6); a('click.wav', S('l5') + 2.0, -6); a('pop.wav', S('l5') + 1.7, -5)
    a('whoosh.wav', TC - .2, -10); a('impact.wav', S('l6'), -11); a('pop.wav', S('l6') + .5, -6)
    a('whoosh-heavy.wav', TD - .2, -8); a('impact.wav', TD + .3, -11); a('whoosh.wav', TA - .2, -9); a('pop.wav', TA, -5)
    a('whoosh.wav', TBo - .2, -9); a('pop.wav', TBo, -5); a('whoosh-heavy.wav', TE - .2, -9); a('shimmer.wav', TE, -13)
    a('pop.wav', TE + .35, -6); a('click.wav', TE + .7, -8); a('click.wav', TE + .9, -9)
    music = [{'file': sn + 'bed_warm.wav', 'start': 0, 'end': TD, 'gain': -10, 'fade_out': .2},
             {'file': sn + 'bed_end.wav', 'start': TD, 'end': D, 'gain': -9, 'fade_in': .1, 'fade_out': .4}]
elif k == 'three':
    T1, T2, T3, TE = S('l2') - .25, S('l4') - .2, S('l6') - .2, En('l8') + .3
    a('pop.wav', .15, -4); a('impact.wav', .2, -14)
    for i in range(3): a('pop.wav', .9 + i * .35, -6)
    for tt in (T1, T2, T3): a('whoosh.wav', tt - .2, -10); a('pop.wav', tt + .05, -5)
    a('pop.wav', En('l3'), -6); t = S('l5') + 1.0
    while t < En('l5'): a('tick.wav', t, -9); t += .25
    a('shimmer.wav', S('l7') + .9, -10); a('pop.wav', S('l7') + .9, -6); a('impact.wav', S('l8') - .15, -12)
    a('whoosh-heavy.wav', TE - .15, -9); a('shimmer.wav', TE, -14); a('pop.wav', TE + .8, -6); a('click.wav', TE + 1.4, -7)
    music = [{'file': sn + 'bed_play.wav', 'start': 0, 'end': TE, 'gain': -10, 'fade_out': .2},
             {'file': sn + 'bed_end.wav', 'start': TE, 'end': D, 'gain': -10, 'fade_in': .1, 'fade_out': .4}]
json.dump({'sfx': sfx, 'music': music, 'duck': 12, 'vo_gain': 2}, open(f'{k}/events.json', 'w'), indent=0)
print(k, len(sfx), 'sfx')
