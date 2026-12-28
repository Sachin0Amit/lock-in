#!/usr/bin/env python3
"""Seat 4R post-pass checker for part-eli5-4R.ts against pins-4R.txt."""
import json, re, sys
from collections import Counter

PART = '/home/z/my-project/docs/research/eli5-cf-ch04-wip/part-eli5-4R.ts'
PINS = '/home/z/my-project/docs/research/eli5-cf-ch04-wip/pins-4R.txt'

src = open(PART, encoding='utf-8').read()
pins_raw = open(PINS, encoding='utf-8').read()
pins = json.loads(pins_raw[pins_raw.index('{'):])

fails = []
def check(name, cond, detail=''):
    print(('PASS  ' if cond else 'FAIL  ') + name + (('  ' + detail) if detail else ''))
    if not cond:
        fails.append(name)

def unesc(s):
    out, i = [], 0
    while i < len(s):
        c = s[i]
        if c == '\\' and i + 1 < len(s):
            n = s[i + 1]
            if n == 'u':
                out.append(chr(int(s[i + 2:i + 6], 16))); i += 6; continue
            out.append({'n': '\n', 't': '\t', "'": "'", '\\': '\\'}.get(n, n)); i += 2; continue
        out.append(c); i += 1
    return ''.join(out)

# ---- (a) block kind sequence + counts ----
kinds = re.findall(r"kind: '([a-z]+)'", src)
seq = '>'.join(kinds)
check('blockKindSeq unchanged', seq == pins['blockKindSeq'],
      f'{len(kinds)} blocks' if seq == pins['blockKindSeq'] else f'got {seq[:80]}...')
counts = Counter(kinds)
ok = all(counts.get(k, 0) == v for k, v in pins['blockCounts'].items()) and sum(counts.values()) == len(kinds)
check('blockCounts match', ok, json.dumps(dict(counts)))

# ---- (b) quiz answer indices ----
quiz_keys = [int(m) for m in re.findall(r"answer: (\d+),", src)]
check('quizKeys == [3, 1, 0, 1, 2]', quiz_keys == pins['quizKeys'], str(quiz_keys))

# ---- (c) exercise answer strings byte-identical ----
answers = [unesc(m) for m in re.findall(r"answer: '((?:\\.|[^'\\])*)'", src)]
pins_ans = [unesc(a) for a in pins['exerciseAnswers']]
check('15 exercise answers present', len(answers) == 15, f'found {len(answers)}')
same = len(answers) == len(pins_ans) and all(a == b for a, b in zip(answers, pins_ans))
if not same:
    for i, (a, b) in enumerate(zip(answers, pins_ans)):
        if a != b:
            print(f'   diff at {i}:\n     file: {a!r}\n     pins: {b!r}')
check('exercise answers byte-identical to pins', same)

# ---- (d) no '**' markdown leaks: balanced bold, none in options/answers, no *** ----
str_fields = re.findall(r"'((?:\\.|[^'\\])*)'", src)
odd = [s[:60] for s in str_fields if s.count('**') % 2 != 0]
check('every ** is paired (no leaked bold markers)', not odd, str(odd[:3]))
check('no *** sequences', '***' not in src)
quiz_opt_block = re.search(r"kind: 'quiz'.*?\n    \] \},", src, re.S)
check('quiz block found', quiz_opt_block is not None)
if quiz_opt_block:
    bad_opts = [o for o in re.findall(r"'([^']*)'", quiz_opt_block.group(0)) if '**' in o]
    check('no ** in quiz options/answers', not bad_opts, str(bad_opts[:3]))
bad_answers = [a for a in answers if '**' in a]
check('no ** in exercise answers', not bad_answers)

# ---- never-touch invariants ----
lines = src.split('\n')
check('line 1 byte-identical', lines[0] == "import type { Lesson } from '../../src/data/library/types'", lines[0])
check('lesson id', "id: 'cf-unit-4-completion-review'" in src)
check('lesson number/title', "number: '4.R'" in src and "title: 'Unit 4 Completion Review'" in src)
check('prerequisites', "'cf-the-motherboard-the-city-plan',\n    'cf-the-processor-named-honestly',\n    'cf-the-first-memory-hierarchy',\n    'cf-buses-and-ports-how-the-pieces-talk'" in src)
check('sources', "sources: ['cs-cf-web-ground-ch04']" in src)
check('concepts unchanged (headline witness chip)', 'the four headline witnesses: 74,420 mm2, 6756.7568x, 1,500x, 31.5077 GB/s' in src)
check('objectivesCount = 5', len(re.findall(r"By the end of this lesson you can", src)) == 5)

comments = re.findall(r'/\*.*?\*/', src, re.S) + re.findall(r'//[^\n]*', src)
check('part-cf4R doc comment intact', any('part-cf4R - lesson 4.R' in c for c in comments))
check('const palette c4R intact', "const c4R = {" in src and "tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626'," in src)
check('const f4R intact', "const f4R = 'ui-sans-serif, system-ui, sans-serif'" in src)

helpers = ['cf4RT', 'cf4RBox', 'cf4RArrowH', 'cf4RArrowV', 'cf4RMapSvg', 'cf4RBannerSvg',
           'cf4RFormFactorSvg', 'cf4RMooreSvg', 'cf4RTriangleSvg', 'cf4RPortsSvg', 'cf4RDoorSvg',
           'cf4RSolCitySvg', 'cf4RSolLadderSvg', 'cf4RSolAreaSvg', 'cf4RSolBarsSvg', 'cf4RSolPipeSvg']
missing = [h for h in helpers if ('function ' + h) not in src]
check('all 16 SVG helper functions present', not missing, str(missing))

svg_markers = [
    "THE CITY AND ITS LIFE - ONE PIPELINE, FOUR LESSONS",
    "panels: [string, string, string][] = [",
    "['ATX (1995)', W_MAX, '74,420 mm2 - the full city', c4R.struct]",
    "const wA = (134e9 / 154350387200) * W_BAR",
    "const wOf = (mbps: number) => 30 + (Math.log10(mbps) - 1) * 70",
    "const wI = (28900 / 74420) * 300",
    "MANAGER WANTED - THE CITY OF CHAPTER 4 HIRES",
    "['registers', '0.5 ns', 16], ['L1', '7 ns', 106], ['L2', '100 ns', 196], ['RAM', '150 us', 286],",
]
miss2 = [m for m in svg_markers if m not in src]
check('SVG figure code byte-markers intact', not miss2, str(miss2))

term_names = [unesc(m) for m in re.findall(r"term: '((?:\\.|[^'\\])*)',", src)]
check('termNames match pins', term_names == pins['termNames'], str(term_names))

tables = re.findall(r"head: \[(.*?)\], rows: \[(.*?)\n    \] \},", src, re.S)
shapes = []
for h, r in tables:
    nhead = len(re.findall(r"'[^']*'", h))
    nrow = len(re.findall(r"\['", r))
    shapes.append([nhead, nrow])
check('tableShapes match pins', shapes == pins['tableShapes'], str(shapes))

for w in ['74,420', '6756.7568', '1,500x', '31.5077', '15.1869', '1.151869', '0.388336', '0.485421', '0.800000']:
    check(f'witness {w} present', w in src)

check('exam-style honesty kept', 'nothing here claims to quote a real paper' in src.lower())
check('In five-year-old words gloss present', 'In five-year-old words:' in src)
check('formal definition opening kept', "The inside-the-box pipeline is said to be the chapter\\'s own thread" in src)
check('no step numbers leaked into solutions', not re.findall(r"'\d+\. ", src))

print()
print('TOTAL FAILS:', len(fails))
sys.exit(1 if fails else 0)
