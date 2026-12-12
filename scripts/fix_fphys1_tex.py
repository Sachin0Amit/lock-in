#!/usr/bin/env python3
"""fix_fphys1_tex.py — CHEMISTRY RUN 13: the TeX-escape doubling fixer (the
ch-02/ch-03/RUN-12 convention). The six seat agents wrote single-backslash TeX
commands (\\Delta, \\times, \\, ...) inside single-quoted TS strings; JS eats
them at parse time (\\D -> D, \\t -> TAB) and KaTeX receives mangled math
('$Delta V = 0$', 'imes'). Fix at the PART SOURCE: inside every $...$ math
span, double every lone backslash (lookbehind-guarded so already-doubled pairs
stay untouched), EXCEPT JS unicode escapes (\\uXXXX) which are legal and must
ride through.
"""
import re
import glob

CMD = re.compile(r'(?<!\\)\\(?=(?:[A-Za-z,;:!.]))')

def fix_span(sp: str) -> tuple[str, int]:
    n = 0
    out = []
    i = 0
    while i < len(sp):
        ch = sp[i]
        if ch == '\\' and i + 1 < len(sp):
            nxt = sp[i + 1]
            if nxt.isalpha() or nxt in ',;:.!':
                # JS unicode escape \uXXXX rides through untouched
                if nxt == 'u' and re.match(r'[0-9a-fA-F]{4}', sp[i + 2:i + 6]):
                    out.append(sp[i:i + 6])
                    i += 6
                    continue
                prev_bs = i > 0 and sp[i - 1] == '\\'
                if not prev_bs:
                    out.append('\\\\')
                    n += 1
                    out.append(nxt)
                    i += 2
                    continue
        out.append(ch)
        i += 1
    return ''.join(out), n

total = 0
for f in sorted(glob.glob('part-fphys*.ts')):
    s = open(f, encoding='utf-8').read()
    n = 0

    def repl(m):
        global n, total
        fixed, k = fix_span(m.group(0))
        n += k
        return fixed

    s2 = re.sub(r'\$[^$]*\$', repl, s, flags=re.S)
    open(f, 'w', encoding='utf-8').write(s2)
    print(f, 'doubled', n, 'lone backslashes inside math spans')
    total += n
print('TOTAL doubled:', total)
