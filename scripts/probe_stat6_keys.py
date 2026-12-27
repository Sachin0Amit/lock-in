#!/usr/bin/env python3
"""probe_stat6_keys.py — exam-gap RUN 55 quiz-key probe for statistics
ch.6 'Estimation and Confidence' (the run-23/25 key-census-trap law): 4
keys (stat601..stat604) probed FREE vs the FRESH LIVE all-books census
(dumped this fire via scripts/dump_quiz_census.ts -> docs/research/
stat-ch06-wip/quiz_census.json: 1152 lessons, 810 distinct keys) + the
statistics bank (ch.1-5's 18 keys already seated; every ch.6 key must ALSO
clear the book's own bank). Laws: pairwise spread >= 3 among the four,
>= 4 distinct digits per key, zero collisions vs the LIVE census AND the
statistics bank. Writes docs/research/stat-ch06-wip/seated_keys.json.
"""
import json

census = json.load(open('docs/research/stat-ch06-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
stat_bank = [r['key'] for r in census['rows'] if r['book'] == 'statistics']
print('statistics bank:', len(stat_bank), '| LIVE census:', len(live),
      'distinct | lessons:', census['lessons'])


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


def vs_live_min(k):
    return min((spread(k, json.loads(s)) for s in live), default=99)


random_state = 20261228
import random
random.seed(random_state)
cands = [[(v // 625) % 5, (v // 125) % 5, (v // 25) % 5, (v // 5) % 5, v % 5]
         for v in range(3125)]

best_min = -1
best_choice = None
for trial in range(400):
    random.shuffle(cands)
    chosen = []
    for c in cands:
        if json.dumps(c) in live:                      # zero collisions vs LIVE
            continue
        if json.dumps(c) in {json.dumps(x) for x in stat_bank}:  # and the stat bank
            continue
        if len(set(c)) < 4:                            # >= 4 distinct digits
            continue
        if all(spread(c, x) >= 3 for x in chosen):     # pairwise spread >= 3
            chosen.append(c)
        if len(chosen) == 4:
            break
    if len(chosen) == 4:
        m = min(min(spread(a, b) for i, a in enumerate(chosen) for b in chosen[i + 1:]),
                min(vs_live_min(c) for c in chosen))
        if m > best_min:
            best_min = m
            best_choice = chosen

assert best_choice and len(best_choice) == 4, 'no free seating found'
names = ['stat-point-estimates-and-their-properties',
         'stat-confidence-intervals-for-means',
         'stat-proportions-and-sample-size',
         'stat-what-confidence-does-and-does-not-mean']
out = {n: k for n, k in zip(names, best_choice)}
json.dump(out, open('docs/research/stat-ch06-wip/seated_keys.json', 'w'), indent=1)
print('SEATED KEYS:', json.dumps(out))
print("min pairwise spread:", best_min)
for k in best_choice:
    print('  ', k, 'distinct digits:', len(set(k)), 'min-vs-live:', vs_live_min(k))
