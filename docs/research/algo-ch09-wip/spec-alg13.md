# spec-alg13 — seat 10.3 'The Doorsteps: Limits and Learning'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-the-doorsteps-limits-and-learning` (the orchestrator assigns number '10.3' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,3,0,1,4] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on a library with two doors at the far end: one marked LIMITS, one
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
step: the map is in your hands now — price every new problem you meet.

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

2^10 = 1024; 2^20 = 1,048,576; 2^64 ~ 584.5 years; 30 checks
(10 x 3); Cook-Levin 1971; Karp 1972 with 21 problems; the hand-off map
(ToC the limits, ML the data-bearing cousins); the book closes at 44
lessons over 10 chapters (34 + 7 + 3); the four poles. Every number
recomputed by pin_check_alg10.py.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the two-door library picture (LIMITS and LEARNING), (2) the
exponential census bars (1024 / 1,048,576 / 584.5 years), (3) the
30-check verification flow, (4) the hand-off map (which shelf takes
which cousin), (5) the book's own census (10 chapters x lesson counts x
the four poles), (6) the promise kept: pin-before-prose as the closing
figure. Solutions: the census walk; the hand-off trace.

## References on disk (read them before writing; study-never-reproduce)

- Skiena 3e: skiena3e-tsp-catalog-ref.txt (the catalog entry as the reading-discipline exhibit) + skiena3e-ch09-ref.txt (combinatorial search) in this folder.
- CLRS 3e: clrs3e-ch34-ref.txt + clrs3e-ch35-ref.txt (the limits door).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above — they recompute this book's own chapters 2-9).

## Output

Write `docs/research/algo-ch09-wip/part-alg13-a.ts`, then
`part-alg13-b.ts`, then `part-alg13-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks13a`,
`blocks13b`, `blocks13c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
