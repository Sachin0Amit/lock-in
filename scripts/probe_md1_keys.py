#!/usr/bin/env python3
"""probe_md1_keys.py — ENG RUN 54 quiz-key probe for machine-design
ch.1 'The Design Process and Its Codes': 3 keys (md101..md103) probed FREE
vs the FRESH LIVE all-books census (dumped 2026-12-30T02:15:39.250Z via
scripts/dump_quiz_census.ts -> docs/research/md-ch01-wip/quiz_census.json:
1190 lessons, 838 distinct keys) + the md bank (empty, book unwritten) +
the tm seated keys carried as extra exclusions (the pointer's carry law).
Laws: pairwise spread >= 3, >= 4 distinct digits per key, zero collisions
vs the LIVE census AND the md bank AND every carried seated key.
Writes docs/research/md-ch01-wip/seated_keys.json.
"""
import json, random

census = json.load(open('docs/research/md-ch01-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
md_bank = [r['key'] for r in census['rows'] if r['book'] == 'machine-design']
print('md bank keys:', len(md_bank), '| LIVE census:', len(live), 'distinct',
      '| lessons:', census['lessons'])

# carry the prev-key spread constraint: the tm lanes' seated keys never reused
seated_prev = []
for f in ['tm-ch10-wip/seated_keys.json', 'tm-ch09-wip/seated_keys.json',
          'tm-ch08-wip/seated_keys.json', 'tm-ch07-wip/seated_keys.json']:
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


random.seed(20261230)
cands = [[(v // 625) % 5, (v // 125) % 5, (v // 25) % 5, (v // 5) % 5, v % 5] for v in range(3125)]

best_min = -1
best_choice = None
for trial in range(400):
    random.shuffle(cands)
    chosen = []
    for c in cands:
        if json.dumps(c) in live:
            continue
        if json.dumps(c) in {json.dumps(x) for x in md_bank}:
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
    'keys': {'md101': best_choice[0], 'md102': best_choice[1], 'md103': best_choice[2]},
    'vs_live_min_spread': best_min,
    'laws': 'pairwise spread >= 3, >= 4 distinct digits, disjoint from LIVE census + md bank + carried tm seated keys',
}
json.dump(out, open('docs/research/md-ch01-wip/seated_keys.json', 'w'), indent=1)
print('seated:', out['keys'], '| pairwise spreads:',
      [spread(best_choice[i], best_choice[j]) for i in range(3) for j in range(i + 1, 3)],
      '| min spread vs live:', best_min)
