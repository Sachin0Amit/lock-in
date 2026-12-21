#!/usr/bin/env python3
"""probe_cs68_parts.py — pre-assembly census probe for CS RUN 68 close chain.
Counts per seat: raw words, figure blocks, exercise questions, quiz answers,
SVG builder calls used in blocks, heading sections. Prints a JSON summary."""
import re, json
from pathlib import Path
WIP = Path('/home/z/my-project/docs/research/algo-ch03-wip')
SEATS = ['31', '32', '33', '34']
def count_words(t):
    return len(re.findall(r"[A-Za-z0-9\u2019'\u00c0-\u024f\u1e00-\u1eff\u4e00-\u9fff]+", re.sub(r'`[^`]*`', ' ', t)))
out = {}
for seat in SEATS:
    src = '\n'.join((WIP / f'part-alg{seat}-{x}.ts').read_text(encoding='utf-8') for x in 'abc')
    words = sum(count_words((WIP / f'part-alg{seat}-{x}.ts').read_text(encoding='utf-8')) for x in 'abc')
    figs = len(re.findall(r"kind: 'figure'", src))
    svg_calls = sorted(set(re.findall(r'(alg3\d[A-Za-z]+Svg)\(', src)))
    builders = sorted(set(re.findall(r'function (alg3\d[A-Za-z]+Svg)\(', src)))
    exercises = 0
    for m in re.finditer(r"kind: 'exercises'", src):
        pass
    qn = len(re.findall(r'question:', src))
    ans = [int(m.group(1)) for m in re.finditer(r'answer:\s*(\d)\s*,\s*explain:', src)]
    heads = re.findall(r"kind: 'heading',\s*text: '([^']{0,70})", src)
    levels = re.findall(r"level: '(L\d)'", src)
    out[seat] = {'words': words, 'figure_blocks': figs, 'builders': builders,
                 'builder_calls': svg_calls, 'question_fields': qn,
                 'quiz_answers': ans, 'headings': heads, 'levels': levels}
print(json.dumps(out, indent=1))
