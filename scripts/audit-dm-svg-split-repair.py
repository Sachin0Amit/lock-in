#!/usr/bin/env python3
"""dm_svg_repair2.py — v2 splice repair: drop the orphan first helper name,
keep the chain of real calls joined with commas.
Damage:  ...push(<H><H>(A1)\\n  <H>(A2)\\n  <H>(A3))...
Fixed:   ...push(<H>(A1),\\n  <H>(A2),\\n  <H>(A3))...
"""
import re

DM = '/home/z/my-project/lock-in/src/data/library/books/mathematics/discrete-mathematics'
HELPER_RE = re.compile(r'\b(dm\d*[A-Za-z]*?(?:Txt|Halo))dm\d*[A-Za-z]*?(?:Txt|Halo)\(')
CALL_RE = re.compile(r'dm\d*[A-Za-z]*?(?:Txt|Halo)\(')

def balance_end(s, i):
    depth = 0; instr = False; esc = False
    while i < len(s):
        c = s[i]
        if instr:
            if esc: esc = False
            elif c == '\\': esc = True
            elif c == "'": instr = False
        else:
            if c == "'": instr = True
            elif c == '(': depth += 1
            elif c == ')':
                depth -= 1
                if depth == 0: return i
        i += 1
    return -1

total = 0
for n in range(1, 11):
    ch = f'ch-{n:02d}'
    p = f'{DM}/{ch}.ts'
    src = open(p).read()
    sites = [m for m in HELPER_RE.finditer(src)]
    if not sites:
        continue
    out = []
    pos = 0
    fixed = 0
    for m in sites:
        st = m.start()
        if st < pos:
            continue
        H = m.group(1)
        second = st + len(H)
        if src[second:second + len(H) + 1] != H + '(':
            continue  # leave untouched; text flows through
        out.append(src[pos:st])  # drop the orphan first helper name
        i = second
        first = True
        while True:
            cm = CALL_RE.match(src, i)
            if not cm:
                break
            end = balance_end(src, i + len(H))
            if end == -1:
                break
            if not first:
                out.append(',\n  ')
            out.append(src[i:end+1])
            first = False
            fixed += 1
            j = end + 1
            while j < len(src) and src[j] in ' \n\t':
                j += 1
            if src[j:j + len(H) + 1] == H + '(':
                i = j
                continue
            i = j
            break
        pos = i
    out.append(src[pos:])
    open(p, 'w').write(''.join(out))
    if fixed:
        print(ch, 'repaired calls:', fixed)
        total += fixed
print('total repaired v2:', total)
