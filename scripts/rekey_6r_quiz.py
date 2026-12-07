#!/usr/bin/env python3
"""Rekey the 6.R quiz to [4, 2, 0, 1, 3] (the banked-tuple-collision fix).
Moves the correct option within items 1, 2, 4 of part-dld6R-c.ts; items 3 and
5 keep answer 0 and 3. Positional references inside explains stay true:
item 2's 'first option' (JK, index 0) and 'last option' (swapped RS, index 4)
are untouched by the 1<->2 swap."""
from pathlib import Path
import re

p = Path('/home/z/my-project/docs/research/dld-ch06-wip/part-dld6R-c.ts')
t = p.read_text()

# locate the quiz items' option arrays and answers
quiz_start = t.index("kind: 'quiz'")
quiz_end = t.index("kind: 'exercises'", quiz_start)
quiz = t[quiz_start:quiz_end]

# find all options blocks (each: options: [ ... ]), line-wise
opt_re = re.compile(r'(options: \[\n)(.*?)(\n\s*\],)', re.S)
ans_re = re.compile(r'answer: (\d),')

matches = list(opt_re.finditer(quiz))
assert len(matches) == 5, f'expected 5 options arrays, got {len(matches)}'

moves = {0: (2, 4), 1: ('swap', 1, 2), 3: (4, 1)}
answers = [4, 2, 0, 1, 3]

new_quiz = quiz
# apply from last to first to keep offsets valid
for idx in range(4, -1, -1):
    m = matches[idx]
    body = m.group(2)
    lines = body.split('\n')
    assert all(ln.strip().startswith('"') and ln.strip().endswith('",') for ln in lines), f'item {idx} unexpected option format'
    if idx in moves:
        mv = moves[idx]
        if mv[0] == 'swap':
            a, b = mv[1], mv[2]
            lines[a], lines[b] = lines[b], lines[a]
        else:
            frm, to = mv
            ln = lines.pop(frm)
            lines.insert(to, ln)
    # normalize indentation (8 leading spaces, option line = '          "..."')
    new_body = '\n'.join(lines)
    new_block = m.group(1) + new_body + m.group(3)
    new_quiz = new_quiz[:m.start()] + new_block + new_quiz[m.end():]

# rewrite the five answers in order
count = [0]
def sub_ans(m):
    i = count[0]
    count[0] += 1
    return f'answer: {answers[i]},'
new_quiz = ans_re.sub(sub_ans, new_quiz, count=0) if False else ans_re.sub(sub_ans, new_quiz)
assert count[0] == 5, f'expected 5 answers, rewrote {count[0]}'

t = t[:quiz_start] + new_quiz + t[quiz_end:]
p.write_text(t)
print('6.R quiz rekeyed to [4, 2, 0, 1, 3]; items moved:', list(moves.keys()))
