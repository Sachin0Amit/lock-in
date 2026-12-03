#!/usr/bin/env python3
"""Iteratively fix unescaped apostrophes/primes in part-dld32-c.ts.

Uses tsc's parse-error positions: at each error, the offending unescaped
apostrophe is the nearest one at/before the reported column whose escape
makes the string continue; escape it and re-parse until clean.
"""
import re
import subprocess

PATH = '/home/z/my-project/docs/research/dld-ch03-wip/part-dld32-c.ts'

for round_no in range(40):
    r = subprocess.run(
        ['bun', 'x', 'tsc', '--noEmit', '--skipLibCheck', '--target', 'esnext',
         '--module', 'esnext', '--moduleResolution', 'bundler', PATH],
        capture_output=True, text=True, cwd='/home/z/my-project')
    err = r.stdout + r.stderr
    m = re.search(r'part-dld32-c\.ts\((\d+),(\d+)\)\s*:?\s*error', err)
    if not m:
        # bun x tsc prints "path(line,col): error TS..." or "error TS... at "
        m = re.search(r'\((\d+),(\d+)\): error', err)
    if not m:
        print(f'round {round_no}: no parse errors left')
        print(err.strip()[-300:] if err.strip() else '(clean)')
        break
    line_no, col = int(m.group(1)), int(m.group(2))
    src = open(PATH, encoding='utf-8').read()
    lines = src.split('\n')
    line = lines[line_no - 1]
    # candidate apostrophes at/before col, not already escaped
    best = None
    for pos in range(min(col, len(line)) - 1, -1, -1):
        if line[pos] == "'" and (pos == 0 or line[pos - 1] != '\\'):
            best = pos
            break
    if best is None:
        print(f'round {round_no}: no candidate apostrophe before {line_no}:{col}')
        print('LINE:', line[:200])
        break
    lines[line_no - 1] = line[:best] + '\\' + line[best:]
    open(PATH, 'w', encoding='utf-8').write('\n'.join(lines))
    print(f'round {round_no}: escaped apostrophe at {line_no}:{best + 1} (error was at {line_no}:{col})')
