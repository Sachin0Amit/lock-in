#!/usr/bin/env python3
"""probe_tm10_keys.py — ENG RUN 53 quiz-key probe for theory-of-machines
ch.10 'Vibrations': 4 keys (tom1001..tom1004) probed FREE vs the FRESH LIVE
all-books census (dumped 2026-12-29T08:20Z via scripts/dump_quiz_census.ts
-> docs/research/tm-ch10-wip/quiz_census.json: 1182 lessons, 834 distinct
keys) + the tm bank. Laws: pairwise spread >= 3, >= 4 distinct digits per
key, zero collisions vs the LIVE census AND the tm bank AND the chs 1-9
seated keys. Writes docs/research/tm-ch10-wip/seated_keys.json.
"""
import json, random

census = json.load(open('docs/research/tm-ch10-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
tm_bank = [r['key'] for r in census['rows'] if r['book'] == 'theory-of-machines']
print('tm bank keys:', len(tm_bank), '| LIVE census:', len(live), 'distinct',
      '| lessons:', census['lessons'])

# hard exclusions: the chs 1-9 seated keys never reused
seated_prev = []
for f in ['tm-ch09-wip/seated_keys.json', 'tm-ch08-wip/seated_keys.json', 'tm-ch07-wip/seated_keys.json']:
    try:
        d = json.load(open('docs/research/' + f))
        seated_prev.extend(d['keys'].values())
    except FileNotFoundError:
        pass
print('previous seated keys carried as hard exclusions:', len(seated_prev))


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


def vs_live_min(k):
    return min((spread(k, json.loads(s)) for s in live), default=99)


random.seed(20261229)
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
        if json.dumps(c) in {json.dumps(x) for x in seated_prev}:
            continue
        if len(set(c)) < 4:
            continue
        if any(spread(c, p) < 3 for p in seated_prev):
            continue
        if chosen and min(spread(c, x) for x in chosen) < 3:
            continue
        chosen.append(c)
        if len(chosen) == 4:
            break
    if len(chosen) == 4:
        m = min(vs_live_min(k) for k in chosen)
        if m > best_min:
            best_min = m
            best_choice = chosen

assert best_choice is not None, 'no 4-key seating found'
out = {
    'dumpedAt': census['dumpedAt'],
    'keys': {'tom1001': best_choice[0], 'tom1002': best_choice[1],
             'tom1003': best_choice[2], 'tom1004': best_choice[3]},
    'vs_live_min_spread': best_min,
    'laws': 'pairwise spread >= 3, >= 4 distinct digits, disjoint from LIVE census + tm bank + chs 1-9 seated keys',
}
json.dump(out, open('docs/research/tm-ch10-wip/seated_keys.json', 'w'), indent=1)
print('seated:', out['keys'], '| min spread vs live:', best_min)
