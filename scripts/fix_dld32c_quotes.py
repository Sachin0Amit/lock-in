#!/usr/bin/env python3
"""Repair unescaped apostrophes inside single-quoted strings (CS-lane wip part).

A ' string-close is legal only when followed by a structural char (,)]}: or
end-of-line). An apostrophe followed by a letter inside the string (engine's)
is an embedded apostrophe and gets escaped.
"""
import sys

path = 'docs/research/dld-ch03-wip/part-dld32-c.ts'
src = open('/home/z/my-project/' + path, encoding='utf-8').read()

out = []
i, n = 0, len(src)
fixes = 0
while i < n:
    c = src[i]
    if c == '/' and i + 1 < n and src[i + 1] == '/':
        j = src.find('\n', i)
        j = n if j == -1 else j + 1
        out.append(src[i:j]); i = j; continue
    if c == '/' and i + 1 < n and src[i + 1] == '*':
        j = src.find('*/', i + 2)
        j = n if j == -1 else j + 2
        out.append(src[i:j]); i = j; continue
    if c in ('"', "'", '`'):
        q = c
        j = i + 1
        while j < n:
            if src[j] == '\\':
                j += 2; continue
            if src[j] == q:
                # legal close ONLY when the next non-space char is structural
                # (this file is pure data: closes are followed by , ) ] } or EOL)
                k = j + 1
                while k < n and src[k] in ' \t':
                    k += 1
                if k >= n or src[k] in ',)]}:\n':
                    break
                # otherwise: embedded apostrophe or math prime -> escape it
                out.append(src[i:j]); out.append("\\'")
                i = j + 1
                j = i
                fixes += 1
                continue
            if q != '`' and src[j] == '\n':
                break
            j += 1
        close = j if j < n and src[j] == q else j
        end = min(n, close + 1) if j < n and src[j] == q else j
        out.append(src[i:end])
        i = end
        continue
    out.append(c)
    i += 1

open('/home/z/my-project/' + path, 'w', encoding='utf-8').write(''.join(out))
print(f'escaped {fixes} embedded apostrophes')
