# spec-alg07 — seat 9.7 'The Doorstep: the Proof Theory'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-the-doorstep-the-proof-theory` (the orchestrator assigns number '9.7' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,3,4,2,2] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on a locked door and two keys: checking an answer is easy,
finding it is hard. P as "the problems with a polynomial time check", NP as
"the answers you can check fast", the exponent census: 2^10 = 1024, 2^20 =
1,048,576, 2^50 = 1.1259e15, 10! = 3,628,800; at one operation per
nanosecond 2^30 ~ 1.074 s, 2^40 ~ 1099.5 s, 2^64 ~ 584.5 years. The
crossover witness: 10^2 = 100 < 2^10 = 1024, yet n^10 at n = 10 beats 2^10 —
why constants and exponents both matter. A witness reduction: a 3-SAT clause
has 3 literals, a 10-variable 3-CNF has at most 8 assignments per clause and
2^10 = 1024 total assignments, one assignment verifies in 10 clauses x 3
literals = 30 checks; SAT -> 3-SAT with at most 10 auxiliary variables per
clause. The historical pins: Cook-Levin 1971, Karp's 21 problems 1972.
Close on the doorstep itself: Theory of Computation owns the proof theory;
this book hands over the map, honestly.

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

2^10 = 1024; 2^20 = 1,048,576; 2^50 ~ 1.1259e15; 10! = 3,628,800;
2^30 ~ 1.074 s; 2^40 ~ 1099.5 s; 2^64 ~ 584.5 years at 1 op/ns; crossover
10^2 = 100 < 2^10 = 1024; n^10 = 10^10 at n = 10; 3 literals per clause; 8
assignments per clause; 1024 total; 30 checks to verify; 10 auxiliary
variables per clause; Cook-Levin 1971; Karp 1972 (21 problems). CLRS 3e
ch.34 + the GATE NP/NP-hard pole are the ground; every number is OUR
engine's.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the P/NP doorstep diagram (check-fast vs find-fast), (2) the
exponential race curve with the 1.074 s / 1099.5 s / 584.5-year markers,
(3) the polynomial-vs-exponential crossover panel, (4) the clause-to-gadget
reduction sketch, (5) the verify-in-30-checks flow, (6) the historical
timeline 1971-1972 with the doorstep hand-off. Solutions: the 2^n census
walk; the assignment-verification figure.

## References on disk (read them before writing; study-never-reproduce)

- CLRS 3e extracts in this folder: clrs3e-ch17-ref.txt (amortized), clrs3e-ch31-ref.txt (number theory), clrs3e-ch32-ref.txt (string matching), clrs3e-ch33-ref.txt (geometry), clrs3e-ch34-ref.txt (NP), clrs3e-ch35-ref.txt (approximation), skiena3e-ch09-ref.txt + skiena3e-tsp-catalog-ref.txt (Skiena).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above).

## Output

Write `docs/research/algo-ch09-wip/part-alg07-a.ts`, then
`part-alg07-b.ts`, then `part-alg07-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks07a`,
`blocks07b`, `blocks07c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
