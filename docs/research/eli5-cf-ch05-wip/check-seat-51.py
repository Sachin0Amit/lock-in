#!/usr/bin/env python3
"""Seat 51 post-retrofit checker: verifies the mechanical pins of
part-eli5-51.ts against pins-51.txt, bold-pair balance, and the
no-backticks rule for reader-facing strings."""
import json, re, sys

TS = 'docs/research/eli5-cf-ch05-wip/part-eli5-51.ts'
PINS = 'docs/research/eli5-cf-ch05-wip/pins-51.txt'

src = open(TS, encoding='utf-8').read()
pins_raw = open(PINS, encoding='utf-8').read()
pins = json.loads(pins_raw[pins_raw.index('{'):])

fails = []

def check(name, ok, detail=''):
    print(('PASS  ' if ok else 'FAIL  ') + name + (('  -- ' + detail) if detail and not ok else ''))
    if not ok:
        fails.append(name)

# --- line 1 -------------------------------------------------------------
lines = src.split('\n')
check('line1-import-identical', lines[0] == "import type { Lesson } from '../../src/data/library/types'", lines[0])

# --- (a) block kind sequence -------------------------------------------
kinds = re.findall(r"kind: '([a-z]+)'", src)
seq = '>'.join(kinds)
check('a-blockKindSeq', seq == pins['blockKindSeq'], f'{len(kinds)} blocks, got {seq[:80]}...')

# block counts
from collections import Counter
counts = Counter(kinds)
check('a-blockCounts', dict(counts) == pins['blockCounts'], str(dict(counts)))

# --- (b) quiz answer indices --------------------------------------------
quiz_zone = src[src.index("kind: 'quiz'"):src.index("kind: 'exercises'")]
qkeys = [int(m) for m in re.findall(r'answer: (\d+)', quiz_zone)]
check('b-quizKeys', qkeys == pins['quizKeys'], str(qkeys))

# --- (c) exercise answer value strings ----------------------------------
# single-quoted values after answer: in the exercises zone (answer: '...')
ex_zone = src[src.index("kind: 'exercises'"):]
pat = re.compile(r"answer: '((?:[^'\\]|\\.)*)'")
def unesc(s):
    return s.replace("\\'", "'").replace('\\\\', '\\').replace('\\"', '"')
ex_answers = [unesc(m) for m in pat.findall(ex_zone)]
check('c-exerciseAnswers-count', len(ex_answers) == len(pins['exerciseAnswers']), f'{len(ex_answers)} vs {len(pins["exerciseAnswers"])}')
mismatch = [i for i, (a, b) in enumerate(zip(ex_answers, pins['exerciseAnswers'])) if a != b]
check('c-exerciseAnswers-identical', not mismatch, f'differing indices: {mismatch}')

# --- term names / table shapes / concepts / id --------------------------
term_names = re.findall(r"term: '([^']+)'", src)
check('termNames', term_names == pins['termNames'], str(term_names))
check('lesson-id', re.search(r"^\s*id: '([^']+)'", src, flags=re.M).group(1) == pins['id'])
check('lesson-number', re.search(r"^\s*number: '([^']+)'", src, flags=re.M).group(1) == pins['number'])
check('lesson-title', re.search(r"^\s*title: '([^']+)'", src, flags=re.M).group(1) == pins['title'])
prereq = re.search(r"prerequisites: \[([^\]]*)\]", src).group(1)
check('prereq', prereq.strip().strip("'") == pins['prereq'][0])
srcs = re.findall(r"sources: \[([^\]]*)\]", src)
check('sources', "'cs-cf-web-ground-ch05'" in srcs[0])
concept_zone = src[src.index('concepts: ['):src.index('  ],', src.index('concepts: ['))]
concepts = re.findall(r"'((?:[^'\\\n]|\\.)*)'", concept_zone)
concepts = [c.replace("\\'", "'") for c in concepts]
check('concepts', concepts == pins['concepts'], str(concepts))
objs = src[src.index('objectives: ['):src.index('  ],', src.index('objectives: ['))]
check('objectivesCount', objs.count('By the end of this lesson you can') == pins['objectivesCount'])

# table shapes: head cells + row count, in order
# table shapes: [head cells, row count], in order
shapes = []
for tm in re.finditer(r"kind: 'table'", src):
    zone = src[tm.start():src.index('] },', tm.start())]
    head = re.search(r"head: \[(.*?)\]", zone, flags=re.S).group(1)
    ncols = len(re.findall(r"'((?:[^'\\]|\\.)*)'", head))
    rows_zone = re.search(r"rows: \[(.*)", zone, flags=re.S).group(1)
    nrows = len(re.findall(r"\['", rows_zone))
    shapes.append([ncols, nrows])
check('tableShapes', shapes == pins['tableShapes'], str(shapes))

# --- (d) bold pairs balanced + zero backticks in reader-facing strings ---
# reader-facing region: the lesson object (from 'export const lesson51')
body = src[src.index('export const lesson51'):]
strlit = re.compile(r"'((?:[^'\\\n]|\\.)*)'")
bad_bold, bad_bt = [], []
for m in strlit.finditer(body):
    s = m.group(1)
    if s in ('cf51StackSvg()', 'cf51DeskSvg()', 'cf51BootSvg()', 'cf51RibbonSvg()',
             'cf51SolDriverSvg()', 'cf51SolWheelSvg()', 'cf51SolBootSvg()',
             'cf51SolFirmwareSvg()', 'cf51SolLedgerSvg()'):
        continue
    if s.count('**') % 2 != 0:
        bad_bold.append(s[:60])
    if '`' in s:
        bad_bt.append(s[:60])
check('d-bold-pairs-balanced', not bad_bold, str(bad_bold[:3]))
check('d-zero-backticks', not bad_bt, str(bad_bt[:3]))

# check no ** spanning a string boundary oddity: also ensure ** never empty
weird = [s[:60] for s in strlit.findall(body) if '****' in s]
check('d-no-empty-bold', not weird, str(weird[:3]))

# --- figure svg call sites intact ---------------------------------------
svg_calls = re.findall(r"svg: (cf51\w+\(\))", src)
check('svg-call-sites', svg_calls.count('cf51StackSvg()') == 1 and svg_calls.count('cf51DeskSvg()') == 1
      and svg_calls.count('cf51BootSvg()') == 1 and svg_calls.count('cf51RibbonSvg()') == 1
      and svg_calls.count('cf51SolWheelSvg()') == 1 and svg_calls.count('cf51SolLedgerSvg()') == 1
      and svg_calls.count('cf51SolDriverSvg()') == 1 and svg_calls.count('cf51SolBootSvg()') == 1
      and svg_calls.count('cf51SolFirmwareSvg()') == 1, str(svg_calls))

# helper definitions present, untouched names
helpers = ['cf51T', 'cf51StackSvg', 'cf51DeskSvg', 'cf51BootSvg', 'cf51RibbonSvg',
           'cf51SolDriverSvg', 'cf51SolWheelSvg', 'cf51SolBootSvg',
           'cf51SolFirmwareSvg', 'cf51SolLedgerSvg']
missing = [h for h in helpers if f'function {h}(' not in src]
check('svg-helpers-present', not missing, str(missing))

# code region untouched: lines 1..386 must contain no ' kind:' lesson-body edits;
# just confirm no ** and no re-voice artifacts leaked above line 387
code_region = '\n'.join(lines[:386])
check('code-region-clean', '**software**' not in code_region and 'In five-year-old words' not in code_region)

print()
if fails:
    print('RESULT: ' + str(len(fails)) + ' FAIL(S): ' + ', '.join(fails))
    sys.exit(1)
print('RESULT: ALL CHECKS PASS')
