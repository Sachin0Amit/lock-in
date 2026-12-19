#!/usr/bin/env python3
"""probe_sm5_keys.py — ENG RUN 27 quiz-key probe for SoM ch.5 (the trap law):
candidates probed FREE vs the LIVE all-books census (688 distinct keys,
1012 lessons, dumped 2026-12-19T20:10Z) + the 14 banked som keys.
Need 3 keys: pairwise spread >= 3, spread >= 4 vs the som bank.
Discard any collision.
"""
import json, itertools, random

census = json.load(open('docs/research/sm-ch05-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
som_bank = [r['key'] for r in census['rows'] if r['book'] == 'strength-of-materials']
print('som bank keys:', len(som_bank))
for k in som_bank: print('  ', k)

def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)

def vs_bank(k, bank):
    return min((spread(k, b) for b in bank), default=99)

# candidate pool (FULL deterministic enumeration of the 5^5 = 3125 key space,
# stably shuffled so the choice is deterministic but unbiased)
random.seed(20261220)
cands = [[(v // 625) % 5, (v // 125) % 5, (v // 25) % 5, (v // 5) % 5, v % 5] for v in range(3125)]
random.shuffle(cands)

chosen = []
for c in cands:
    if json.dumps(c) in live:          # trap law: zero collisions vs LIVE census
        continue
    if vs_bank(c, som_bank) < 4:       # spread >= 4 vs the som bank
        continue
    if vs_bank(c, chosen) < 3:         # pairwise spread >= 3
        continue
    chosen.append(c)
    if len(chosen) == 3:
        break

print('chosen keys:')
for k in chosen:
    print('  ', k, 'min spread vs som bank:', vs_bank(k, som_bank))
if len(chosen) == 3:
    print('pairwise spreads:', [spread(a, b) for a, b in itertools.combinations(chosen, 2)])
else:
    raise SystemExit('need more candidates')
