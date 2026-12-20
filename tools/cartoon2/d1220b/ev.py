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
def verdict(TF): a('hit.wav', TF + .05, -10); a('hit.wav', TF + .5, -12)
def open_(): a('pop.wav', .15, -4); a('impact.wav', .2, -14)
def cut(t, heavy=False): a('whoosh-heavy.wav' if heavy else 'whoosh.wav', t - .2, -9 if heavy else -10)
bed = lambda f, s, e, g=-10, fi=.1, fo=.2: {'file': sn + f, 'start': s, 'end': e, 'gain': g, 'fade_in': fi, 'fade_out': fo}
if k == 'price':
    TB, TC, TD, TF, TG = S('l2') - .25, S('l6') - .25, S('l8') - .2, En('l8') + .3, S('l9') + 1.0
    open_(); a('pop.wav', .9, -6); cut(TB)
    t = S('l2')
    while t < En('l2') - .2: a('tick.wav', t, -12); t += .09
    a('notif.wav', S('l3') - .1, -6); a('pop.wav', S('l4') - .2, -7); a('notif.wav', S('l5') + .1, -6); a('pop.wav', S('l5') + 1.0, -5)
    cut(TC, True); syn('chip', TC + .1, S('l7') - .3 - TC, -13); a('pop.wav', S('l7') - .2, -6); a('pop.wav', S('l7') + 1.6, -6)
    cut(TD); a('ding.wav', S('l8') + 1.0, -4); a('shimmer.wav', S('l8') + 1.0, -8); a('impact.wav', S('l8') + 1.0, -12); a('pop.wav', S('l8') + 1.5, -6)
    verdict(TF); ending(TG, En('l10') - 1.6)
    music = [bed('bed_play.wav', 0, TC, -10), bed('bed_warm.wav', TD, TF, -12), bed('bed_end.wav', TG, D, -10, .1, .4)]
elif k == 'menu':
    TB, TC, TD, TF, TG = S('l3') - .25, S('l7') - .25, S('l9') - .2, En('l9') + .3, S('l10') + .9
    open_(); a('pop.wav', .8, -6)
    t = S('l2')
    while t < En('l2'): a('tick.wav', t, -12); t += .09
    cut(TB); a('notif.wav', S('l3') + .2, -6); a('pop.wav', S('l4') + .2, -5); a('notif.wav', S('l5') - .05, -6); a('whoosh.wav', S('l5') + .1, -11)
    a('click.wav', S('l5') + .8, -6); a('impact.wav', S('l6') + .2, -12); a('pop.wav', S('l6') + .3, -5)
    cut(TC); a('notif.wav', S('l7') - .1, -6); a('pop.wav', S('l7') + .3, -6); a('pop.wav', S('l8') + 1.4, -5)
    cut(TD, True); a('pop.wav', S('l9') + .9, -5); verdict(TF); ending(TG, En('l11') - 1.6)
    music = [bed('bed_play.wav', 0, TC, -10), bed('bed_warm.wav', TC, TF, -13), bed('bed_end.wav', TG, D, -10, .1, .4)]
elif k == 'ac':
    TB, TC, TD, TE, TH, TF, TG = S('l2') - .2, S('l4') - .2, S('l6') - .2, S('l8') - .2, S('l10') - .15, En('l10') + .3, S('l11') + 1.0
    open_(); a('pop.wav', 1.0, -6); syn('chip', .4, 1.6, -15)
    for t_ in (TB, TC, TD, TE): cut(t_); a('pop.wav', t_ + .05, -6)
    a('sub-drop.wav', TC, -12); a('pop.wav', TC + .4, -6); a('pop.wav', S('l7') + .2, -6)
    a('notif.wav', S('l9') - .1, -4); a('impact.wav', S('l9') + .3, -12)
    cut(TH, True); a('knock.wav', TH + .05, -6); a('impact.wav', S('l10') + .1, -10); a('pop.wav', TH + .5, -6)
    verdict(TF); ending(TG, En('l12') - 1.6)
    music = [bed('bed_play.wav', 0, TC, -10), bed('bed_lux.wav', TC, TE, -13), bed('bed_play.wav', TH, TF, -12), bed('bed_end.wav', TG, D, -10, .1, .4)]
elif k == 'flat':
    TB, TC, TD, TF, TG = S('l3') - .45, S('l5') - .2, S('l7') - .2, En('l8') + .3, S('l9') + 1.1
    open_(); a('pop.wav', .9, -6); a('knock.wav', S('l2') - .4, -10)
    cut(TB, True); a('impact.wav', TB + .35, -6); a('hit.wav', TB + .35, -8); a('pop.wav', S('l4') + .2, -6)
    cut(TC); a('pop.wav', S('l6') + .4, -6); cut(TD); a('impact.wav', S('l7') + .5, -11); a('pop.wav', S('l8') + .5, -5)
    verdict(TF); ending(TG, En('l10') - 1.6)
    music = [bed('bed_lux.wav', 0, TB, -10), bed('bed_play.wav', TB + .3, TF, -12), bed('bed_end.wav', TG, D, -10, .1, .4)]
elif k == 'back5':
    TB, TC, TD, TE, TX, TF, TG = S('l2') - .2, S('l3') - .2, S('l5') - .2, S('l6') - .25, S('l7') - .15, En('l7') + .3, S('l8') + 1.0
    open_(); a('pop.wav', 1.0, -6)
    for t_ in (TB, TC, TD): cut(t_); a('pop.wav', t_ + .05, -6)
    t = TB + .3
    while t < TC - .2: a('tick.wav', t, -9); t += .5
    syn('crickets', TD + .1, TE - TD - .2, -12); cut(TE, True); a('notif.wav', TE + .3, -8); a('notif.wav', TE + .55, -9); a('notif.wav', TE + .8, -10)
    cut(TX); a('impact.wav', S('l7') + .3, -11); a('pop.wav', S('l7') + .4, -5)
    verdict(TF); ending(TG, En('l9') - 1.6)
    music = [bed('bed_warm.wav', 0, TD, -10), bed('bed_play.wav', TE, TF, -12), bed('bed_end.wav', TG, D, -10, .1, .4)]
json.dump({'sfx': sfx, 'music': music, 'duck': 12, 'vo_gain': 2}, open(f'{k}/events.json', 'w'), indent=0)
print(k, len(sfx), 'sfx')
