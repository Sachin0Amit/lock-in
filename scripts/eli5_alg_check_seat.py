#!/usr/bin/env python3
"""eli5_dld_check_seat.py — the RUN 15 per-seat never-touch gate (ALG twin
of eli5_os_check_seat.py, NON-CONTIGUOUS variant).

DLD chapters use the letter-grouped layout; each seat's part carries its
lesson's blocks<SEAT>a/b/c arrays + the inter-array helper gaps + the
lesson const, in FILE ORDER (see eli5_dld.py). Parts are not importable
standalone (the import lives in header.txt), so the check stitches
header.txt + ALL parts (manifest order) + tail.txt into a /tmp module —
the exact assembly — runs the generic census gate on it, and compares the
seat's lesson census against the banked pins. This also catches cross-part
breakage (duplicate builders crash the import).

    python3 scripts/eli5_dld_check_seat.py <NN> <SEAT>
      NN   chapter number, e.g. 01
      SEAT seat tag,      e.g. 11 (lesson 1.1) or 1R (the review)
Prints RESULT: ALL CHECKS PASS, or lists every drift and exits 1.
"""
import json
import re
import subprocess
import sys
import os
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WIP = os.path.join(ROOT, 'docs/research', f'eli5-alg-ch{sys.argv[1]}-wip')
SEAT = sys.argv[2]

pin_path = os.path.join(WIP, f'pins-alg{SEAT}.txt')
part_path = os.path.join(WIP, f'part-eli5-alg{SEAT}.ts')
with open(pin_path) as f:
    lines = f.read().split('\n', 1)
lesson_key = lines[0]
pins = json.loads(lines[1])

# ---- stitch the exact assembly into /tmp ----
out = []
header = open(os.path.join(WIP, 'header.txt')).read()
out.append(header if header.endswith('\n') else header + '\n')
man = [l.strip() for l in open(os.path.join(WIP, 'manifest.txt')) if l.strip()]
for part in man:
    body = open(os.path.join(WIP, f'part-eli5-alg{part}.ts')).read()
    if not body.endswith('\n'):
        body += '\n'
    out.append(body)
consts_path = os.path.join(WIP, 'consts.txt')
if os.path.exists(consts_path):
    consts = open(consts_path).read()
    out.append(consts if consts.endswith('\n') else consts + '\n')
tail = open(os.path.join(WIP, 'tail.txt')).read()
out.append(tail if tail.endswith('\n') else tail + '\n')
stitched = ''.join(out)
tmp = tempfile.NamedTemporaryFile('w', suffix='.ts', delete=False, dir='/tmp')
tmp.write(stitched)
tmp.close()

res = subprocess.run(
    ['bun', 'run', os.path.join(ROOT, 'scripts/eli5_census_gate.ts'), tmp.name],
    capture_output=True, text=True)
os.unlink(tmp.name)
if res.returncode != 0:
    print('CENSUS CRASH (stitched assembly) — likely a cross-part break:')
    print(res.stderr[-1500:])
    sys.exit(1)
m = re.search(r'\{.*\}', res.stdout, re.S)
census = json.loads(m.group(0))
if lesson_key not in census:
    print(f'lesson {lesson_key} not found in stitched census — keys: '
          + ', '.join(k for k in census if k != 'chapter'))
    sys.exit(1)
live = census[lesson_key]
live_words = census['_wordCounts'][live['number']]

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

# reader-facing backtick/bold scan on the seat's part text
part_text = open(part_path).read()
tick_in_reader = len(re.findall(r"(?:text|q|explain|hint|title|note|answer)'?:\s*'[^']*`", part_text))
if tick_in_reader:
    fails.append(f'BACKTICK LAW ({tick_in_reader} reader-facing quoted strings carry a backtick)')

floor = pins['words']
if live_words < floor:
    fails.append(f'WORD FLOOR: banked={floor} live={live_words} (THINNER — never-thin law)')

if fails:
    print(f'RESULT: FAIL — seat alg{SEAT} ({len(fails)} findings)')
    for f_ in fails:
        print('  ' + f_)
    sys.exit(1)
print(f'RESULT: ALL CHECKS PASS — seat alg{SEAT} (stitched): words {floor} -> {live_words} '
      f'({live_words - floor:+d}, floor honored)')
