#!/usr/bin/env python3
"""probe_tm5_keys.py — ENG RUN 45 quiz-key probe for theory-of-machines
ch.5 'Toothed Gearing' (the run-23/25 key-census-trap law): 3 keys
(tom501..tom503) probed FREE vs the FRESH LIVE all-books census (dumped
2026-12-26T08:21Z via scripts/dump_quiz_census.ts -> docs/research/
tm-ch05-wip/quiz_census.json: 1139 lessons, 797 distinct keys — grown by
exactly ch.4's three banked seats) + the tm bank. Laws: pairwise spread
>= 3 among the three, >= 4 distinct digits per key, zero collisions vs
the LIVE census AND the tm bank. Writes docs/research/tm-ch05-wip/seated_keys.json.
"""
import json, random

census = json.load(open('docs/research/tm-ch05-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
tm_bank = [r['key'] for r in census['rows'] if r['book'] == 'theory-of-machines']
print('tm bank keys:', len(tm_bank), '| LIVE census:', len(live), 'distinct',
      '| lessons:', census['lessons'])


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


def vs_live_min(k):
    return min((spread(k, json.loads(s)) for s in live), default=99)


random.seed(20261226)
cands = [[(v // 625) % 5, (v // 125) % 5, (v // 25) % 5, (v // 5) % 5, v % 5] for v in range(3125)]

best_min = -1
best_choice = None
for trial in range(400):
    random.shuffle(cands)
    chosen = []
    for c in cands:
        if json.dumps(c) in live:          # trap law: zero collisions vs LIVE census
            continue
        if json.dumps(c) in {json.dumps(x) for x in tm_bank}:   # and the tm bank
            continue
        if len(set(c)) < 4:                # the >= 4-distinct-digit balance law
            continue
        if chosen and min(spread(c, x) for x in chosen) < 3:   # pairwise >= 3 among the three
            continue
        chosen.append(c)
        if len(chosen) == 3:
            break
    if len(chosen) == 3:
        m = min(vs_live_min(k) for k in chosen)
        if m > best_min:
            best_min = m
            best_choice = chosen

assert best_choice and len(best_choice) == 3, 'no seating found'
out = {
    'seatedAt': '2026-12-26T08:26:00Z',
    'probe': 'probe_tm5_keys.py',
    'census': {'lessons': census['lessons'], 'distinct': census['distinctKeys'],
               'dumpedAt': census['dumpedAt']},
    'keys': {'tom501': best_choice[0], 'tom502': best_choice[1], 'tom503': best_choice[2]},
    'vsLiveMinSpread': best_min,
}
with open('docs/research/tm-ch05-wip/seated_keys.json', 'w') as f:
    json.dump(out, f, indent=1)
k = best_choice
print('SEATED:', out['keys'], '| min spread vs LIVE:', best_min,
      '| pairwise:', spread(k[0], k[1]), spread(k[0], k[2]), spread(k[1], k[2]))
