import json, sys
k = sys.argv[1]; base = k.split('/')[-1]
T = json.load(open(f'{k}/timeline.json')); L = {l['id']: l for l in T['lines']}
S = lambda i: L[i]['start']; En = lambda i: L[i]['end']; D = T['total']
sn = '/home/claude/cart/snd/'
sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
def ending(T0, box):
    a('riser.wav', T0 - 1.0, -18); a('whoosh-heavy.wav', T0 - .15, -10); a('shimmer.wav', T0, -14)
    a('pop.wav', box, -6); a('click.wav', box + .35, -8); a('click.wav', box + .55, -9)
end = lambda T0: {'file': sn + 'bed_end.wav', 'start': T0, 'end': D, 'gain': -10, 'fade_in': .1, 'fade_out': .4}
if base == 'perfume':
    TB, TC, TF, TG = S('l2') - .3, S('l6') - .2, S('l8') - .2, S('l9') - .25
    a('pop.wav', .2, -4); a('impact.wav', .25, -14); a('pop.wav', S('l1') + 1.0, -7)
    a('whoosh.wav', TB - .2, -10)
    for i in ('l2', 'l3', 'l4', 'l5'): a('notif.wav', S(i), -9)
    a('hit.wav', S('l5') + .5, -9); a('pop.wav', S('l5') + .5, -6)
    a('whoosh-heavy.wav', TC - .2, -9); a('shimmer.wav', TC + .1, -11)
    for w in L['l7']['words'][:4:1]: pass
    ws = L['l7']['words']
    for i in (0, 1, 3): a('pop.wav', ws[i]['s'] - .05, -6)
    a('ding.wav', ws[5]['s'], -7)
    a('hit.wav', TF + .05, -10); a('hit.wav', TF + .5, -12); ending(TG, En('l9') - 1.7)
    music = [{'file': sn + 'bed_silk.wav', 'start': 0, 'end': TC, 'gain': -10, 'fade_out': .2},
             {'file': sn + 'bed_lux.wav', 'start': TC, 'end': TF, 'gain': -10, 'fade_in': .1, 'fade_out': .1}, end(TG)]
elif base == 'carrent':
    TB, TC, TD, TF, TG = S('l2') - .3, S('l4') - .2, S('l6') - .2, S('l9') - .2, S('l10') - .25
    a('pop.wav', .2, -4); a('impact.wav', .25, -14); a('pop.wav', .35, -8)
    a('whoosh.wav', TB - .2, -10); a('notif.wav', S('l2') + .1, -9); a('notif.wav', S('l3'), -9); a('pop.wav', S('l3') + .7, -6)
    a('whoosh-heavy.wav', TC - .2, -9); a('tick.wav', TC + .1, -10); a('tick.wav', TC + .5, -10); a('tick.wav', TC + .9, -10)
    at2 = S('l5') + .3; a('whoosh.wav', at2 - .2, -10); a('shimmer.wav', at2 + .5, -11); a('pop.wav', at2 + .9, -6)
    a('whoosh-heavy.wav', TD - .2, -9); a('notif.wav', S('l7') - .1, -6); a('impact.wav', S('l8') + .6, -11); a('pop.wav', S('l8') + .6, -6)
    a('hit.wav', TF + .05, -10); a('hit.wav', TF + .5, -12); ending(TG, En('l10') - 1.7)
    music = [{'file': sn + 'bed_drive.wav', 'start': 0, 'end': TF, 'gain': -11, 'fade_out': .15}, end(TG)]
elif base == 'rafi3':
    TL_, TP, TK, TW, TD = S('l2') - .2, S('l4') - .2, S('l5') - .2, S('l6') - .2, S('l8') - .2
    TA, TBo, TE = S('l9') - .15, S('l10') - .15, S('l11') - .2
    a('pop.wav', .05, -4); a('impact.wav', .12, -13); a('pop.wav', .2, -7)
    a('whoosh.wav', TL_ - .2, -10); a('pop.wav', S('l2') + 1.2, -6); a('hit.wav', S('l3') + .2, -9)
    a('whoosh.wav', TP - .2, -10); a('click.wav', S('l4') + .8, -6); a('ding.wav', En('l4') - .3, -7)
    a('whoosh.wav', TK - .2, -10); a('pop.wav', S('l5') + .6, -6)
    a('whoosh.wav', TW - .2, -10)
    for i in range(5): a('notif.wav', TW + .3 + i * .18, -10)
    half = S('l7') - .25; a('whoosh.wav', half - .15, -10)
    for i in range(3): a('ding.wav', half + .1 + i * .3, -9)
    a('whoosh-heavy.wav', TD - .2, -8); a('impact.wav', TD + .3, -11); a('whoosh.wav', TA - .2, -9); a('pop.wav', TA, -5)
    a('whoosh.wav', TBo - .2, -9); a('pop.wav', TBo, -5); a('whoosh-heavy.wav', TE - .2, -9); a('shimmer.wav', TE, -13)
    a('pop.wav', TE + .35, -6); a('click.wav', TE + .7, -8); a('click.wav', TE + .9, -9)
    music = [{'file': sn + 'bed_warm.wav', 'start': 0, 'end': TD, 'gain': -10, 'fade_out': .2},
             {'file': sn + 'bed_end.wav', 'start': TD, 'end': D, 'gain': -9, 'fade_in': .1, 'fade_out': .4}]
elif base == 'race':
    GO = S('l5') + .05; TE = S('l9') - .2
    a('pop.wav', .05, -4); a('impact.wav', .1, -14); a('pop.wav', .15, -7); a('pop.wav', .25, -7)
    for i in ('l2', 'l3', 'l4'): a('whoosh.wav', S(i) - .3, -11); a('pop.wav', S(i) - .1, -6)
    a('impact.wav', GO - .1, -8); a('hit.wav', GO - .05, -8)
    for i in range(4): a('pop.wav', GO + 1.15 + i * .25, -7)
    for w in L['l6']['words']:
        if 'lose' in w['w'].lower(): a('click.wav', w['s'], -6)
    a('ding.wav', GO + 1.55, -8); a('impact.wav', En('l6') - .2, -11)
    a('ding.wav', S('l7') + .3, -7); a('hit.wav', S('l8') + .3, -10)
    a('whoosh-heavy.wav', TE - .15, -9); a('shimmer.wav', TE, -14); a('pop.wav', TE + .3, -6); a('click.wav', TE + .8, -7)
    music = [{'file': sn + 'bed_race.wav', 'start': 0, 'end': TE, 'gain': -10, 'fade_out': .2}, end(TE)]
json.dump({'sfx': sfx, 'music': music, 'duck': 12, 'vo_gain': 2}, open(f'{k}/events.json', 'w'), indent=0)
print(k, len(sfx), 'sfx')
