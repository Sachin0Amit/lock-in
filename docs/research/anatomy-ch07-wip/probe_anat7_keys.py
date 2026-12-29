#!/usr/bin/env python3
"""probe_anat7_keys.py - exam-gap RUN 58 quiz-key probe for anatomy ch.7.
4 keys probed FREE vs the FRESH LIVE census (dumped via dump_quiz_census.ts)
+ the 25-key anatomy bank. Laws: pairwise spread >= 3 among the four,
>= 4 distinct digits per key, zero collisions vs the LIVE census AND the bank.
Writes docs/research/anatomy-ch07-wip/seated_keys.json."""
import json
census = json.load(open('docs/research/anatomy-ch07-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
anat_bank = [r['key'] for r in census['rows'] if r['book'] == 'anatomy']
print('anatomy bank:', len(anat_bank), '| LIVE census:', len(live), 'distinct | lessons:', census['lessons'])
def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)
def vs_live_min(k):
    return min((spread(k, json.loads(s)) for s in live), default=99)
import random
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
        if json.dumps(c) in {json.dumps(x) for x in anat_bank}:
            continue
        if len(set(c)) < 4:
            continue
        if all(spread(c, x) >= 3 for x in chosen):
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
names = ['anat-the-neural-tube-and-the-folate-honesty',
         'anat-the-hearts-septation-registers',
         'anat-the-arch-and-pouch-craft',
         'anat-the-critical-period-receipt-priced']
out = {n: k for n, k in zip(names, best_choice)}
json.dump(out, open('docs/research/anatomy-ch07-wip/seated_keys.json', 'w'), indent=1)
print('SEATED KEYS:', json.dumps(out))
print('min pairwise spread (among the four):', min(spread(a, b) for i, a in enumerate(best_choice) for b in best_choice[i + 1:]))
for k in best_choice:
    print('  ', k, 'distinct digits:', len(set(k)), 'min-vs-live:', vs_live_min(k))
