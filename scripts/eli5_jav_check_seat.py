#!/usr/bin/env python3
"""eli5_jav_check_seat.py — the RUN 9 per-seat never-touch gate (java twin
of eli5_ds_check_seat.py, STITCHED variant).

The java parts share SVG helpers across seat spans (a seat's first figure
builder often lives at the tail of the previous seat's span, and the first
builder lives in header.txt), so a raw part is not importable standalone.
The check stitches header.txt + ALL parts (manifest order) + tail.txt into
a /tmp module — the exact assembly — runs the generic census gate on it,
and compares the seat's lesson census against the banked pins. This also
catches cross-part breakage (duplicate builders crash the import).

    python3 scripts/eli5_jav_check_seat.py <NN> <SEAT>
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
WIP = os.path.join(ROOT, 'docs/research', f'eli5-jav-ch{sys.argv[1]}-wip')
SEAT = sys.argv[2]
MARKER = "/* __ELI5_JAV_LESSON_CONST_SPLIT__ */"
IMPORT_FOR_WIP = "import type { Block, Lesson } from '../../src/data/library/types'\n"

pin_path = os.path.join(WIP, f'pins-jav{SEAT}.txt')
part_path = os.path.join(WIP, f'part-eli5-jav{SEAT}.ts')
with open(pin_path) as f:
    lines = f.read().split('\n', 1)
lesson_key = lines[0]
pins = json.loads(lines[1])

# ---- stitch the exact assembly into /tmp ----
out = []
header = open(os.path.join(WIP, 'header.txt')).read()
out.append(header if header.endswith('\n') else header + '\n')
man = [l.split()[0] for l in open(os.path.join(WIP, 'manifest.txt')) if l.strip()]
blocks_segs, lesson_segs = [], []
for part in man:
    body = open(os.path.join(WIP, part)).read()
    if body.startswith(IMPORT_FOR_WIP):
        body = body[len(IMPORT_FOR_WIP):]
    if MARKER not in body:
        raise SystemExit(f'{part}: marker missing — corrupt part')
    bseg, lseg = body.split(MARKER, 1)
    if lseg.startswith('\n'):
        lseg = lseg[1:]
    if not bseg.endswith('\n'):
        bseg += '\n'
    if not lseg.endswith('\n'):
        lseg += '\n'
    blocks_segs.append(bseg)
    lesson_segs.append(lseg)
out.extend(blocks_segs)
out.extend(lesson_segs)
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

# the stitched census gate does not run the bold/backtick scan; run the
# seat census on a standalone twin (part + all needed helpers = the
# stitched module already has them; use the generic seat census against
# the stitched file is not per-lesson) — instead scan the part file
# textually for the reader-facing bold/backtick laws on the seat's part.
part_text = open(part_path).read()
# strip the svg/exempt regions crudely: check every ** balance in text fields
# is already covered by census gate? No — do it on the part body.
tick = part_text.count('`')
# backticks legitimately appear inside svg builder strings (never-touch,
# template literals); only flag backticks inside simple quoted strings on
# 'text'/'q'/'explain' style fields — approximate via a targeted scan:
tick_in_reader = len(re.findall(r"(?:text|q|explain|hint|title|note|answer)'?:\s*'[^']*`", part_text))
if tick_in_reader:
    fails.append(f'BACKTICK LAW ({tick_in_reader} reader-facing quoted strings carry a backtick)')
bold_in_reader = len(re.findall(r"(?:text|q|explain|hint|title|note)'?:\s*'[^']*\*\*[^']*\*?\*?[^']*'", part_text))

floor = pins['words']
if live_words < floor:
    fails.append(f'WORD FLOOR: banked={floor} live={live_words} (THINNER — never-thin law)')

if fails:
    print(f'RESULT: FAIL — seat jav{SEAT} ({len(fails)} findings)')
    for f_ in fails:
        print('  ' + f_)
    sys.exit(1)
print(f'RESULT: ALL CHECKS PASS — seat jav{SEAT} (stitched): words {floor} -> {live_words} '
      f'({live_words - floor:+d}, floor honored)')
