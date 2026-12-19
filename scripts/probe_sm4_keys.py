#!/usr/bin/env python3
"""probe_sm4_keys.py — ENG RUN 25 quiz-key probe for SoM ch.4 (the trap law):
candidates probed FREE vs the LIVE all-books census (684 distinct keys,
1008 lessons, dumped 2026-12-19T02:21Z) + the 10 banked som keys,
pairwise spread >= 3, spread >= 4 vs the som bank. Discard any collision.
"""
import json, itertools, random

census = json.load(open('docs/research/sm-ch04-wip/quiz_census.json'))
live = {json.stringify if False else json.dumps(r['key']) for r in census['rows']}
som_bank = [r['key'] for r in census['rows'] if r['book'] == 'strength-of-materials']
print('som bank keys:', len(som_bank))
for k in som_bank: print('  ', k)

def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)

def vs_bank(k, bank):
    return min((spread(k, b) for b in bank), default=99)

# candidate pool (deterministic generation, 5 items x 5 options)
random.seed(20261219)
cands = []
base = [[0,1,2,3,4],[1,2,3,4,0],[2,3,4,0,1],[3,4,0,1,2],[4,0,1,2,3],
        [0,2,4,1,3],[1,3,0,2,4],[2,4,1,3,0],[3,0,2,4,1],[4,1,3,0,2],
        [0,3,1,4,2],[1,4,2,0,3],[2,0,3,1,4],[3,1,4,2,0],[4,2,0,3,1]]
for _ in range(4000):
    cands.append([random.randint(0,4) for _ in range(5)])

chosen = []
for c in cands:
    if json.dumps(c) in live:          # trap law: zero collisions vs LIVE census
        continue
    if vs_bank(c, som_bank) < 4:       # spread >= 4 vs the som bank
        continue
    if vs_bank(c, chosen) < 3:         # pairwise spread >= 3
        continue
    chosen.append(c)
    if len(chosen) == 4:
        break

print('chosen keys:')
for k in chosen:
    print('  ', k, 'min spread vs som bank:', vs_bank(k, som_bank))
if len(chosen) == 4:
    print('pairwise spreads:', [spread(a,b) for a,b in itertools.combinations(chosen,2)])
else:
    raise SystemExit('need more candidates')
