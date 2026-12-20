import json, sys
k = sys.argv[1]; base = k.split('/')[-1]
T = json.load(open(f'{k}/timeline.json')); L = {l['id']: l for l in T['lines']}
S = lambda i: L[i]['start']; En = lambda i: L[i]['end']; D = T['total']
sn = '/home/claude/cart/snd/'
sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
syn = lambda kind, t, d, g: sfx.append({'synth': kind, 't': round(t, 3), 'dur': round(d, 3), 'gain': g})
def ending(T0, box):
    a('riser.wav', T0 - 1.0, -18); a('whoosh-heavy.wav', T0 - .15, -10); a('shimmer.wav', T0, -14)
    a('pop.wav', box, -6); a('click.wav', box + .35, -8); a('click.wav', box + .55, -9)
end = lambda T0: {'file': sn + 'bed_end.wav', 'start': T0, 'end': D, 'gain': -10, 'fade_in': .1, 'fade_out': .4}
if base == 'dentist':
    TB, TC, TF, TG = S('l3') - .3, S('l5') - .25, S('l7') - .2, S('l8') - .25; at2 = S('l4') - .15
    a('pop.wav', .2, -4); a('impact.wav', .25, -14); a('pop.wav', .3, -8); a('hit.wav', S('l2'), -10)
    a('whoosh.wav', TB - .2, -10); a('click.wav', S('l3') + .2, -6); a('pop.wav', S('l3') + 1.2, -6)
    a('whoosh.wav', at2 - .35, -10); a('click.wav', at2 + .7, -6); a('click.wav', at2 + 1.45, -5); a('shimmer.wav', at2 + 1.6, -10); a('pop.wav', at2 + 1.7, -6)
    a('whoosh-heavy.wav', TC - .2, -9); a('pop.wav', TC + .1, -7); syn('crickets', S('l6') + .9, TF - S('l6') - 1.0, -12); a('pop.wav', S('l6') + 1.0, -6)
    a('hit.wav', TF + .05, -10); a('hit.wav', TF + .5, -12); ending(TG, En('l8') - 1.7)
    music = [{'file': sn + 'bed_lux.wav', 'start': 0, 'end': TC, 'gain': -10, 'fade_out': .2},
             {'file': sn + 'bed_warm.wav', 'start': TC, 'end': TF, 'gain': -13, 'fade_in': .2, 'fade_out': .1}, end(TG)]
elif base == 'nuts':
    TF, TG = S('l9') - .2, S('l10') - .25
    a('pop.wav', .2, -4); a('impact.wav', .25, -14)
    for tt in (S('l3') + .3, S('l6') + .25, S('l7') - .3): a('whoosh.wav', tt - .05, -8); a('pop.wav', tt, -5)
    a('whoosh.wav', S('l4') - .7, -10); a('pop.wav', S('l4') + .2, -6); a('impact.wav', S('l7') - .3, -10); a('whoosh.wav', S('l7') + .35, -9)
    a('whoosh.wav', S('l8') + .2, -10); a('impact.wav', S('l8') + .9, -11); a('pop.wav', S('l8') + .9, -6)
    a('hit.wav', TF + .05, -10); a('hit.wav', TF + .5, -12); ending(TG, En('l10') - 1.7)
    music = [{'file': sn + 'bed_play.wav', 'start': 0, 'end': TF, 'gain': -10, 'fade_out': .15}, end(TG)]
elif base == 'interior':
    TB, TC, TF, TG = S('l3') - .25, S('l6') - .25, S('l8') - .2, S('l9') - .25
    a('pop.wav', .2, -4); a('impact.wav', .25, -14); a('pop.wav', .35, -8)
    a('whoosh.wav', TB - .2, -10); a('pop.wav', S('l3') + .5, -6); a('pop.wav', S('l4') + .3, -6)
    a('whoosh-heavy.wav', S('l5') - .3, -9); a('shimmer.wav', S('l5'), -9); a('pop.wav', S('l5'), -6)
    a('whoosh.wav', TC - .2, -10); a('shimmer.wav', TC + .1, -12)
    for i in range(4): a('click.wav', TC + .5 + i * 1.3, -8)
    a('impact.wav', S('l7') + 1.3, -8); a('hit.wav', S('l7') + 1.32, -10)
    a('hit.wav', TF + .05, -10); a('hit.wav', TF + .5, -12); ending(TG, En('l9') - 1.7)
    music = [{'file': sn + 'bed_warm.wav', 'start': 0, 'end': TC, 'gain': -10, 'fade_out': .2},
             {'file': sn + 'bed_lux.wav', 'start': TC, 'end': TF, 'gain': -10, 'fade_in': .1, 'fade_out': .1}, end(TG)]
elif base.startswith('rafi2'):
    TR, TW, TM, TIN, TK, TD = S('l2') - .25, S('l3') - .2, S('l4') - .2, S('l6') - .25, S('l7') - .2, S('l8') - .2
    TA, TBo, TE = S('l9') - .15, S('l10') - .15, S('l11') - .2
    a('pop.wav', .05, -4); a('impact.wav', .12, -13); a('pop.wav', .2, -7); a('pop.wav', S('l1') + 1.2, -5)
    a('whoosh.wav', TR - .2, -10); a('pop.wav', S('l2') + .2, -6)
    a('whoosh.wav', TW - .2, -10)
    for w in L['l3']['words']: a('pop.wav', w['s'], -7)
    a('whoosh.wav', TM - .2, -10); a('click.wav', En('l5') - .7, -6); a('shimmer.wav', S('l5') + 1.0, -12)
    a('whoosh.wav', TIN - .2, -10); a('pop.wav', S('l6') + .3, -6); a('whoosh.wav', TK - .2, -10); a('shimmer.wav', S('l7') + .5, -10); a('pop.wav', S('l7') + .5, -6)
    a('whoosh-heavy.wav', TD - .2, -8); a('impact.wav', TD + .3, -11); a('whoosh.wav', TA - .2, -9); a('pop.wav', TA, -5)
    a('whoosh.wav', TBo - .2, -9); a('pop.wav', TBo, -5); a('whoosh-heavy.wav', TE - .2, -9); a('shimmer.wav', TE, -13)
    a('pop.wav', TE + .35, -6); a('click.wav', TE + .7, -8); a('click.wav', TE + .9, -9)
    music = [{'file': sn + 'bed_warm.wav', 'start': 0, 'end': TD, 'gain': -10, 'fade_out': .2},
             {'file': sn + 'bed_end.wav', 'start': TD, 'end': D, 'gain': -9, 'fade_in': .1, 'fade_out': .4}]
elif base == 'read':
    ats = [S(x) - .2 for x in ('l2', 'l4', 'l6', 'l8')]; TE = S('l10') - .2
    a('pop.wav', .05, -4); a('impact.wav', .1, -14); a('pop.wav', .45, -6); a('impact.wav', .5, -14)
    for i, tt in enumerate(ats):
        a('whoosh.wav', tt - .2, -10); a('pop.wav', tt + .1, -5)
        c = S(['l3', 'l5', 'l7', 'l9'][i]); a('whoosh.wav', c - .4, -12); a('pop.wav', c + .05, -6)
    a('hit.wav', S('l5') + .9, -10); a('impact.wav', S('l9') + .3, -12)
    a('whoosh-heavy.wav', TE - .15, -9); a('shimmer.wav', TE, -14); a('pop.wav', TE + .6, -6); a('click.wav', TE + 1.2, -7)
    music = [{'file': sn + 'bed_tech.wav', 'start': 0, 'end': TE, 'gain': -10, 'fade_out': .2}, end(TE)]
json.dump({'sfx': sfx, 'music': music, 'duck': 12, 'vo_gain': 2}, open(f'{k}/events.json', 'w'), indent=0)
print(k, len(sfx), 'sfx')
