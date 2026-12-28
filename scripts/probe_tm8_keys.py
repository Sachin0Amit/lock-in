#!/usr/bin/env python3
"""probe_tm8_keys.py — ENG RUN 50 quiz-key probe for theory-of-machines
ch.8 'Balancing of Rotating and Reciprocating Masses': 3 keys (tom801,
tom802, tom803) probed FREE vs the FRESH LIVE all-books census (dumped
2026-12-28T02:26Z via scripts/dump_quiz_census.ts -> docs/research/
tm-ch08-wip/quiz_census.json: 1160 lessons, 818 distinct keys) + the tm
bank. Laws: pairwise spread >= 3, >= 4 distinct digits per key, zero
collisions vs the LIVE census AND the tm bank. Writes
docs/research/tm-ch08-wip/seated_keys.json.
"""
import json, random

census = json.load(open('docs/research/tm-ch08-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
tm_bank = [r['key'] for r in census['rows'] if r['book'] == 'theory-of-machines']
print('tm bank keys:', len(tm_bank), '| LIVE census:', len(live), 'distinct',
      '| lessons:', census['lessons'])


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


def vs_live_min(k):
    return min((spread(k, json.loads(s)) for s in live), default=99)


random.seed(20261228)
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
        if len(chosen) == 3:
            break
    if len(chosen) == 3:
        m = min(vs_live_min(k) for k in chosen)
        if m > best_min:
            best_min = m
            best_choice = chosen

assert best_choice is not None, 'no 3-key seating found'
out = {
    'dumpedAt': census['dumpedAt'],
    'keys': {'tom801': best_choice[0], 'tom802': best_choice[1], 'tom803': best_choice[2]},
    'vs_live_min_spread': best_min,
    'laws': 'pairwise spread >= 3, >= 4 distinct digits, disjoint from LIVE census + tm bank',
}
json.dump(out, open('docs/research/tm-ch08-wip/seated_keys.json', 'w'), indent=1)
print('seated:', out['keys'], '| min spread vs live:', best_min)
