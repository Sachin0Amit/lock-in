#!/usr/bin/env python3
"""splice_mech701_extras.py — weave the extras into their sections (insert the
extra blocks BEFORE each section's closing bracket, keyed on the section's last
figure block), then drop the helper consts. Then re-count."""
P = '/home/z/my-project/lock-in/docs/research/mech-ch07-wip/part-mech701.ts'
D = '/home/z/my-project/lock-in/docs/research/mech-ch07-wip/'

src = open(P).read()
extras = open(D + 'frag-extras.ts').read()

# split extras into its six consts
def cut(name):
    global extras
    start = extras.find(f'const {name}: Block[] = [')
    assert start >= 0, name
    # find the end: the closing ']}' before the next 'const ' or EOF
    nxt = extras.find('\nconst ', start + 5)
    body = extras[start:nxt if nxt >= 0 else len(extras)].rstrip('\n')
    # body up to the final ']'
    return body

# weave: insert the const content INSIDE each section's array before its final ']'
def weave(secname, extra_name):
    global src
    # locate the section array's last ']' line: the section ends with '\n]\n'
    marker = f'const {secname}: Block[] = ['
    i = src.find(marker)
    assert i >= 0, secname
    # find the matching end: first '\n]\nconst ' or '\n]\n\nconst' after i
    j = src.find('\n]\n', i)
    assert j > i, f'end of {secname}'
    ins = cut(extra_name)
    # extract only the array body (skip 'const NAME: Block[] = [' prefix and trailing ']')
    ins_body = ins[ins.find('= [') + 3:ins.rfind(']')].rstrip('\n')
    src = src[:j] + '\n' + ins_body + src[j:]

weave('sec1Blocks', 'sec1Extra')
weave('sec2Blocks', 'sec2Extra')
weave('sec3Blocks', 'sec3Extra')
weave('sec4Blocks', 'sec4Extra')
weave('sec5Blocks', 'sec5Extra')
weave('sec6Blocks', 'sec6Extra')

open(P, 'w').write(src)
print('extras woven OK')
