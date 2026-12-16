#!/usr/bin/env python3
"""audit_part_mech10.py — content audit for the RUN 18 authored seats (10.2/10.3).
Checks: section consts, quiz seating, caret law, hex census, figure calls,
schema traps (key:/tex:/terms-title), honest word estimate."""
import re
import sys

ALLOWED = {'#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
           '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626'}


def strip_svg(funcs: str) -> str:
    txt = re.sub(r'<svg[^>]*>.*?</svg>', ' ', funcs, flags=re.S)
    txt = re.sub(r'function mech10\w+F\d\(\): string \{.*?\n\}', ' ', txt, flags=re.S)
    txt = re.sub(r'function mech10\w+S\d\(\): string \{.*?\n\}', ' ', txt, flags=re.S)
    return txt


def audit(path: str, fam: str, key: list, nquiz: int = 1) -> int:
    src = open(path, encoding='utf-8').read()
    print(f'== {path} ==')
    secs = re.findall(r'const (\w+Blocks): Block\[\] = \[', src)
    print('sections:', secs)
    txt = strip_svg(src)
    # count words in single-quoted strings (TS string literals), KaTeX $...$ -> 1 word
    strings = re.findall(r"'((?:[^'\\]|\\.)*)'", txt)
    words = 0
    for s in strings:
        s = re.sub(r'\$[^$]*\$', ' M ', s)
        words += len([w for w in s.split() if w])
    print('approx counted words:', words)
    print('quiz blocks:', src.count("'quiz'"))
    ans = re.findall(r'answer: (\d),', src)
    print('answer fields:', ans, 'expected key', key)
    okkey = [int(a) for a in ans][:5] == key
    print('key seating:', 'OK' if okkey else 'MISMATCH')
    # caret law: no ^ outside $...$ (in prose strings)
    prose = re.sub(r'\$[^$]*\$', ' ', txt)
    carets = prose.count('^')
    print('carets outside KaTeX:', carets)
    hexes = set(h.lower() for h in re.findall(r'#[0-9a-fA-F]{6}', src))
    print('stray hexes:', sorted(hexes - ALLOWED))
    figs = sorted(set(re.findall(f'mech10{fam[0]}(F\\d)\\(\\)', src)))
    sols = sorted(set(re.findall(f'mech10{fam[0]}(S\\d)\\(\\)', src)))
    print('body figures defined/called:', sorted(set(re.findall(f'function mech10{fam[0]}(F\\d)', src))), figs)
    print('solution figures:', sols)
    for trap in ("key: ", "'tex'", "kind: 'terms', title"):
        if trap in src:
            print('TRAP PRESENT:', trap)
    # svg text hygiene
    svg_texts = re.findall(r'<text[^>]*>([^<]*)</text>', src)
    bad = [t for t in svg_texts if re.search(r'\$|\\tfrac|\\times|\\div|\\text|\^', t)]
    print('bad svg text runs:', bad)
    return words


if __name__ == '__main__':
    p = sys.argv[1]
    fam = sys.argv[2]
    key = [int(x) for x in sys.argv[3].split(',')]
    audit(p, fam, key)
