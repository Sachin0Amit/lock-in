#!/usr/bin/env python3
"""census_ch02.py — live source census of statistics ch.2 for the RUN 3 E2E rider pins.
Extracts per-lesson: quiz answer keys, quiz q count, exercises count, tables,
body figures, solution figures (inside exercise solutions), KaTeX $...$ spans,
plus rough term hits. Run from /home/z/my-project."""
import re, json

src = open('src/data/library/books/mathematics/statistics/ch-02.ts').read()

# Split into the three lesson const blocks
starts = [m.start() for m in re.finditer(r'const lessonStat20\d', src)]
starts.append(len(src))
lessons = {}
names = re.findall(r'const (lessonStat20\d)', src)
for i, name in enumerate(names):
    block = src[starts[i]:starts[i+1]]
    cid = re.search(r"id: '([a-z0-9-]+)'", block).group(1)
    # quiz answers in order
    quiz_area = block
    answers = [int(x) for x in re.findall(r'answer:\s*(\d)', quiz_area)]
    nq = len(re.findall(r'q:\s', quiz_area))
    # exercises: count question objects with solution arrays
    nex = len(re.findall(r'solution:\s*\[', block))
    tables = len(re.findall(r"kind: 'table'", block))
    figs = len(re.findall(r"kind: 'figure'", block))
    svg_open = len(re.findall(r'<svg', block))
    katex = len(re.findall(r'\$[^$]+\$', block))
    lessons[name] = dict(id=cid, quizKeys=answers, quizQ=nq, exercises=nex,
                         tables=tables, figures=figs, svgTags=svg_open, katexSpans=katex)

print(json.dumps(lessons, indent=1))
