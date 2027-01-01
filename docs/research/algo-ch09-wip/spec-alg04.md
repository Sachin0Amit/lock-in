# spec-alg04 — seat 9.4 'Polynomial Arithmetic and the FFT'

Your contract = COMMON_SPEC.md in this folder (read it FIRST: laws, block
contract, SVG law, ELI5 voice, word floor, staged parts). Lesson id:
`alg-polynomial-arithmetic-and-the-fft` (the orchestrator assigns number '9.4' at assembly).

## Your pinned quiz key (digits are the `answer` indices of the 5 quiz items)

[0,2,4,3,0] — pin these five digits verbatim; every quiz item's `answer`
must equal the digit at its position, and each `explain` >= 60 chars.

## Outline (teach exactly this, in ELI5 voice)

Open on two kids counting handshake pairs: multiplying is counting
pairs. Coefficients vs point-value: evaluating A = [1,2,3,4] at the 4th
roots of unity with the standard DFT convention e^{-2*pi*i*j*k/n} gives
X0 = 10, X1 = -2+2i, X2 = -2, X3 = -2-2i. Naive convolution
[1,2,3]*[4,5,6] = [4,13,28,27,18] costs 9 multiplications; the length-8 FFT
route costs 24 butterflies; n = 1024: 10,240 butterflies vs 1,048,576 naive
= 102.4x. Interpolation: the quadratic through (0,1),(1,3),(2,7) is
x^2+x+1 with p(3) = 13 and p(-1) = 1. The convolution theorem as "multiply
the samples, then come home". Close on the divide-and-conquer split (even
and odd coefficients) that makes the FFT a recurrence, honestly.

## PINNED REGISTERS (assert these EXACT tokens in prose/tables/figures; the verifier greps them)

DFT4 of [1,2,3,4] with e^{-2*pi*i*j*k/n}: X0 = 10, X1 = -2+2i, X2 = -2,
X3 = -2-2i; conv([1,2,3],[4,5,6]) = [4,13,28,27,18]; 9 naive mults; 8-point
FFT = 24 butterflies; n=1024: 10,240 vs 1,048,576 (102.4x); p(x) = x^2+x+1
through (0,1),(1,3),(2,7), p(3) = 13, p(-1) = 1; (x+1)(x+2) = x^2+3x+2.
CLRS 3e ch.30 is the ground; every number is OUR engine's.

## Figure plan (>= 6 body + >= 2 solution figures, all code-computed SVG in the
sanctioned CS palette, every svg aria-labelled, captions teach, built FROM THE
PINNED NUMBERS ONLY)

(1) the coefficient-vs-point-value two-panel, (2) the four roots of
unity on the unit circle with the X values plotted, (3) the convolution
pair-counting grid 3x3 -> 5 cells, (4) the butterfly diagram of the 8-point
FFT, (5) the n log n vs n^2 race curve with the 102.4x marker, (6) the
interpolation parabola through the three points. Solutions: the convolution
diagram; the Lagrange walk.

## References on disk (read them before writing; study-never-reproduce)

- CLRS 3e extracts in this folder: clrs3e-ch17-ref.txt (amortized), clrs3e-ch31-ref.txt (number theory), clrs3e-ch32-ref.txt (string matching), clrs3e-ch33-ref.txt (geometry), clrs3e-ch34-ref.txt (NP), clrs3e-ch35-ref.txt (approximation), skiena3e-ch09-ref.txt + skiena3e-tsp-catalog-ref.txt (Skiena).
- Use them for structure and concept checks ONLY. Every roster, number, table and exercise you write must be OUR OWN (the pinned registers above).

## Output

Write `docs/research/algo-ch09-wip/part-alg04-a.ts`, then
`part-alg04-b.ts`, then `part-alg04-c.ts` (staged order,
each file complete on disk before the next). Exports: `blocks04a`,
`blocks04b`, `blocks04c` (each `Block[]`). Return the three
file paths plus a 5-line content summary.
