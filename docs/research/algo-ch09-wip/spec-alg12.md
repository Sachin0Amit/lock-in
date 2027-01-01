# spec-alg12 — seat 10.2 'The Catalog Craft: Recognising the Family'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-the-catalog-craft-recognising-the-family` (the orchestrator assigns number '10.2' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,2,4,2,3] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on a bird-watcher who names the bird before opening the book: the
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
on the craft: naming the family is half the proof.

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

earliest-finish greedy 4 = optimum on the 5-act roster; 51 vs 57 (the
family split); subsets 32; matching 2 -> cover 4 vs optimum 3; FFT 102.4x
at n=1024; Bloom FP 0.017637 (m=100 k=3 n=10); amortized 3; 1024 keys ->
10 probes; 12! = 479,001,600; gcd(89,55) = 1 in 9 steps; 3 segments ->
2 crossings + 1 endpoint touch; set cover 2 of 4; square TSP ratio 1.5;
the catalog carries 12 witness problems. Skiena 3e is the structural
ground (study-never-reproduce); every witness is this book's own.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the recognition flowchart (problem shape -> family -> technique ->
cost), (2) the interval-roster archetype with the 4-book answer, (3) the
51-vs-57 family split panel, (4) the shortest-vs-longest asymmetry
picture, (5) the matching-to-cover archetype, (6) the witness-verdict
table as a figure. Solutions: the recognition walk on two fresh
problems; the flowchart traced.

## References on disk (read them before writing; study-never-reproduce)

- Skiena 3e: skiena3e-tsp-catalog-ref.txt (the catalog entry as the reading-discipline exhibit) + skiena3e-ch09-ref.txt (combinatorial search) in this folder.
- CLRS 3e: clrs3e-ch34-ref.txt + clrs3e-ch35-ref.txt (the limits door).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above — they recompute this book's own chapters 2-9).

## Output

Write `docs/research/algo-ch09-wip/part-alg12-a.ts`, then
`part-alg12-b.ts`, then `part-alg12-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks12a`,
`blocks12b`, `blocks12c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
