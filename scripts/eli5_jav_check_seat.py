#!/usr/bin/env python3
"""eli5_jav_check_seat.py — the RUN 9 per-seat never-touch gate (java twin
of eli5_ds_check_seat.py).

Compares a re-voiced part file's live census (computed by
scripts/eli5_ds_seat_census.ts via bun — lane-generic) against the banked
pins record (docs/research/eli5-jav-chNN-wip/pins-jav<SEAT>.txt). Every
mechanical surface must be byte-identical; only words may grow (never thin).

    python3 scripts/eli5_jav_check_seat.py <NN> <SEAT>
      NN   chapter number, e.g. 01
      SEAT seat tag,      e.g. 11 (lesson 1.1) or 1R (the review)
Prints RESULT: ALL CHECKS PASS, or lists every drift and exits 1.
"""
import json
import subprocess
import sys
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WIP = os.path.join(ROOT, 'docs/research', f'eli5-jav-ch{sys.argv[1]}-wip')
SEAT = sys.argv[2]

pin_path = os.path.join(WIP, f'pins-jav{SEAT}.txt')
part_path = os.path.join(WIP, f'part-eli5-jav{SEAT}.ts')
with open(pin_path) as f:
    lines = f.read().split('\n', 1)
pins = json.loads(lines[1])

out = subprocess.run(
    ['bun', 'run', os.path.join(ROOT, 'scripts/eli5_ds_seat_census.ts'), part_path],
    capture_output=True, text=True)
if out.returncode != 0:
    print('CENSUS CRASH:', out.stderr[-2000:])
    sys.exit(1)
live = json.loads(out.stdout)

fails = []

def eq(label, banked, now):
    if banked != now:
        if isinstance(banked, list) and isinstance(now, list):
            for i, (a, b) in enumerate(zip(banked, now)):
                if a != b:
                    fails.append(f'{label}[{i}]: banked={str(a)[:120]!r} live={str(b)[:120]!r}')
            if len(banked) != len(now):
                fails.append(f'{label} LENGTH: banked={len(banked)} live={len(now)}')
        else:
            fails.append(f'{label}: banked={str(banked)[:200]!r} live={str(now)[:200]!r}')

eq('number', pins['number'], live['number'])
eq('title', pins['title'], live['title'])
eq('id', pins['id'], live['id'])
eq('prerequisites', pins['prereq'], live['prereq'])
eq('sources', pins['sources'], live['sources'])
eq('concepts', pins['concepts'], live['concepts'])
eq('objectivesCount', pins['objectivesCount'], live['objectivesCount'])
eq('blockKindSeq', pins['blockKindSeq'], live['blockKindSeq'])
eq('blockCounts', pins['blockCounts'], live['blockCounts'])
eq('svgAndImageHashes', pins['svgAndImageHashes'], live['svgAndImageHashes'])
eq('quizKeys', pins['quizKeys'], live['quizKeys'])
eq('exerciseAnswers', pins['exerciseAnswers'], live['exerciseAnswers'])
eq('termNames', pins['termNames'], live['termNames'])
eq('tableShapes', pins['tableShapes'], live['tableShapes'])

floor = pins['words']
now_words = live['wordCount']
if now_words < floor:
    fails.append(f'WORD FLOOR: banked={floor} live={now_words} (THINNER — never-thin law)')

if live.get('boldFails'):
    fails.append(f'BOLD BALANCE ({len(live["boldFails"])} strings with odd **):')
    for s in live['boldFails'][:6]:
        fails.append('  ' + s)
if live.get('tickFails'):
    fails.append(f'BACKTICK LAW ({len(live["tickFails"])} reader-facing strings carry a backtick):')
    for s in live['tickFails'][:6]:
        fails.append('  ' + s)

if fails:
    print(f'RESULT: FAIL — seat jav{SEAT} ({len(fails)} findings)')
    for f_ in fails:
        print('  ' + f_)
    sys.exit(1)
print(f'RESULT: ALL CHECKS PASS — seat jav{SEAT}: words {floor} -> {now_words} '
      f'({now_words - floor:+d}, floor honored)')
