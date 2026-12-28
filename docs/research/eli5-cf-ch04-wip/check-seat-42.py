#!/usr/bin/env python3
"""Seat 42 ELI5 retrofit checker — verifies the never-touch pins of
part-eli5-42.ts against pins-42.txt after the re-voice pass."""
import json, re, sys
from collections import Counter

PART = '/home/z/my-project/docs/research/eli5-cf-ch04-wip/part-eli5-42.ts'
PINS = '/home/z/my-project/docs/research/eli5-cf-ch04-wip/pins-42.txt'
BAK = '/tmp/part-eli5-42.ts.bak'

src = open(PART, encoding='utf-8').read()
pins = json.loads(''.join(open(PINS, encoding='utf-8').read().splitlines(True)[1:]))

fails = []

# (a) block kind sequence
kinds = re.findall(r"kind: '([a-z]+)'", src)
seq_now = '>'.join(kinds)
if seq_now != pins['blockKindSeq']:
    fails.append('blockKindSeq MISMATCH')
    a, b = seq_now.split('>'), pins['blockKindSeq'].split('>')
    for i, (x, y) in enumerate(zip(a, b)):
        if x != y:
            fails.append(f'  first divergence at block {i}: {x} vs {y}')
            break
    fails.append(f'  len now={len(a)} pins={len(b)}')
else:
    print(f"OK  (a) blockKindSeq matches ({len(kinds)} blocks)")

# block counts
cnt = Counter(kinds)
if dict(cnt) != pins['blockCounts']:
    fails.append(f'blockCounts MISMATCH: {dict(cnt)}')
else:
    print('OK      blockCounts match pins')

# (b) quiz answer indices
quiz_answers = [int(x) for x in re.findall(r'answer: (\d+)', src)]
if quiz_answers != pins['quizKeys']:
    fails.append(f'quizKeys MISMATCH: {quiz_answers}')
else:
    print(f"OK  (b) quiz answer indices = {quiz_answers}")

# (c) exercise answer value strings
ans_re = re.compile(r"answer: '((?:[^'\\]|\\.)*)'")
raw_answers = ans_re.findall(src)
def unescape(s):
    return s.replace("\\'", "'").replace('\\\\', '\\')
ex_answers = [unescape(a) for a in raw_answers]
if ex_answers == pins['exerciseAnswers']:
    print(f"OK  (c) all {len(ex_answers)} exercise answers byte-identical to pins")
else:
    fails.append('exerciseAnswers MISMATCH')
    for i, (x, y) in enumerate(zip(ex_answers, pins['exerciseAnswers'])):
        if x != y:
            fails.append(f'  [{i}] file : {x!r}')
            fails.append(f'  [{i}] pins : {y!r}')
    if len(ex_answers) != len(pins['exerciseAnswers']):
        fails.append(f'  count file={len(ex_answers)} pins={len(pins["exerciseAnswers"])}')

# (d) '**' balance: every '**' must belong to a balanced **...** pair (bold)
bold_pair = re.compile(r'\*\*[^*]+\*\*')
stripped = bold_pair.sub('', src)
stray = stripped.count('**')
# per-literal balance, over the lesson object only (lines 412+ hold the edited
# text strings; the head holds the untouched SVG template literals)
lesson_part = ''.join(src.splitlines(True)[411:])
bad_lit = 0
for lit in re.findall(r"'(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\"", lesson_part):
    if lit.count('**') % 2 != 0 or bold_pair.sub('', lit).count('*'):
        bad_lit += 1
        print('   unbalanced literal:', lit[:90])
if stray == 0 and bad_lit == 0:
    print("OK  (d) no stray '**': every ** is a balanced bold pair")
else:
    fails.append(f"stray '**' segments after removing balanced pairs: {stray}; unbalanced literals: {bad_lit}")

# brace balance (the bun wordcheck run is the real parse smoke)
if src.count('{') == src.count('}'):
    print(f"OK      brace balance: {src.count('{')} open = {src.count('}')} close")
else:
    fails.append(f"brace imbalance: {src.count('{')} vs {src.count('}')}")
if src.count('[') == src.count(']'):
    print('OK      bracket balance')
else:
    fails.append('bracket imbalance')

# never-touch: line 1 and the head region vs backup
bak = open(BAK, encoding='utf-8').read()
if src.splitlines(True)[0] == bak.splitlines(True)[0]:
    print('OK      line 1 (the import) byte-identical')
else:
    fails.append('LINE 1 CHANGED')
head_new = ''.join(src.splitlines(True)[:411])
head_old = ''.join(bak.splitlines(True)[:411])
if head_new == head_old:
    print('OK      lines 1-411 (comments, palette, ALL SVG helpers) byte-identical')
else:
    fails.append('SVG/comment head region CHANGED')

# changed-line census vs backup
new_lines = src.splitlines()
old_lines = bak.splitlines()
if len(new_lines) != len(old_lines):
    fails.append(f'line count changed: {len(old_lines)} -> {len(new_lines)}')
else:
    changed = [i + 1 for i, (a, b) in enumerate(zip(old_lines, new_lines)) if a != b]
    print(f'info    changed lines vs backup: {len(changed)} (lines {changed[0]}..{changed[-1]})')

print()
if fails:
    print('FAILURES:')
    for f in fails:
        print(' -', f)
    sys.exit(1)
print('ALL PIN CHECKS PASS')
