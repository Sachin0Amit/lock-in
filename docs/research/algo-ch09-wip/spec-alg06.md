# spec-alg06 — seat 9.6 'Approximation: Coping with NP'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-approximation-coping-with-np` (the orchestrator assigns number '9.6' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,3,1,0,4] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on packing a school bag you cannot perfectly fill: settle for a
provably good pack. Vertex cover via maximal matching: on C5 the matching
has 2 edges, the cover 4 vertices, the optimum 3, ratio 4/3 < 2; on the
triangle matching 1, cover 2 = optimum. TSP with the triangle inequality:
the square witness (0,0),(4,0),(4,4),(0,4) — MST 12, doubled tour 24,
shortcut tour 16 = optimal, ratio 1.5 < 2. Greedy set cover on universe
{1..6} with sets {1,2,3,4},{3,4,5,6},{5,6},{1,2}: picks 2 sets; the H_6 =
49/20 = 2.45 and ln 6 = 1.791759 bound family. The density-greedy knapsack
witness: densities 2.0, 2.0, 2.0, 1.0 and the 0/1 optimum 20. Close on the
honesty: approximation ratios are promises about NEARNESS, and NP-hard
problems still get solved every day.

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

C5: matching 2, cover 4, optimum 3, ratio 4/3; triangle: matching 1,
cover 2 = optimum; square TSP: MST 12, doubled 24, shortcut 16 = optimal,
ratio 1.5 < 2; set cover picks [{1,2,3,4},{3,4,5,6}] = 2 sets; ln 6 =
1.791759; H_6 = 49/20 = 2.45; knapsack densities [2.0,2.0,2.0,1.0], 0/1
optimum 20. CLRS 3e ch.35 + Skiena ch.9 are the ground; every number is
OUR engine's.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the C5 with the matching edges and the cover vertices, (2) the
triangle best-case panel, (3) the square TSP: MST, doubled tour, shortcut
tour in three panels, (4) the set-cover greedy pick sequence, (5) the
density bars of the knapsack witness, (6) the ratio-bound ladder (4/3, 1.5,
2, ln n). Solutions: the matching-to-cover construction; the double-tree
walk.

## References on disk (read them before writing; study-never-reproduce)

- CLRS 3e extracts in this folder: clrs3e-ch17-ref.txt (amortized), clrs3e-ch31-ref.txt (number theory), clrs3e-ch32-ref.txt (string matching), clrs3e-ch33-ref.txt (geometry), clrs3e-ch34-ref.txt (NP), clrs3e-ch35-ref.txt (approximation), skiena3e-ch09-ref.txt + skiena3e-tsp-catalog-ref.txt (Skiena).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above).

## Output

Write `docs/research/algo-ch09-wip/part-alg06-a.ts`, then
`part-alg06-b.ts`, then `part-alg06-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks06a`,
`blocks06b`, `blocks06c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
