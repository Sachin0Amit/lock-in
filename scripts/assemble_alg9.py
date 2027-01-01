#!/usr/bin/env python3
"""assemble_alg9.py — CS RUN 79: assemble algorithms ch.9 'The Limits and the Frontier'
from the seven seats' staged part files into the self-contained ch-09.ts, then swap
book.ts's planned ch.9 for the assembled chapter. Each part file is wrapped in a block
scope (its module-private SVG builders stay private; the blocks array is hoisted via var).
"""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project')
WIP = ROOT / 'docs/research/algo-ch09-wip'
BOOKDIR = ROOT / 'src/data/library/books/computer-science/algorithms'

SEATS = [
    ('01', 'alg-amortized-analysis-the-three-methods', '9.1', 'Amortized Analysis: the Three Methods',
     ['amortized analysis', 'aggregate method', 'accounting method', 'potential method', 'dynamic table', 'binary counter'],
     ['price a sequence of costly operations by its amortized cost and say why the total is the only promise',
      'run the aggregate method on the 16-insert dynamic table and derive the 31/16 = 1.9375 bound',
      'run the accounting method with charge 3 and show the credit bank never dips below 2',
      'run the potential method with Phi = 2n - m and prove every amortized cost is exactly 3',
      'count binary-counter flips for 16 increments ([16,8,4,2] = 30) and price the worst single increment',
      'choose among the three methods for a new structure and justify the choice'],
     ['alg-asymptotic-notation-priced', 'alg-hashing-randomized-analysis']),
    ('02', 'alg-string-matching-kmp-and-rabin-karp', '9.2', 'String Matching: KMP and Rabin-Karp',
     ['string matching', 'naive scan', 'prefix function', 'Knuth-Morris-Pratt', 'Rabin-Karp', 'rolling hash'],
     ['count naive-scan comparisons on a witness text and explain the quadratic worst case',
      'build the prefix-function table of a pattern by hand and read each entry as a safe slide',
      'trace the KMP search on a witness (shift 2, 10 comparisons, 1 fall-back) and state the linear-time theorem',
      'compute a Horner hash and roll it forward with the drop-add rehash identity',
      'predict and explain Rabin-Karp false hits on a small modulus witness',
      'choose between KMP and Rabin-Karp for a given matching task and say why'],
     ['alg-binary-search-minimal', 'alg-hashing-randomized-analysis']),
    ('03', 'alg-the-number-theoretic-toolkit-euclid-sieve-fast-exponentiation', '9.3', 'The Number-Theoretic Toolkit: Euclid, Sieve, Fast Exponentiation',
     ['Euclid gcd algorithm', 'sieve of Eratosthenes', 'fast modular exponentiation', 'trial division', 'Euler phi', 'modular arithmetic'],
     ['run Euclid on a pair and record every remainder step (gcd(1071, 462) = 21 in 3 steps)',
      'explain why consecutive Fibonacci numbers are Euclid\'s worst family (89, 55 -> 9 steps)',
      'sieve to 120 and account for the 30 primes and 89 crossings',
      'compute 3^100 mod 1e9+7 by square-and-multiply and count the 3 multiplications and 7 squarings',
      'factor small integers by trial division and prove primality up to a bound',
      'compute Euler phi(100) = 40 and connect the toolkit to its crypto doorstep'],
     ['alg-asymptotic-notation-priced', 'alg-hashing-randomized-analysis']),
    ('04', 'alg-polynomial-arithmetic-and-the-fft', '9.4', 'Polynomial Arithmetic and the FFT',
     ['polynomial arithmetic', 'point-value representation', 'discrete Fourier transform', 'fast Fourier transform', 'convolution', 'interpolation'],
     ['evaluate a polynomial at the 4th roots of unity and read the DFT as sampling',
      'multiply polynomials in coefficient form and count the naive multiplications',
      'multiply the same polynomials in point-value form via the convolution theorem',
      'count FFT butterflies for n = 1024 against the naive n^2 baseline (102.4x)',
      'interpolate a quadratic through three points and check it at a fourth',
      'explain the even/odd split that makes the FFT a divide-and-conquer recurrence'],
     ['alg-recurrences-three-methods', 'alg-divide-idea-checklist']),
    ('05', 'alg-geometric-algorithms-convex-hull-sweep-line-cross-products', '9.5', 'Geometric Algorithms: Convex Hull, Sweep Line, Cross Products',
     ['cross product orientation', 'convex hull', 'Graham scan', 'sweep line', 'point-in-polygon', 'closest pair'],
     ['compute cross products to classify turns as left, right or straight',
      'run Graham scan on a point set and output the hull in order with its shoelace area',
      'test point-in-polygon by ray casting with the half-open rule',
      'schedule a sweep line over segments and count true crossings versus endpoint touches',
      'compute the closest pair on a small set and cross-reference the divide-and-conquer method',
      'choose between the geometric tools for a given spatial task'],
     ['alg-dc-census-flagships', 'alg-mergesort-quicksort-honestly']),
    ('06', 'alg-approximation-coping-with-np', '9.6', 'Approximation: Coping with NP',
     ['approximation algorithm', 'approximation ratio', 'vertex cover', 'metric TSP', 'set cover', 'knapsack problem'],
     ['state an approximation ratio and explain what it promises about nearness',
      'derive the 2-approximation for vertex cover from a maximal matching and run it on C5 (ratio 4/3)',
      'run the double-tree TSP tour on a square witness (MST 12, tour 24, shortcut 16, ratio 1.5)',
      'run greedy set cover on a witness universe and bound its picks by the harmonic law',
      'run density-greedy knapsack and say honestly that it carries no constant promise',
      'decide when an approximation is the right answer to an NP-hard problem'],
     ['alg-the-greedy-idea-and-its-proof-duty', 'alg-recognising-dp-in-the-wild']),
    ('07', 'alg-the-doorstep-the-proof-theory', '9.7', 'The Doorstep: the Proof Theory',
     ['P versus NP', 'polynomial verification', 'polynomial reduction', 'Cook-Levin theorem', 'NP-completeness', 'exponential census'],
     ['define P and NP in terms of checking versus finding and keep the two directions straight',
      'price exponential growth against the polynomial clock with the 2^n census',
      'explain why constants and exponents both matter at the crossover witness',
      'sketch a polynomial reduction and count the gadgets it introduces',
      'state the Cook-Levin theorem and Karp\'s 1972 census honestly',
      'hand the proof theory to Theory of Computation with the map this book built'],
     ['alg-amortized-analysis-the-three-methods', 'alg-approximation-coping-with-np']),
]

def part_body(seat_num: str, suffix: str) -> str:
    f = WIP / f'part-alg{seat_num}-{suffix}.ts'
    src = f.read_text(encoding='utf-8')
    lines = src.splitlines()
    assert lines[0].startswith("import type { Block }"), f'{f} first line'
    body = '\n'.join(lines[1:])
    exp = f'export const blocks{seat_num}{suffix}: Block[] ='
    assert exp in body, f'{f} export marker'
    body = body.replace(exp, f'var blocks{seat_num}{suffix}: Block[] =', 1)
    return f'{{ // seat {seat_num} part {suffix} (CS RUN 79 swarm)\n{body}\n}}'

header = '''import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 9 "The Limits and the Frontier" (CLOSED COMPLETE
 * 7 of 7 by the CS RUN 79 swarm, 2027-01-01, the owner-triggered manual
 * fire at 09:50 IST, under the 2027-01-01 WHOLE-BOOK LAW). The 7-seat
 * opus wave landed 4 first-try (9.1, 9.3, 9.5, 9.6) and 3 on relaunch
 * after empty gateway deaths (9.2, 9.4, 9.7) — 7-for-7 shipped, the
 * maximum-model law carried on every seat. Keys [0,1,4,4,3] /
 * [0,2,1,4,2] / [0,2,2,1,4] / [0,2,4,3,0] / [0,3,0,4,1] /
 * [0,3,1,0,4] / [0,3,4,2,2] seated FREE vs the 882-key live bank by
 * pin_check_alg9.py 102/102 ALL GREEN (pairwise Hamming >= 3).
 *
 * PROVENANCE (SOURCE_LOG cs-alg-ch09-ground): CLRS 3e ch.17 amortized,
 * ch.31 number-theoretic, ch.32 string matching, ch.33 computational
 * geometry, ch.34 NP-completeness, ch.35 approximation (Drive cs-22,
 * extracts in docs/research/algo-ch09-wip/) + Skiena 3e ch.9 and the
 * TSP catalog entry (Drive cs-27) + the official GATE CSE 2026
 * Algorithms syllabus section as the web pole. STUDY-NEVER-REPRODUCE:
 * every register below is OUR OWN engine output (pin_check_alg9.py
 * 102/102 before any prose; the engine caught 18 hand-constant slips
 * pre-prose).
 *
 * SEAT 9.1 pinned: 16-insert dynamic table — doubling at inserts
 * 2/3/5/9, copy moves 15, total 31, aggregate 31/16 = 1.9375;
 * accounting charge 3 (min credit 2, 17 left at n=16, 9 at n=8);
 * potential Phi = 2n - m, Phi(0) = -1, amortized 3 every insert,
 * Phi(9) = 2, Phi(16) = 16; binary counter [16,8,4,2] flips = 30,
 * amortized 1.875, worst single increment 4.
 *
 * SEAT 9.2 pinned: naive 16 comparisons (7+1+8) on T = ababababca,
 * P = abababca; pi(abababca) = [0,0,1,2,3,4,0,1]; KMP finds shift 2
 * in 10 comparisons with 1 fall-back; h("26") = 26 (base 10 mod 101);
 * rolling rehash ((26 - 2*10)*10 + 5) mod 101 = 65; false-hit witness
 * "362" vs "26" mod 10: 1 false hit, 0 true.
 *
 * SEAT 9.3 pinned: gcd(1071, 462) = 21 in 3 steps (147, 21, 0);
 * gcd(89, 55) = 1 in 9 steps; sieve to 120: 30 primes, first ten
 * [2,3,5,7,11,13,17,19,23,29], 89 crossings, sqrt gate p = 10, ends
 * 109, 113; 3^100 mod 1e9+7 = 886041711 in 3 mults + 7 squarings;
 * 2^10 mod 11 = 1; 120 = 2*2*2*3*5; 1001 = 7*11*13; 97 prime; phi(100) = 40.
 *
 * SEAT 9.4 pinned: DFT4([1,2,3,4]) with e^{-2*pi*i*j*k/n}: X0 = 10,
 * X1 = -2+2i, X2 = -2, X3 = -2-2i; conv([1,2,3],[4,5,6]) =
 * [4,13,28,27,18] (9 naive mults); 8-point FFT 24 butterflies; n=1024:
 * 10,240 vs 1,048,576 (102.4x); p(x) = x^2+x+1 through (0,1),(1,3),(2,7),
 * p(3) = 13, p(-1) = 1; (x+1)(x+2) = x^2+3x+2.
 *
 * SEAT 9.5 pinned: orient((0,0),(2,0),(1,2)) = +4, reversed -4,
 * collinear 0; hull of the 8-point witness [(0,0),(3,1),(4,4),(0,3)],
 * shoelace area 10; (2,1) inside, (5,5) outside; 3-segment witness:
 * crossing pairs (0,1) and (0,2), endpoint touch (1,2) not counted;
 * closest pair 1.0 = (1,1)-(1,2).
 *
 * SEAT 9.6 pinned: C5 maximal matching 2 -> cover 4 vs optimum 3,
 * ratio 4/3 < 2; triangle matching 1 -> cover 2 = optimum; square TSP:
 * MST 12, doubled 24, shortcut 16 = optimal, ratio 1.5 < 2; greedy set
 * cover picks [{1,2,3,4},{3,4,5,6}] = 2 sets; ln 6 = 1.791759;
 * H_6 = 49/20 = 2.45; knapsack densities [2.0,2.0,2.0,1.0], 0/1
 * optimum 20.
 *
 * SEAT 9.7 pinned: 2^10 = 1024, 2^20 = 1,048,576, 2^50 ~ 1.1259e15,
 * 10! = 3,628,800; at 1 op/ns 2^30 ~ 1.074 s, 2^40 ~ 1099.5 s,
 * 2^64 ~ 584.5 years; crossover 10^2 = 100 < 2^10 = 1024; n^10 =
 * 10^10 at n = 10; 3 literals per clause, 8 assignments per clause,
 * 1024 total, 30 checks to verify, at most 10 auxiliary variables per
 * clause; Cook-Levin 1971; Karp 1972 (21 problems).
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
  sources: ['cs-alg-ch09-ground'],
  blocks: [...blocks{num}a, ...blocks{num}b, ...blocks{num}c],
}}'''.replace("'", "'"))

chapter = '''
export const chapter9: Chapter = {
  number: 9,
  slug: 'the-limits-and-the-frontier',
  title: 'The Limits and the Frontier',
  summary:
    'The frontier toolkits priced honestly: amortized analysis by the aggregate, accounting and potential methods on the dynamic table and the binary counter; string matching by the naive scan, KMP and its prefix function, and Rabin-Karp as a randomized rolling hash; the number-theoretic toolkit (Euclid, the sieve, fast modular exponentiation, trial division, Euler phi); polynomial arithmetic and the FFT from point-value sampling to the convolution theorem; geometric algorithms by cross products, Graham scan, sweep line and ray casting; approximation algorithms as the NP-coping craft (vertex cover, metric TSP, set cover, knapsack); and the doorstep where checking becomes easy and finding stays hard — the proof theory handed to Theory of Computation.',
  status: 'complete',
  lessons: [lesson01, lesson02, lesson03, lesson04, lesson05, lesson06, lesson07],
}
'''
chunks.append('\n\n'.join(lessons))
chunks.append('')
chunks.append(chapter)
out = '\n'.join(chunks)
(BOOKDIR / 'ch-09.ts').write_text(out, encoding='utf-8')
print('ch-09.ts written:', len(out), 'bytes')

# ---- swap book.ts
bk = BOOKDIR / 'book.ts'
s = bk.read_text(encoding='utf-8')
s = s.replace("import { chapter8 } from './ch-08'",
              "import { chapter8 } from './ch-08'\nimport { chapter9 } from './ch-09'")
start = s.index('  {\n    number: 9,')
end = s.index('  },\n  {\n    number: 10,')
s = s[:start] + '  chapter9,' + s[end+4:]
s = s.replace(" * STATUS: IN PROGRESS — 6 of 10 chapters complete (CS RUN 76,",
              " * STATUS: IN PROGRESS — 9 of 10 chapters complete (CS RUN 79, 2027-01-01:\n *   ch.9 'The Limits and the Frontier' CLOSED COMPLETE 7 of 7 by the\n *   7-seat opus swarm under the whole-book law; 3 planned lessons\n *   remain in ch.10 'The Synthesis and the Doorstep'. Earlier: CS RUN 76,")
s = s.replace(" * 18 planned lessons remain. Lesson ids use the `alg-` prefix",
              " * 3 planned lessons remain. Lesson ids use the `alg-` prefix")
bk.write_text(s, encoding='utf-8')
print('book.ts swapped')
