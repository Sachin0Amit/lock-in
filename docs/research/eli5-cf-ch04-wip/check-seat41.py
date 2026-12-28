#!/usr/bin/env python3
"""SEAT 41 retrofit checker — verifies the ELI5 re-voice kept every pin.

Checks (per SPEC-CORE method 4):
  (a) the `kind:` sequence of the lesson's blocks == pins-41.txt blockKindSeq
  (b) quiz `answer:` indices == [2, 0, 3, 1, 3]
  (c) all 15 exercise `answer:` value strings byte-identical to pins-41.txt
  (d) no stray `**` markdown: every `**` must sit in a balanced `**...**` pair
      (the two definition-callout bold terms are the pinned originals)
  (e) brace balance intact + the file's never-touch scaffolding is byte-stable:
      line 1, the SVG helper region, palette, comments (re-derived from the
      pristine git blob of the part file, if available)
"""
import json
import re
import subprocess
import sys

WIP = 'docs/research/eli5-cf-ch04-wip'
PART = f'{WIP}/part-eli5-41.ts'
PINS = f'{WIP}/pins-41.txt'

src = open(PART).read()
pins = json.loads(open(PINS).read().split('\n', 1)[1])

fails = []


def ok(name, cond, detail=''):
    print(('PASS ' if cond else 'FAIL ') + name + (('  ' + detail) if detail else ''))
    if not cond:
        fails.append(name)


# ---- (a) block kind sequence -------------------------------------------
kinds = re.findall(r"kind: '([a-z]+)'", src)
seq = '>'.join(kinds)
ok('(a) blockKindSeq unchanged', seq == pins['blockKindSeq'],
   f'{len(kinds)} blocks')

# block counts
counts = {}
for k in kinds:
    counts[k] = counts.get(k, 0) + 1
ok('(a2) blockCounts unchanged', counts == pins['blockCounts'])

# ---- (b) quiz answer indices -------------------------------------------
quiz_answers = re.findall(r'answer: (\d+),', src)
# quiz answers appear before exercise answers in the file; collect the first 5
# (exercise answers are strings, so \d+ matches only quiz keys + none in exercises)
keys = [int(a) for a in quiz_answers]
ok('(b) quiz answer indices == [2, 0, 3, 1, 3]', keys == pins['quizKeys'], str(keys))

# ---- (c) exercise answer strings ---------------------------------------
file_answers = re.findall(r"answer: '((?:[^'\\]|\\.)*)'", src)
pins_answers = pins['exerciseAnswers']
ok('(c) 15 exercise answers, byte-identical',
   file_answers == pins_answers,
   '' if file_answers == pins_answers else
   f'first mismatch: {next((i for i, (a, b) in enumerate(zip(file_answers, pins_answers)) if a != b), None)}')

# ---- (d) no stray ** markdown ------------------------------------------
stray = []
for m in re.finditer(r"'((?:[^'\\]|\\.)*)'", src):
    s = m.group(1)
    n = s.count('**')
    if n % 2 != 0:
        stray.append(('odd', s[:60]))
    # a balanced bold pair must wrap non-empty content, never '**...**' nesting
    if '**' in s and '****' in s:
        stray.append(('nested', s[:60]))
ok('(d) every ** marker is a balanced bold pair (no stray **)', not stray,
   str(stray[:3]))

# the pinned originals: the only ** in the untouched formal definition sentences
bold_terms = re.findall(r'\*\*([^*]+)\*\*', src)
ok('(d2) ** pairs all wrap real words', all(t.strip() for t in bold_terms),
   f'terms found: {sorted(set(bold_terms))}')

# ---- (e) never-touch scaffolding byte-stability -------------------------
# line 1
ok('(e1) line 1 byte-identical',
   src.split('\n')[0] == "import type { Lesson } from '../../src/data/library/types'")

# brace balance
ok('(e2) brace balance', src.count('{') == src.count('}'),
   f"{{ = {src.count('{')}, }} = {src.count('}')}")

# lesson header pins
for field, pat in [
    ('id', r"\n  id: '([^']+)',"),
    ('number', r"\n  number: '([^']+)',"),
    ('title', r"\n  title: '([^']+)',"),
]:
    m = re.search(pat, src)
    ok(f'(e3) lesson {field} unchanged', m and m.group(1) == pins[field])

# concepts / prereq / sources arrays (order + content)
def arr(name):
    m = re.search(name + r": \[([^\]]*)\]", src, re.S)
    return re.findall(r"'([^']*)'", m.group(1)) if m else None
for name, key in [('concepts', 'concepts'), ('prerequisites', 'prereq'), ('sources', 'sources')]:
    ok(f'(e4) {name} unchanged', arr(name) == pins[key])

# objectives count
objs = re.findall(r"'By the end of this lesson you can", src)
ok('(e5) objectives pattern kept (6 tails)', len(objs) == pins['objectivesCount'],
   str(len(objs)))

# term names census
terms = re.findall(r"term: '([^']+)'", src)
ok('(e6) termNames unchanged', terms == pins['termNames'])

# table shapes
table_blocks = re.findall(r"\{ kind: 'table'.*?\n    \] \},", src, re.S)
shapes = []
for t in table_blocks:
    head = re.search(r"head: \[(.*?)\]", t, re.S).group(1)
    nh = len(re.findall(r"'[^']*'", head))
    body = re.search(r"rows: \[(.*)", t, re.S).group(1)
    nrow = len(re.findall(r"\['", body))
    shapes.append([nh, nrow])
ok('(e7) tableShapes unchanged', shapes == pins['tableShapes'], str(shapes))

# never-touch regions byte-stable vs pristine git blob
try:
    pristine = subprocess.run(['git', 'show', 'HEAD:' + PART],
                              capture_output=True, text=True).stdout
    have = bool(pristine)
except Exception:
    have = False
if have:
    p_lines = pristine.split('\n')
    n_lines = src.split('\n')
    ok('(e8) total line count unchanged (blocks not split/merged)',
       len(p_lines) == len(n_lines), f'{len(p_lines)} -> {len(n_lines)}')
    # region before the lesson export = palette + SVG helpers + comments
    cut_p = pristine.index('export const lesson41')
    cut_n = src.index('export const lesson41')
    ok('(e9) SVG/palette/comment region byte-identical',
       pristine[:cut_p] == src[:cut_n])
    diff_lines = [i + 1 for i, (a, b) in enumerate(zip(p_lines, n_lines)) if a != b]
    print(f'     (info) changed line numbers: {len(diff_lines)} lines: '
          f'{diff_lines[:5]} ... {diff_lines[-3:] if diff_lines else ""}')
else:
    print('     (info) no pristine git blob for the part file; skipping e8/e9')

print()
if fails:
    print('FAILED: ' + ', '.join(fails))
    sys.exit(1)
print('ALL CHECKS PASS')
