#!/usr/bin/env python3
"""check-seat-52.py — mechanical pin checker for the ELI5 retrofit of
lesson 5.2 (part-eli5-52.ts). Verifies, without importing anything:
  (a) the block `kind:` sequence matches pins-52.txt blockKindSeq
  (b) the quiz `answer:` indices are exactly [2,3,0,1,3]
  (c) all 15 exercise `answer:` value strings are byte-identical to pins
  (d) every `**` in reader-facing strings is a balanced pair and there
      are ZERO backticks in reader-facing strings (after the export)
  (e) quiz option counts and the lesson-level fields are untouched
"""
import json
import re
import sys

PART = '/home/z/my-project/docs/research/eli5-cf-ch05-wip/part-eli5-52.ts'
PINS = '/home/z/my-project/docs/research/eli5-cf-ch05-wip/pins-52.txt'

fails = []

src = open(PART, encoding='utf-8').read()
pins = json.loads(open('/tmp/pins52.json').read())

# ---------- (a) blockKindSeq ----------
kinds = re.findall(r"kind: '([a-z]+)'", src)
seq = '>'.join(kinds)
if seq != pins['blockKindSeq']:
    fails.append('(a) blockKindSeq mismatch')
    got = seq.split('>')
    want = pins['blockKindSeq'].split('>')
    for i, (g, w) in enumerate(zip(got, want)):
        if g != w:
            fails.append(f'    first divergence at block {i}: got {g!r} want {w!r}')
            break
    if len(got) != len(want):
        fails.append(f'    block count: got {len(got)} want {len(want)}')

# ---------- (b) quiz answer indices ----------
quiz_idx = [int(m) for m in re.findall(r'answer: (\d+),', src)]
if quiz_idx != pins['quizKeys']:
    fails.append(f'(b) quiz keys: got {quiz_idx} want {pins["quizKeys"]}')

# ---------- (c) exercise answer strings ----------
ans = re.findall(r"answer: '((?:[^'\\]|\\.)*)'", src)
if len(ans) != len(pins['exerciseAnswers']):
    fails.append(f'(c) answer count: got {len(ans)} want {len(pins["exerciseAnswers"])}')
for i, (g, w) in enumerate(zip(ans, pins['exerciseAnswers'])):
    if g != w.replace("'", "\\'"):
        fails.append(f'(c) answer {i+1} mismatch:\n    got  {g!r}\n    want {w.replace(chr(39), chr(92)+chr(39))!r}')

# ---------- (d) bold balance + backtick ban in reader-facing region ----------
export_line = src.index('export const lesson52')
body = src[export_line:]
bt = body.count('`')
if bt:
    fails.append(f'(d) {bt} backticks found after the export line (reader-facing zone)')
for lineno, line in enumerate(body.splitlines(), 1):
    n = line.count('**')
    if n % 2:
        fails.append(f'(d) unbalanced ** on export-relative line {lineno}: {line.strip()[:90]}')

# ---------- (e) lesson-level pins ----------
lesson_zone = src[src.index('export const lesson52'):]
for field in ('id', 'number', 'title'):
    want = pins[field]
    got = re.search(rf"^\s*{field}: '([^']*)',", lesson_zone, re.M)
    if not got or got.group(1) != want:
        fails.append(f'(e) lesson {field} changed')
prereq = re.search(r"prerequisites: \[([^\]]*)\]", src).group(1)
if prereq.replace('"', "'").strip() != str(pins['prereq']).strip("[]").replace('"', "'"):
    fails.append('(e) prerequisites changed')
for s in pins['sources']:
    if s not in src:
        fails.append(f'(e) source {s} missing')
# concepts chips
for c in pins['concepts']:
    if c not in src:
        fails.append(f'(e) concept chip missing: {c}')
# term names
for t in pins['termNames']:
    if f"term: '{t}'" not in src:
        fails.append(f'(e) term name missing: {t}')
# quiz option counts (5 items, 4 options each)
opts = re.findall(r'options: \[(.*?)\]', src, re.S)
if len(opts) != 5 or any(len(re.findall(r"'(?:[^'\\]|\\.)*'", o)) != 4 for o in opts):
    fails.append('(e) quiz option shape changed')

if fails:
    print('FAIL')
    for f in fails:
        print(' -', f)
    sys.exit(1)
print(f'ALL GREEN: {len(kinds)} blocks, quiz keys {quiz_idx}, {len(ans)} exercise answers byte-identical, bold pairs balanced, 0 backticks in reader zone')
