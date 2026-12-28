# COMMON SPEC — algorithms ch.7 'Dynamic Programming' (CS RUN 77)

READ THIS FILE FIRST, then your seat spec (spec-alg7X.md). You are ONE authoring
agent for the LockIn Library. Your spec is your full contract; this file carries
the shared laws. Everything you write is TypeScript data for the lesson reader.

## BORN-ELI5 LAW (protocol amendment 17) — the voice of every paragraph

Tiny sentences (aim <=15 words, hard cap ~25). One idea per sentence. Home-first:
every idea opens inside a child's world (cookies, school bags, toy boxes, stairs,
kitchens) BEFORE the technical name arrives. Name-and-gloss at first use of every
term. Warm coach voice (you, tiny questions, steady encouragement). Show-then-tell.
Math, quiz keys, answers, pinned facts stay exact — only the words simplify.
Cengage anchors kept: formal definitions open `definition` callouts, followed by
an "In five-year-old words: ..." gloss line INSIDE the same callout text; example
steps keep the Sol./Now,/So,/Hence staircase with a terminal Hence-line; no step
numbers.

## Your three output files (staged, written in order)

- `docs/research/algo-ch07-wip/part-alg7X-a.ts` -> `export const blocks7Xa: Block[]`
- `docs/research/algo-ch07-wip/part-alg7X-b.ts` -> `export const blocks7Xb: Block[]`
- `docs/research/algo-ch07-wip/part-alg7X-c.ts` -> `export const blocks7Xc: Block[]`
(X = seat number 1..4.) First line of EVERY part file, exactly:
`import type { Block } from '../../../src/data/library/types'`
NEVER import anything else. SVG builders are module-private (never exported).
Write part-a FIRST, then part-b, then part-c (staged-seats law).

## Block contract (the library's Block union)

- `para` — prose; inline math `$...$`; `**bold**`, `*italic*`.
- `heading` — Title Case section heads.
- `callout` — tone EXACTLY one of `'key'|'warning'|'note'|'honesty'|'definition'|'theorem'|'historical'|'exam'`.
- `terms` — 4-6 items `{term, def}` per lesson.
- `equation` — `{latex (BARE LaTeX, no $), note}`.
- `derivation` — `{title, steps:[{label, formula?, explanation}]}` one move per step,
  connective-led (Now, / So, / Hence), words in explanation, math in `$...$`.
- `example` — `{title, steps:[string], answer}` the worked Illustration with the
  solution-chain connectives and terminal "Hence ..." answer.
- `figure` — `{caption, svg}`; svg from a module-private builder; caption teaches.
- `table` — `{head, rows}`.
- `list` — `{items}`, `marker:'roman'` for (i)(ii)(iii) runs.
- `formula` — `{name, latex (BARE), note}` for EVERY must-recall formula.
- `quiz` — EXACTLY 5 items, EXACTLY 5 options each, `answer` = your pinned key's
  digit, `explain >= 60 chars` saying why the right option wins and what each
  wrong option confuses.
- `exercises` — 12 questions across sets L1/L2/L3 4/4/4; each `{q, solution:[3-5
  full-sentence steps], answer, figures?:[{caption, svg}]}`; at least 2 questions
  carry SOLUTION figures.

## SVG law

Precise code-computed SVG. Sanctioned palette ONLY: `#1e293b #334155 #64748b
#94a3b8 #e2e8f0 #ffffff #2563eb #059669 #7c3aed #dc2626`. Every `<svg>` carries
`aria-label`. `<` inside SVG text MUST be written `&lt;`. NO caret `^` anywhere
(powers are Unicode superscripts: 2ⁿ, 10⁻³; or `$...$` KaTeX in prose). Badge
digits >= 10.5 units dark-on-light; chip labels >= 9.5 units; pill width computed
from label; no white-on-white self-halo text. Number-line/table figures must be
true to the pinned register. Dark-mode safe (no near-white text on near-white).

## Word floor

7,000 counted words ACROSS YOUR THREE PARTS (counted words exclude SVG markup
and math). Full paragraphs, 3-6 ELI5 sentences each. No filler, no throat-clearing,
no streak/gamification language.

## THE PINNED REGISTERS (the engine's output, pin_check_alg7.py 74/74 ALL GREEN)

### SEAT 7.1 fib family
naive call census C(n)=1+C(n-1)+C(n-2), C(0)=C(1)=1: C(0..6) = [1,1,3,5,9,15,25];
C(10)=177; C(15)=1973; C(20)=21891; C(25)=242785; C(30)=2692537.
fib(6) tree invocation multiplicity k=0..6 = [5,8,5,3,2,1,1] (fib(0) 5 times,
fib(1) 8 times, fib(2) 5, fib(3) 3, fib(4) 2, fib(5) 1, fib(6) 1).
fib(2) is recomputed 34 times inside the fib(10) tree.
Memoized top-down calls = 2n-1 exactly (misses n-1 + seed hits 2 + cache-hit calls
n-2): n=6 -> 11, n=10 -> 19, n=30 -> 59.
Distinct subproblems for fib(n) = n+1 (7 for n=6). Bottom-up additions = n-1 (5).
Naive/memo ratio: n=10 177/19 ≈ 9.3; n=30 2692537/59 ≈ 45636.
Naive growth ≈ x1.62 per step (phi, the golden ratio).

### SEAT 7.2 rod cutting
Price table p1..p10 = [1,5,8,9,10,17,17,20,24,30] (an i-inch rod earns p[i]).
Optimal revenue r1..r10 = [1,5,8,10,13,17,18,22,25,30].
First-argmax split table s1..s10 = [1,2,3,2,2,6,1,2,3,10].
Reconstructions: n=9 -> pieces 3,6 worth 8+17=25; n=8 -> 2,6 = 22; n=7 -> 1,6 = 18;
n=10 -> whole 10-inch rod = 30. n=4: best is two 2-inch pieces p2+p2 = 10 (not
p4=9, not p3+p1=9).
Naive CUT-ROD call census T(n)=2ⁿ: T1..T10 = [2,4,8,16,32,64,128,256,512,1024].
Bottom-up inner-loop census for n: 1+2+...+n = n(n+1)/2: n=10 -> 55 (full table
[1,3,6,10,15,21,28,36,45,55]). Memoized = Θ(n).
Per-inch best piece for n=6 is the 6-inch piece (17/6 ≈ 2.83 per inch).

### SEAT 7.3 the canonical census
LCS witness: X = riverbed (8 letters), Y = driver (6 letters). LCS = river, length 5.
c-table is (m+1)(n+1) = 63 cells; the fill costs m*n = 48 comparisons.
Matrix-chain witness: p = (20,15,40,10,25,5,30) — A1 20x15, A2 15x40, A3 40x10,
A4 10x25, A5 25x5, A6 5x30. m[1,2]=12000; m[2,3]=6000; optimum m[1,6] = 10750
scalars; optimal parenthesization ((A1(A2(A3(A4A5))))A6); subproblem cells =
N(N-1)/2 = 15 triangular cells; split trials total 35; left-to-right order costs
30500; worst order costs 79750; 41 distinct total costs across all orders.
Knapsack witness: capacity W=11; items A(2,7) B(3,11) C(5,16) D(7,24) E(4,14).
Optimal value 38 = {D,E} (weights 7+4=11). Table (n+1)(W+1) = 72 cells.
K[4][11] = 35 (best without E); adding E lifts 35 -> 38 (+3).

### SEAT 7.4 recognition
Coin change, coins {1,3,4}: T[0..8] = [0,1,2,1,1,2,2,2,2]. Greedy largest-first on
6 gives 3 coins (4+1+1) but the optimum is 2 (3+3) — the greedy-fails witness;
greedy ties the optimum on 7.
LIS witness seq [5,2,8,6,3,9]: L = [1,1,2,2,2,3]; length 3; parent-chain witness
[5,8,9]; honest ties: [2,6,9] and [2,3,9] also work; comparisons n(n-1)/2 = 15.
State-space census: fib n+1 cells Θ(n); rod n cells, n(n+1)/2 work Θ(n²); LCS
(m+1)(n+1) cells Θ(mn); MCM 21 triangular cells for n=6 with O(n) per cell ->
Θ(n³); knapsack (n+1)(W+1) cells Θ(nW); coin A+1 cells x |coins|; LIS n cells with
O(n) look-back -> Θ(n²).

## YOUR SEAT'S QUIZ KEY (verbatim, verify with the orchestrator's verifier)

- seat 7.1: [0, 1, 2, 4, 3]
- seat 7.2: [0, 1, 4, 3, 2]
- seat 7.3: [0, 2, 1, 4, 3]
- seat 7.4: [0, 2, 3, 1, 4]

Seated FREE vs the 477-lesson live bank; all-distinct digit class; pairwise distinct.

## Lesson skeleton (each seat)

1. `heading`-less opening paras — the home-first hook.
2. The idea paras + `terms`.
3. The formal `definition` callout + ELI5 gloss.
4. The witness walk: figures + tables + derivations/examples on the pinned register.
5. The craft/caveat paras + `warning`/`honesty` callouts.
6. `exam` callout mapping to GATE/app-exam uses.
7. `formula` blocks for must-recall results.
8. `quiz` (keyed, pinned).
9. `exercises` (12, 4/4/4, solutions, >=2 solution figures).
