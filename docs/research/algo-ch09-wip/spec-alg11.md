# spec-alg11 — seat 10.1 'The Algorithm Map with Costs'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-the-algorithm-map-with-costs` (the orchestrator assigns number '10.1' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,2,1,4,4] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on the last day of a big trip: lay every ticket on the table and read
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
the reading discipline: a cost is a promise shape, not a stopwatch.

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

mergesort comparisons 17 (n=8), 49 (n=16), 129 (n=32); decision-tree
floors 16 (8 items) and 29 (12 items); LCS 72 cells (8x9), knapsack 55
cells (5x11); Huffman 2720 = 90+140+200+290+390+610+1000; Dijkstra 9
relaxations, 15 touches; amortized 3, total 31 at 16 inserts; pi length
8; h("26") = 26; Euclid 3 steps to 21; 3^100 in 10 ops vs 99; hull 4
vertices area 10; FFT 102.4x at n=1024; the map carries 11 family rows
and 11 cost cells. Every number recomputed by pin_check_alg10.py; the
registers are this book's own (ch.2-9), never copied.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the one-page map itself (11 family rows x representative register x
cost cell), (2) the mergesort comparison recurrence tree with 17/49/129,
(3) the decision-tree floor bars 16 and 29 against the achieved costs,
(4) the DP cell census (72 + 55), (5) the graph-pole touch census (9
relaxations, 15 touches), (6) the cost-shape legend (log n / n / n log n /
nk / n+m / amortized / polylog). Solutions: the map-reading walk; the
floor-versus-achieved panel.

## References on disk (read them before writing; study-never-reproduce)

- Skiena 3e: skiena3e-tsp-catalog-ref.txt (the catalog entry as the reading-discipline exhibit) + skiena3e-ch09-ref.txt (combinatorial search) in this folder.
- CLRS 3e: clrs3e-ch34-ref.txt + clrs3e-ch35-ref.txt (the limits door).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above — they recompute this book's own chapters 2-9).

## Output

Write `docs/research/algo-ch09-wip/part-alg11-a.ts`, then
`part-alg11-b.ts`, then `part-alg11-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks11a`,
`blocks11b`, `blocks11c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
