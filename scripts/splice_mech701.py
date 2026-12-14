#!/usr/bin/env python3
"""splice_mech701.py v2 — splice figures + quiz + exercises into part-mech701.ts.
The figure consts go right after mech7APin; quiz/exercise stubs get replaced."""
P = '/home/z/my-project/lock-in/docs/research/mech-ch07-wip/part-mech701.ts'
D = '/home/z/my-project/lock-in/docs/research/mech-ch07-wip/'

src = open(P).read()
figs = open(D + 'frag-figures.ts').read()
qex = open(D + 'frag-quiz-exercises.ts').read()

# figures: insert after the mech7APin const block (ends with the line starting 'const mech7APin' and its two body lines)
anchor = "  `<circle cx=\"${x}\" cy=\"${y}\" r=\"${(r / 2.4).toFixed(1)}\" fill=\"${c71.ink}\"/>`"
assert anchor in src, 'pin anchor missing'
src = src.replace(anchor, anchor + '\n\n' + figs)

for stub, body in [
    ('const quizBlocks: Block[] = []', qex.split('const exerciseBlocks')[0].rstrip('\n')),
    ('const exerciseBlocks: Block[] = []', 'const exerciseBlocks' + qex.split('const exerciseBlocks', 1)[1].rstrip('\n')),
]:
    if stub in src:
        src = src.replace(stub, body)

open(P, 'w').write(src)
print('spliced v2 OK; quiz stub present:', 'quizBlocks: Block[] = []' in src)
