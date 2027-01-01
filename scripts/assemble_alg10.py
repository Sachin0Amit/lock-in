#!/usr/bin/env python3
"""assemble_alg10.py — CS RUN 80: assemble algorithms ch.10 'The Synthesis and the Doorstep'
from the three seats' staged part files into the self-contained ch-10.ts, then swap
book.ts's planned ch.10 for the assembled chapter and CLOSE THE BOOK (status complete).
"""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/algo-ch09-wip'
BOOKDIR = ROOT / 'src/data/library/books/computer-science/algorithms'

SEATS = [
    ('11', 'alg-the-algorithm-map-with-costs', '10.1', 'The Algorithm Map with Costs',
     ['the algorithm map', 'family census', 'cost shape', 'decision-tree floor', 'mergesort recurrence', 'the one-page synthesis'],
     ['read the one-page map: eleven families, one representative register each, one honest cost cell each',
      'recompute the mergesort comparison census 17/49/129 from the (n-1) + T(a) + T(b) recurrence',
      'read the decision-tree floors 16 and 29 against the sorting census and say what a floor promises',
      'count the DP cell census (72 + 55) and the graph-pole touch census (9 relaxations, 15 touches)',
      'place every ch.2-9 register on the map and price it with its cost shape',
      'use the map as a synthesis tool: given a new algorithm, locate its row and its cost'],
     ['alg-the-doorstep-the-proof-theory', 'alg-amortized-analysis-the-three-methods']),
    ('12', 'alg-the-catalog-craft-recognising-the-family', '10.2', 'The Catalog Craft: Recognising the Family',
     ['the catalog craft', 'recognition archetype', 'family recognition', 'witness problem', 'the recognition flowchart', 'reading discipline'],
     ['run the recognition flowchart: shape, family, technique, cost',
      'match an interval roster to the earliest-finish greedy family and check 4 = the optimum',
      'split the bag family honestly: the 0/1 DP optimum 51 versus the fractional greedy 57',
      'recognise the matching-to-cover, convolution, Bloom-membership and doubling-table archetypes',
      'price the twelve witness problems into their families with brute-forced verdicts',
      'explain why naming the family is half the proof (Skiena\'s reading discipline, our witnesses)'],
     ['alg-the-algorithm-map-with-costs', 'alg-recognising-dp-in-the-wild']),
    ('13', 'alg-the-doorsteps-limits-and-learning', '10.3', 'The Doorsteps: Limits and Learning',
     ['the limits doorstep', 'the learning doorstep', 'exponential census', 'verification witness', 'hand-off map', 'the four poles'],
     ['read the exponential census honestly: 1024, 1,048,576 and 584.5 years at one op/ns',
      'run the 30-check verification witness and state what checking-fast means',
      'place Cook-Levin 1971 and Karp 1972 on the history plaque and say what each proved',
      'trace the hand-off map: Theory of Computation takes the limits, Machine Learning the data-bearing cousins',
      'recite the book\'s closing census: 44 lessons over 10 chapters and the four poles kept whole',
      'leave with the map in hand: price every new problem before you trust it'],
     ['alg-the-catalog-craft-recognising-the-family', 'alg-the-doorstep-the-proof-theory']),
]

def part_body(seat: str, suffix: str) -> str:
    f = WIP / f'part-alg{seat}-{suffix}.ts'
    src = f.read_text(encoding='utf-8')
    lines = src.splitlines()
    assert lines[0].startswith("import type { Block }"), f'{f} first line'
    body = '\n'.join(lines[1:])
    exp = f'export const blocks{seat}{suffix}: Block[] ='
    assert exp in body, f'{f} export marker'
    return f'{{ // seat {seat} part {suffix} (CS RUN 80 swarm)\n' + body.replace(exp, f'var blocks{seat}{suffix}: Block[] =', 1) + '\n}'

header = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 10 "The Synthesis and the Doorstep" (CLOSED COMPLETE
 * 3 of 3 by the CS RUN 80 swarm, 2027-01-02, the scheduled 01:05 IST Sat
 * fire, under the 2027-01-01 WHOLE-BOOK LAW — this chapter COMPLETES the
 * book). The 3-seat opus wave: 10.3 landed first-try, 10.2 on relaunch,
 * 10.1 on its third launch after two empty gateway deaths — 3-for-3
 * shipped, the maximum-model law on every seat. Keys [0,2,1,4,4] /
 * [0,2,4,2,3] / [0,3,0,1,4] seated FREE vs the live bank by
 * pin_check_alg10.py 47/47 ALL GREEN (pairwise Hamming >= 3).
 *
 * PROVENANCE (SOURCE_LOG cs-alg-ch10-ground): the map census recomputes
 * this book's own chapters 2-9 registers (pin_check_alg10.py, 47/47
 * before any prose; the engine caught 5 census slips pre-prose) + Skiena
 * 3e ch.9 and the TSP catalog entry (Drive cs-27, extracts in
 * docs/research/algo-ch09-wip/) + CLRS 3e ch.34/35 extracts (Drive
 * cs-22). STUDY-NEVER-REPRODUCE: every register below is OUR OWN engine
 * output or this book's own recomputed census; no Skiena text, war
 * story, catalog entry or exercise is reproduced.
 *
 * SEAT 10.1 pinned: mergesort comparisons 17 (n=8), 49 (n=16), 129
 * (n=32); decision-tree floors 16 (8 items) and 29 (12 items); LCS 72
 * cells, knapsack 55 cells; Huffman 2720 = 90+140+200+290+390+610+1000;
 * Dijkstra 9 relaxations / 15 touches; amortized 3, 31 total at 16
 * inserts; KMP pi length 8; h("26") = 26; Euclid 3 steps to 21; 3^100 in
 * 10 ops vs 99; hull 4 vertices area 10; FFT 102.4x at n=1024; the map
 * carries 11 family rows and 11 cost cells.
 *
 * SEAT 10.2 pinned: earliest-finish greedy 4 = optimum; the 51 vs 57
 * family split; 32 subsets; matching 2 -> cover 4 vs optimum 3; FFT
 * 102.4x; Bloom FP 0.017637 (m=100 k=3 n=10); amortized 3; 1024 keys ->
 * 10 probes; 12! = 479,001,600; gcd(89,55) = 1 in 9 steps; 3 segments ->
 * 2 crossings + 1 endpoint touch; set cover 2 of 4; square TSP ratio
 * 1.5; the catalog carries 12 witness problems.
 *
 * SEAT 10.3 pinned: 2^10 = 1024; 2^20 = 1,048,576; 2^64 ~ 584.5 years at
 * 1 op/ns; 30 checks (10 clauses x 3 literals); Cook-Levin 1971; Karp
 * 1972 with 21 problems; the hand-off map (ToC the limits, ML the
 * data-bearing cousins); the book closes at 44 lessons over 10 chapters
 * (34 + 7 + 3); the four poles kept whole.
 */

'''

chunks = [header]
for num, *_ in SEATS:
    for suffix in ('a', 'b', 'c'):
        chunks.append(part_body(num, suffix))
        chunks.append('')

lessons = []
for num, lid, lnum, ltitle, concepts, objectives, prereqs in SEATS:
    lessons.append(f'''export const lesson{num}: Lesson = {{
  id: '{lid}',
  number: '{lnum}',
  title: '{ltitle}',
  concepts: {concepts!r},
  objectives: {objectives!r},
  prerequisites: {prereqs!r},
  sources: ['cs-alg-ch10-ground'],
  blocks: [...blocks{num}a, ...blocks{num}b, ...blocks{num}c],
}}''')

chapter = '''
export const chapter10: Chapter = {
  number: 10,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary:
    'The book folded into one page: the algorithm map with costs (eleven family rows, one representative register and one honest cost cell each, from the mergesort recurrence 17/49/129 through the FFT race 102.4x), the catalog craft of recognising the family (the shape-family-technique-cost flowchart and twelve brute-forced witness problems), and the two doorsteps — the limits handed to Theory of Computation (the exponential census, the 30-check verification witness, Cook-Levin 1971 and Karp 1972) and the data-bearing cousins named for Machine Learning — with the book\'s own closing census: 44 lessons over 10 chapters, the four poles kept whole.',
  status: 'complete',
  lessons: [lesson11, lesson12, lesson13],
}
'''
chunks.append('\n\n'.join(lessons))
chunks.append('')
chunks.append(chapter)
out = '\n'.join(chunks)
(BOOKDIR / 'ch-10.ts').write_text(out, encoding='utf-8')
print('ch-10.ts written:', len(out), 'bytes')

bk = BOOKDIR / 'book.ts'
s = bk.read_text(encoding='utf-8')
if "import { chapter10 } from './ch-10'" not in s:
    s = s.replace("import { chapter9 } from './ch-09'",
                  "import { chapter9 } from './ch-09'\nimport { chapter10 } from './ch-10'")
start = s.find('  {\n    number: 10,')
if start >= 0:
    end = s.index('  },\n]', start)
    s = s[:start] + '  chapter10,' + s[end + 5:]
s = s.replace(" * STATUS: IN PROGRESS — 9 of 10 chapters complete (CS RUN 79, 2027-01-01:",
              " * STATUS: COMPLETE — 10 of 10 chapters (the book closed COMPLETE by CS RUN 80,\n *   2027-01-02: ch.10 'The Synthesis and the Doorstep' 3 lessons — 44 lessons\n *   whole. Earlier: CS RUN 79, 2027-01-01:")
s = s.replace(" *   remain in ch.10 'The Synthesis and the Doorstep'. Earlier: CS RUN 76,",
              " *   ch.9 'The Limits and the Frontier' 7 lessons). Earlier: CS RUN 76,")
s = s.replace(" * 3 planned lessons remain. Lesson ids use the `alg-` prefix",
              " * The book is COMPLETE. Lesson ids use the `alg-` prefix")
s = s.replace("  status: 'in-progress',\n  accent: ['#c2410c', '#9a3412'],",
              "  status: 'complete',\n  accent: ['#c2410c', '#9a3412'],")
s = s.replace("approximation as NP-coping. Cross-references Data Structures (the engineering), Theory of Computation (the limits); hands off to Machine Learning\\u2019s data-bearing cousins.",
              "approximation as NP-coping; and the synthesis — the algorithm map with costs, the catalog craft of recognising the family, and the two doorsteps (limits to Theory of Computation, the data-bearing cousins to Machine Learning). Cross-references Data Structures (the engineering), Theory of Computation (the limits); hands off to Machine Learning\\u2019s data-bearing cousins.")
bk.write_text(s, encoding='utf-8')
print('book.ts: ch.10 seated, the book CLOSED COMPLETE')
