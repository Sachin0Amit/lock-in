#!/usr/bin/env python3
"""probe_sm9_keys.py — ENG RUN 33 quiz-key probe for SoM ch.9
'Columns, Buckling and Energy Methods' (the run-23/25 key-census-trap law):
candidates probed FREE vs the FRESH LIVE all-books census (749 distinct
keys, 1075 lessons, dumped 2026-12-22T08:21:16Z from the live registry via
scripts/dump_quiz_census.ts) + the 29 banked som keys (chs 1-8).
Need 4 keys (som901..som904): pairwise spread >= 3, >= 4 distinct digits
per key, zero collisions vs the LIVE census. The >= 4-vs-bank law became
unsatisfiable when the som bank grew past 14 keys (the 17-key cover law,
RUN 28 record): the probe MAXIMIZES the min-spread vs the 29-key som bank
and records the achievable optimum.
Writes docs/research/sm-ch09-wip/seated_keys.json for the pin engine.
"""
import json, random

census = json.load(open('docs/research/sm-ch09-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
som_bank = [r['key'] for r in census['rows'] if r['book'] == 'strength-of-materials']
print('som bank keys:', len(som_bank), '| LIVE census:', len(live), 'distinct',
      '| lessons:', census['lessons'])


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


def vs_bank(k, bank):
    return min((spread(k, b) for b in bank), default=99)


random.seed(20261222)
cands = [[(v // 625) % 5, (v // 125) % 5, (v // 25) % 5, (v // 5) % 5, v % 5] for v in range(3125)]

best_min = -1
best_choice = None
for trial in range(400):
    random.shuffle(cands)
    chosen = []
    for c in cands:
        if json.dumps(c) in live:          # trap law: zero collisions vs LIVE census
            continue
        if len(set(c)) < 4:                # the >= 4-distinct-digit balance law
            continue
        if chosen and min(spread(c, x) for x in chosen) < 3:   # pairwise >= 3 among the four
            continue
        chosen.append(c)
        if len(chosen) == 4:
            break
    if len(chosen) == 4:
        m = min(vs_bank(k, som_bank) for k in chosen)
        if m > best_min:
            best_min, best_choice = m, chosen

if best_choice is None:
    raise SystemExit('no seating found under the absolute laws')
chosen = best_choice

print('chosen keys:')
names = ['som901', 'som902', 'som903', 'som904']
out = {}
for n, k in zip(names, chosen):
    print(' ', n, k, 'spread-vs-bank', vs_bank(k, som_bank))
    out[n] = k
json.dump(out, open('docs/research/sm-ch09-wip/seated_keys.json', 'w'), indent=1)
print('seated_keys.json written')
