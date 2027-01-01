# spec-alg03 — seat 9.3 'The Number-Theoretic Toolkit: Euclid, Sieve, Fast Exponentiation'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-the-number-theoretic-toolkit-euclid-sieve-fast-exponentiation` (the orchestrator assigns number '9.3' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,2,2,1,4] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on sharing cookies fairly: Euclid as "keep cutting the remainder".
gcd(1071, 462) = 21 in 3 division steps with remainders 147, 21, 0;
gcd(F10 = 89, F9 = 55) = 1 in 9 steps (the worst-family witness). The sieve
of Eratosthenes to 120: 30 primes, first ten [2,3,5,7,11,13,17,19,23,29],
89 crossings, loop stops at p = 10, ends at 109, 113. Fast modular
exponentiation: 3^100 mod 1e9+7 = 886041711 with 3 multiplications and 7
squarings versus 99 naive; 2^10 mod 11 = 1 (the Fermat witness). Trial
division: 120 = 2*2*2*3*5, 1001 = 7*11*13, 97 prime with trial divisions
only to 9. phi(100) = 40. Close on the crypto doorstep (these are RSA's
first tools), honestly.

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

gcd(1071,462) = 21, 3 steps, remainders [147,21,0]; gcd(89,55) = 1 in
9 steps; sieve to 120: 30 primes, first ten [2,3,5,7,11,13,17,19,23,29],
89 crossings, sqrt gate p = 10, last two 109, 113; 3^100 mod 1e9+7 =
886041711, 3 mults + 7 squarings vs 99 naive; 2^10 mod 11 = 1; 120 =
2*2*2*3*5; 1001 = 7*11*13; 97 prime, trials to 9; phi(100) = 40. CLRS 3e
ch.31 is the ground; every number is OUR engine's.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the Euclid remainder staircase 1071->462->147->21, (2) the
Fibonacci worst-case ladder, (3) the sieve grid to 120 with the crossing
counts, (4) the square-and-multiply bit walk for exponent 100, (5) the
trial-division tree of 120, (6) the phi(100) co-prime lattice. Solutions:
the Euclid walk figure; the sieve crossing tally.

## References on disk (read them before writing; study-never-reproduce)

- CLRS 3e extracts in this folder: clrs3e-ch17-ref.txt (amortized), clrs3e-ch31-ref.txt (number theory), clrs3e-ch32-ref.txt (string matching), clrs3e-ch33-ref.txt (geometry), clrs3e-ch34-ref.txt (NP), clrs3e-ch35-ref.txt (approximation), skiena3e-ch09-ref.txt + skiena3e-tsp-catalog-ref.txt (Skiena).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above).

## Output

Write `docs/research/algo-ch09-wip/part-alg03-a.ts`, then
`part-alg03-b.ts`, then `part-alg03-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks03a`,
`blocks03b`, `blocks03c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
