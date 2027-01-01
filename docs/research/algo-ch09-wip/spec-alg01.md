# spec-alg01 — seat 9.1 'Amortized Analysis: the Three Methods'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-amortized-analysis-the-three-methods` (the orchestrator assigns number '9.1' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,1,4,4,3] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on a piggy bank that gets refilled: a costly day paid from savings.
The dynamic table (capacity 1, doubling when full): the 16-insert register —
doubling at inserts 2, 3, 5, 9; copy moves 15; total cost 31; aggregate
amortized 31/16 = 1.9375. The accounting method: charge 3 per insert, credit
never negative (min observed 2), 17 credit left after 16 inserts, 9 after 8.
The potential method: Phi = 2*size - capacity, Phi(0) = -1, every amortized
cost exactly 3, Phi after 9 inserts = 2, after 16 = 16. The binary-counter
witness: 16 increments flip [16,8,4,2] = 30 times, amortized 1.875, worst
single increment 4 flips (0111->1000 and 1111->0000; the carry-out is not a
bit flip). Close on why amortized cost is a promise about the TOTAL, never
about one operation.

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

16 inserts: copy moves 15, total 31, aggregate 31/16 = 1.9375,
doubling inserts [2,3,5,9]; accounting charge 3, min credit 2, credit 17 at
n=16 and 9 at n=8; potential Phi = 2n - m, Phi(0) = -1, amortized 3 every
insert, Phi(9) = 2, Phi(16) = 16; binary counter [16,8,4,2] flips = 30,
1.875 amortized, worst single 4. CLRS 3e ch.17 is the ground (aggregate,
accounting, potential); every number here is OUR engine's.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the doubling ladder (inserts 2/3/5/9 with capacity 2/4/8/16),
(2) the cost bars 1,2,3,1,5,1,1,1,9,... with the amortized 3-line, (3) the
credit bank graph never dipping below 2, (4) the potential track Phi rising
0..16 with the sawtooth, (5) the binary counter flip table [16,8,4,2],
(6) amortized-vs-worst single-operation contrast panel. Solutions: the
31/16 aggregate walk figure; the counter-flip staircase.

## References on disk (read them before writing; study-never-reproduce)

- CLRS 3e extracts in this folder: clrs3e-ch17-ref.txt (amortized), clrs3e-ch31-ref.txt (number theory), clrs3e-ch32-ref.txt (string matching), clrs3e-ch33-ref.txt (geometry), clrs3e-ch34-ref.txt (NP), clrs3e-ch35-ref.txt (approximation), skiena3e-ch09-ref.txt + skiena3e-tsp-catalog-ref.txt (Skiena).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above).

## Output

Write `docs/research/algo-ch09-wip/part-alg01-a.ts`, then
`part-alg01-b.ts`, then `part-alg01-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks01a`,
`blocks01b`, `blocks01c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
