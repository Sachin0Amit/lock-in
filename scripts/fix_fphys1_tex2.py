#!/usr/bin/env python3
"""fix_fphys1_tex2.py — CHEMISTRY RUN 13 TeX-escape doubling, v2.

v1 paired $...$ on RAW FILE BYTES, which mispairs across template literals
(${...} interpolations look like span delimiters). v2 scans like the runtime:
walk the file, track single-quoted string literals, pair $...$ WITHIN each
string, and inside each math segment double every lone backslash before a
TeX-command-ish char (letter or , ; : . !), EXCEPT JS unicode escapes \\uXXXX
(legal, ride through). Lookbehind-guarded so already-doubled pairs stay.
"""
import glob

BS = chr(92)

def process_string(s: str) -> tuple[str, int]:
    """s = the raw content BETWEEN the quotes (source form). Returns fixed + count."""
    out = []
    n = 0
    i = 0
    L = len(s)
    math_open = False
    while i < L:
        ch = s[i]
        if ch == '$':
            math_open = not math_open
            out.append(ch)
            i += 1
            continue
        if ch == BS and math_open and i + 1 < L:
            nxt = s[i + 1]
            if nxt == 'u' and i + 5 < L and all(c in '0123456789abcdefABCDEF' for c in s[i+2:i+6]):
                out.append(s[i:i+6])
                i += 6
                continue
            if nxt.isalpha() or nxt in ',;:.!':
                prev_bs = i > 0 and s[i-1] == BS
                if not prev_bs:
                    out.append(BS + BS)
                    n += 1
                    out.append(nxt)
                    i += 2
                    continue
        out.append(ch)
        i += 1
    return ''.join(out), n

def process_file(path: str) -> int:
    src = open(path, encoding='utf-8').read()
    out = []
    i = 0
    L = len(src)
    total = 0
    in_str = False
    buf = []
    while i < L:
        ch = src[i]
        if in_str:
            if ch == BS and i + 1 < L:
                # a source-level escape inside the string literal: \', \\ etc.
                buf.append(src[i:i+2])
                i += 2
                continue
            if ch == "'":
                fixed, n = process_string(''.join(buf))
                total += n
                out.append(fixed)
                buf = []
                in_str = False
                out.append(ch)
                i += 1
                continue
            buf.append(ch)
            i += 1
            continue
        if ch == "'":
            in_str = True
            out.append(ch)
            i += 1
            continue
        out.append(ch)
        i += 1
    open(path, 'w', encoding='utf-8').write(''.join(out))
    return total

if __name__ == '__main__':
    grand = 0
    for f in sorted(glob.glob('part-fphys*.ts')):
        n = process_file(f)
        print(f, 'doubled', n, 'lone backslashes inside math spans')
        grand += n
    print('TOTAL doubled:', grand)
