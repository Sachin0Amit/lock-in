#!/usr/bin/env python3
"""gen_specs_alg9.py — write the seven born-ELI5 seat specs for algorithms ch.9 (CS RUN 79).
Every pinned register below was computed by docs/research/algo-ch09-wip/pin_check_alg9.py (102/102).
"""
from pathlib import Path

WIP = Path('/home/z/my-project/docs/research/algo-ch09-wip')

SEATS = [
    dict(num='01', id='alg-amortized-analysis-the-three-methods', number='9.1',
         title='Amortized Analysis: the Three Methods', key='[0,1,4,4,3]',
         prereqs=['alg-asymptotic-notation-priced', 'alg-hashing-randomized-analysis'],
         outline="""Open on a piggy bank that gets refilled: a costly day paid from savings.
The dynamic table (capacity 1, doubling when full): the 16-insert register —
doubling at inserts 2, 3, 5, 9; copy moves 15; total cost 31; aggregate
amortized 31/16 = 1.9375. The accounting method: charge 3 per insert, credit
never negative (min observed 2), 17 credit left after 16 inserts, 9 after 8.
The potential method: Phi = 2*size - capacity, Phi(0) = -1, every amortized
cost exactly 3, Phi after 9 inserts = 2, after 16 = 16. The binary-counter
witness: 16 increments flip [16,8,4,2] = 30 times, amortized 1.875, worst
single increment 4 flips (0111->1000 and 1111->0000; the carry-out is not a
bit flip). Close on why amortized cost is a promise about the TOTAL, never
about one operation.""",
         pins="""16 inserts: copy moves 15, total 31, aggregate 31/16 = 1.9375,
doubling inserts [2,3,5,9]; accounting charge 3, min credit 2, credit 17 at
n=16 and 9 at n=8; potential Phi = 2n - m, Phi(0) = -1, amortized 3 every
insert, Phi(9) = 2, Phi(16) = 16; binary counter [16,8,4,2] flips = 30,
1.875 amortized, worst single 4. CLRS 3e ch.17 is the ground (aggregate,
accounting, potential); every number here is OUR engine's.""",
         figs="""(1) the doubling ladder (inserts 2/3/5/9 with capacity 2/4/8/16),
(2) the cost bars 1,2,3,1,5,1,1,1,9,... with the amortized 3-line, (3) the
credit bank graph never dipping below 2, (4) the potential track Phi rising
0..16 with the sawtooth, (5) the binary counter flip table [16,8,4,2],
(6) amortized-vs-worst single-operation contrast panel. Solutions: the
31/16 aggregate walk figure; the counter-flip staircase."""),

    dict(num='02', id='alg-string-matching-kmp-and-rabin-karp', number='9.2',
         title='String Matching: KMP and Rabin-Karp', key='[0,2,1,4,2]',
         prereqs=['alg-binary-search-minimal', 'alg-hashing-randomized-analysis'],
         outline="""Open on finding a friend's name in a long letter without re-reading.
The naive scan and its 16 comparisons on the witness T = "ababababca",
P = "abababca" (7 at shift 0, 1 at shift 1, 8 at shift 2). KMP: the
prefix-function pi(abababca) = [0,0,1,2,3,4,0,1]; the search finds the
pattern at shift 2 with 10 character comparisons and 1 fall-back. The
failure function as "how far can I slide without losing a chance".
Rabin-Karp: Horner hash h("26") base 10 mod 101 = 26; the rolling rehash
identity ((26 - 2*10)*10 + 5) mod 101 = 65 when the window slides from "26"
to "65"; the false-hit witness mod 10: h(36) = h(26), one false hit, zero
true hits on "362" vs "26". Close on when each tool wins (KMP worst-case
linear, RK for multiple patterns), honestly.""",
         pins="""naive comparisons 16 (7+1+8); pi(abababca) = [0,0,1,2,3,4,0,1];
KMP finds shift 2, 10 comparisons, 1 fall-back; h("26") = 26 base 10 mod
101; rolling rehash drop-2-add-5 gives 65; false-hit witness "362" vs "26"
mod 10: 1 false hit, 0 true. CLRS 3e ch.32 (naive, Rabin-Karp, KMP,
finite-automaton) + the GATE syllabus string-matching pole are the ground;
every number is OUR engine's.""",
         figs="""(1) the naive alignment strip with comparison counts 7/1/8, (2) the
prefix table drawn as a ladder with slide arrows, (3) the KMP fall-back walk
on the witness, (4) the Horner hash place-value panel, (5) the rolling
window rehash (drop 2, add 5 -> 65), (6) the false-hit collision panel.
Solutions: the pi-table construction walk; the rehash arithmetic figure."""),

    dict(num='03', id='alg-the-number-theoretic-toolkit-euclid-sieve-fast-exponentiation', number='9.3',
         title='The Number-Theoretic Toolkit: Euclid, Sieve, Fast Exponentiation', key='[0,2,2,1,4]',
         prereqs=['alg-asymptotic-notation-priced', 'alg-hashing-randomized-analysis'],
         outline="""Open on sharing cookies fairly: Euclid as "keep cutting the remainder".
gcd(1071, 462) = 21 in 3 division steps with remainders 147, 21, 0;
gcd(F10 = 89, F9 = 55) = 1 in 9 steps (the worst-family witness). The sieve
of Eratosthenes to 120: 30 primes, first ten [2,3,5,7,11,13,17,19,23,29],
89 crossings, loop stops at p = 10, ends at 109, 113. Fast modular
exponentiation: 3^100 mod 1e9+7 = 886041711 with 3 multiplications and 7
squarings versus 99 naive; 2^10 mod 11 = 1 (the Fermat witness). Trial
division: 120 = 2*2*2*3*5, 1001 = 7*11*13, 97 prime with trial divisions
only to 9. phi(100) = 40. Close on the crypto doorstep (these are RSA's
first tools), honestly.""",
         pins="""gcd(1071,462) = 21, 3 steps, remainders [147,21,0]; gcd(89,55) = 1 in
9 steps; sieve to 120: 30 primes, first ten [2,3,5,7,11,13,17,19,23,29],
89 crossings, sqrt gate p = 10, last two 109, 113; 3^100 mod 1e9+7 =
886041711, 3 mults + 7 squarings vs 99 naive; 2^10 mod 11 = 1; 120 =
2*2*2*3*5; 1001 = 7*11*13; 97 prime, trials to 9; phi(100) = 40. CLRS 3e
ch.31 is the ground; every number is OUR engine's.""",
         figs="""(1) the Euclid remainder staircase 1071->462->147->21, (2) the
Fibonacci worst-case ladder, (3) the sieve grid to 120 with the crossing
counts, (4) the square-and-multiply bit walk for exponent 100, (5) the
trial-division tree of 120, (6) the phi(100) co-prime lattice. Solutions:
the Euclid walk figure; the sieve crossing tally."""),

    dict(num='04', id='alg-polynomial-arithmetic-and-the-fft', number='9.4',
         title='Polynomial Arithmetic and the FFT', key='[0,2,4,3,0]',
         prereqs=['alg-recurrences-three-methods', 'alg-divide-idea-checklist'],
         outline="""Open on two kids counting handshake pairs: multiplying is counting
pairs. Coefficients vs point-value: evaluating A = [1,2,3,4] at the 4th
roots of unity with the standard DFT convention e^{-2*pi*i*j*k/n} gives
X0 = 10, X1 = -2+2i, X2 = -2, X3 = -2-2i. Naive convolution
[1,2,3]*[4,5,6] = [4,13,28,27,18] costs 9 multiplications; the length-8 FFT
route costs 24 butterflies; n = 1024: 10,240 butterflies vs 1,048,576 naive
= 102.4x. Interpolation: the quadratic through (0,1),(1,3),(2,7) is
x^2+x+1 with p(3) = 13 and p(-1) = 1. The convolution theorem as "multiply
the samples, then come home". Close on the divide-and-conquer split (even
and odd coefficients) that makes the FFT a recurrence, honestly.""",
         pins="""DFT4 of [1,2,3,4] with e^{-2*pi*i*j*k/n}: X0 = 10, X1 = -2+2i, X2 = -2,
X3 = -2-2i; conv([1,2,3],[4,5,6]) = [4,13,28,27,18]; 9 naive mults; 8-point
FFT = 24 butterflies; n=1024: 10,240 vs 1,048,576 (102.4x); p(x) = x^2+x+1
through (0,1),(1,3),(2,7), p(3) = 13, p(-1) = 1; (x+1)(x+2) = x^2+3x+2.
CLRS 3e ch.30 is the ground; every number is OUR engine's.""",
         figs="""(1) the coefficient-vs-point-value two-panel, (2) the four roots of
unity on the unit circle with the X values plotted, (3) the convolution
pair-counting grid 3x3 -> 5 cells, (4) the butterfly diagram of the 8-point
FFT, (5) the n log n vs n^2 race curve with the 102.4x marker, (6) the
interpolation parabola through the three points. Solutions: the convolution
diagram; the Lagrange walk."""),

    dict(num='05', id='alg-geometric-algorithms-convex-hull-sweep-line-cross-products', number='9.5',
         title='Geometric Algorithms: Convex Hull, Sweep Line, Cross Products', key='[0,3,0,4,1]',
         prereqs=['alg-dc-census-flagships', 'alg-mergesort-quicksort-honestly'],
         outline="""Open on stretching a rubber band around pinned nails: the hull is the
band. The cross product orient((0,0),(2,0),(1,2)) = +4 (left turn),
reversed = -4, collinear = 0. Graham scan on the 8-point witness [(0,3),
(1,1),(2,2),(4,4),(0,0),(1,2),(3,1),(3,3)]: hull = [(0,0),(3,1),(4,4),
(0,3)], area 10 by the shoelace. Point-in-polygon by ray casting: (2,1)
inside, (5,5) outside. The sweep line on three segments: two crossing pairs
(0,1) and (0,2); the endpoint touch (1,2) honestly not counted. Closest pair
on the witness = 1.0 between (1,1) and (1,2) — and the cross-reference to
ch.3's divide-and-conquer closest pair. Close on the sweep-line idea as
"move a curtain and only look at what it touches".""",
         pins="""orient((0,0),(2,0),(1,2)) = +4, reversed -4, collinear 0; hull of the
8-point witness = [(0,0),(3,1),(4,4),(0,3)], area 10; (2,1) inside, (5,5)
outside; 3-segment witness: crossing pairs (0,1) and (0,2), endpoint touch
(1,2) not counted; closest pair 1.0 = (1,1)-(1,2). CLRS 3e ch.33 is the
ground; every number is OUR engine's.""",
         figs="""(1) the cross-product sign panel (left/right/zero), (2) the 8-point
witness with the hull band drawn, (3) the shoelace area diagram, (4) the
ray-cast inside/outside picture, (5) the sweep-line curtain with the two
crossings, (6) the closest-pair strip. Solutions: the Graham scan pop walk;
the segment-crossing test figure."""),

    dict(num='06', id='alg-approximation-coping-with-np', number='9.6',
         title='Approximation: Coping with NP', key='[0,3,1,0,4]',
         prereqs=['alg-the-greedy-idea-and-its-proof-duty', 'alg-recognising-dp-in-the-wild'],
         outline="""Open on packing a school bag you cannot perfectly fill: settle for a
provably good pack. Vertex cover via maximal matching: on C5 the matching
has 2 edges, the cover 4 vertices, the optimum 3, ratio 4/3 < 2; on the
triangle matching 1, cover 2 = optimum. TSP with the triangle inequality:
the square witness (0,0),(4,0),(4,4),(0,4) — MST 12, doubled tour 24,
shortcut tour 16 = optimal, ratio 1.5 < 2. Greedy set cover on universe
{1..6} with sets {1,2,3,4},{3,4,5,6},{5,6},{1,2}: picks 2 sets; the H_6 =
49/20 = 2.45 and ln 6 = 1.791759 bound family. The density-greedy knapsack
witness: densities 2.0, 2.0, 2.0, 1.0 and the 0/1 optimum 20. Close on the
honesty: approximation ratios are promises about NEARNESS, and NP-hard
problems still get solved every day.""",
         pins="""C5: matching 2, cover 4, optimum 3, ratio 4/3; triangle: matching 1,
cover 2 = optimum; square TSP: MST 12, doubled 24, shortcut 16 = optimal,
ratio 1.5 < 2; set cover picks [{1,2,3,4},{3,4,5,6}] = 2 sets; ln 6 =
1.791759; H_6 = 49/20 = 2.45; knapsack densities [2.0,2.0,2.0,1.0], 0/1
optimum 20. CLRS 3e ch.35 + Skiena ch.9 are the ground; every number is
OUR engine's.""",
         figs="""(1) the C5 with the matching edges and the cover vertices, (2) the
triangle best-case panel, (3) the square TSP: MST, doubled tour, shortcut
tour in three panels, (4) the set-cover greedy pick sequence, (5) the
density bars of the knapsack witness, (6) the ratio-bound ladder (4/3, 1.5,
2, ln n). Solutions: the matching-to-cover construction; the double-tree
walk."""),

    dict(num='07', id='alg-the-doorstep-the-proof-theory', number='9.7',
         title='The Doorstep: the Proof Theory', key='[0,3,4,2,2]',
         prereqs=['alg-amortized-analysis-the-three-methods', 'alg-approximation-coping-with-np'],
         outline="""Open on a locked door and two keys: checking an answer is easy,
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
this book hands over the map, honestly.""",
         pins="""2^10 = 1024; 2^20 = 1,048,576; 2^50 ~ 1.1259e15; 10! = 3,628,800;
2^30 ~ 1.074 s; 2^40 ~ 1099.5 s; 2^64 ~ 584.5 years at 1 op/ns; crossover
10^2 = 100 < 2^10 = 1024; n^10 = 10^10 at n = 10; 3 literals per clause; 8
assignments per clause; 1024 total; 30 checks to verify; 10 auxiliary
variables per clause; Cook-Levin 1971; Karp 1972 (21 problems). CLRS 3e
ch.34 + the GATE NP/NP-hard pole are the ground; every number is OUR
engine's.""",
         figs="""(1) the P/NP doorstep diagram (check-fast vs find-fast), (2) the
exponential race curve with the 1.074 s / 1099.5 s / 584.5-year markers,
(3) the polynomial-vs-exponential crossover panel, (4) the clause-to-gadget
reduction sketch, (5) the verify-in-30-checks flow, (6) the historical
timeline 1971-1972 with the doorstep hand-off. Solutions: the 2^n census
walk; the assignment-verification figure."""),
]

for s in SEATS:
    spec = f"""# spec-alg{s['num']} — seat {s['number']} '{s['title']}'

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

- CLRS 3e extracts in this folder: clrs3e-ch17-ref.txt (amortized), clrs3e-ch31-ref.txt (number theory), clrs3e-ch32-ref.txt (string matching), clrs3e-ch33-ref.txt (geometry), clrs3e-ch34-ref.txt (NP), clrs3e-ch35-ref.txt (approximation), skiena3e-ch09-ref.txt + skiena3e-tsp-catalog-ref.txt (Skiena).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above).

## Output

Write `docs/research/algo-ch09-wip/part-alg{s['num']}-a.ts`, then
`part-alg{s['num']}-b.ts`, then `part-alg{s['num']}-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks{s['num']}a`,
`blocks{s['num']}b`, `blocks{s['num']}c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
"""
    (WIP / f"spec-alg{s['num']}.md").write_text(spec, encoding='utf-8')
    print('wrote', f"spec-alg{s['num']}.md")
print('done')
