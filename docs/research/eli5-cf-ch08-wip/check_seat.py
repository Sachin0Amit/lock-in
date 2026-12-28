#!/usr/bin/env python3
"""Ch.8 seat checker (RUN 6): verifies the mechanical pins of
part-eli5-<SEAT>.ts against pins-<SEAT>.txt. Handles both seat styles:
the inline style (81/83/8R) and the Sec-const style (82: blocks defined
as cf82Sec* consts ABOVE the lesson export, double-quoted strings,
figures as svg: cf82SvgX const references).
usage: python3 check_seat.py 81|82|83|8R
"""
import json, re, sys

SEAT = sys.argv[1] if len(sys.argv) > 1 else '81'
WIP = 'docs/research/eli5-cf-ch08-wip'
TS = f'{WIP}/part-eli5-{SEAT}.ts'
PINS = f'{WIP}/pins-{SEAT}.txt'

src = open(TS, encoding='utf-8').read()
pins_raw = open(PINS, encoding='utf-8').read()
pins = json.loads(pins_raw[pins_raw.index('{'):])

fails = []

def check(name, ok, detail=''):
    print(('PASS  ' if ok else 'FAIL  ') + name + (('  -- ' + detail) if detail and not ok else ''))
    if not ok:
        fails.append(name)

# region scopes: the lesson export (identity fields + body) vs whole file
EXPORT = f'export const lesson{SEAT}'
ex_i = src.index(EXPORT)
lesson_zone = src[ex_i:]
# Sec-const style (82): reader-facing text lives in cf82Sec* consts BEFORE the export
sec_style = 'Sec' in SEAT or bool(re.search(r"const cf8\wSec\d", src[:ex_i]))

lines = src.split('\n')
check('line1-import-identical', lines[0] == "import type { Lesson } from '../../src/data/library/types'", lines[0])

# (a) block kind sequence + counts — anchored to the block-open pattern so
# SVG-internal { cx, title, kind: 'laptop' } objects are not counted.
kinds = re.findall(r"\{ kind: '([a-z]+)'", src)
seq = '>'.join(kinds)
check('a-blockKindSeq', seq == pins['blockKindSeq'], f'{len(kinds)} blocks, got {seq[:80]}...')
from collections import Counter
counts = Counter(kinds)
check('a-blockCounts', dict(counts) == pins['blockCounts'], str(dict(counts)))

# (b) quiz answer indices — numeric answers exist ONLY in quiz items
qkeys = [int(m) for m in re.findall(r'answer: (\d+)', src)]
check('b-quizKeys', qkeys == pins['quizKeys'], str(qkeys))

# (c) exercise answer value strings — single- AND double-quoted forms, IN ORDER
ex_zone = src[src.index("kind: 'exercises'"):]
pat = re.compile(r"answer: ('(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\")")
def unesc(s):
    return s.replace("\\'", "'").replace('\\\\', '\\').replace('\\"', '"')
ex_answers = [unesc(m[1:-1]) for m in pat.findall(ex_zone)]
check('c-exerciseAnswers-count', len(ex_answers) == len(pins['exerciseAnswers']), f'{len(ex_answers)} vs {len(pins["exerciseAnswers"])}')
mismatch = [i for i, (a, b) in enumerate(zip(ex_answers, pins['exerciseAnswers'])) if a != b]
check('c-exerciseAnswers-identical', not mismatch, f'differing indices: {mismatch}')

# term names / identity fields — SCOPED to the lesson export zone (Sec-const
# style has callout `title:` lines above the export that would shadow these)
term_names = re.findall(r"term: '([^']+)'", src)
check('termNames', term_names == pins['termNames'], str(term_names[:6]))
check('lesson-id', re.search(r"^\s*id: '([^']+)'", lesson_zone, flags=re.M).group(1) == pins['id'])
check('lesson-number', re.search(r"^\s*number: '([^']+)'", lesson_zone, flags=re.M).group(1) == pins['number'])
check('lesson-title', unesc(re.search(r"^\s*title: '((?:[^'\\]|\\.)*)'", lesson_zone, flags=re.M).group(1)) == pins['title'])
prereq_m = re.search(r"prerequisites: \[([^\]]*)\]", lesson_zone)
prereq_list = re.findall(r"'([^']+)'", prereq_m.group(1))
check('prereq', prereq_list == pins['prereq'], str(prereq_list))
srcs = re.findall(r"sources: \[([^\]]*)\]", lesson_zone)
check('sources', "'cs-cf-web-ground-ch08'" in srcs[0], srcs[0])
concept_zone = lesson_zone[lesson_zone.index('concepts: ['):lesson_zone.index('  ],', lesson_zone.index('concepts: ['))]
concepts = [c.replace("\\'", "'") for c in re.findall(r"'((?:[^'\\\n]|\\.)*)'", concept_zone)]
check('concepts', concepts == pins['concepts'], str(concepts[:3]))
objs = lesson_zone[lesson_zone.index('objectives: ['):lesson_zone.index('  ],', lesson_zone.index('objectives: ['))]
check('objectivesCount', objs.count('By the end of this lesson you can') == pins['objectivesCount'])

# table shapes
shapes = []
for tm in re.finditer(r"kind: 'table'", src):
    zone = src[tm.start():src.index('] },', tm.start())]
    head = re.search(r"head: \[(.*?)\]", zone, flags=re.S).group(1)
    ncols = len(re.findall(r"'((?:[^'\\]|\\.)*)'", head))
    rows_zone = re.search(r"rows: \[(.*)", zone, flags=re.S).group(1)
    nrows = len(re.findall(r"\['", rows_zone))
    shapes.append([ncols, nrows])
check('tableShapes', shapes == pins['tableShapes'], str(shapes))

# (d) bold/italic pairs balanced + zero backticks in reader-facing strings
# (scan single- AND double-quoted literals; both styles exist in ch.8)
strlit = re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"")
body = lesson_zone if not sec_style else src
svg_names = set(re.findall(r"svg: (cf8\w+)", src))
bad_bold, bad_bt, bad_ital = [], [], []
for m in strlit.finditer(body):
    s = m.group(1) if m.group(1) is not None else m.group(2)
    if s in svg_names or re.fullmatch(r'cf8\w+', s):
        continue
    if s.count('**') % 2 != 0:
        bad_bold.append(s[:60])
    if '`' in s:
        bad_bt.append(s[:60])
    # single-asterisk italics must also balance (definition-callout style);
    # ${...} template expressions may contain SVG arithmetic (*) — strip them
    stars = s.replace('**', '')
    stars = re.sub(r'\$\{[^}]*\}', '', stars)
    if stars.count('*') % 2 != 0:
        bad_ital.append(s[:60])
check('d-bold-pairs-balanced', not bad_bold, str(bad_bold[:3]))
check('d-italic-pairs-balanced', not bad_ital, str(bad_ital[:3]))
check('d-zero-backticks', not bad_bt, str(bad_bt[:3]))
weird = [s[:60] for s in (m.group(1) or m.group(2) or '' for m in strlit.finditer(body)) if '****' in s]
check('d-no-empty-bold', not weird, str(weird[:3]))

# figure svg references intact: both call and const-reference forms, unique
svg_refs = re.findall(r"svg: (cf8\w+\(\)|cf8\w+)", src)
check('svg-references-unique', len(svg_refs) == len(set(svg_refs)) and len(svg_refs) >= pins['blockCounts'].get('figure', 0), f'{len(svg_refs)} refs vs figure blocks {pins["blockCounts"].get("figure", 0)}')
missing_defs = [h for h in set(re.findall(r"svg: (cf8\w+)", src)) if f'function {h}(' not in src and f'const {h}' not in src]
check('svg-helpers-present', not missing_defs, str(missing_defs))

# code region clean of re-voice artifacts — only meaningful for the inline
# style (the Sec-const style keeps its lesson text above the export)
if not sec_style:
    helper_zone = src[:ex_i]
    check('code-region-clean', 'In five-year-old words' not in helper_zone and '**the' not in helper_zone)
else:
    # for the Sec-const style: the SVG/const definitions must still be intact
    # (proven by the chapter-level census hash gate); check the export zone
    check('code-region-clean-export-zone', 'In five-year-old words' not in lesson_zone[:400])

words = len(re.findall(r"[A-Za-z][A-Za-z'-]*", body))
print(f'  (lesson-zone word-ish tokens: {words})')

print()
if fails:
    print('RESULT: ' + str(len(fails)) + ' FAIL(S): ' + ', '.join(fails))
    sys.exit(1)
print('RESULT: ALL CHECKS PASS')
