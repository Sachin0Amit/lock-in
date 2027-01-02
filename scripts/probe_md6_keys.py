#!/usr/bin/env python3
"""probe_md6_keys.py — ENG RUN 60 quiz-key probe for machine-design
ch.6 'Bearings': 3 keys (md601..md603) probed FREE vs the FRESH LIVE
all-books census (dumped this fire via scripts/dump_quiz_census.ts ->
docs/research/md-ch06-wip/quiz_census.json, 1,277 lessons / 922 distinct)
+ the md bank (chs 1-5 shipped keys) + the carried seated keys (md chs 1-5
+ the tm lanes) as hard exclusions.
Laws: pairwise spread >= 3, >= 4 distinct digits per key, zero collisions
vs the LIVE census AND the md bank AND every carried seated key.
Writes docs/research/md-ch06-wip/seated_keys.json.
"""
import json, random

census = json.load(open('docs/research/md-ch06-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
md_bank = [r['key'] for r in census['rows'] if r['book'] == 'machine-design']
print('md bank keys:', len(md_bank), '| LIVE census:', len(live), 'distinct',
      '| lessons:', census['lessons'], '| dumpedAt', census['dumpedAt'])

seated_prev = list(md_bank)
for f in ['md-ch01-wip/seated_keys.json', 'md-ch02-wip/seated_keys.json',
          'md-ch03-wip/seated_keys.json', 'md-ch04-wip/seated_keys.json',
          'md-ch05-wip/seated_keys.json',
          'tm-ch10-wip/seated_keys.json', 'tm-ch09-wip/seated_keys.json',
          'tm-ch08-wip/seated_keys.json']:
    try:
        d = json.load(open('docs/research/' + f))
        seated_prev.extend(d['keys'].values())
    except FileNotFoundError:
        pass
print('carried seated keys as hard exclusions:', len(seated_prev))


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


random.seed(20270102)
cands = [[(v // 625) % 5, (v // 125) % 5, (v // 25) % 5, (v // 5) % 5, v % 5] for v in range(3125)]

best_min = -1
best_choice = None
for trial in range(400):
    random.shuffle(cands)
    chosen = []
    for c in cands:
        if json.dumps(c) in live:
            continue
        if c in seated_prev:
            continue
        if len(set(c)) < 4:
            continue
        if all(spread(c, k) >= 3 for k in chosen):
            chosen.append(c)
        if len(chosen) == 3:
            break
    if len(chosen) == 3:
        m = min(spread(chosen[i], chosen[j]) for i in range(3) for j in range(i + 1, 3))
        if m > best_min:
            best_min = m
            best_choice = chosen

keys = {'md601': best_choice[0], 'md602': best_choice[1], 'md603': best_choice[2]}
spreads = [spread(best_choice[i], best_choice[j])
           for i in range(3) for j in range(i + 1, 3)]
out = {
    'dumpedAt': census['dumpedAt'],
    'keys': keys,
    'pairwise_spreads': spreads,
    'laws': 'pairwise spread >= 3, >= 4 distinct digits, disjoint from LIVE census + md banks (chs 1-5) + carried md/tm seated keys',
}
with open('docs/research/md-ch06-wip/seated_keys.json', 'w') as fh:
    json.dump(out, fh, indent=1)
print('keys:', keys, 'spreads:', spreads)
