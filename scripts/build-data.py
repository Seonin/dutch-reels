"""Turns the cut list (manifest.json) into src/reels.json for the site.
Usage: python3 build-data.py manifest.json ../src/reels.json"""
import json, sys
H = 1530  # height of the vertical canvas the clips are laid out on
CAP = {'intro': 1350, 'ask': 1375, 'wide': 930, 'rules': 930, 'story': 96}
out = []
for o in json.load(open(sys.argv[1])):
    dur = round(o['b'] - o['a'], 2)
    r = dict(id=o['id'], cat=o['cat'], type=o['type'], title=o['title'][0].upper() + o['title'][1:], section=o['section'], dur=dur)
    if 'nr' in o: r.update(nr=o['nr'], of=o['of'])
    lay = lambda t: [k for a, k in o['phases'] if a <= t + .05][-1]
    if o['caps']:
        r['caps'] = [[round(a, 1), round(min(b, dur), 1), t, round(CAP[lay(a)] / H * 100, 1)] for a, b, t in o['caps']]
    if 'q' in o:
        s, e = 0, dur
        for a, k in o['phases']:
            if k == 'ask': s = dur
            elif s == dur: s = a
            if k == 'wide': e = a
        r.update(q=o['q'], qt=[round(s, 1), round(e, 1)])
    out.append(r)
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'reels')
