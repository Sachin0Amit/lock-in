#!/usr/bin/env python3
"""fix_carets_alg9.py — CS RUN 79: bring ch-09.ts's plain-rendered fields under amendment 15
(the superscript notation law). Carets are legal ONLY inside $...$ KaTeX spans,
latex:/formula: fields and algorithm code: lines. This rewrites plain caret powers
into KaTeX spans, span-aware (never inside an existing $...$), skipping latex/formula/
code/svg/comment lines. Run: python3 scripts/fix_carets_alg9.py
"""
import re
from pathlib import Path

F = Path('/home/z/my-project/src/data/library/books/computer-science/algorithms/ch-09.ts')
lines = F.read_text(encoding='utf-8').splitlines()

SKIP = ('latex:', 'formula:', 'code:', 'aria-label', '<svg', 'out +=', 'return `<svg',
        '/*', ' * ', '//', 'svg:', 'viewBox')
TOKEN = re.compile(r'(?<![\w$])([0-9]+|[a-zA-Z])\^(\{[^}]*\}|[0-9]+|[a-z])(?![\w}])')

def fix_segment(seg: str) -> str:
    def rep(m):
        base, exp = m.group(1), m.group(2)
        e = exp[1:-1] if exp.startswith('{') else exp
        return f'${base}^{{{e}}}$'
    return TOKEN.sub(rep, seg)

def fix_line(line: str) -> str:
    if 'caption:' in line and ', svg:' in line:
        head, tail = line.split(', svg:', 1)
        return fix_line(head) + ', svg:' + tail
    if any(k in line for k in SKIP):
        return line
    parts = re.split(r'(\$[^$]*\$)', line)
    return ''.join(p if p.startswith('$') else fix_segment(p) for p in parts)

out = [fix_line(l) for l in lines]
changed = sum(1 for a, b in zip(lines, out) if a != b)
F.write_text('\n'.join(out) + '\n', encoding='utf-8')
print(f'lines changed: {changed}')
