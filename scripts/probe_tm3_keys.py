#!/usr/bin/env python3
"""probe_tm3_keys.py — ENG RUN 41 quiz-key probe for theory-of-machines
ch.3 'Acceleration Analysis' (the run-23/25 key-census-trap law):
candidates probed FREE vs the FRESH LIVE all-books census (dumped
2026-12-25T02:13:46Z from the live registry via scripts/dump_quiz_census.ts
-> docs/research/tm-ch03-wip/quiz_census.json) + the tm bank (the ch.1 four
keys + ch.2 three keys already seated; every ch.3 key must ALSO clear the
book's own bank).
Need 4 keys (tom301..tom304): pairwise spread >= 3, >= 4 distinct digits
per key, zero collisions vs the LIVE census AND the tm bank. The probe
maximizes the min-spread vs the whole LIVE census beyond the collision law
(the recorded achievable optimum noted for the verifier).
Writes docs/research/tm-ch03-wip/seated_keys.json for the pin engine's
successors and the verifier.
"""
import json, random

census = json.load(open('docs/research/tm-ch03-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
tm_bank = [r['key'] for r in census['rows'] if r['book'] == 'theory-of-machines']
print('tm bank keys:', len(tm_bank), '| LIVE census:', len(live), 'distinct',
      '| lessons:', census['lessons'])


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


def vs_live_min(k):
    return min((spread(k, json.loads(s)) for s in live), default=99)


random.seed(20261225)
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
        m = min(vs_live_min(k) for k in chosen)
        if m > best_min:
            best_min, best_choice = m, chosen

if best_choice is None:
    raise SystemExit('no seating found under the absolute laws')
chosen = best_choice

print('chosen keys:')
names = ['tom301', 'tom302', 'tom303', 'tom304']
out = {}
for nm, k in zip(names, chosen):
    out[nm] = k
    print(f'  {nm}: {k}  min-spread vs LIVE census: {vs_live_min(k)}')
print('pairwise spreads:',
      [spread(chosen[i], chosen[j]) for i in range(4) for j in range(i + 1, 4)])
print('recorded achievable optimum min-spread vs LIVE:', best_min,
      '(the LIVE-grown bank law, the RUN 31 record)')

json.dump({'seatedAt': '2026-12-25T02:20:00Z', 'probe': 'probe_tm3_keys.py',
           'census': {'lessons': census['lessons'], 'distinct': census['distinctKeys'],
                      'dumpedAt': census['dumpedAt']},
           'keys': out}, open('docs/research/tm-ch03-wip/seated_keys.json', 'w'), indent=1)
print('seated_keys.json written')
