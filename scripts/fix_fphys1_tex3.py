#!/usr/bin/env python3
"""fix_fphys1_tex3.py — CHEMISTRY RUN 13 TeX-escape doubling, v3 (final).

A real minimal TS tokenizer: tracks code / line-comment / block-comment /
single-quoted string / double-quoted string / template literal (+ ${}
interpolation stack). TeX doubling applies ONLY inside true single-quoted
string literals: within each, pair $...$ like the runtime does, and inside
each math segment double every lone backslash before [A-Za-z,;:.!], except
JS unicode escapes \\uXXXX. Source-level escape pairs (\\\\, \\') ride through
verbatim so already-correct doubled TeX is never re-doubled.
"""
import glob

BS = chr(92)

def fix_math_segments(inner: str) -> tuple[str, int]:
    """inner = source chars between the quotes of a single-quoted literal."""
    out = []
    n = 0
    i = 0
    L = len(inner)
    math = False
    while i < L:
        ch = inner[i]
        if ch == '$':
            math = not math
            out.append(ch)
            i += 1
            continue
        if math and ch == BS and i + 1 < L:
            nxt = inner[i + 1]
            if nxt == 'u' and all(c in '0123456789abcdefABCDEF' for c in inner[i+2:i+6]):
                out.append(inner[i:i+6])
                i += 6
                continue
            if nxt.isalpha() or nxt in ',;:.!':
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
    # stack entries: "'" single, '"' double, '`' template, '${' interpolation-in-template
    stack = []
    while i < L:
        ch = src[i]
        two = src[i:i+2]
        top = stack[-1] if stack else None
        if top == "'":
            if two == "\\'":
                out.append(two); i += 2; continue
            if two == BS + BS:
                out.append(two); i += 2; continue
            if ch == "'":
                stack.pop(); out.append(ch); i += 1; continue
            # single-quoted string content: we must buffer to fix math segments
            # (buffer until the closing quote)
            j = i
            buf = []
            while j < L:
                if src[j] == BS and j + 1 < L:
                    buf.append(src[j:j+2]); j += 2; continue
                if src[j] == "'":
                    break
                buf.append(src[j]); j += 1
            fixed, n = fix_math_segments(''.join(buf))
            total += n
            out.append(fixed)
            if j < L:
                out.append("'")
                stack.pop()
            i = j + 1
            continue
        if top == '"':
            if two == '\\"' or two == BS + BS:
                out.append(two); i += 2; continue
            if ch == '"':
                stack.pop()
            out.append(ch); i += 1; continue
        if top == '`':
            if two == '\\`' or two == BS + BS or two == '\\$':
                out.append(two); i += 2; continue
            if two == '${':
                stack.append('${'); out.append(two); i += 2; continue
            if ch == '`':
                stack.pop()
            out.append(ch); i += 1; continue
        if top == '${':
            if two == '//':
                k = src.find('\n', i)
                k = k if k >= 0 else L
                out.append(src[i:k]); i = k; continue
            if two == '/*':
                k = src.find('*/', i + 2)
                k = k + 2 if k >= 0 else L
                out.append(src[i:k]); i = k; continue
            if ch == "'":
                stack.append("'"); out.append(ch); i += 1; continue
            if ch == '"':
                stack.append('"'); out.append(ch); i += 1; continue
            if ch == '`':
                stack.append('`'); out.append(ch); i += 1; continue
            if ch == '}':
                stack.pop()
            out.append(ch); i += 1; continue
        # code state (stack empty)
        if two == '//':
            k = src.find('\n', i)
            k = k if k >= 0 else L
            out.append(src[i:k]); i = k; continue
        if two == '/*':
            k = src.find('*/', i + 2)
            k = k + 2 if k >= 0 else L
            out.append(src[i:k]); i = k; continue
        if ch == "'":
            stack.append("'"); out.append(ch); i += 1; continue
        if ch == '"':
            stack.append('"'); out.append(ch); i += 1; continue
        if ch == '`':
            stack.append('`'); out.append(ch); i += 1; continue
        out.append(ch); i += 1
    open(path, 'w', encoding='utf-8').write(''.join(out))
    return total

if __name__ == '__main__':
    grand = 0
    for f in sorted(glob.glob('part-fphys*.ts')):
        n = process_file(f)
        print(f, 'doubled', n, 'lone backslashes inside math segments')
        grand += n
    print('TOTAL doubled:', grand)
