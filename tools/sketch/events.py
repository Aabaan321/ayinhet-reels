import json, sys
k = sys.argv[1]
T = json.load(open(f'{k}/timeline.json')); Lx = {l['id']: l for l in T['lines']}
S = lambda i: Lx[i]['start']; E = lambda i: Lx[i]['end']; D = T['total'] + .7
sn = '/home/claude/sk/snd/'; sfx = []
a = lambda f, t, g=0: sfx.append({'file': sn + f, 't': round(max(0, t), 3), 'gain': g})
def ending(T0, dm):
    a('whoosh.wav', T0 - .15, -8); a('riser.wav', T0 - 1.1, -20); a('shimmer.wav', T0 + .2, -14); a('pop.wav', dm, -5); a('ding.wav', dm + .05, -12)
CUTS=[]; TDOOR=0; TE=0
import os
if os.path.exists(f'{k}/cuts.json'):
    cj=json.load(open(f'{k}/cuts.json')); CUTS=cj.get('cuts',[]); TDOOR=cj.get('door',0); TE=cj.get('te',0)
if k == 'garage':
    a('pop.wav', .05, -6); a('impact.wav', .05, -16)
    for c in [1.42, 4.05, 7.6, 8.5, 10.6]: a('whoosh.wav', c - .12, -14)
    a('pop.wav', 4.1, -8); a('ring.wav', 4.15, -16); a('pop.wav', 7.65, -8); a('boing.wav', S('l6') + 1.0, -12)
    a('whoosh.wav', 12.85, -9); a('vroom.wav', 12.95, -8); a('screech.wav', 13.35, -12); a('impact.wav', S('l8') + .55, -12)
    a('vroom.wav', E('l9') - .05, -8); a('whoosh.wav', E('l9') + .05, -10)
    for i in range(4): a('ding.wav', 17.9 + i * .55, -20)
    a('click.wav', S('l11') - .4, -6); ending(17.3, S('l11') + 1.55)
    TE = 17.3; music = [{'file': sn + 'bed_play.wav', 'start': 0, 'end': 12.9, 'gain': -12, 'fade_out': .15}, {'file': sn + 'bed_play.wav', 'start': 13.6, 'end': TE, 'gain': -13, 'fade_in': .2, 'fade_out': .1}]
elif k == 'florist':
    a('pop.wav', .05, -6); a('impact.wav', .05, -16); a('ring.wav', .1, -18)
    for c in CUTS: a('whoosh.wav', c - .12, -14)
    a('write.wav', S('l2') + .3, -10); a('write.wav', S('l4') + .2, -10); a('doorbell.wav', TDOOR, -8)
    a('impact.wav', S('l7') + .2, -10); a('boing.wav', S('l8'), -14); a('ring.wav', S('l9') - .45, -16); a('impact.wav', E('l9') - .1, -12)
    a('click.wav', S('l11') - .4, -6); ending(TE, S('l11') + 1.55)
    music = [{'file': sn + 'bed_play.wav', 'start': 0, 'end': S('l6') - .1, 'gain': -12, 'fade_out': .15}, {'file': sn + 'bed_play.wav', 'start': S('l8'), 'end': TE, 'gain': -13, 'fade_in': .2, 'fade_out': .1}]
elif k == 'flat':
    a('pop.wav', .05, -6); a('impact.wav', .05, -16); a('buzz.wav', .15, -14)
    for c in CUTS: a('whoosh.wav', c - .12, -14)
    a('buzz.wav', S('l3') - .2, -14); a('ding.wav', S('l5') - .2, -14); a('knock.wav', S('l6') - .7, -8)
    a('impact.wav', S('l7') + .2, -10); a('boing.wav', S('l8'), -12)
    a('click.wav', S('l11') - .4, -6); ending(TE, S('l11') + 1.55)
    music = [{'file': sn + 'bed_play.wav', 'start': 0, 'end': S('l6') - .8, 'gain': -12, 'fade_out': .15}, {'file': sn + 'bed_play.wav', 'start': S('l8'), 'end': TE, 'gain': -13, 'fade_in': .2, 'fade_out': .1}]
if k == 'pizza':
    a('pop.wav', .05, -6); a('impact.wav', .05, -16)
    for c in CUTS: a('whoosh.wav', c - .12, -14)
    a('ring.wav', .1, -18); a('boing.wav', S('l7') + .9, -12); a('impact.wav', S('l8'), -8); a('screech.wav', S('l8') + .05, -16)
    a('ding.wav', TE + .6, -18); a('ding.wav', TE + 1.5, -18); a('ding.wav', TE + 2.4, -18)
    ending(TE, S('l10') + 1.55)
    music = [{'file': sn + 'bed_play.wav', 'start': 0, 'end': S('l8') - .05, 'gain': -12, 'fade_out': .1}]
if k == 'hotel':
    a('pop.wav', .05, -6); a('impact.wav', .05, -16); a('ding.wav', .3, -14)
    for c in CUTS: a('whoosh.wav', c - .12, -14)
    t0 = CUTS[2] + .3
    while t0 < CUTS[3] - .1: a('click.wav', t0, -14); t0 += .12
    a('ding.wav', S('l5') + .1, -12); a('impact.wav', S('l7') + .9, -12); a('knock.wav', S('l8') - .6, -12); a('impact.wav', S('l8') + .1, -9); a('boing.wav', S('l8') + .9, -14)
    ending(TE, S('l10') + 1.55)
    music = [{'file': sn + 'bed_play.wav', 'start': 0, 'end': S('l7') + .8, 'gain': -12, 'fade_out': .1}, {'file': sn + 'bed_play.wav', 'start': S('l8'), 'end': TE, 'gain': -13, 'fade_in': .1, 'fade_out': .1}]
music.append({'file': sn + 'bed_end.wav', 'start': TE - .1, 'end': D, 'gain': -12, 'fade_in': .15, 'fade_out': .5})
json.dump({'sfx': sfx, 'music': music, 'duck': 9}, open(f'{k}/events.json', 'w'))
T['total'] = D; json.dump(T, open(f'{k}/timeline_mix.json', 'w')); print('events', len(sfx))
