#!/usr/bin/env python3
"""check43.py — law self-checks for the seat 4.3 part files.
Extracts single-quoted TS strings (handling \\' escapes), then checks:
  1. even number of $ per string
  2. no ^ outside $...$ in any string
  3. no HTML entities (&xxx;)
  4. no placeholders (TODO/FIXME/XXX/【/待补充)
  5. no backticks inside SVG template literals (checked crudely)
  6. word estimate (countLessonWords-style: strip $...$, split)
  7. pinned numbers present
"""
import re, sys, json

FILES = {
    'a': '/home/z/my-project/docs/research/algo-ch04-wip/part-alg43-a.ts',
    'b': '/home/z/my-project/docs/research/algo-ch04-wip/part-alg43-b.ts',
    'c': '/home/z/my-project/docs/research/algo-ch04-wip/part-alg43-c.ts',
}
PINNED = {
    'a': ['13', '0, 1, 1, 2, 3, 4, 4, 4', 'Θ(n + k)'],
    'b': ['720, 355, 436, 457, 657, 329, 839', '720, 329, 436, 839, 355, 457, 657',
          '329, 355, 436, 457, 657, 720, 839'],
    'c': ['3.5', '0.875', '18,488,885', '118,458', '28', '7/8'],
}

def extract_strings(src):
    strs, i, n = [], 0, len(src)
    while i < n:
        c = src[i]
        if c == '/' and i + 1 < n and src[i+1] == '/':
            j = src.find('\n', i)
            i = n if j == -1 else j
            continue
        if c == '/' and i + 1 < n and src[i+1] == '*':
            j = src.find('*/', i)
            i = n if j == -1 else j + 2
            continue
        if c == "'":
            # look back: is this a latex:/formula: field (bare KaTeX, exempt from $ and caret laws)?
            back = src[max(0, i - 40):i]
            is_math_field = bool(re.search(r'(latex|formula):\s*$', back))
            j, buf = i + 1, []
            while j < n:
                if src[j] == '\\':
                    buf.append(src[j+1]); j += 2; continue
                if src[j] == "'":
                    break
                buf.append(src[j]); j += 1
            if not is_math_field:
                strs.append((''.join(buf), j))
            i = j + 1
            continue
        if c == '`':
            j = src.find('`', i + 1)
            strs.append(('BACKTICK:' + src[i+1:j], j))
            i = j + 1
            continue
        i += 1
    return strs

def words(s):
    s = re.sub(r'\$[^$]*\$', ' M ', s)
    return len([w for w in s.trim().split() if w]) if False else len([w for w in re.split(r'\s+', s.strip()) if w])

def main():
    which = sys.argv[1] if len(sys.argv) > 1 else 'a'
    path = FILES[which]
    src = open(path).read()
    strs = extract_strings(src)
    bad = 0
    total_words = 0
    for idx, (s, pos) in enumerate(strs):
        if s.startswith('BACKTICK:'):
            body = s[len('BACKTICK:'):]
            if '`' in body:
                print(f'  [FAIL] backtick inside template at offset {pos}')
                bad += 1
            # svg text: check caret / rawTeX in svg body
            if '<svg' in body or body.strip().startswith('<'):
                if re.search(r'\^', body):
                    print(f'  [FAIL] caret inside SVG at offset {pos}')
                    bad += 1
            total_words += 0
            continue
        dollars = s.count('$')
        if dollars % 2 != 0:
            print(f'  [FAIL] odd $ count ({dollars}) in string at offset {pos}: {s[:90]!r}')
            bad += 1
        no_math = re.sub(r'\$[^$]*\$', '', s)
        if '^' in no_math:
            print(f'  [FAIL] caret outside math at offset {pos}: {s[:90]!r}')
            bad += 1
        if re.search(r'&[a-zA-Z]+;|&#\d+;', s):
            print(f'  [FAIL] HTML entity at offset {pos}: {s[:90]!r}')
            bad += 1
        if re.search(r'TODO|FIXME|XXX|【|待补充', s):
            print(f'  [FAIL] placeholder at offset {pos}: {s[:60]!r}')
            bad += 1
        total_words += words(s)
    blob = src
    for p in PINNED[which]:
        if p not in blob:
            print(f'  [FAIL] pinned number missing: {p}')
            bad += 1
    figs = len(re.findall(r"kind: 'figure'", src)) + len(re.findall(r'figures:\s*\[', src))
    print(f'  figure-block count in part {which}: {figs}')
    print(f'  word estimate (all quoted strings, $..$ → M): {total_words}')
    print(f'  strings checked: {len(strs)}; violations: {bad}')

main()
