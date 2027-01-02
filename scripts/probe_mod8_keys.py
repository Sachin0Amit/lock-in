#!/usr/bin/env python3
"""probe_mod8_keys.py — EXAM-GAP LANE RUN 68 quiz-key probe for modern-physics
ch.8 'The Modern Synthesis': 4 keys (mod801..mod804) probed FREE vs the FRESH
LIVE all-books census (dumped this fire via scripts/dump_quiz_census.ts ->
docs/research/mod-ch08-wip/quiz_census.json, 1,285 lessons / 930 distinct)
+ the whole 34-key modern-physics book bank (chs 1-7 shipped) as hard
exclusions.
Laws: pairwise spread >= 3, >= 4 distinct digits per key, zero collisions vs
the LIVE census AND the mod bank. Writes docs/research/mod-ch08-wip/seated_keys.json.
"""
import json, random

census = json.load(open('docs/research/mod-ch08-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
mod_bank = [r['key'] for r in census['rows'] if r['book'] == 'modern-physics']
print('mod bank keys:', len(mod_bank), '| LIVE census:', len(live), 'distinct',
      '| lessons:', census['lessons'], '| dumpedAt', census['dumpedAt'])

SEATS = ['mod-the-duality-ledger', 'mod-complementarity-read',
         'mod-the-deep-map', 'mod-the-doors-named']

# the whole-book 34-key bank, transcribed from the shipped ch-0*.ts files
# (chs 1-7; cross-checked against verify-mod-ch07.ts + the run-66/67 records)
BOOK_BANK = [
    [0,1,4,2,3],[1,2,0,3,4],[2,3,1,0,4],[1,4,3,0,2],
    [0,4,2,3,0],[1,2,4,0,4],[2,3,4,2,1],[3,4,2,2,0],
    [4,1,2,0,4],[2,0,4,3,0],[4,3,1,3,2],[4,0,2,4,3],
    [0,4,4,1,2],[4,0,3,2,0],[3,0,3,1,4],[4,3,0,1,4],
    [0,3,0,4,2],[1,0,2,2,4],
    [2,4,1,3,3],[2,1,2,4,0],[4,4,0,2,3],[1,3,2,0,0],
    [3,4,0,3,1],[4,2,3,1,3],[3,0,4,4,2],[3,2,1,4,1],[2,1,4,0,2],
    [2,4,0,1,0],[4,2,0,0,1],[2,0,0,4,1],[3,1,1,2,4],[0,2,3,4,0],
    [0,3,2,1,1],[4,1,3,4,2],
]
assert len(BOOK_BANK) == 34, len(BOOK_BANK)
assert len({json.dumps(k) for k in BOOK_BANK}) == 34, 'book bank has dupes'
# every bank key must be inside the LIVE census (it IS the shipped state)
for k in BOOK_BANK:
    assert json.dumps(k) in live, f'bank key {k} not live?!'
print('book bank 34 keys verified inside the live census')


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


random.seed(20270103)
cands = [[(v // 625) % 5, (v // 125) % 5, (v // 25) % 5, (v // 5) % 5, v % 5] for v in range(3125)]

best_min = -1
best_choice = None
for trial in range(600):
    random.shuffle(cands)
    chosen = []
    for c in cands:
        if json.dumps(c) in live:
            continue
        if c in BOOK_BANK:
            continue
        if len(set(c)) < 4:
            continue
        if all(spread(c, k) >= 3 for k in chosen) and all(spread(c, k) >= 3 for k in BOOK_BANK):
            chosen.append(c)
        if len(chosen) == 4:
            break
    if len(chosen) == 4:
        m = min(spread(chosen[i], chosen[j]) for i in range(4) for j in range(i + 1, 4))
        if m > best_min:
            best_min = m
            best_choice = chosen

assert best_choice and len(best_choice) == 4
for i, c in enumerate(best_choice):
    assert json.dumps(c) not in live
    assert c not in BOOK_BANK
    assert len(set(c)) >= 4
    assert all(spread(c, k) >= 3 for k in BOOK_BANK + best_choice if k != c)

out = {'dumpedAt': census['dumpedAt'], 'seats': SEATS,
       'keys': {s: best_choice[i] for i, s in enumerate(SEATS)},
       'pairwiseSpreads': [spread(best_choice[i], best_choice[j])
                           for i in range(4) for j in range(i + 1, 4)],
       'minSpreadVsBank': min(spread(best_choice[i], k) for i in range(4) for k in BOOK_BANK)}
json.dump(out, open('docs/research/mod-ch08-wip/seated_keys.json', 'w'), indent=1)
print('SEATED:', json.dumps(out['keys']))
print('pairwise spreads:', out['pairwiseSpreads'], '| min spread vs bank:', out['minSpreadVsBank'])
