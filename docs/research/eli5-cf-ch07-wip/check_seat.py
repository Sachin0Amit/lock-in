#!/usr/bin/env python3
"""Ch.6 seat checker (RUN 6): verifies the mechanical pins of
part-eli5-<SEAT>.ts against pins-<SEAT>.txt, bold-pair balance, the
no-backticks rule for reader-facing strings, and SVG call-site counts.
usage: python3 check_seat.py 61|62|63|6R
"""
import json, re, sys

SEAT = sys.argv[1] if len(sys.argv) > 1 else '61'
WIP = 'docs/research/eli5-cf-ch07-wip'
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

lines = src.split('\n')
check('line1-import-identical', lines[0] == "import type { Lesson } from '../../src/data/library/types'", lines[0])

# (a) block kind sequence + counts
kinds = re.findall(r"kind: '([a-z]+)'", src)
seq = '>'.join(kinds)
check('a-blockKindSeq', seq == pins['blockKindSeq'], f'{len(kinds)} blocks, got {seq[:80]}...')
from collections import Counter
counts = Counter(kinds)
check('a-blockCounts', dict(counts) == pins['blockCounts'], str(dict(counts)))

# (b) quiz answer indices — numeric answers exist ONLY in quiz items
# (exercise answers are quoted strings), and the quiz block may sit after
# the exercises block (6.R layout), so scan the whole part.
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

# term names / identity fields
term_names = re.findall(r"term: '([^']+)'", src)
check('termNames', term_names == pins['termNames'], str(term_names[:6]))
check('lesson-id', re.search(r"^\s*id: '([^']+)'", src, flags=re.M).group(1) == pins['id'])
check('lesson-number', re.search(r"^\s*number: '([^']+)'", src, flags=re.M).group(1) == pins['number'])
check('lesson-title', unesc(re.search(r"^\s*title: '((?:[^'\\]|\\.)*)'", src, flags=re.M).group(1)) == pins['title'])
prereq_m = re.search(r"prerequisites: \[([^\]]*)\]", src)
prereq_list = re.findall(r"'([^']+)'", prereq_m.group(1))
check('prereq', prereq_list == pins['prereq'], str(prereq_list))
srcs = re.findall(r"sources: \[([^\]]*)\]", src)
check('sources', "'cs-cf-web-ground-ch07'" in srcs[0], srcs[0])
concept_zone = src[src.index('concepts: ['):src.index('  ],', src.index('concepts: ['))]
concepts = [c.replace("\\'", "'") for c in re.findall(r"'((?:[^'\\\n]|\\.)*)'", concept_zone)]
check('concepts', concepts == pins['concepts'], str(concepts[:3]))
objs = src[src.index('objectives: ['):src.index('  ],', src.index('objectives: ['))]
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

# (d) bold pairs balanced + zero backticks in reader-facing strings
body = src[src.index(f'export const lesson{SEAT}'):]
strlit = re.compile(r"'((?:[^'\\\n]|\\.)*)'")
svg_calls_in_body = set(re.findall(r"svg: (cf7\w+\(\))", src))
bad_bold, bad_bt = [], []
for m in strlit.finditer(body):
    s = m.group(1)
    if m.group(0) in svg_calls_in_body or re.fullmatch(r'cf7\w+\(\)', s):
        continue
    if s.count('**') % 2 != 0:
        bad_bold.append(s[:60])
    if '`' in s:
        bad_bt.append(s[:60])
check('d-bold-pairs-balanced', not bad_bold, str(bad_bold[:3]))
check('d-zero-backticks', not bad_bt, str(bad_bt[:3]))
weird = [s[:60] for s in strlit.findall(body) if '****' in s]
check('d-no-empty-bold', not weird, str(weird[:3]))

# figure svg call sites intact: every call site unique + every called helper defined
svg_calls = re.findall(r"svg: (cf7\w+\(\))", src)
check('svg-call-sites-unique', len(svg_calls) == len(set(svg_calls)) and len(svg_calls) >= pins['blockCounts'].get('figure', 0), f'{len(svg_calls)} calls vs figure blocks {pins["blockCounts"].get("figure", 0)}')
missing_defs = [h for h in set(re.findall(r"svg: (cf7\w+)\(\)", src)) if f'function {h}(' not in src and f'const {h} = ' not in src]
check('svg-helpers-present', not missing_defs, str(missing_defs))

# code region (the helper section above the lesson export) clean of re-voice artifacts
helper_zone = src[:src.index(f'export const lesson{SEAT}')]
check('code-region-clean', 'In five-year-old words' not in helper_zone and '**the' not in helper_zone)

# word floor (never thin)
words = len(re.findall(r"[A-Za-z][A-Za-z'-]*", body))
print(f'  (lesson body word-ish tokens: {words}; pins floor {pins.get("_floor", "?")})')

print()
if fails:
    print('RESULT: ' + str(len(fails)) + ' FAIL(S): ' + ', '.join(fails))
    sys.exit(1)
print('RESULT: ALL CHECKS PASS')
