#!/usr/bin/env python3
"""probe_tm6_keys.py — ENG RUN 46 quiz-key probe for theory-of-machines
ch.6 'Gear Trains': 2 keys (tom601, tom602) probed FREE vs the FRESH LIVE
all-books census (dumped 2026-12-26T21:21Z via scripts/dump_quiz_census.ts
-> docs/research/tm-ch06-wip/quiz_census.json: 1142 lessons, 800 distinct
keys) + the tm bank. Laws: pairwise spread >= 3, >= 4 distinct digits per
key, zero collisions vs the LIVE census AND the tm bank. Writes
docs/research/tm-ch06-wip/seated_keys.json.
"""
import json, random

census = json.load(open('docs/research/tm-ch06-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
tm_bank = [r['key'] for r in census['rows'] if r['book'] == 'theory-of-machines']
print('tm bank keys:', len(tm_bank), '| LIVE census:', len(live), 'distinct',
      '| lessons:', census['lessons'])


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


def vs_live_min(k):
    return min((spread(k, json.loads(s)) for s in live), default=99)


random.seed(20261227)
cands = [[(v // 625) % 5, (v // 125) % 5, (v // 25) % 5, (v // 5) % 5, v % 5] for v in range(3125)]

best_min = -1
best_choice = None
for trial in range(400):
    random.shuffle(cands)
    chosen = []
    for c in cands:
        if json.dumps(c) in live:
            continue
        if json.dumps(c) in {json.dumps(x) for x in tm_bank}:
            continue
        if len(set(c)) < 4:
            continue
        if chosen and min(spread(c, x) for x in chosen) < 3:
            continue
        chosen.append(c)
        if len(chosen) == 2:
            break
    if len(chosen) == 2:
        m = min(vs_live_min(k) for k in chosen)
        if m > best_min:
            best_min = m
            best_choice = chosen

assert best_choice and len(best_choice) == 2, 'probe failed to seat 2 keys'
k601, k602 = best_choice
print('seated: tom601', k601, '| tom602', k602, '| min-vs-live', best_min)
out = {'seated': '2026-12-27T04:22+05:30 (ENG RUN 46)',
       'keys': {'tom601': k601, 'tom602': k602},
       'census': {'lessons': census['lessons'], 'distinct': len(live),
                  'dumpedAt': census['dumpedAt']},
       'law': 'pairwise spread >= 3; >= 4 distinct digits; zero collisions vs LIVE census + tm bank'}
with open('docs/research/tm-ch06-wip/seated_keys.json', 'w') as f:
    json.dump(out, f, indent=1)
print('seated_keys.json written')
