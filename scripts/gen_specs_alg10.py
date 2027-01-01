#!/usr/bin/env python3
"""gen_specs_alg10.py — write the three born-ELI5 seat specs for algorithms ch.10 (CS RUN 80).
Every pinned register below was computed by docs/research/algo-ch09-wip/pin_check_alg10.py (47/47).
"""
from pathlib import Path

WIP = Path('/home/z/my-project/docs/research/algo-ch09-wip')

SEATS = [
    dict(num='01', id='alg-the-algorithm-map-with-costs', number='10.1',
         title='The Algorithm Map with Costs', key='[0,2,1,4,4]',
         prereqs=['alg-the-doorstep-the-proof-theory', 'alg-amortized-analysis-the-three-methods'],
         outline="""Open on the last day of a big trip: lay every ticket on the table and read
the whole route. The one-page map: 11 family rows — divide-and-conquer,
sorting and selection, searching structures, dynamic programming, greedy
with proofs, graphs, amortized, randomized, string matching, number
theory, geometry — each with its representative register recomputed from
this book's own chapters and its honest cost. The census: mergesort's
worst-case comparisons 17 at n=8, 49 at n=16, 129 at n=32 (the n-1 +
T(a) + T(b) recurrence); the decision-tree floors 16 at 8 items and 29 at
12 (ceil of log2 of the factorial); the LCS table 72 cells for 8x9 inputs
and the knapsack table 55 cells for 4 items and capacity 10; Huffman's
cost identity 2720 = 90+140+200+290+390+610+1000; Dijkstra's 9 edge
relaxations and 15 vertex+edge touches on the 6-node/9-edge census graph;
the dynamic table's amortized 3 with 31 total for 16 inserts; KMP's
8-entry prefix table and RK's h("26") = 26; Euclid's 3 division steps to
gcd(1071,462) = 21 and 3^100's 10 folded operations vs 99 naive; the
hull's 4 vertices and area 10; the FFT race 102.4x at n=1024. Close on
the reading discipline: a cost is a promise shape, not a stopwatch.""",
         pins="""mergesort comparisons 17 (n=8), 49 (n=16), 129 (n=32); decision-tree
floors 16 (8 items) and 29 (12 items); LCS 72 cells (8x9), knapsack 55
cells (5x11); Huffman 2720 = 90+140+200+290+390+610+1000; Dijkstra 9
relaxations, 15 touches; amortized 3, total 31 at 16 inserts; pi length
8; h("26") = 26; Euclid 3 steps to 21; 3^100 in 10 ops vs 99; hull 4
vertices area 10; FFT 102.4x at n=1024; the map carries 11 family rows
and 11 cost cells. Every number recomputed by pin_check_alg10.py; the
registers are this book's own (ch.2-9), never copied.""",
         figs="""(1) the one-page map itself (11 family rows x representative register x
cost cell), (2) the mergesort comparison recurrence tree with 17/49/129,
(3) the decision-tree floor bars 16 and 29 against the achieved costs,
(4) the DP cell census (72 + 55), (5) the graph-pole touch census (9
relaxations, 15 touches), (6) the cost-shape legend (log n / n / n log n /
nk / n+m / amortized / polylog). Solutions: the map-reading walk; the
floor-versus-achieved panel."""),

    dict(num='02', id='alg-the-catalog-craft-recognising-the-family', number='10.2',
         title='The Catalog Craft: Recognising the Family', key='[0,2,4,2,3]',
         prereqs=['alg-the-algorithm-map-with-costs', 'alg-recognising-dp-in-the-wild'],
         outline="""Open on a bird-watcher who names the bird before opening the book: the
catalog craft is recognition first. Skiena's war stories as the reading
discipline (structure study only, never copied): know the 75-problem
catalog's shape so a new problem lands in the right family. The
recognition archetypes, each with this book's own witness: an interval
roster -> greedy by earliest finish (the 5-act roster gives 4 = the
brute-forced optimum); a bag under weight -> the 0/1 DP optimum 51 vs the
fractional greedy 57 (the family split); shortest paths are polytime but
longest simple paths are NP-hard (same graph, opposite fates); counting
subsets (32) is DP while enumerating them is backtracking; a maximal
matching of 2 buys a vertex cover of 4 against the optimum 3 (the
approximation family); multiplying polynomials is convolution (the 102.4x
FFT at n=1024); membership at scale is Bloom (FP 0.017637 at m=100 k=3
n=10); a doubling table is amortized (the piggy bank 3). The recognition
quiz bank: 1024 sorted keys take 10 binary-search probes; 12! =
479,001,600 orderings is brute-force poison; gcd(89,55) = 1 in 9 steps
names the number-theory family; 3 segments with 2 crossings and one honest
endpoint touch name the sweep line; greedy set cover picks 2 of 4 sets on
{1..6}; the square TSP's ratio 1.5 names the approximation family. Close
on the craft: naming the family is half the proof.""",
         pins="""earliest-finish greedy 4 = optimum on the 5-act roster; 51 vs 57 (the
family split); subsets 32; matching 2 -> cover 4 vs optimum 3; FFT 102.4x
at n=1024; Bloom FP 0.017637 (m=100 k=3 n=10); amortized 3; 1024 keys ->
10 probes; 12! = 479,001,600; gcd(89,55) = 1 in 9 steps; 3 segments ->
2 crossings + 1 endpoint touch; set cover 2 of 4; square TSP ratio 1.5;
the catalog carries 12 witness problems. Skiena 3e is the structural
ground (study-never-reproduce); every witness is this book's own.""",
         figs="""(1) the recognition flowchart (problem shape -> family -> technique ->
cost), (2) the interval-roster archetype with the 4-book answer, (3) the
51-vs-57 family split panel, (4) the shortest-vs-longest asymmetry
picture, (5) the matching-to-cover archetype, (6) the witness-verdict
table as a figure. Solutions: the recognition walk on two fresh
problems; the flowchart traced."""),

    dict(num='03', id='alg-the-doorsteps-limits-and-learning', number='10.3',
         title='The Doorsteps: Limits and Learning', key='[0,3,0,1,4]',
         prereqs=['alg-the-catalog-craft-recognising-the-family', 'alg-the-doorstep-the-proof-theory'],
         outline="""Open on a library with two doors at the far end: one marked LIMITS, one
marked LEARNING. The limits door: the exponential census again (2^10 =
1024, 2^20 = 1,048,576, 2^64 ~ 584.5 years at one op/ns), the 30-check
verification witness (10 clauses x 3 literals), the honest history pins
(Cook-Levin 1971; Karp 1972 and his 21 problems) — and the hand-off:
Theory of Computation owns the proof theory from here. The learning door:
the data-bearing cousins (hashing's fingerprinting, the randomized
samplers, the approximation's nearness promises) become machine learning's
raw material — named, not taught, honestly. Then the book's closing
arithmetic: 44 lessons across 10 chapters (34 + 7 + 3), the four-pole arc
(CLRS theory, Skiena catalog craft, Sedgewick implementations, the
Grokking on-ramp) kept whole, and the promise this book kept: every
register engine-pinned before its prose. Close on the reader's own next
step: the map is in your hands now — price every new problem you meet.""",
         pins="""2^10 = 1024; 2^20 = 1,048,576; 2^64 ~ 584.5 years; 30 checks
(10 x 3); Cook-Levin 1971; Karp 1972 with 21 problems; the hand-off map
(ToC the limits, ML the data-bearing cousins); the book closes at 44
lessons over 10 chapters (34 + 7 + 3); the four poles. Every number
recomputed by pin_check_alg10.py.""",
         figs="""(1) the two-door library picture (LIMITS and LEARNING), (2) the
exponential census bars (1024 / 1,048,576 / 584.5 years), (3) the
30-check verification flow, (4) the hand-off map (which shelf takes
which cousin), (5) the book's own census (10 chapters x lesson counts x
the four poles), (6) the promise kept: pin-before-prose as the closing
figure. Solutions: the census walk; the hand-off trace."""),
]

for s in SEATS:
    spec = f"""# spec-alg1{s['num'][-1]} — seat {s['number']} '{s['title']}'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`{s['id']}` (the orchestrator assigns number '{s['number']}' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

{ s['key'] } — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

{s['outline']}

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

{s['pins']}

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

{s['figs']}

## References on disk (read them before writing; study-never-reproduce)

- Skiena 3e: skiena3e-tsp-catalog-ref.txt (the catalog entry as the reading-discipline exhibit) + skiena3e-ch09-ref.txt (combinatorial search) in this folder.
- CLRS 3e: clrs3e-ch34-ref.txt + clrs3e-ch35-ref.txt (the limits door).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above — they recompute this book's own chapters 2-9).

## Output

Write `docs/research/algo-ch09-wip/part-alg1{s['num'][-1]}-a.ts`, then
`part-alg1{s['num'][-1]}-b.ts`, then `part-alg1{s['num'][-1]}-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks1{s['num'][-1]}a`,
`blocks1{s['num'][-1]}b`, `blocks1{s['num'][-1]}c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
"""
    (WIP / f"spec-alg1{s['num'][-1]}.md").write_text(spec, encoding='utf-8')
    print('wrote', f"spec-alg1{s['num'][-1]}.md")
print('done')
